const QUIZ_QUESTIONS = [
  {
    question: 'Q1. Which player holds the record for the highest individual score in IPL history (175* runs)?',
    choices: ['Virat Kohli', 'Chris Gayle', 'Rohit Sharma', 'AB de Villiers'],
    answer: 'Chris Gayle',
  },
  {
    question: 'Q2. Which franchise won the inaugural IPL tournament back in 2008?',
    choices: [
      'Chennai Super Kings',
      'Mumbai Indians',
      'Rajasthan Royals',
      'Deccan Chargers',
    ],
    answer: 'Rajasthan Royals',
  },
  {
    question: 'Q3. Who is the first player to reach the milestone of 8,000 runs in IPL history?',
    choices: ['Shikhar Dhawan', 'Virat Kohli', 'David Warner', 'Rohit Sharma'],
    answer: 'Virat Kohli',
  },
  {
    question: 'Q4. Which bowler holds the record for the most wickets in IPL history?',
    choices: ['Yuzvendra Chahal', 'Dwayne Bravo', 'Piyush Chawla', 'Amit Mishra'],
    answer: 'Yuzvendra Chahal',
  },
];

export function initQuiz() {
  const quizSection = document.getElementById('quiz-section');
  const questionContainer = quizSection.querySelector('.quiz-question-container');
  const questionText = quizSection.querySelector('.quiz-question-text');
  const choicesList = quizSection.querySelector('.quiz-choices');
  const previousBtn = quizSection.querySelector('.quiz-previous-btn');
  const resultContainer = quizSection.querySelector('.quiz-result-container');
  const restartBtn = quizSection.querySelector('.quiz-restart-btn');
  const startBtn = quizSection.querySelector('.quiz-start-btn');
  const totalScoreDisplay = quizSection.querySelector('.quiz-result-score');

  let currentIndex = 0;
  let score = 0;
  let lastAnswerCorrect = false;

  startBtn.addEventListener('click', startQuiz);
  previousBtn.addEventListener('click', goToPreviousQuestion);
  restartBtn.addEventListener('click', restartQuiz);

  function startQuiz() {
    startBtn.classList.add('hidden');
    questionContainer.classList.remove('hidden');
    showQuestion();
  }

  function showQuestion() {
    const question = QUIZ_QUESTIONS[currentIndex];
    questionText.textContent = question.question;
    choicesList.innerHTML = '';

    previousBtn.classList.toggle('hidden', currentIndex === 0);

    question.choices.forEach((choice) => {
      const li = document.createElement('li');
      li.classList.add('quiz-choice');
      li.textContent = choice;
      li.addEventListener('click', () => selectAnswer(choice));
      choicesList.appendChild(li);
    });
  }

  function selectAnswer(selectedChoice) {
    const question = QUIZ_QUESTIONS[currentIndex];
    const isCorrect = selectedChoice === question.answer;

    if (isCorrect) {
      score++;
      lastAnswerCorrect = true;
    } else {
      lastAnswerCorrect = false;
    }

    currentIndex++;
    if (currentIndex < QUIZ_QUESTIONS.length) {
      showQuestion();
    } else {
      showResults();
    }
  }

  function goToPreviousQuestion() {
    if (currentIndex > 0) {
      currentIndex--;
      if (lastAnswerCorrect) {
        score--;
      }
      lastAnswerCorrect = false;
      showQuestion();
    }
  }

  function showResults() {
    questionContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    totalScoreDisplay.textContent = `${score} / ${QUIZ_QUESTIONS.length}`;
  }

  function restartQuiz() {
    currentIndex = 0;
    score = 0;
    lastAnswerCorrect = false;
    resultContainer.classList.add('hidden');
    questionContainer.classList.add('hidden');
    startBtn.classList.remove('hidden');
  }
}

