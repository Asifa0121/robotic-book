// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars = {
  textbookSidebar: [
    {
      type: 'category',
      label: 'Module 1 — ROS 2 (Robotic Nervous System)',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'ROS2 Fundamentals',
          items: ['module-1-ros2/fundamentals/index'],
        },
        {
          type: 'category',
          label: 'URDF for Humanoids',
          items: ['module-1-ros2/urdf/index'],
        },
        {
          type: 'category',
          label: 'Python Agents controlling ROS',
          items: ['module-1-ros2/python-agents/index'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 2 — Digital Twin (Gazebo & Unity)',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Gazebo Physics Simulation',
          items: ['module-2-digital-twin/gazebo/index'],
        },
        {
          type: 'category',
          label: 'Unity High-Fidelity Environments',
          items: ['module-2-digital-twin/unity/index'],
        },
        {
          type: 'category',
          label: 'Digital Twin Workflow',
          items: ['module-2-digital-twin/simulation-workflow/index'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 3 — NVIDIA Isaac Platform',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Isaac Sim',
          items: ['module-3-isaac/isaac-sim/index'],
        },
        {
          type: 'category',
          label: 'Isaac ROS (Perception & Navigation)',
          items: ['module-3-isaac/isaac-ros/index'],
        },
        {
          type: 'category',
          label: 'Nav2 & Bipedal Path Planning',
          items: ['module-3-isaac/nav2-bipedal/index'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 4 — Vision-Language-Action + Humanoid Robotics',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Voice-to-Action with Whisper',
          items: ['module-4-vla/voice-action/index'],
        },
        {
          type: 'category',
          label: 'Cognitive Planning with LLMs',
          items: ['module-4-vla/cognitive-planning/index'],
        },
        {
          type: 'category',
          label: 'Final Capstone: Autonomous Humanoid',
          items: ['module-4-vla/capstone/index'],
        },
      ],
    },
  ],
};

module.exports = sidebars;