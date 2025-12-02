---
title: NVIDIA Isaac Sim
sidebar_position: 12
---

Isaac Sim handles photorealistic worlds and synthetic data generation. This lesson demonstrates how to create datasets for humanoid vision, spawn randomized scenes, and export labels for downstream training.

You also master the USD pipeline, hooking metadata, serialization, and Python extensions to spawn new actors dynamically. The lesson highlights how to control compute budgets so datasets remain performant even when generating thousands of frames.

## Implementation Notes
Use Isaac’s Stage scripting to deploy camera rigs, randomize object colors, and record camera intrinsics with each dataset entry. Tag each file with scenario IDs so you can filter experiments by lighting, clutter, or agent posture.

## Example: Randomized Scene Runner
Script an Isaac Sim job that randomizes lighting, object placement, and humanoid poses every 5 seconds. Export the resulting RGB/depth pairs along with segmentation masks for training a grasp network.

<img src="/img/nvidia-isaac-sim.svg" alt="Animated Isaac Sim scene generation" height="180" />

### Key takeaways
- Procedural scene generation yields thousands of unique views with minimal manual effort.
- Export metadata (bboxes, normals) directly so downstream pipelines stay efficient.
