---
title: Voice-to-Action with OpenAI Whisper
sidebar_position: 16
---

You use OpenAI Whisper to turn voice commands into actionable strings. This lesson shows how to capture audio, stream it to Whisper, and trigger ROS 2 actions so the humanoid reacts as soon as a person speaks.

A ranger of noise profiles teaches you how to drop out-of-band audio and keep transcripts accurate in crowded environments. You also experiment with local caching so Whisper can still process commands when the network is thin.

## Implementation Notes
Add confidence thresholds before sending directives to the robot. Store the raw audio alongside transcripts for post-mortem debugging when the humanoid misinterprets a tone.

## Example: Voice-Controlled Clean Task
Record a “Clean the room” command, send it to Whisper, then have the post-processor tag verbs and objects. Translate that into a ROS 2 goal and queue actions to approach, grip, and stow the identified items.

<img src="/img/voice-to-action-openai-whisper.svg" alt="Animated mic-to-robot command" height="180" />

### Key takeaways
- Whisper outputs need filtering before touching motion planners, so add intent validation layers.
- Streaming audio with timestamps keeps commands aligned with sensor snapshots for replay/debugging.
