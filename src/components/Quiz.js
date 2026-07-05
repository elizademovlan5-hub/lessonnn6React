import { useState } from "react";
import data from "../data/data.json";
import Question from "./Question";
import Options from "./Options";
import Sidebar from "./Sidebar";

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [visited, setVisited] = useState([]);
  const [finish, setFinish] = useState(false);
  const [score, setScore] = useState(0);

  const question = data[current];

  const selectAnswer = (index) => {
    const newAnswers = [...answers];
    newAnswers[current] = index;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    const newVisited = [...visited];
    newVisited[current] = true;
    setVisited(newVisited);

    if (current < data.length - 1) {
      setCurrent(current + 1);
    }
  };

  const prevQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const submitQuiz = () => {
    let correct = 0;

    data.forEach((item, index) => {
      if (
        answers[index] !== undefined &&
        item.options[answers[index]].correct
      ) {
        correct++;
      }
    });

    setScore(correct);
    setFinish(true);
  };

  if (finish) {
    return (
      <div className="result">
        <h1>Quiz Finished</h1>
        <h2>
          Sen {score} / {data.length} duzgun cavab verdin
        </h2>
      </div>
    );
  }

  return (
    <div className="quiz">

      <div className="left">

        <Question question={question} />

        <Options
          options={question.options}
          selectAnswer={selectAnswer}
          selected={answers[current]}
        />

        <div className="buttons">
          <button onClick={prevQuestion}>Prev</button>

          {current === data.length - 1 ? (
            <button onClick={submitQuiz}>Submit</button>
          ) : (
            <button onClick={nextQuestion}>Next</button>
          )}
        </div>

      </div>

      <Sidebar
        data={data}
        answers={answers}
        visited={visited}
      />

    </div>
  );
}

export default Quiz;