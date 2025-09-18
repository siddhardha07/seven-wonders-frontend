import { useEffect } from "react";
import type { CardActionModalProps } from "../interfaces/Actions";
import convert from "../utils/convert";
import "../styles/components/modal.css";

export default function CardActionModal({
  isOpen,
  card,
  position,
  onClose,
  onAction,
}: CardActionModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscapeKey);
    return () => window.removeEventListener("keydown", handleEscapeKey);
  }, [isOpen, onClose]);

  if (!isOpen || !card) return null;

  const handleAction = (action: "build" | "discard" | "stage") => {
    onAction(action, card);
    onClose();
  };

  const ActionButton = ({
    action,
    info,
    label,
    icon,
  }: {
    action: "build" | "discard" | "stage";
    info: {
      canBuild?: boolean;
      canDiscard?: boolean;
      canStage?: boolean;
      isCardFree?: boolean;
      noResources?: boolean;
    };
    label: string;
    icon: string;
  }) => {
    const canPerform =
      action === "build"
        ? info.canBuild
        : action === "discard"
        ? info.canDiscard
        : info.canStage;

    return (
      <button
        className={`action-button ${action} ${!canPerform ? "disabled" : ""}`}
        onClick={() => handleAction(action)}
        disabled={!canPerform}
      >
        <img
          src={`/api/img/icons/${icon}`}
          alt={`${label} icon`}
          className="action-icon"
        />
        <div className="action-content">
          <h4>{label}</h4>
          {action === "build" && (
            <p>{info.isCardFree ? "Free" : "Costs Resources"}</p>
          )}
          {action === "stage" && info.noResources && (
            <p>No resources required</p>
          )}
          {action === "discard" && <p>+ 3 Coins</p>}
        </div>
      </button>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="card-action-modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          left: position?.x
            ? Math.min(position.x - 150, window.innerWidth - 320)
            : "50%",
          top: position?.y
            ? Math.min(position.y + 20, window.innerHeight - 250)
            : "1%",
          transform: !position ? "translate(-50%, -50%)" : "none",
        }}
      >
        <div className="modal-header">
          <img
            src={`/api/img/deck/${convert(card.name)}.png`}
            alt={card.name}
            className="card-thumbnail"
          />
          <h3>{card.name}</h3>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-actions">
          <ActionButton
            action="build"
            info={card.build}
            label="Build"
            icon="build-card.png"
          />
          <ActionButton
            action="stage"
            info={card.stage}
            label="Stage"
            icon="stage-card.png"
          />
          <ActionButton
            action="discard"
            info={card.discard}
            label="Discard"
            icon="discard-card.png"
          />
        </div>
      </div>
    </div>
  );
}
