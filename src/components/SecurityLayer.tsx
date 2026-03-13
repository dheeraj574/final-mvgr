import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SecurityLayer() {
  const { user } = useAuth();
  const [isBlurred, setIsBlurred] = useState(false);

  const watermarkText = useMemo(() => {
    const email = user?.email || 'guest@pikachuai.local';
    const date = new Date().toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return `${email} • ${date}`;
  }, [user?.email]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsBlurred(document.hidden);
    };

    const handleWindowBlur = () => {
      setIsBlurred(true);
    };

    const handleWindowFocus = () => {
      setIsBlurred(false);
    };

    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

    const handleCopy = (event: ClipboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) return;
      event.preventDefault();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const ctrlOrMeta = event.ctrlKey || event.metaKey;

      const isDevToolsShortcut =
        event.key === 'F12' ||
        (ctrlOrMeta && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        (ctrlOrMeta && key === 'u');

      const isBlockedAction = (ctrlOrMeta && ['p', 's'].includes(key));

      if (isDevToolsShortcut || isBlockedAction) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopy);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const watermarkItems = Array.from({ length: 18 }, (_, index) => (
    <span key={index} className="security-watermark-item">
      {watermarkText}
    </span>
  ));

  return (
    <>
      <div className="security-watermark" aria-hidden="true">
        {watermarkItems}
      </div>
      {isBlurred && (
        <div className="security-blur-overlay" aria-hidden="true">
          <p>Protected content hidden while the window is out of focus.</p>
        </div>
      )}
    </>
  );
}
