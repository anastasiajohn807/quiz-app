const questions = [
    {
      question: "What is Nigeria’s capital city?",
      options: ["Lagos", "Kano", "Abuja", "Ibadan"],
      answer: "Abuja"
    },
    {
      question: "Which tribe is known for masquerade festivals like Mmanwu?",
      options: ["Yoruba", "Hausa", "Igbo", "Tiv"],
      answer: "Igbo"
    },
    {
      question: "Which Nigerian dish is made from pounded yam and melon soup?",
      options: ["Amala", "Fufu", "Eba", "Pounded Yam and Egusi"],
      answer: "Pounded Yam and Egusi"
    },
    {
      question: "Which language is widely spoken in Northern Nigeria?",
      options: ["Tiv", "Hausa", "Efik", "Urhobo"],
      answer: "Hausa"
    },
    {
      question: "Who is the famous Afrobeat pioneer from Nigeria?",
      options: ["Wizkid", "Burna Boy", "Fela Kuti", "2Baba"],
      answer: "Fela Kuti"
    }
  ];
  
  const questionElement = document.getElementById("question");
  const optionsContainer = document.getElementById("answers");
  const nextButton = document.getElementById("nextBtn");
  const resultBox = document.getElementById("result");
  const scoreDisplay = document.getElementById("score");
  
  let currentQuestionIndex = 0;
  let score = 0;
  
  function showQuestion() {
    resetState();
    const current = questions[currentQuestionIndex];
    questionElement.textContent = current.question;
  
    current.options.forEach(option => {
      const button = document.createElement("button");
      button.textContent = option;
      button.classList.add("option");
      optionsContainer.appendChild(button);
      button.addEventListener("click", selectOption);
    });
  }
  
  function resetState() {
    nextButton.style.display = "none";
    while (optionsContainer.firstChild) {
      optionsContainer.removeChild(optionsContainer.firstChild);
    }
  }
  
  function selectOption(e) {
    const selectedBtn = e.target;
    const correct = questions[currentQuestionIndex].answer;
    if (selectedBtn.textContent === correct) {
      selectedBtn.style.backgroundColor = "#2ecc71";
      score++;
    } else {
      selectedBtn.style.backgroundColor = "#e74c3c";
    }
  
    // Disable all buttons
    Array.from(optionsContainer.children).forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === correct) {
        btn.style.border = "2px solid #2ecc71";
      }
    });
  
    nextButton.style.display = "inline-block";
  }
  
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  });
  
  function showScore() {
    document.getElementById("quiz").classList.add("hide");
    resultBox.classList.remove("hide");
    scoreDisplay.textContent = `${score} / ${questions.length}`;
  }
  
  showQuestion();
  