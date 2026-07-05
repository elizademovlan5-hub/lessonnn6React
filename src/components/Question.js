function Question({ question }) {
  return (
    <div>

      <h2>{question.title}</h2>

      <h3>{question.question}</h3>

      <p>{question.explanation}</p>

    </div>
  );
}

export default Question;