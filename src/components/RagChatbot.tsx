import React, { useEffect, useMemo } from 'react';

const SCRIPT_ID = 'openai-agent-embed-script';
const SCRIPT_SRC = 'https://agent-builder.openai.com/embed.js';

const loadScript = () => {
  if (typeof window === 'undefined') {
    return;
  }
  if (document.getElementById(SCRIPT_ID)) {
    return;
  }
  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.src = SCRIPT_SRC;
  script.async = true;
  document.body.appendChild(script);
};

type RagChatbotProps = {
  agentId: string;
};

const RagChatbot: React.FC<RagChatbotProps> = ({ agentId }) => {
  const widgetId = useMemo(
    () => `rag-chatbot-${agentId.replace(/[^a-z0-9]/gi, '-')}`,
    [agentId],
  );

  useEffect(() => {
    loadScript();
  }, []);

  return (
    <div
      id={widgetId}
      className="openai-agent-embed"
      data-agent-id={agentId}
      style={{ minHeight: 400 }}
    >
      <p>Loading chat assistant…</p>
    </div>
  );
};

export default RagChatbot;
