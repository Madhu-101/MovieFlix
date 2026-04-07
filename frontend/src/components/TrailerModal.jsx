import { useEffect } from "react";

function TrailerModal({ trailer, title, close }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close}>✕ Close</button>
        {trailer ? (
          <iframe
            className="modal-iframe"
            src={trailer}
            title={title}
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        ) : (
          <div style={{
            background: "#111",
            borderRadius: "10px",
            aspectRatio: "16/9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#888",
            fontSize: "1rem",
            letterSpacing: "2px"
          }}>
            NO TRAILER AVAILABLE
          </div>
        )}
      </div>
    </div>
  );
}

export default TrailerModal;
