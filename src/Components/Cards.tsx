import { useState, useRef } from "react";
import type { CardActions, GlobalMousePosition } from "../interfaces/Actions";
import Card3D from "./Card3D";
import CardActionModal from "./CardActionModal";
import "../styles/components/cards.css";

const generateStyles = (noOfCards: number, index: number) => {
  const middleIndex = Math.floor(noOfCards / 2);
  const className = index === middleIndex ? "card center-card" : "card";
  const width = 136 - Math.abs(middleIndex - index) * 10;

  return {
    className,
    width,
  };
};

export default function Cards({ cards }: { cards: CardActions[] | null }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [globalMousePosition, setGlobalMousePosition] =
    useState<GlobalMousePosition | null>(null);
  const [selectedCard, setSelectedCard] = useState<CardActions | null>(null);
  const [modalPosition, setModalPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleContainerMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    setGlobalMousePosition({
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    });
  };

  const handleContainerMouseLeave = () => {
    setGlobalMousePosition(null);
    setHoveredIndex(null);
  };

  const handleCardMouseEnter = (index: number) => {
    setHoveredIndex(index);
  };

  const handleCardClick = (
    card: CardActions,
    position: { x: number; y: number }
  ) => {
    setSelectedCard(card);
    setModalPosition(position);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedCard(null);
    setModalPosition(null);
  };

  const handleCardAction = async (
    action: "build" | "discard" | "stage",
    card: CardActions
  ) => {
    if (isLoading) return;

    try {
      setIsLoading(true);

      const response = await fetch("/api/game/action", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action,
          cardName: card.name,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${action} card: ${response.statusText}`);
      }

      const result = await response.json();
      console.log(`Successfully ${action}ed card:`, result);
    } catch (error) {
      console.error(`Error ${action}ing card:`, error);
      alert(`Failed to ${action} card. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  if (!cards) {
    return <div className="no-cards">No cards available</div>;
  }

  return (
    <>
      <div
        ref={containerRef}
        className="cards"
        onMouseMove={handleContainerMouseMove}
        onMouseLeave={handleContainerMouseLeave}
      >
        {cards.map((card, index) => {
          const { className, width } = generateStyles(cards.length, index);
          const zIndex = width / 2;

          return (
            <Card3D
              key={`card-${card.name}-${index}`}
              card={card}
              style={{
                width,
                zIndex,
                transform: "scale(1.1)",
              }}
              className={className}
              index={index}
              hoveredIndex={hoveredIndex}
              globalMousePosition={globalMousePosition}
              onMouseEnter={handleCardMouseEnter}
              onMouseLeave={() => setHoveredIndex(null)}
              onCardClick={handleCardClick}
            />
          );
        })}
      </div>

      <CardActionModal
        isOpen={isModalOpen}
        card={selectedCard}
        position={modalPosition}
        onClose={handleModalClose}
        onAction={handleCardAction}
      />

      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner">Processing...</div>
        </div>
      )}
    </>
  );
}
