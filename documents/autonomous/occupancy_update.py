# Classify floor cells from an ultrasound range estimate.

from occupancy_map import FREE, OCCUPIED, UNKNOWN
CLEAR_PASSES = 3

def update_occupancy(grid, crossed_cells, hit_cell):
    # Update grid (the persistent MeasuredMap) from one range estimate.
    # crossed_cells contains the cell addresses the beam passed through, nearest
    # first. It can be empty. hit_cell is the estimated surface cell, or None.
    # Modify classifications and crossing counts in place. Return None.

    # For each crossed cell, use grid.state(cell) to read its classification.
    # A first crossing can mark an UNKNOWN cell FREE with grid.set_state.
    # For an OCCUPIED cell, use the count returned by grid.count_clear_pass(cell)
    # and the threshold CLEAR_PASSES. An already FREE cell needs no change.
    for cell in crossed_cells:
        previous = grid.state(cell)
        if previous == UNKNOWN:
            grid.set_state(cell, FREE)
        elif previous == OCCUPIED:
            if grid.count_clear_pass(cell) >= CLEAR_PASSES:
                grid.set_state(cell, FREE)

    if hit_cell is not None:
        grid.record_hit(hit_cell)

        
    # If hit_cell is present, grid.record_hit(hit_cell) marks it OCCUPIED
    # and restarts its crossing count, even if crossed_cells is empty.
    pass
