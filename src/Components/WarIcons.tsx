export const WarIcons = ({
  tokens,
  typeStr,
}: {
  tokens: number;
  typeStr: "positive" | "negative";
}) => {
  return (
    <div className="war-token coin-box">
      <img
        className="war-token-icon"
        src={`/api/img/military-icons/${typeStr}.png`}
        alt={`${typeStr.charAt(0).toUpperCase() + typeStr.slice(1)} War Token`}
      />
      <p className="war-token-count">
        {typeStr === "positive" ? tokens : `-${tokens}`}
      </p>
    </div>
  );
};
