---
title: Cognitive Planning with LLMs
sidebar_position: 17
---

LLMs translate user intent into action sequences. This lesson walks through prompting strategies that take commands like “Clean the room” and emit ordered ROS 2 routines with guardrails for safety and verification.

We dive into few-shot prompting that includes examples of safe paths, and we show instrumentation to watch LLM confidence scores across repeated runs. The lesson also covers fallback policies when the model outputs forbidden actions.

## Implementation Notes
Wrap every plan with a verification stage that checks predicted actions against capability graphs. Log the plan with timestamps so you can replay reasoning when debugging.

## Example: LLM Planner for Cleaning
Prompt an LLM with the latest map, inventory of objects, and robot state. Ask it to output discrete steps (“navigate to chair”, “lift bin”). Validate each step against Nav2 and ROS 2 action servers before execution.

<img src="/img/cognitive-planning-with-llms.svg" alt="Animated planning loop with LLM" height="180" />

### Key takeaways
- Guardrails ensure LLM plans stay within verified ROS capabilities.
- Logging both prompts and responses aids debugging when plans go sideways.
