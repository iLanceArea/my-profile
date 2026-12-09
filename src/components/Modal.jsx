import { useEffect } from "react";
import { createPortal } from "react-dom";

// Portal: ipinapakita ang modal sa document.body, sa ibabaw ng lahat
function Modal({ isOpen, onClose, projectTitle, children }) {
  // Isara gamit ang ESC key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="portal-overlay" onClick={onClose}>
      <div className="portal-modal" onClick={(e) => e.stopPropagation()}>
        <button className="portal-close" onClick={onClose}>Close [ESC]</button>
        {projectTitle && <h3>{projectTitle}</h3>}
        {children}
      </div>
    </div>,
    document.body
  );
}

export default Modal;