import React, { useMemo, useState } from 'react';
import Link from '@docusaurus/Link';
import { useAuth } from '@site/src/auth/AuthProvider';
import RagChatbot from '@site/src/components/RagChatbot';

type ChatLauncherProps = {
  agentId: string;
};

const ChatLauncher: React.FC<ChatLauncherProps> = ({ agentId }) => {
  const { session } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  const buttonLabel = useMemo(
    () => (session ? `Chat with ${session.email}` : 'Chat (login first)'),
    [session],
  );

  const handleClick = () => {
    if (!session) {
      setShowPrompt(true);
      window.setTimeout(() => setShowPrompt(false), 4000);
      return;
    }
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <div className="chat-launcher">
        <button type="button" className="button button--primary" onClick={handleClick}>
          {buttonLabel}
        </button>
        {showPrompt && (
          <div className="chat-launcher__prompt">
            Login to start chatting with the Physical AI tutor.
            <Link to="/auth">Go to Login</Link>
          </div>
        )}
      </div>
      {session && isOpen && (
        <div className="chat-launcher__panel">
          <RagChatbot agentId={agentId} />
        </div>
      )}
      <style>{`
        .chat-launcher {
          position: fixed;
          right: 32px;
          bottom: 32px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: flex-end;
          z-index: 10;
        }
        .chat-launcher__panel {
          width: min(360px, 90vw);
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.35);
          border-radius: 16px;
          overflow: hidden;
        }
        .chat-launcher__prompt {
          background: rgba(15, 23, 42, 0.85);
          color: #fff;
          padding: 0.5rem 0.75rem;
          border-radius: 8px;
          font-size: 0.95rem;
          display: flex;
          gap: 0.5rem;
          align-items: baseline;
        }
      `}</style>
    </>
  );
};

export default ChatLauncher;
