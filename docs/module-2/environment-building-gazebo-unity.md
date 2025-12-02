---
title: Environment Building in Gazebo & Unity
sidebar_position: 7
---

This lesson shows how to compose physics-ready environments in Gazebo and polish them with Unity. You model floors, walls, and obstacles, then sync those spaces with simulated sensors so every trial run feels like a real lab.

We highlight how to proxy lighting, textures, and floor friction across simulators so the humanoid experiences the same space whether the test is in Gazebo or Unity. Scene versioning captures asset sets so your QA team can replay a scenario months later.

## Implementation Notes
Script environment spawning to include randomized furniture, spawn zones, and sensor waypoints. Use shared COLLADA exports to keep meshes consistent and log the scene fingerprints for data reproducibility.

## Example: Cross-Simulator Room Setup
Build the same room geometry once for Gazebo and again for Unity. Use URDF meshes shared via COLLADA exports, then validate that LiDAR rays in Gazebo match the insights Unity captures during the HRI demos.

<img src="/img/environment-building-gazebo-unity.svg" alt="Animated blueprint for Gazebo and Unity rooms" height="180" />

### Key takeaways
- Reusing geometry across Gazebo and Unity keeps simulation fidelity high without duplicated effort.
- Scenes should include lighting, material, and collision tweaks so sensors behave consistently.
