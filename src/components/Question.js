function Question({ question, questionNumber, handleAnswer }) {
  return (
    <div>
      <h2>Question {questionNumber}</h2>

      <h3>{question.question}</h3>

      {question.options.map((option, index) => (
        <button
          key={index}
          onClick={() => handleAnswer(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Question;