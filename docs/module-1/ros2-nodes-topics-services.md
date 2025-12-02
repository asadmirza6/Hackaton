---
title: ROS 2 Nodes, Topics, and Services
sidebar_position: 4
---

This lesson drills into ROS 2’s core abstractions. You explore node anatomy, how topics stream data between components, and how services expose request/response APIs so copilots and actuators can stay synchronized. Hands-on demos show how these graphs power humanoid joint control and sensor feeds.

We compare how publishers and subscribers behave under bursty sensor data versus steady-state control commands. A guided debugging lab shows you how to introspect hidden nodes using `ros2 node info` and how to annotate logs so you can replay what the humanoid sensed during a stumble.

## Implementation Notes
Map topics to hardware groups and give them semantic names (e.g., `/nav/odom` vs `/localization/pose`). Use conditionally triggered services for calibration routines so they do not fire while the robot is mid-walk.

## Example: Topic Mesh Wiring
Connect a LIDAR publisher to a perception node and create a service that pauses the gait planner when obstacle data is stale. Visualize the resulting topic mesh to confirm there are no hidden loops.

<img src="/img/ros2-nodes-topics-services.svg" alt="Animated view of ROS 2 topic graph" height="180" />

### Key takeaways
- Topics carry high-frequency telemetry while services gate discrete commands between modules.
- Strong naming conventions and lifecycle hooks keep ROS 2 node graphs debuggable as complexity grows.
