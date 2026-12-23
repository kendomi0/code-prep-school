import { CodeBlock } from "../CodeBlock.jsx";
import { useState } from "react";
import styles from "./Quiz.module.css";

function Answer({ questionId, letter, answer, handleClick }) {
  return (
    <div>
      <input
        type="radio"
        name={questionId}
        value={letter}
        onChange={() => handleClick({ questionId, letter })}
      />
      <label>
        {letter}. {answer}
      </label>
    </div>
  );
}

function QnA({ questionId, handleClick, details, selectedAnswer }) {
  const questionNumber = questionId.slice(1);
  const question = details.question;
  const answers = details.answers;
  const feedback = details.messages;
  const code = Object.hasOwn(details, "code") ? details.code : "";
  const correctAnswer = details.correct;
  return (
    <div className={styles.question}>
      <p className={styles.qTitle}>
        {questionNumber}. {question}
      </p>
      {code !== "" ? <CodeBlock>{code}</CodeBlock> : null}
      <div className={styles.quizAnswers}>
        {Object.entries(answers).map(([letter, answer]) => (
          <Answer
            key={`${questionId}-${letter}`}
            questionId={questionId}
            letter={letter}
            answer={answer}
            handleClick={handleClick}
          />
        ))}
      </div>
      <div
        className={styles.message}
        style={{
          color: selectedAnswer == correctAnswer ? "green" : "red",
        }}
      >
        {selectedAnswer !== null ? feedback[selectedAnswer] : ""}
      </div>
    </div>
  );
}

export function Quiz({ qnas }) {
  const [selectedAnswers, setSelectedAnswers] = useState(
    Object.fromEntries(
      Object.keys(qnas).map((questionId) => [questionId, null]),
    ),
  );

  function handleClick({ questionId, letter }) {
    setSelectedAnswers((previous) => ({ ...previous, [questionId]: letter }));
  }

  return (
    <>
      {Object.entries(qnas).map(([questionId, details]) => (
        <QnA
          key={questionId}
          questionId={questionId}
          details={details}
          handleClick={handleClick}
          selectedAnswer={selectedAnswers[questionId]}
        />
      ))}
    </>
  );
}
