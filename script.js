let selectedQuestions = [];
let currentQuestion = 0;
let score = 0;
let currentModeTitle = "";

// Здесь храним ответы пользователя
let userAnswers = [];

const menuElement = document.getElementById("menu");
const quizElement = document.getElementById("quiz");

const quizTitleElement = document.getElementById("quizTitle");
const counterElement = document.getElementById("counter");
const scoreBoxElement = document.getElementById("scoreBox");
const progressFillElement = document.getElementById("progressFill");

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const resultElement = document.getElementById("result");

// ================================
// Запуск уровней
// ================================

function startLevel(levelNumber) {
  selectedQuestions = quizData.filter(question => question.level === levelNumber);

  if (selectedQuestions.length === 0) {
    alert("Для этого уровня пока нет вопросов.");
    return;
  }

  currentModeTitle = `Level ${levelNumber}`;
  startQuiz();
}

function startFast() {
  selectedQuestions = shuffleArray([...quizData]).slice(0, 40);
  currentModeTitle = "Fast mode";
  startQuiz();
}

function startFull() {
  selectedQuestions = [...quizData];
  currentModeTitle = "Full test";
  startQuiz();
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;

  // Массив ответов пользователя.
  // null означает, что на вопрос ещё не отвечали.
  userAnswers = new Array(selectedQuestions.length).fill(null);

  menuElement.style.display = "none";
  quizElement.style.display = "flex";

  quizTitleElement.style.display = "block";
  counterElement.style.display = "block";
  scoreBoxElement.style.display = "block";
  progressFillElement.style.display = "block";
  questionElement.style.display = "block";
  answersElement.style.display = "flex";

  resultElement.innerHTML = "";

  quizTitleElement.textContent = currentModeTitle;

  loadQuestion();
}

// ================================
// Загрузка вопроса
// ================================

function loadQuestion() {
  resultElement.innerHTML = "";

  const currentQuiz = selectedQuestions[currentQuestion];
  const savedAnswer = userAnswers[currentQuestion];

  counterElement.textContent = `Вопрос ${currentQuestion + 1} из ${selectedQuestions.length}`;
  scoreBoxElement.textContent = `Баллы: ${score}`;

  const progressPercent = ((currentQuestion + 1) / selectedQuestions.length) * 100;
  progressFillElement.style.width = `${progressPercent}%`;

  questionElement.textContent = currentQuiz.question;
  answersElement.innerHTML = "";

  currentQuiz.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;

    if (savedAnswer === null) {
      button.onclick = () => selectAnswer(index);
    } else {
      button.disabled = true;

      if (index === currentQuiz.correct) {
        button.classList.add("correct");
      }

      if (index === savedAnswer && savedAnswer !== currentQuiz.correct) {
        button.classList.add("wrong");
      }
    }

    answersElement.appendChild(button);
  });

  // Кнопка назад
  if (currentQuestion > 0) {
    prevBtn.style.display = "block";
  } else {
    prevBtn.style.display = "none";
  }

  // Кнопка вперёд
  if (savedAnswer !== null) {
    nextBtn.style.display = "block";

    if (currentQuestion === selectedQuestions.length - 1) {
      nextBtn.textContent = "Завершить тест";
    } else {
      nextBtn.textContent = "Следующий вопрос";
    }
  } else {
    nextBtn.style.display = "none";
  }
}

// ================================
// Выбор ответа
// ================================

function selectAnswer(selectedIndex) {
  const currentQuiz = selectedQuestions[currentQuestion];

  // Если уже отвечали, повторно не засчитываем
  if (userAnswers[currentQuestion] !== null) {
    return;
  }

  userAnswers[currentQuestion] = selectedIndex;

  if (selectedIndex === currentQuiz.correct) {
    score++;
  }

  loadQuestion();
}

// ================================
// Следующий вопрос
// ================================

function nextQuestion() {
  if (currentQuestion < selectedQuestions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResult();
  }
}

// ================================
// Предыдущий вопрос
// ================================

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

// ================================
// Результат
// ================================

function showResult() {
  quizTitleElement.style.display = "none";
  counterElement.style.display = "none";
  scoreBoxElement.style.display = "none";
  questionElement.style.display = "none";
  answersElement.style.display = "none";
  nextBtn.style.display = "none";
  prevBtn.style.display = "none";

  progressFillElement.style.width = "100%";

  const percent = Math.round((score / selectedQuestions.length) * 100);

  let message = "";

  if (percent >= 90) {
    message = "Отличный результат!";
  } else if (percent >= 70) {
    message = "Хороший результат!";
  } else if (percent >= 50) {
    message = "Неплохо, но нужно ещё повторить материал.";
  } else {
    message = "Нужно лучше повторить тему.";
  }

  resultElement.innerHTML = `
    <h2>Тест завершён!</h2>
    <p>${message}</p>
    <p>Ваш результат: ${score} из ${selectedQuestions.length}</p>
    <p>Процент правильных ответов: ${percent}%</p>

    <button class="restart-btn" onclick="restartQuiz()">Пройти заново</button>
    <button class="restart-btn menu-result-btn" onclick="goBackToMenu()">Назад к уровням</button>
  `;
}

// ================================
// Перезапуск теста
// ================================

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = new Array(selectedQuestions.length).fill(null);

  quizTitleElement.style.display = "block";
  counterElement.style.display = "block";
  scoreBoxElement.style.display = "block";
  questionElement.style.display = "block";
  answersElement.style.display = "flex";

  resultElement.innerHTML = "";

  loadQuestion();
}

// ================================
// Назад в меню
// ================================

function goBackToMenu() {
  quizElement.style.display = "none";
  menuElement.style.display = "flex";

  currentQuestion = 0;
  score = 0;
  selectedQuestions = [];
  userAnswers = [];

  resultElement.innerHTML = "";
}

// ================================
// Перемешивание вопросов
// ================================

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

// ================================
// Чтобы кнопки точно работали
// ================================

window.startLevel = startLevel;
window.startFast = startFast;
window.startFull = startFull;
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.goBackToMenu = goBackToMenu;
window.restartQuiz = restartQuiz;