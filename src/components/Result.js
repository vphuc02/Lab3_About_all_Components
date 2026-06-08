function Result({ score, total, restartQuiz }) {
  return (
    <div>
      <h1>Quiz Completed!</h1>

      <h2>
        Your Score: {score}/{total}
      </h2>

      <button onClick={restartQuiz}>
        Play Again
      </button>
    </div>
  );
}

export default Result;