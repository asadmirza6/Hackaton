import textwrap
from pathlib import Path

lessons = [
    ('module-1/middleware-for-robot-control', 'Middleware Flow', '#fcd34d', '#38bdf8'),
    ('module-1/ros2-nodes-topics-services', 'Topic Mesh', '#8b5cf6', '#ec4899'),
    ('module-1/python-agents-to-ros-controllers', 'Agent Loop', '#34d399', '#3b82f6'),
    ('module-1/urdf-for-humanoids', 'URDF Skeleton', '#f97316', '#60a5fa'),
    ('module-2/environment-building-gazebo-unity', 'Digital Room', '#0ea5e9', '#a855f7'),
    ('module-2/physics-gravity-collisions', 'Physics Tuning', '#f87171', '#fb7185'),
    ('module-2/high-fidelity-rendering', 'Unity Lighting', '#a78bfa', '#f472b6'),
    ('module-2/simulating-sensors', 'Sensor Streams', '#facc15', '#16a34a'),
    ('module-3/advanced-perception-training', 'Isaac Dataset', '#10b981', '#14b8a6'),
    ('module-3/nvidia-isaac-sim', 'Scene Randomizer', '#6366f1', '#f43f5e'),
    ('module-3/isaac-ros-vslam', 'Pose Graph', '#0ea5e9', '#818cf8'),
    ('module-3/nav2-path-planning', 'Path Planner', '#eab308', '#38bdf8'),
    ('module-4/vla-llm-robotics', 'Vision-Language Loop', '#fb7185', '#a855f7'),
    ('module-4/voice-to-action-openai-whisper', 'Voice Glyph', '#8b5cf6', '#22d3ee'),
    ('module-4/cognitive-planning-with-llms', 'LLM Planner', '#4ade80', '#0ea5e9'),
    ('module-4/capstone-autonomous-humanoid', 'Autonomous Mission', '#f97316', '#14b8a6'),
]
for path, label, color1, color2 in lessons:
    svg = textwrap.dedent(f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="260" height="160" viewBox="0 0 260 160">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="{color1}"/>
          <stop offset="100%" stop-color="{color2}"/>
        </linearGradient>
      </defs>
      <rect width="260" height="160" rx="24" fill="#020617"/>
      <path d="M20 120 C80 60 180 60 240 120" stroke="#f8fafc" stroke-width="6" fill="none" stroke-linecap="round">
        <animate attributeName="stroke-dashoffset" from="0" to="240" dur="2.2s" repeatCount="indefinite"/>
      </path>
      <circle cx="70" cy="70" r="28" fill="url(#grad)">
        <animate attributeName="r" values="24;32;24" dur="1.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="190" cy="70" r="26" fill="none" stroke="#fef3c7" stroke-width="4">
        <animate attributeName="r" values="22;30;22" dur="1.5s" repeatCount="indefinite"/>
      </circle>
      <text x="130" y="145" text-anchor="middle" fill="#e2e8f0" font-size="16" font-family="Segoe UI">{label}</text>
    </svg>
    """)
    out = Path("static/img") / f"{Path(path).name}.svg"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(svg)
