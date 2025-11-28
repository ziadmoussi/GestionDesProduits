import { useEffect, useState } from "react";

function Notification({ message, type = "success", onClose }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        if (onClose) onClose();
      }, 300); // Attendre la fin de l'animation
    }, 3000); // Afficher pendant 3 secondes

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 300);
  };

  const getTypeStyles = () => {
    switch (type) {
      case "success":
        return {
          background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          color: "white",
          boxShadow: "0 10px 25px rgba(16, 185, 129, 0.4), 0 0 20px rgba(16, 185, 129, 0.2)"
        };
      case "error":
        return {
          background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
          color: "white",
          boxShadow: "0 10px 25px rgba(239, 68, 68, 0.4), 0 0 20px rgba(239, 68, 68, 0.2)"
        };
      case "info":
        return {
          background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
          color: "white",
          boxShadow: "0 10px 25px rgba(59, 130, 246, 0.4), 0 0 20px rgba(59, 130, 246, 0.2)"
        };
      default:
        return {
          background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          color: "white",
          boxShadow: "0 10px 25px rgba(16, 185, 129, 0.4), 0 0 20px rgba(16, 185, 129, 0.2)"
        };
    }
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return "✓";
      case "error":
        return "✕";
      case "info":
        return "ℹ";
      default:
        return "✓";
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        padding: "20px 25px",
        borderRadius: "16px",
        zIndex: 1000,
        minWidth: "320px",
        maxWidth: "420px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "15px",
        transition: "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateX(0) scale(1)" : "translateX(400px) scale(0.8)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        ...getTypeStyles()
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span
          style={{
            fontSize: "20px",
            fontWeight: "bold"
          }}
        >
          {getIcon()}
        </span>
        <span>{message}</span>
      </div>
      <button
        onClick={handleClose}
        style={{
          background: "transparent",
          border: "none",
          color: "white",
          fontSize: "20px",
          cursor: "pointer",
          padding: "0",
          width: "24px",
          height: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          transition: "background-color 0.2s"
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "transparent";
        }}
      >
        ×
      </button>
    </div>
  );
}

export default Notification;

