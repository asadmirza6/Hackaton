---
title: The Convergence of LLMs and Robotics
sidebar_position: 15
---

Module 4 explores Vision-Language-Action (VLA). You study how large language models can reason about robotic tasks, merge visual observations with dialogue, and keep long-term plans grounded in sensor data.

The lessons cover attention steering so the LLM focuses on the currently visible objects, and you learn how to pair embeddings with multi-modal memory so the robot recalls recent steps.

## Implementation Notes
Wrap LLM responses with verifiers that confirm actions are ROS-capable (e.g., "navigate" -> Nav2 goal). Capture prompts and response scores for auditing when the humanoid makes mistakes.

## Example: Vision-Language Loop
Feed perception embeddings into an LLM prompt that summarizes current goals (“inspect the shelf”). The model emits next actions, you verify them against the latest depth map, and then commit to a ROS action sequence.

<img src="/img/vla-llm-robotics.svg" alt="Animated vision language action loop" height="180" />

### Key takeaways
- Distributed reasoning keeps LLM outputs tied to real-world sensor snapshots.
- Prompt engineering includes safety checks (e.g., “send command only if depth < 2m”).
