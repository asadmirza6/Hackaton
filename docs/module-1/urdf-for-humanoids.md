---
title: Understanding URDF for Humanoids
sidebar_position: 6
---

The Unified Robot Description Format (URDF) encodes humanoid kinematics, joint limits, and collision shapes. This lesson walks through how to describe limbs, sensors, and actuators so simulators and real robots share an identical blueprint.

We cover how collision geometries, inertial specs, and joint damping interact with plugins like `gazebo_ros_control`. A debugging lab uses `urdf_to_graphiz` to render the link tree and helps you catch mismatched inertias before the humanoid ever steps into Gazebo.

## Implementation Notes
Maintain additive macros for symmetric limbs so you avoid copy-pasting XML. Version your URDF to record sensor placements (IMU, cameras) and remember to accompany them with equivalent `robot_state_publisher` transforms.

## Example: Humanoid Skeleton in URDF
Define the pelvis, hip, thigh, shin, and foot links, then assign `joint` elements with effort/velocity limits to keep the gait stable. Add sensor links for IMUs and define their visual/collision meshes to match the real hardware.

<img src="/img/urdf-for-humanoids.svg" alt="Animated rendering of a URDF skeleton" height="180" />

### Key takeaways
- Accurate URDFs align Gazebo, Unity, and release-weight hardware so behaviors translate across simulators.
- Visualizing joints, origins, and axes early prevents surprises when you start running controllers.
