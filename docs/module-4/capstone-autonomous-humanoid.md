---
title: "Capstone Project: Autonomous Humanoid"
sidebar_position: 18
---

In the capstone, a simulated humanoid ingests a voice command, plans a path, navigates obstacles, identifies an object with computer vision, and manipulates it. You combine every skill from prior modules into a single responsive workflow.

You also record telemetry streams from each subsystem so you can replay a full run and pinpoint which layer (Whisper, LLM, Nav2, Isaac) introduced a failure. Cross-module dashboards help you track mission success metrics.

## Implementation Notes
Define a mission controller that sequences the Humanoid’s subsystems, injecting retries when percepts are uncertain. Wrap the action servers with monitoring so you can cancel everything if, for example, the object is dropped.

## Example: Full Autonomous Sequence
Start with Whisper transcribing “Bring the green cup”, feed the result into the LLM planner, then confirm that Nav2, Isaac ROS, and the manipulator action server all agree before the humanoid lifts the cup and carries it across the test room.

<img src="/img/capstone-autonomous-humanoid.svg" alt="Animated humanoid completing capstone mission" height="180" />

### Key takeaways
- Integration tests cover voice, perception, navigation, and manipulation in a single trial.
- Data from every subsystem feeds back into a dashboard so you can replay and refine failures.
