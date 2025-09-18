import { useState, useRef, useEffect } from "react";
import convert from "../utils/convert";
import { CARD_CONFIG } from "../constants";
import {
  calculateHoverScale,
  calculateExplosionScale,
  calculateExplosionTransforms,
  applyVisualEffect,
} from "../utils/cardHelpers";
import type { Card3DProps, RandomOffset } from "../interfaces/Actions";

const Card3D = ({
  card,
  style,
  className,
  index,
  hoveredIndex,
  globalMousePosition,
  onMouseEnter,
  onMouseLeave,
  onCardClick,
}: Card3DProps) => {
  const cardRef = useRef<HTMLImageElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [randomOffset] = useState<RandomOffset>(() => ({
    x: (Math.random() - 0.5) * 4,
    y: (Math.random() - 0.5) * 4,
    rotateX: (Math.random() - 0.5) * 120,
    rotateY: (Math.random() - 0.5) * 120,
    rotateZ: (Math.random() - 0.5) * 180,
  }));

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || !isHovered) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX =
      ((y - centerY) / centerY) * -CARD_CONFIG.HOVER_ROTATION_INTENSITY;
    const rotateY =
      ((x - centerX) / centerX) * CARD_CONFIG.HOVER_ROTATION_INTENSITY;

    const scaleToTarget = calculateHoverScale(rect.width);

    cardRef.current.style.transform = `
      scale(${scaleToTarget})
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateZ(${CARD_CONFIG.TRANSLATE_Z_DISTANCE}px)
    `;
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    onMouseEnter(index);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    onMouseLeave();
    if (cardRef.current) {
      cardRef.current.style.transform = "scale(1)";
    }
  };

  const handleClick = () => {
    if (onCardClick && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const position = {
        x: rect.left + rect.width / 2,
        y: rect.bottom + 10,
      };
      onCardClick(card, position, index);
    }
  };

  useEffect(() => {
    if (!cardRef.current) return;

    const element = cardRef.current;

    const resetCard = () => {
      element.style.transform = "scale(1)";
      element.style.boxShadow = "0 2px 6px rgba(0, 0, 0, 0.3)";
      applyVisualEffect(element, "reset");
    };

    const applyHoverEffect = () => {
      applyVisualEffect(element, "hovered");
    };

    const applyExplosionEffect = (distance: number) => {
      const influence = Math.max(
        0,
        (CARD_CONFIG.MAX_EXPLOSION_DISTANCE - distance) /
          CARD_CONFIG.MAX_EXPLOSION_DISTANCE
      );

      const { moveX, moveY, rotateX, rotateY, rotateZ } =
        calculateExplosionTransforms(
          globalMousePosition!,
          randomOffset,
          influence
        );

      const explosionScale = calculateExplosionScale(
        element.getBoundingClientRect().width,
        influence
      );

      element.style.transform = `
        scale(${explosionScale})
        translateX(${moveX}px)
        translateY(${moveY}px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        rotateZ(${rotateZ}deg)
        translateZ(${influence * 50}px)
      `;

      element.style.boxShadow = `
        ${moveX * 0.1}px ${moveY * 0.1}px ${
        20 + influence * 30
      }px rgba(0, 0, 0, 0.4),
        0 0 ${influence * 20}px rgba(255, 255, 255, 0.1)
      `;

      applyVisualEffect(element, "background", influence);
    };

    if (isHovered) return applyHoverEffect();
    if (hoveredIndex === null) return resetCard();
    if (hoveredIndex === index || !globalMousePosition) return;

    const distance = Math.abs(index - hoveredIndex);

    if (distance <= CARD_CONFIG.MAX_EXPLOSION_DISTANCE) {
      applyExplosionEffect(distance);
    } else {
      applyVisualEffect(element, "outsideRange");
    }
  }, [hoveredIndex, index, globalMousePosition, isHovered, randomOffset]);

  return (
    <img
      ref={cardRef}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`${className} card-3d`}
      src={`/api/img/deck/${convert(card.name)}.png`}
      alt={card.name}
    />
  );
};

export default Card3D;
