import Coins from "./Coins";
import { WarIcons } from "./WarIcons";

export function PointsRing({
  warTokens,
  coins,
}: {
  warTokens: { positive: number; negative: number };
  coins: number;
}) {
  return (
    <div className="points-ring">
      <Coins count={coins} />
      <WarIcons tokens={warTokens.positive} typeStr="positive" />
      <WarIcons tokens={warTokens.negative} typeStr="negative" />
    </div>
  );
}
