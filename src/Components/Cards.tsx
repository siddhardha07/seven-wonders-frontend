import { useState } from "react";
import type { CardActions } from "../interfaces/Actions";
import convert from "../utils/convert";

const getRandomInRange = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

const generateStyles = (noOfCards: number, index: number) => {
  const middleIndex = Math.floor(noOfCards / 2);
  const className = index === middleIndex ? "card center-card" : "card";
  const width = 250 - Math.abs(middleIndex - index) * 20;
  const transform = `rotate(${getRandomInRange(6, 20)}deg) translateX(50px)`;

  return {
    className,
    width,
    transform,
  };
};

export default function Cards({ cards }: { cards: CardActions[] | null }) {
  const [hoverdIndex, setHoveredIndex] = useState<null | number>(null);
  return (
    <div className="cards">
      {cards ? (
        cards.map((card, index) => {
          const { className, width } = generateStyles(cards.length, index);
          const zIndex = hoverdIndex === index ? 20 : width / 10 - 10;
          return (
            <img
              key={index}
              style={{ width, zIndex }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={className}
              src={`/api/img/deck/${convert(card.name)}.png`}
              alt={card.name}
            />
          );
        })
      ) : (
        <div>No cards available</div>
      )}
    </div>
  );
}
