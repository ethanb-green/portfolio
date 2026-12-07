# Receive NavigationGoal sequences and Pose samples, retain route progress,
# and return one MotionCommand for each update.
from math import atan2, sqrt
from ucsb_xrp import MotionCommand, STOP_COMMAND, wrap_angle_rad
# Fallback base class if not exported at top level in ucsb_xrp
try:
    from ucsb_xrp import NavigationControllerBase
except ImportError:
    class NavigationControllerBase:
        def __init__(self, config=None):
            self.config = config
        def set_config(self, config):
            self.config = config
# Tuning gains and filter constants
K_HEADING = 2.0               # Proportional steering gain (1/s)
STEERING_FILTER_TIME_S = 0.05 # Low-pass filter time constant T (s); 0.0 disables filtering
def distance_to_goal(pose, goal):
    """Straight-line Euclidean distance in mm to the goal position."""
    if goal is None:
        return 0.0
    dx = goal.x_mm - pose.x_mm
    dy = goal.y_mm - pose.y_mm
    return sqrt(dx * dx + dy * dy)
def heading_error(pose, goal):
    """Angle in radians between current heading and direction pointing toward the goal."""
    if goal is None:
        return 0.0
    target_heading = atan2(goal.y_mm - pose.y_mm, goal.x_mm - pose.x_mm)
    return wrap_angle_rad(target_heading - pose.heading_rad)
class TurnToGoal:
    """Turn in place until facing the active goal, or advance if already arrived."""
    def execute(self, pose, goal, navigation):
        if goal is None:
            return STOP_COMMAND, RouteComplete()
        d_err = distance_to_goal(pose, goal)
        # Check for arrival during turning (already within position tolerance)
        if d_err <= navigation.config.position_tolerance_mm:
            if goal.heading_rad is not None:
                return AlignAtGoal().execute(pose, goal, navigation)
            else:
                return navigation.advance_goal(pose)
        phi_err = heading_error(pose, goal)
        # Check if heading is aligned within tolerance to begin driving
        if abs(phi_err) <= navigation.config.heading_tolerance_rad:
            return DriveToGoal().execute(pose, goal, navigation)
        # Proportional turn in place with zero forward speed
        omega = K_HEADING * phi_err
        max_turn = navigation.config.turn_rate_rad_s
        omega = max(-max_turn, min(max_turn, omega))
        return MotionCommand(0.0, omega), self
class DriveToGoal:
    """Drive toward the goal while correcting heading."""
    def execute(self, pose, goal, navigation):
        if goal is None:
            return STOP_COMMAND, RouteComplete()
        d_err = distance_to_goal(pose, goal)
        phi_err = heading_error(pose, goal)
        # Check if position tolerance is reached
        if d_err <= navigation.config.position_tolerance_mm:
            if goal.heading_rad is not None:
                return AlignAtGoal().execute(pose, goal, navigation)
            else:
                return navigation.advance_goal(pose)
        # If heading error becomes too large while driving, pause and realign
        if abs(phi_err) > navigation.config.realign_heading_rad:
            return TurnToGoal().execute(pose, goal, navigation)
        # Compute speed (slow down on close approach if within slowdown_distance_mm)
        speed = navigation.config.cruise_speed_mm_s
        if d_err < navigation.config.slowdown_distance_mm:
            speed = navigation.config.approach_speed_mm_s
        # Proportional heading correction during driving
        omega = K_HEADING * phi_err
        max_turn = navigation.config.turn_rate_rad_s
        omega = max(-max_turn, min(max_turn, omega))
        return MotionCommand(speed, omega), self
class AlignAtGoal:
    """Align with the final orientation required by the goal."""
    def execute(self, pose, goal, navigation):
        if goal is None:
            return STOP_COMMAND, RouteComplete()
        d_err = distance_to_goal(pose, goal)
        
        # Alignment recovery: if the robot drifted outside position tolerance while aligning,
        # return to TurnToGoal with zero forward speed
        if d_err > navigation.config.position_tolerance_mm:
            phi_err = heading_error(pose, goal)
            omega = K_HEADING * phi_err
            max_turn = navigation.config.turn_rate_rad_s
            omega = max(-max_turn, min(max_turn, omega))
            return MotionCommand(0.0, omega), TurnToGoal()
        # Heading error relative to the required final orientation
        align_err = wrap_angle_rad(goal.heading_rad - pose.heading_rad)
        # Check if alignment is achieved within tolerance
        if abs(align_err) <= navigation.config.heading_tolerance_rad:
            return navigation.advance_goal(pose)
        # Proportional turn in place to align (zero forward speed)
        omega = K_HEADING * align_err
        max_turn = navigation.config.turn_rate_rad_s
        omega = max(-max_turn, min(max_turn, omega))
        return MotionCommand(0.0, omega), self
class RouteComplete:
    """Route is finished; command the robot to stop."""
    def execute(self, pose, goal, navigation):
        return STOP_COMMAND, self
class NavigationController(NavigationControllerBase):
    def __init__(self, config=None):
        super().__init__(config)
        self.goals = ()
        self.goal_index = 0
        self.current_state = RouteComplete()
        self.last_omega = 0.0
    def start(self, goals):
        """Save the route and initialize state to the first waypoint."""
        self.goals = tuple(goals)
        self.goal_index = 0
        self.last_omega = 0.0
        if len(self.goals) == 0:
            self.current_state = RouteComplete()
        else:
            self.current_state = TurnToGoal()
    def set_config(self, config):
        """Update navigation configuration parameters."""
        self.config = config
    def advance_goal(self, pose=None):
        """Advance to the next goal, or transition to RouteComplete if all goals are accepted."""
        self.goal_index += 1
        if self.goal_index < len(self.goals):
            self.current_state = TurnToGoal()
            if pose is not None:
                return self.current_state.execute(pose, self.current_goal(), self)
            return MotionCommand(0.0, 0.0), self.current_state
        else:
            self.current_state = RouteComplete()
            self.last_omega = 0.0
            return STOP_COMMAND, self.current_state
    def current_goal(self):
        """Return the active NavigationGoal or None."""
        if self.goal_index < len(self.goals):
            return self.goals[self.goal_index]
        return None
    def is_complete(self):
        """Return True when every goal has been reached."""
        return isinstance(self.current_state, RouteComplete) or (self.goal_index >= len(self.goals))
    def update(self, pose, dt_s=0.02):
        """Run the active state's execute method and apply the first-order steering filter."""
        if self.is_complete():
            self.last_omega = 0.0
            return STOP_COMMAND
        goal = self.current_goal()
        command, self.current_state = self.current_state.execute(pose, goal, self)
        if self.is_complete():
            self.last_omega = 0.0
            return STOP_COMMAND
        # First-order low-pass filter on steering rate
        T = STEERING_FILTER_TIME_S
        if T > 0.0 and dt_s > 0.0:
            beta = dt_s / (T + dt_s)
            omega_filtered = self.last_omega + beta * (command.turn_rate_rad_s - self.last_omega)
        else:
            omega_filtered = command.turn_rate_rad_s
        self.last_omega = omega_filtered
        return MotionCommand(command.forward_speed_mm_s, omega_filtered)
