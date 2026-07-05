import "./Result.css";

function Result({ score, total }) {
  return (
    <div className="result">
      <h1>Quiz Finished</h1>

      <h2>You have completed the quiz!</h2>

      <p>
        Correct Answers: <b>{score}</b>
      </p>

      <p>
        Wrong Answers: <b>{total - score}</b>
      </p>

      <p>
        Total Questions: <b>{total}</b>
      </p>

      <h3>
        Score: {score} / {total}
      </h3>
    </div>
  );
}

export default Result;