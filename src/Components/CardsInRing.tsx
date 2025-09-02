import convert from "../utils/convert";

export const CardsInRing = ({ cards }: { cards: string[] }) => {
  return (
    <div className="cards-in-ring">
      {cards.map((card, index) => (
        <img
          key={index}
          className="cards"
          src={`/api/img/deck/${convert(card)}.png`}
          alt={card}
        />
      ))}
    </div>
  );
};
