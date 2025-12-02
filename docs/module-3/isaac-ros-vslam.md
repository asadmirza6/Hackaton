---
title: Isaac ROS VSLAM and Navigation
sidebar_position: 13
---

This lesson dives into Isaac ROS for hardware-accelerated visual SLAM and navigation. Students connect cameras, IMUs, and ROS 2 nodes that let the humanoid map its surroundings while tracking pose.

We break down how hardware abstraction layers deliver tensor fusion while keeping CPU usage in check. The module also includes debugging workflows for detectors, verifying that stereo matches stay within the latency budget for real-time mapping.

## Implementation Notes
Log the pose graph residuals and cross-check them against IMU preintegration. Use Isaac ROS diagnostics to know when to trigger global localization routines to prevent drift.

## Example: Pose Graph Recovery
Launch Isaac ROS with a stereo camera and IMU. As the robot explores, inspect the pose graph so you can identify and correct drift before it accumulates past a few meters.

<img src="/img/isaac-ros-vslam.svg" alt="Animated pose graph being built" height="180" />

### Key takeaways
- Hardware acceleration keeps SLAM updates within real-time constraints.
- Monitoring pose graph growth hints when to re-localize or re-plan.
