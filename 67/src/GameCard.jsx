export default function GameCard(props) {
  return (
    <div className="card">
      <h2>{props.emoji} {props.title}</h2>
      <p>Рейтинг: {props.rating}</p>
    </div>
  );
}