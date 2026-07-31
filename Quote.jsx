import "../styles/Quote.css";

function Quote() {
  const quotes = [
    "Success is the sum of small efforts repeated every day.",
    "Study now, shine later.",
    "Consistency beats motivation.",
    "Small progress is still progress.",
    "Dream big. Start small. Act now.",
    "Your future is created by what you do today.",
  ];

  const quote = quotes[new Date().getDate() % quotes.length];

  return (
    <div className="quote-box">
      <h2>💡 Quote of the Day</h2>
      <p>"{quote}"</p>
    </div>
  );
}

export default Quote;