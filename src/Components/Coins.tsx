export default function Coins({ count }: { count: number }) {
  return (
    <div className="coins coin-box">
      <img className="coin-icon" src="/api/img/icons/coin.png" alt="Coin" />
      <span className="coin-count">{count}</span>
    </div>
  );
}
