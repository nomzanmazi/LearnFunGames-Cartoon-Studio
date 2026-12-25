(() => {
  "use strict";

  const lessons = {
    confidence: {
      title: "Confidence and Self-Belief",
      questions: [
        { q: "What should you do when something is difficult?", a: ["Give up", "Keep practising and ask for help", "Stop learning"], correct: 1, feedback: "Practice and asking for help can help you improve!" },
        { q: "Which sentence shows confidence?", a: ["I can learn if I keep trying.", "I cannot do anything.", "Mistakes are terrible."], correct: 0, feedback: "Believe in yourself. Mistakes help us learn!" }
      ]
    },
    goals: {
      title: "Goals and Dreams",
      questions: [
        { q: "What is a goal?", a: ["Something you want to achieve", "A game", "A mistake"], correct: 0, feedback: "A goal is something you work towards." },
        { q: "How can you reach a big goal?", a: ["Do nothing", "Take small steps", "Give up"], correct: 1, feedback: "Small steps can lead to big achievements!" }
      ]
    },
    relationships: {
      title: "Friendship and Relationships",
      questions: [
        { q: "What makes a good friend?", a: ["Someone who bullies you", "Someone who respects you", "Someone who controls you"], correct: 1, feedback: "Good friends show kindness and respect." },
        { q: "What should you do when someone is speaking?", a: ["Listen respectfully", "Shout", "Laugh at them"], correct: 0, feedback: "Listening shows respect." }
      ]
    },
    creativity: {
      title: "Creativity and Imagination",
      questions: [
        { q: "What is creativity?", a: ["Thinking of new ideas", "Never trying", "Copying everything"], correct: 0, feedback: "Creativity means using your imagination!" },
        { q: "What can help you create art?", a: ["Only expensive tools", "Paper, pencils and imagination", "Nothing"], correct: 1, feedback: "Wonderful creations can start with simple materials." }
      ]
    },
    lifeskills: {
      title: "Everyday Life Skills",
      questions: [
        { q: "Why should you wash your hands?", a: ["To remove germs", "To change your height", "To make them heavier"], correct: 0, feedback: "Handwashing helps prevent the spread of germs." },
        { q: "What should you do before crossing a road?", a: ["Run", "Stop, look and listen", "Close your eyes"], correct: 1, feedback: "Always stop, look and listen before crossing." }
      ]
    },
    discovery: {
      title: "Discovery and General Knowledge",
      questions: [
        { q: "Which planet do we live on?", a: ["Mars", "Earth", "Jupiter"], correct: 1, feedback: "We live on planet Earth!" },
        { q: "What do plants need to grow?", a: ["Water and sunlight", "Plastic", "Darkness all the time"], correct: 0, feedback: "Plants need water, light and nutrients." }
      ]
    }
  };

  let category = null;
  let questionIndex = 0;
  let score = 0;
  let answered = false;

  const activity = document.getElementById("learningActivity");
  const title = document.getElementById("learningActivityTitle");
  const content = document.getElementById("learningActivityContent");
  const closeButton = document.getElementById("closeLearningActivity");
  const categories = document.getElementById("learningCategories");
  const language = document.getElementById("learningLanguage");

  if (language) {
    try {
      const savedLanguage = localStorage.getItem("learnfungames-language");
      if (savedLanguage && Array.from(language.options).some(option => option.value === savedLanguage)) {
        language.value = savedLanguage;
      }
    } catch (error) {
      // Preferences can remain in memory when browser storage is unavailable.
    }

    language.addEventListener("change", () => {
      try {
        localStorage.setItem("learnfungames-language", language.value);
      } catch (error) {
        // The lesson can still be used when browser storage is unavailable.
      }
    });
  }

  function closeLesson() {
    if (activity) activity.hidden = true;
    if (categories) categories.hidden = false;
  }

  if (closeButton) closeButton.addEventListener("click", closeLesson);

  function openLesson(selectedCategory) {
    if (!lessons[selectedCategory]) return;
    category = selectedCategory;
    questionIndex = 0;
    score = 0;
    answered = false;

    if (categories) categories.hidden = true;
    if (activity) activity.hidden = false;
    renderQuestion();
    if (activity) activity.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderQuestion() {
    const lesson = lessons[category];
    const item = lesson.questions[questionIndex];

    title.textContent = lesson.title;
    content.innerHTML = "";

    const progress = document.createElement("p");
    progress.textContent = `Question ${questionIndex + 1} of ${lesson.questions.length}`;
    content.appendChild(progress);

    const question = document.createElement("h4");
    question.textContent = item.q;
    content.appendChild(question);

    const options = document.createElement("div");
    item.a.forEach((answer, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = answer;
      button.addEventListener("click", () => checkAnswer(index, button));
      options.appendChild(button);
    });
    content.appendChild(options);

    const feedback = document.createElement("p");
    feedback.hidden = true;
    feedback.id = "learning-feedback";
    content.appendChild(feedback);

    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "Next";
    next.hidden = true;
    next.disabled = false;
    next.addEventListener("click", nextQuestion);
    content.appendChild(next);
  }

  function checkAnswer(selected, selectedButton) {
    if (answered) return;
    answered = true;

    const item = lessons[category].questions[questionIndex];
    const correct = selected === item.correct;
    if (correct) score++;

    const buttons = content.querySelectorAll("div button");
    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === item.correct) {
        button.dataset.answerState = "correct";
      } else if (index === selected) {
        button.dataset.answerState = "incorrect";
      }
    });

    const feedback = content.querySelector("#learning-feedback");
    feedback.hidden = false;
    feedback.textContent = (correct ? "🎉 Correct! " : "🌱 Good try! ") + item.feedback;
    const next = Array.from(content.querySelectorAll("button"))
      .find(button => button.textContent === "Next");
    if (next) {
      next.hidden = false;
      next.disabled = false;
      next.removeAttribute("disabled");
    }
  }

  function nextQuestion() {
    questionIndex++;
    if (questionIndex < lessons[category].questions.length) {
      answered = false;
      renderQuestion();
    } else {
      showResults();
    }
  }

  function showResults() {
    const total = lessons[category].questions.length;
    title.textContent = "🌟 Well Done!";
    content.innerHTML = `<h4>${lessons[category].title}</h4><p>You scored ${score} out of ${total}.</p><p>${score === total ? "Fantastic! You got every answer right!" : "Keep practising. You are learning every day!"}</p>`;

    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "Try Again";
    retry.addEventListener("click", () => openLesson(category));
    content.appendChild(retry);

    const back = document.createElement("button");
    back.type = "button";
    back.textContent = "Back to Learning Hub";
    back.addEventListener("click", closeLesson);
    content.appendChild(back);
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-category], [data-lesson], .learning-start");
    if (!button) return;

    const selected = button.dataset.category || button.dataset.lesson;
    if (lessons[selected]) {
      event.preventDefault();
      openLesson(selected);
    }
  });

  console.log("LearnFunGames learning activities loaded.");
})();
