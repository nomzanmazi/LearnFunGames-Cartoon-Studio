
(() => {
  "use strict";

  const lessons = {
    confidence: {
      title: "Confidence and Self-Belief",
      questions: [
        {
          q: "What should you do when something is difficult?",
          a: ["Give up", "Keep practising and ask for help", "Stop learning"],
          correct: 1,
          feedback: "Practice and asking for help can help you improve!"
        },
        {
          q: "Which sentence shows confidence?",
          a: ["I can learn if I keep trying.", "I cannot do anything.", "Mistakes are terrible."],
          correct: 0,
          feedback: "Believe in yourself. Mistakes help us learn!"
        }
      ]
    },

    goals: {
      title: "Goals and Dreams",
      questions: [
        {
          q: "What is a goal?",
          a: ["Something you want to achieve", "A game", "A mistake"],
          correct: 0,
          feedback: "A goal is something you work towards."
        },
        {
          q: "How can you reach a big goal?",
          a: ["Do nothing", "Take small steps", "Give up"],
          correct: 1,
          feedback: "Small steps can lead to big achievements!"
        }
      ]
    },

    relationships: {
      title: "Friendship and Relationships",
      questions: [
        {
          q: "What makes a good friend?",
          a: ["Someone who bullies you", "Someone who respects you", "Someone who controls you"],
          correct: 1,
          feedback: "Good friends show kindness and respect."
        },
        {
          q: "What should you do when someone is speaking?",
          a: ["Listen respectfully", "Shout", "Laugh at them"],
          correct: 0,
          feedback: "Listening shows respect."
        }
      ]
    },

    creativity: {
      title: "Creativity and Imagination",
      questions: [
        {
          q: "What is creativity?",
          a: ["Thinking of new ideas", "Never trying", "Copying everything"],
          correct: 0,
          feedback: "Creativity means using your imagination!"
        },
        {
          q: "What can help you create art?",
          a: ["Only expensive tools", "Paper, pencils and imagination", "Nothing"],
          correct: 1,
          feedback: "Wonderful creations can start with simple materials."
        }
      ]
    },

    lifeskills: {
      title: "Everyday Life Skills",
      questions: [
        {
          q: "Why should you wash your hands?",
          a: ["To remove germs", "To change your height", "To make them heavier"],
          correct: 0,
          feedback: "Handwashing helps prevent the spread of germs."
        },
        {
          q: "What should you do before crossing a road?",
          a: ["Run", "Stop, look and listen", "Close your eyes"],
          correct: 1,
          feedback: "Always stop, look and listen before crossing."
        }
      ]
    },

    discovery: {
      title: "Discovery and General Knowledge",
      questions: [
        {
          q: "Which planet do we live on?",
          a: ["Mars", "Earth", "Jupiter"],
          correct: 1,
          feedback: "We live on planet Earth!"
        },
        {
          q: "What do plants need to grow?",
          a: ["Water and sunlight", "Plastic", "Darkness all the time"],
          correct: 0,
          feedback: "Plants need water, light and nutrients."
        }
      ]
    }
  };

  let category = null;
  let questionIndex = 0;
  let score = 0;
  let answered = false;

  function getPanel() {
    let panel = document.getElementById("learning-panel");

    if (!panel) {
      panel = document.createElement("section");
      panel.id = "learning-panel";
      panel.style.cssText =
        "max-width:750px;margin:25px auto;padding:24px;" +
        "background:#fff;color:#203047;border-radius:16px;" +
        "box-shadow:0 5px 20px #0002;font-family:Arial,sans-serif;";

      const studio = document.getElementById("screen");

      if (studio && studio.parentNode) {
        studio.parentNode.insertBefore(panel, studio);
      } else {
        document.body.appendChild(panel);
      }
    }

    return panel;
  }

  function openLesson(selectedCategory) {
    if (!lessons[selectedCategory]) return;

    category = selectedCategory;
    questionIndex = 0;
    score = 0;
    answered = false;

    renderQuestion();

    getPanel().scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function renderQuestion() {
    const lesson = lessons[category];
    const item = lesson.questions[questionIndex];
    const panel = getPanel();

    panel.hidden = false;
    panel.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = lesson.title;
    panel.appendChild(heading);

    const progress = document.createElement("p");
    progress.textContent =
      `Question ${questionIndex + 1} of ${lesson.questions.length}`;
    panel.appendChild(progress);

    const question = document.createElement("h3");
    question.textContent = item.q;
    panel.appendChild(question);

    const options = document.createElement("div");

    item.a.forEach((answer, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = answer;
      button.style.cssText =
        "display:block;width:100%;padding:14px;margin:9px 0;" +
        "border:2px solid #dce3ec;border-radius:10px;" +
        "background:#f5f8fc;color:#203047;font-size:16px;" +
        "text-align:left;cursor:pointer;";

      button.addEventListener("click", () => checkAnswer(index));
      options.appendChild(button);
    });

    panel.appendChild(options);

    const feedback = document.createElement("p");
    feedback.id = "learning-feedback";
    feedback.style.cssText =
      "padding:12px;border-radius:10px;background:#eef5ff;";
    feedback.hidden = true;
    panel.appendChild(feedback);

    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "Next";
    next.hidden = true;
    next.style.cssText =
      "padding:12px 22px;background:#203d66;color:white;" +
      "border:0;border-radius:9px;cursor:pointer;";

    next.addEventListener("click", nextQuestion);
    panel.appendChild(next);

    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close lesson";
    close.style.cssText =
      "padding:12px 22px;margin-left:8px;background:#64748b;" +
      "color:white;border:0;border-radius:9px;cursor:pointer;";

    close.addEventListener("click", () => {
      panel.hidden = true;
    });

    panel.appendChild(close);
  }

  function checkAnswer(selected) {
    if (answered) return;
    answered = true;

    const item = lessons[category].questions[questionIndex];
    const correct = selected === item.correct;

    if (correct) score++;

    const panel = getPanel();
    const buttons = panel.querySelectorAll("div button");

    buttons.forEach((button, index) => {
      button.disabled = true;

      if (index === item.correct) {
        button.style.background = "#d9f8e3";
        button.style.borderColor = "#238653";
      } else if (index === selected) {
        button.style.background = "#ffe1e1";
        button.style.borderColor = "#c74b4b";
      }
    });

    const feedback = panel.querySelector("#learning-feedback");
    feedback.hidden = false;
    feedback.textContent =
      (correct ? "🎉 Correct! " : "🌱 Good try! ") + item.feedback;

    panel.querySelector("button:nth-last-child(2)").hidden = false;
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
    const panel = getPanel();
    const total = lessons[category].questions.length;

    panel.innerHTML = `
      <h2>🌟 Well Done!</h2>
      <h3>${lessons[category].title}</h3>
      <p>You scored ${score} out of ${total}.</p>
      <p>${score === total
        ? "Fantastic! You got every answer right!"
        : "Keep practising. You are learning every day!"}</p>
    `;

    const retry = document.createElement("button");
    retry.textContent = "Try Again";
    retry.style.cssText =
      "padding:12px 20px;background:#203d66;color:white;" +
      "border:0;border-radius:9px;cursor:pointer;";

    retry.addEventListener("click", () => openLesson(category));
    panel.appendChild(retry);

    const close = document.createElement("button");
    close.textContent = "Back to Learning Hub";
    close.style.cssText =
      "padding:12px 20px;margin-left:8px;background:#64748b;" +
      "color:white;border:0;border-radius:9px;cursor:pointer;";

    close.addEventListener("click", () => {
      panel.hidden = true;
    });

    panel.appendChild(close);
  }

  document.addEventListener("click", event => {
    const button = event.target.closest(
      "[data-category], [data-lesson], .start-learning"
    );

    if (!button) return;

    const selected =
      button.dataset.category ||
      button.dataset.lesson ||
      button.closest("[id]")?.id;

    if (lessons[selected]) {
      event.preventDefault();
      openLesson(selected);
    }
  });

  console.log("LearnFunGames learning activities loaded.");
})();
