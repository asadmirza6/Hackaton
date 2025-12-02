---
title: Simulating Physics, Gravity, and Collisions
sidebar_position: 8
---

You configure Gazebo’s physics engine, tweak gravity, and test contact responses. The lesson highlights how accurate physics lets humanoid gaits interact reliably with stairs, ramps, and dynamic objects during the capstone runs.

Beyond tuning gravity you learn how solver iteration counts, friction coefficients, and contact surface materials alter motion. Compare rigid-body solvers (ODE vs DART) to understand how stability differs when the humanoid pushes against compliant objects.

## Implementation Notes
Record contact wrench histories and inspect `ros2 topic echo /gazebo/contacts`. If you detect bouncing during staircases, lower the `max_step_size` and increase smoothing so the humanoid stays planted.

## Example: Staircase Trial
Launch Gazebo with a staircase map, simulate the humanoid walking at various gravity values, and plot footstep heights alongside contact forces to confirm no unwanted slippage occurs.

<img src="/img/physics-gravity-collisions.svg" alt="Animated gravity wells and contact response" height="180" />

### Key takeaways
- Tuning solver iterations, friction, and sanding parameters keeps humanoids grounded.
- Recording contact forces reveals whether your motion planner is overstepping safe thresholds.
