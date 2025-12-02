---
title: Simulating LiDAR, Depth Cameras, and IMUs
sidebar_position: 10
---

This lesson covers sensor emulation inside Gazebo. You learn to tune LiDAR beams, depth-camera noise, and IMU drift so the humanoid receives realistic data streams for perception stacks.

We explore sensor fusion by aligning timestamps and calibrations across depth, IMU, and camera topics. Include introspection tooling that tracks dropped packets and ensures each sensor can keep up with the desired control rate.

## Implementation Notes
Use Gazebo's Sensor SDK to clamp noise profiles, then log both raw and filtered streams. Compare ray tracing in release vs debug modes to confirm that your models still behave when load increases.

## Example: Sensor Smoke Test
Spin up a Gazebo deployment where a LiDAR publishes 360° sweeps, a depth camera renders in sync with lighting changes, and IMU bias is scheduled to drift after 65 seconds—just as a real robot would experience thermal drift.

<img src="/img/simulating-sensors.svg" alt="Animated sensors broadcasting to a perception stack" height="180" />

### Key takeaways
- Keep sensor timestamps aligned to avoid perf spikes in perception filters.
- Profiling drift/noise helps you schedule periodic recalibrations in production.
