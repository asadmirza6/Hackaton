// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  tutorialSidebar: [
    'intro',
    'quarter-overview',
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System (ROS 2)',
      items: [
        'module-1/middleware-for-robot-control',
        'module-1/ros2-nodes-topics-services',
        'module-1/python-agents-to-ros-controllers',
        'module-1/urdf-for-humanoids',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'module-2/environment-building-gazebo-unity',
        'module-2/physics-gravity-collisions',
        'module-2/high-fidelity-rendering',
        'module-2/simulating-sensors',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        'module-3/advanced-perception-training',
        'module-3/nvidia-isaac-sim',
        'module-3/isaac-ros-vslam',
        'module-3/nav2-path-planning',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'module-4/vla-llm-robotics',
        'module-4/voice-to-action-openai-whisper',
        'module-4/cognitive-planning-with-llms',
        'module-4/capstone-autonomous-humanoid',
      ],
    },
  ],
};

export default sidebars;
