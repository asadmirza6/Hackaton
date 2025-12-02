---
title: Python Agents to ROS Controllers
sidebar_position: 5
---

In this lesson you bridge autonomous Python agents with ROS controllers using `rclpy`. You create scripts that spin up ROS nodes, publish high-frequency commands, and subscribe to feedback so higher-level planners can steer Gazebo-backed humanoids without dropping real-time guarantees.

We also compare asynchronous patterns (`rclpy.executors.MultiThreadedExecutor`, `ReentrantCallbackGroup`) and event-driven loops to keep sensing, planning, and control bounded by the same 50 ms servo window. Exercises cover unit testing these bridges with `launch_testing` so you can verify them before deployment.

## Implementation Notes
Keep parameter descriptors updated so downstream planners understand expected ranges, and use Python dataclasses to share strongly typed messages throughout your `rclpy` package. Add watchdog timers to prevent runaway loops from starving safety threads.

## Example: Python Reflex Loop
Write an `rclpy` node that reads IMU quaternions, runs a policy to stabilize the torso, and publishes joint torque commands. Embed logging to ensure the control loop stays within 50 ms and falls back to a safety halt if the planner stops sending updates.

<img src="/img/python-agents-to-ros-controllers.svg" alt="Animated reflection of agent-controller feedback" height="180" />

### Key takeaways
- Python agents can orchestrate planners, perception, and motor commands from a single async loop.
- `rclpy` makes it easy to tap into ROS 2 QoS and transform data between Python's native types and realtime buffers.
