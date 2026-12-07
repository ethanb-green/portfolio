/* Portfolio projects — ordered by visual and engineering evidence. */
window.PORTFOLIO_PROJECTS = [
  {
    "id": "headboard-alarm",
    "page": "headboard-alarm.html",
    "title": "Headboard Alarm Robot",
    "summary": "I designed an alarm clock that rolls along a headboard, gets louder when you ignore it, and uses water as a last resort. Press its mouth to turn it off.",
    "image": "assets/media/alarm/cad-01.webp",
    "imageAlt": "Assembled alarm robot resting on its headboard track",
    "descriptor": "Robotics · Mechanical design",
    "imageLabel": "SOLIDWORKS ASSEMBLY",
    "year": "2026",
    "categories": [
      "Mechanical",
      "Systems",
      "Robotics"
    ],
    "video": {
      "src": "assets/media/alarm/motion-01.mp4"
    },
    "number": "01"
  },
  {
    "id": "wearable-obstacle-alert",
    "page": "wearable-obstacle-alert.html",
    "title": "Wearable Obstacle Alert for Stroke Survivors",
    "summary": "Our five-person mechanical engineering team designed a one-handed waist clip to sense obstacles on a stroke survivor’s neglected side and cue them to look with a brief wrist vibration.",
    "image": "assets/media/wearable/figure-19.webp",
    "imageAlt": "Full wearable concept showing the waist sensor detecting an obstacle and the wristband giving a cue",
    "descriptor": "Assistive technology · Embedded sensing",
    "imageLabel": "WEARABLE CONCEPT",
    "year": "2026",
    "categories": [
      "Mechanical",
      "Systems",
      "Robotics"
    ],
    "video": {
      "src": "assets/media/wearable/matrix-demo.mp4"
    },
    "number": "02"
  },
  {
    "id": "frisbee-launcher",
    "number": "03",
    "title": "Motorized Frisbee Launcher",
    "descriptor": "Electromechanical design · Iterative prototyping",
    "year": "2026",
    "categories": [
      "Mechanical",
      "Systems"
    ],
    "featured": true,
    "image": "assets/media/frisbee-final-build.webp",
    "role": "Team Lead · Mechanical Design & Integration",
    "timeline": "March 2026",
    "summary": "Designed and tested a flywheel-based disc launcher using MATLAB motor sizing, a custom KiCad circuit, 3D-printed hardware and high-speed video analysis.",
    "metrics": [
      [
        "30 cm",
        "Flywheel diameter"
      ],
      [
        "1.4 kg",
        "Flywheel mass"
      ],
      [
        "45 sec",
        "Recorded spin-up time"
      ]
    ],
    "challenge": "Design a low-cost electromechanical launcher that gives consistent disc exit velocity, spin, and range while feeding stacked discs reliably. The mechanism needed to meet performance goals within a $200 parts budget.",
    "process": [
      [
        "Compare layouts",
        "Built straight and curved cardboard track prototypes to compare disc contact and feed behavior."
      ],
      [
        "Size the drive system",
        "Derived flywheel inertia, disc exit speed, spin rate, spin-up torque and energy requirements. Used MATLAB to assess motor and flywheel options against launch requirements."
      ],
      [
        "Fabricate and integrate",
        "Built the flywheel and guide track; designed launch circuitry in KiCad and integrated the Arduino, motor driver, power electronics and servo feeder."
      ],
      [
        "Fix a real feeding problem",
        "The injection servo struggled under a stack of discs because the disc shape created greater contact force and friction than expected. I 3D-printed separation blocks for the discs to reduce binding."
      ],
      [
        "Measure and refine",
        "Analyzed slow-motion footage to assess disc launch motion, and iterated the launcher based on prototype testing."
      ]
    ],
    "result": "Built and demonstrated a working flywheel launcher. Slow-motion footage was used during performance evaluation, and design iteration resolved significant disc-feeding friction. The team reported 20 m/s launch velocity, 50-yard range and >99% successful launches; underlying measurement logs have not yet been added here. The final course report documents a 45-second spin-up and earlier hardware issues.",
    "contribution": "Led the four-person project team; developed first-principles flywheel/motor calculations and MATLAB sizing analysis, designed the KiCad circuit, sourced and assembled electronics, and addressed the stacked-disc injection problem with 3D-printed spacers.",
    "tools": [
      "MATLAB",
      "Flywheel & motor sizing",
      "SolidWorks / CAD",
      "KiCad",
      "3D printing",
      "Arduino",
      "High-speed video analysis",
      "Motor drive electronics"
    ],
    "nextSteps": "Add individually measured launch speed, range, and loading reliability once supporting test data are available.",
    "imageAlt": "Annotated photographs of the completed motorized frisbee launcher, flywheel, track and electronics from the final team report",
    "imageLabel": "FROM PROJECT REPORT",
    "gallery": [
      {
        "src": "assets/media/frisbee-final-build.webp",
        "alt": "Fully assembled launch mechanism showing guide bucket, flywheel, motor and servo",
        "caption": "Completed flywheel launcher and servo-based feed (final report, p. 5)"
      },
      {
        "src": "assets/media/frisbee-flywheel-detail.webp",
        "alt": "Flywheel with grip strip and curved track wall in assembled launcher",
        "caption": "Flywheel and curved-wall geometry with adjustable supports (final report, p. 5)"
      },
      {
        "src": "assets/media/frisbee-electronics.webp",
        "alt": "Actual electronics wiring including Arduino, DC motor driver, buck converter, and servo",
        "caption": "Integrated Arduino, motor driver and power electronics (final report, p. 5)"
      },
      {
        "src": "assets/media/frisbee-shaft-mount-cad.webp",
        "alt": "Exploded-view diagram of flywheel and shaft collar coupling",
        "caption": "Shaft coupling and flywheel assembly CAD (final report, p. 5)"
      },
      {
        "src": "assets/media/frisbee-schematic.webp",
        "alt": "Circuit schematic for motor driver and embedded controller",
        "caption": "Electronics and drive circuit concept (final report, p. 2)"
      },
      {
        "src": "assets/media/frisbee-first-prototype.webp",
        "alt": "Cardboard curved-track experiment used to compare launching concepts",
        "caption": "Early cardboard proof-of-concept and curved-track layout (final report, p. 1)"
      }
    ],
    "video": {
      "src": "assets/media/frisbee-launch-demo.mp4",
      "poster": "assets/media/frisbee-final-build.webp",
      "caption": "Recorded demonstration of the finished disc launcher. Reported flight performance was assessed separately using slow-motion footage."
    },
    "documents": [
      {
        "label": "Read the final project report (PDF)",
        "href": "documents/frisbee-launcher-report.pdf"
      },
      {
        "label": "Preliminary motor and flywheel sizing calculations (PDF)",
        "href": "documents/flywheel-torque-calculations.pdf"
      }
    ],
    "sourceNote": "Motor and flywheel derivations come from supplied early sizing notes, which use preliminary assumptions and are not necessarily the final build parameters. Mechanical details from final report. Reported speed, range and launch reliability come from the project description and are not independently verified by the supplied report/video."
  },
  {
    "id": "rocket-project",
    "number": "04",
    "title": "Rocket Controls & Airframe Design",
    "descriptor": "Flight dynamics · Simulation · Fabrication",
    "year": "2024–2025",
    "categories": [
      "Systems",
      "Mechanical"
    ],
    "featured": true,
    "image": "assets/media/rocket-project-cover.webp",
    "role": "Aerospace Engineer · Gaucho Rocket Project",
    "timeline": "August 2024 – June 2025",
    "summary": "Modeled rocket controls, designed and fabricated fin hardware, and produced SolidWorks/GD&T drawings for manufacturing and assembly.",
    "metrics": [
      [
        "±3°",
        "Stability design target"
      ],
      [
        "<1 m/s",
        "Landing-speed target"
      ],
      [
        "PID/TVC",
        "Control modeling"
      ]
    ],
    "challenge": "Support vehicle stability and landing-control design while developing manufacturable aerodynamic components.",
    "process": [
      [
        "Model dynamics",
        "Modeled PID and thrust-vector-control behavior in Simulink and Python to investigate attitude and landing performance."
      ],
      [
        "Develop hardware",
        "Designed rocket fins in CAD and fabricated prototypes through 3D printing."
      ],
      [
        "Document manufacturing requirements",
        "Created and interpreted SolidWorks engineering drawings, including ASME Y14.5 GD&T callouts, to define component tolerances and support fabrication and assembly."
      ],
      [
        "Connect disciplines",
        "Considered how aerodynamic stability and the control approach affected overall rocket behavior."
      ]
    ],
    "result": "Built control models around a ±3° stability target and <1 m/s landing-velocity target; these values describe project goals rather than verified flight-test results.",
    "contribution": "Contributed to PID/thrust-vector-control modeling, designed and fabricated rocket fins, and created and interpreted SolidWorks manufacturing drawings with ASME Y14.5 GD&T.",
    "tools": [
      "SolidWorks",
      "ASME Y14.5 GD&T",
      "Simulink",
      "Python",
      "PID control",
      "3D printing"
    ],
    "nextSteps": "Add simulation plots and fin CAD images to show individual controls and hardware contributions.",
    "imageAlt": "Altaris rocket on its launch rail at a Gaucho Rocket Project launch site, captured from the supplied team video",
    "imageLabel": "GAUCHO ROCKET FOOTAGE",
    "gallery": [
      {
        "src": "assets/media/rocket-launch-poster.webp",
        "alt": "Altaris rocket and launch rail before takeoff",
        "caption": "Altaris rocket on the launch rail before liftoff"
      },
      {
        "src": "assets/media/rocket-onboard-view.webp",
        "alt": "View toward the launch structure recorded by an onboard camera",
        "caption": "Onboard camera view during the launch sequence"
      }
    ],
    "documents": [],
    "video": {
      "src": "assets/media/rocket-launch-demo.mp4",
      "poster": "assets/media/rocket-launch-poster.webp",
      "caption": "Altaris rocket launch footage from the Gaucho Rocket Project; my controls-modeling and fin-design contributions are described below."
    },
    "sourceNote": "Launch video supplied by the user, showing an Altaris rocket with Gaucho Rocket Project branding. This is team footage, not direct evidence of an individual engineering contribution or validation of simulation targets."
  },
  {
    "id": "autonomous-robot",
    "page": "autonomous-robot.html",
    "title": "Autonomous Robot Navigation",
    "descriptor": "Mobile robotics · Navigation & controls",
    "summary": "We programmed a differential-drive XRP robot to follow a waypoint route, estimate its pose from wheel encoders and an overhead camera, and replan around obstacles using ultrasound and A*.",
    "image": "assets/media/autonomous/cover.jpg",
    "imageAlt": "XRP robot on the physical test course",
    "imageLabel": "PHYSICAL RUN",
    "year": "2026",
    "categories": [
      "Robotics",
      "Systems",
      "Software"
    ],
    "video": {
      "src": "assets/media/autonomous/run.mp4"
    },
    "coverVideo": true,
    "number": "05"
  },
  {
    "id": "air-motor",
    "number": "06",
    "title": "Precision-Machined Air Motor",
    "descriptor": "Manufacturing · Machining · Assembly",
    "year": "2025",
    "categories": [
      "Mechanical"
    ],
    "featured": false,
    "image": "assets/media/air-motor-cover.webp",
    "role": "Machine Shop Course Project",
    "timeline": "May 2025",
    "summary": "Machined and assembled a 5,000 RPM air motor using CNC milling and lathe operations, producing and fitting precision metal components.",
    "metrics": [
      [
        "5,000",
        "RPM"
      ],
      [
        "CNC",
        "Milling"
      ],
      [
        "Lathe",
        "Precision turning"
      ]
    ],
    "challenge": "Machine and assemble closely fitting metal components for an air-powered motor, considering part geometry, machining operations, and mechanical fit.",
    "process": [
      [
        "Plan operations",
        "Identified appropriate machining operations for the required geometry and assembly."
      ],
      [
        "Fabricate",
        "Used a CNC mill and lathe to produce metal components, followed by assembly and fitting."
      ],
      [
        "Assemble",
        "Brought manufactured components together into a functioning air-motor assembly."
      ]
    ],
    "result": "Completed fabrication and assembly of a 5,000 RPM air motor as a machine-shop project.",
    "contribution": "Performed manufacturing operations and mechanical assembly.",
    "tools": [
      "CNC milling",
      "Lathe operation",
      "Machining",
      "Mechanical assembly"
    ],
    "nextSteps": "Add machining process photographs, fabrication drawings, and measured motor speed if available.",
    "imageAlt": "Two real photographs of the assembled machined air motor, showing the output shaft, spring, brass component, and aluminum base.",
    "imageLabel": "ACTUAL PROJECT PHOTOS",
    "gallery": [
      {
        "src": "assets/media/air-motor-1.webp",
        "alt": "Front view of machined air motor showing output shaft, spring mechanism, aluminum body, and engraved base",
        "caption": "Front view — output shaft, spring mechanism, and machined base"
      },
      {
        "src": "assets/media/air-motor-2.webp",
        "alt": "Rear of assembled air motor with brass housing, air connector, and circular base",
        "caption": "Rear view — brass housing and engraved mounting base"
      },
      {
        "src": "assets/media/air-motor-3.webp",
        "alt": "Side view of assembled air motor showing brass housing, air fitting, metal body, and spring",
        "caption": "Side profile — brass housing, air fitting, and spring assembly"
      },
      {
        "src": "assets/media/air-motor-4.webp",
        "alt": "Opposite side view of air motor showing metal rotor, brass component, spring, and base",
        "caption": "Opposite profile — machined rotor, spring, and mounting base"
      }
    ],
    "documents": []
  },
  {
    "id": "atom-iq",
    "number": "07",
    "title": "ATOM-IQ Modular Lab Infrastructure",
    "descriptor": "Structural CAD · Research infrastructure",
    "year": "2026",
    "categories": [
      "Mechanical",
      "Systems",
      "Robotics"
    ],
    "featured": false,
    "image": "assets/media/atom-iq-overhead-assembly.webp",
    "role": "Undergraduate Research Assistant",
    "timeline": "January – May 2026",
    "summary": "Designed modular 80/20 aluminum-extrusion hardware for an autonomous materials-testing laboratory, including a supported overhead-storage assembly.",
    "metrics": [
      [
        "80/20",
        "Aluminum extrusion"
      ],
      [
        "CAD",
        "Assembly model"
      ],
      [
        "60+",
        "Undergraduate coordination"
      ]
    ],
    "challenge": "Create adaptable modular structural infrastructure that provides mechanical support and accommodates equipment integration across a multidisciplinary research laboratory.",
    "process": [
      [
        "Establish interfaces",
        "Gathered mounting and physical-layout requirements across laboratory experiments and participating groups."
      ],
      [
        "Design the assembly",
        "Modeled a modular overhead-storage frame in SolidWorks using 80/20 extrusion components and foot assemblies."
      ],
      [
        "Coordinate integration",
        "Contributed to coordination across a large undergraduate team developing laboratory infrastructure."
      ]
    ],
    "result": "Created the supplied overhead-storage assembly CAD and contributed to a broader infrastructure effort that involved more than $40,000 of 80/20 components. This is one assembly, not a representation of the entire laboratory.",
    "contribution": "Designed mechanical support assemblies and coordinated implementation needs as an undergraduate research assistant.",
    "tools": [
      "SolidWorks",
      "80/20 extrusions",
      "Mechanical assembly",
      "Interface coordination"
    ],
    "nextSteps": "Add a close-up of the mates, fasteners, structural constraints, and an approved photograph of the installed assembly.",
    "imageAlt": "SolidWorks preview of aluminum extrusion overhead storage assembly supported by four legs",
    "imageLabel": "ACTUAL ASSEMBLY CAD",
    "gallery": [
      {
        "src": "assets/media/atom-iq-overhead-assembly.webp",
        "alt": "Isometric rendering of the user-provided 80/20 overhead-storage assembly",
        "caption": "Actual SolidWorks assembly preview from the supplied CAD archive"
      }
    ],
    "documents": [],
    "sourceNote": "The supplied archive includes native SolidWorks assembly and part files. The website displays the preview image only, not the editable CAD or other lab files. Confirm research-group permission before publicly posting this image."
  },
  {
    "id": "lug-wrench-fea",
    "title": "Lug Wrench: FEA & Redesign",
    "descriptor": "Structural analysis · SolidWorks Simulation",
    "year": "2026",
    "categories": [
      "Analysis",
      "Mechanical"
    ],
    "featured": false,
    "image": "assets/media/lug-wrench-original-stress.webp",
    "imageAlt": "Von Mises stress contour from original lug-wrench model showing concentration at bend",
    "imageLabel": "SOLIDWORKS FEA RESULT",
    "role": "Finite Element Analysis Course Project",
    "timeline": "2026",
    "summary": "Modeled realistic wrench loading, refined the mesh around the critical bend, and redesigned the handle to lower calculated stress below material yield.",
    "metrics": [
      [
        "7",
        "Mesh study iterations"
      ],
      [
        ">99%",
        "Mesh elements with aspect ratio <3"
      ],
      [
        "Redesign",
        "Stress below yield"
      ]
    ],
    "challenge": "Evaluate whether a bent lug wrench can withstand high user-applied loads without yielding and determine the most effective geometric improvement.",
    "process": [
      [
        "Model loading",
        "Built a SolidWorks model using commercial wrench dimensions, AISI 1045 material, distributed force near the handle end, and socket-face restraints."
      ],
      [
        "Check mesh quality",
        "Ran a seven-iteration mesh study, refining elements around the bend where stresses concentrated. The report documented >99% of elements with aspect ratio <3."
      ],
      [
        "Redesign and retest",
        "Increased the handle diameter by a few millimeters and repeated the analysis using the same load and restraints."
      ]
    ],
    "result": "The baseline simulation exceeded the selected material yield threshold at the wrench bend and head interface. The redesigned model reduced reported peak stress below yield under the same modeled load.",
    "contribution": "Developed the model and simulation workflow as part of a course analysis, including refinement, interpretation, and documentation.",
    "tools": [
      "SolidWorks Simulation",
      "Static FEA",
      "Mesh convergence",
      "Von Mises stress",
      "Design iteration"
    ],
    "gallery": [
      {
        "src": "assets/media/lug-wrench-original-stress.webp",
        "alt": "Original lug wrench stress simulation showing concentration at the bend",
        "caption": "Original design: stress concentration at the bend (report, p. 6)"
      },
      {
        "src": "assets/media/lug-wrench-revised-stress.webp",
        "alt": "Revised lug wrench von Mises stress simulation showing reduced stress values",
        "caption": "Updated handle diameter: lower peak stress (report, p. 7)"
      },
      {
        "src": "assets/media/lug-wrench-convergence.webp",
        "alt": "Maximum stress versus mesh refinement iteration graph",
        "caption": "Seven-iteration mesh refinement study (report, p. 3)"
      },
      {
        "src": "assets/media/lug-wrench-mesh-control.webp",
        "alt": "SolidWorks selected mesh-control region at wrench bend",
        "caption": "Local mesh control at the critical bend (report, p. 4)"
      }
    ],
    "documents": [
      {
        "label": "Read the FEA report (PDF)",
        "href": "documents/lug-wrench-fea-report.pdf"
      }
    ],
    "sourceNote": "Results are from SolidWorks simulations and are conditional on the modeled load, restraints, and material—not physical failure tests.",
    "nextSteps": "Add a hand-calculated bending-stress sanity check and clarify nominal applied load in a visual.",
    "number": "08"
  },
  {
    "id": "jumper-robot",
    "title": "Single-Use Jumping Robot",
    "descriptor": "Mechanical design · Rapid iteration",
    "year": "2026",
    "categories": [
      "Mechanical",
      "Systems",
      "Robotics"
    ],
    "featured": false,
    "image": "assets/media/jumper-device-cover.webp",
    "imageAlt": "Full jumping-robot prototype with elastic bands, lightweight frame, and trigger mechanism, cropped from the original demonstration video",
    "imageLabel": "ACTUAL DEMONSTRATION",
    "role": "Robotics Mini Project · Prototype & Test",
    "timeline": "2026",
    "summary": "Built and demonstrated a compact jumping robot with a stored-energy launch mechanism and an improvised single-use release.",
    "metrics": [
      [
        "17 in",
        "Reported jump height"
      ],
      [
        "01",
        "Single-use release"
      ],
      [
        "Video",
        "Recorded test"
      ]
    ],
    "challenge": "Produce a vertical jump with a small, lightweight mechanical system while developing a release mechanism that triggers the stored energy reliably.",
    "process": [
      [
        "Build the structure",
        "Constructed a lightweight prototype using simple structural elements, elastic energy storage, and a release mechanism."
      ],
      [
        "Resolve the trigger",
        "The original latch was not strong or reliable enough. Switched to a sacrificial breakable-stick release for a controlled one-time actuation."
      ],
      [
        "Demonstrate",
        "Recorded a classroom test with a tape-measure height reference beside the robot."
      ]
    ],
    "result": "The prototype successfully jumped in the recorded demonstration. A height of 17 inches was previously reported for the project; that figure is not independently confirmed from the video frames alone.",
    "contribution": "Mini project involving physical prototyping and creative troubleshooting of a failed release mechanism.",
    "tools": [
      "Rapid prototyping",
      "Mechanical mechanisms",
      "Energy storage",
      "Experimental testing"
    ],
    "video": {
      "src": "assets/media/robot-jumper-demo.mp4",
      "poster": "assets/media/jumper-device-cover.webp",
      "caption": "Original classroom jumping-robot demonstration, with tape measure for scale."
    },
    "gallery": [
      {
        "src": "assets/media/jumper-device-cover.webp",
        "alt": "Full jumping robot with wooden-stick frame, elastic bands, and central assembly",
        "caption": "Completed prototype — close-up from the original demonstration"
      },
      {
        "src": "assets/media/jumper-release-prep.webp",
        "alt": "Hands preparing the jumping robot release mechanism before its demonstration",
        "caption": "Preparing the prototype for the jump"
      },
      {
        "src": "assets/media/jumper-in-flight.webp",
        "alt": "Jumping robot airborne beside a measuring tape during the recorded test",
        "caption": "Robot in flight, captured from the demonstration video"
      }
    ],
    "documents": [],
    "sourceNote": "The demonstration video is provided; the reported 17-inch result and breakable-stick trigger are from the earlier project description.",
    "nextSteps": "Add a release-mechanism CAD view, energy calculation, or close-up photo if available.",
    "number": "09"
  },
  {
    "id": "bed-frame-fea",
    "title": "Bed Frame: Mass Optimization",
    "descriptor": "Structural optimization · Fusion 360",
    "year": "2026",
    "categories": [
      "Analysis",
      "Mechanical"
    ],
    "featured": false,
    "image": "assets/media/bed-frame-before-after.webp",
    "imageAlt": "Comparison between initial welded metal bed frame and shape-optimized design with material removed from cross members",
    "imageLabel": "ACTUAL OPTIMIZATION RESULT",
    "role": "Finite Element Analysis Course Project",
    "timeline": "2026",
    "summary": "Reduced simulated mass of a welded steel bed-frame model by 25% while keeping calculated stress below yield under the selected loading conditions.",
    "metrics": [
      [
        "25%",
        "Model mass reduction"
      ],
      [
        "143 → 306 psi",
        "Initial → final peak stress"
      ],
      [
        "300 lb",
        "Full-frame design load"
      ]
    ],
    "challenge": "Remove unnecessary structural mass while retaining acceptable strength and stiffness under a representative mattress-and-occupant loading scenario.",
    "process": [
      [
        "Construct the study",
        "Modeled a quarter of the welded frame with ASTM A36 steel and represented a 300 lb total distributed design load using symmetry and appropriate supports."
      ],
      [
        "Diagnose the first optimization",
        "An unconstrained shape-optimization run removed leg structures that needed to remain functional. Updated the preserved-geometry regions around supports."
      ],
      [
        "Iterate and compare",
        "Explored 90% and 75% retained-mass thresholds and compared the initial and optimized von Mises stress distributions."
      ]
    ],
    "result": "The final modeled design retained 75% of its original mass. Reported maximum von Mises stress rose from 143 psi to 306 psi while staying below the A36 yield criterion used in the study. These are simulation findings, not a fabricated prototype test.",
    "contribution": "Built and evaluated the structural analysis/optimization study with geometry preservation, load assumptions, and comparison of outcomes.",
    "tools": [
      "Fusion 360",
      "Shape optimization",
      "Structural FEA",
      "Load modeling",
      "A36 steel"
    ],
    "gallery": [
      {
        "src": "assets/media/bed-frame-before-after.webp",
        "alt": "Unmodified and mass-optimized bed frame CAD geometry shown side by side",
        "caption": "Initial design and 25%-lighter optimized geometry (report, p. 6)"
      },
      {
        "src": "assets/media/bed-frame-optimization.webp",
        "alt": "Two shape optimization runs showing 90% and 75% mass targets",
        "caption": "Optimizations explored at 90% and 75% remaining mass (report, p. 5)"
      },
      {
        "src": "assets/media/bed-frame-original-stress.webp",
        "alt": "Initial bed frame von Mises stress distribution",
        "caption": "Original modeled stress distribution (report, p. 4)"
      },
      {
        "src": "assets/media/bed-frame-final-stress.webp",
        "alt": "Optimized bed frame von Mises stress distribution",
        "caption": "Final modeled stress distribution (report, p. 6)"
      }
    ],
    "documents": [
      {
        "label": "Read the FEA report (PDF)",
        "href": "documents/bed-frame-fea-report.pdf"
      }
    ],
    "sourceNote": "The report uses a quarter-model and a 300 lb full-frame design load. The 25% reduction and stress figures come from Fusion 360 simulation.",
    "nextSteps": "Add a succinct material-mass comparison table and an analytical check for a critical beam.",
    "number": "10"
  },
  {
    "id": "business-automation",
    "number": "11",
    "title": "Enterprise AI & Workflow Automation",
    "descriptor": "Systems integration · Software automation",
    "year": "2026",
    "categories": [
      "Software",
      "Systems"
    ],
    "featured": false,
    "image": "assets/automation.svg",
    "role": "Business Automation & AI Solutions Intern · Farm Credit East",
    "timeline": "June – October 2026",
    "summary": "I built 20+ AI agents and 10+ automated workflows at Farm Credit East. My largest rollout was an HR assistant that helped 500+ employees find answers across 40,000+ documents.",
    "metrics": [
      [
        "500+",
        "Employees using the HR assistant"
      ],
      [
        "25%",
        "Reduction in HR response time"
      ],
      [
        "3,300+ hr",
        "Estimated annual capacity across the tools"
      ]
    ],
    "challenge": "An employee could ask HR a short question that took much longer to answer. Someone still had to find the relevant material in SharePoint and interpret it. Other departments had smaller, frequent tasks that also consumed time. I worked with staff to identify which steps an agent could handle and which decisions needed a person.",
    "process": [
      [
        "Build around the question employees actually ask",
        "For the HR assistant, I integrated more than 40,000 documents using SharePoint, Copilot Studio, and Azure. Employees could ask a question in their own words. With more than 500 employees using the assistant, HR response time dropped by 25%."
      ],
      [
        "Find the smaller tasks worth automating",
        "I used Power Automate for recurring workflow steps and Copilot Studio where employees needed to ask questions. On one call-support tool, saving five to ten minutes per call mattered more to the team than the number of features I added. Other tools supported groups of roughly twenty users."
      ],
      [
        "Investigate where answers break down",
        "I reviewed employee feedback alongside agent data, tested the questions that produced inconsistent answers, and checked the responses again after making changes. This gave me specific failure cases to test as the tools evolved."
      ],
      [
        "Hand the systems over",
        "I documented the agents and flows for the people maintaining them after my internship. The handover covered how the pieces fit together and what I had learned from testing them with staff."
      ]
    ],
    "result": "Across the internship, I built more than 20 agents and 10 workflows. The estimated annual capacity across that work was 3,300+ employee-hours. The HR assistant’s 25% reduction in response time was a separate measure for that deployment.",
    "contribution": "I worked directly with staff across departments, translated their day-to-day tasks into requirements, built the agents and flows, and used feedback from deployed tools to prioritize fixes.",
    "tools": [
      "Microsoft Copilot Studio",
      "Power Automate",
      "SharePoint",
      "Azure",
      "Microsoft Power Platform"
    ],
    "nextSteps": "Before posting screenshots or architecture details, verify that all material is approved for public sharing by your employer.",
    "imageAlt": "Illustrative graphic representing the project; a verified project photograph has not yet been supplied.",
    "imageLabel": "ILLUSTRATIVE GRAPHIC",
    "gallery": [],
    "documents": []
  }
];
