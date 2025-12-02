---
title: Middleware for Robot Control
sidebar_position: 3
---

Module 1 begins with middleware, the “nervous system” that connects perception to action. This lesson lays out how ROS 2 and its communication patterns orchestrate humanoid behaviors, so you can reason about publishers, subscribers, and lifecycle management before wiring up motion planners.

Beyond just splicing together nodes, you study how QoS policies, executor models, and lifecycle transitions ensure that perception threads never drown out command channels. That way the humanoid can keep balance while also streaming telemetry to dashboards.

## Implementation Notes
Compare multi-threaded executors with single-threaded ones to see how callbacks can be prioritized for safety. Track system health through diagnosis topics and orchestrate lifecycle transitions so walking, sensing, and high-level reasoning modules can be rebooted without taking down the whole robot.

## Example: Router for Humanoid Gestures
Imagine a ROS 2 orchestration node that fans out sensor data to the posture planner and the motor controller. The frame rate, qos histories, and node lifecycle decide if the humanoid responds instantly or waits for stabilization.

<img src="/img/middleware-for-robot-control.svg" alt="Animated signal flow representing middleware activity" height="180" />

### Key takeaways
- Middleware links cognition to locomotion via ROS 2 nodes and graph-wide QoS policies.
- Lifecycle nodes help you gracefully start/stop key subsystems without dropping motion safety guarantees.
