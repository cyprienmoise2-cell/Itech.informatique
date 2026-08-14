/* =====================================================
   TECHTALK - JAVASCRIPT
   ===================================================== */


/* =====================================================
   1. MODE SOMBRE
   ===================================================== */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

});


/* =====================================================
   2. SYSTÈME DE LIKE
   ===================================================== */

const likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const number = button.querySelector("span");

        let likes = parseInt(number.textContent);

        if (button.classList.contains("liked")) {

            likes--;

            button.classList.remove("liked");

            button.style.color = "";

        } else {

            likes++;

            button.classList.add("liked");

            button.style.color = "#2563eb";

        }

        number.textContent = likes;

    });

});


/* =====================================================
   3. QUIZ
   ===================================================== */

const questions = [

    {
        question: "Quel langage est principalement utilisé pour structurer une page web ?",

        answers: [
            "Python",
            "HTML",
            "Java",
            "SQL"
        ],

        correct: 1
    },

    {
        question: "Quel langage permet principalement de styliser une page web ?",

        answers: [
            "CSS",
            "Python",
            "PHP",
            "SQL"
        ],

        correct: 0
    },

    {
        question: "Quel langage permet de rendre une page web interactive ?",

        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "XML"
        ],

        correct: 2
    },

    {
        question: "Que signifie HTML ?",

        answers: [
            "Hyper Text Markup Language",
            "High Technology Modern Language",
            "Hyper Tool Machine Language",
            "Home Text Markup Language"
        ],

        correct: 0
    },

    {
        question: "Quel service peut héberger gratuitement un site statique comme notre projet ?",

        answers: [
            "GitHub Pages",
            "Photoshop",
            "Microsoft Word",
            "PowerPoint"
        ],

        correct: 0
    }

];


let currentQuestion = 0;

let score = 0;

let selectedAnswer = null;


/* =====================================================
   ÉLÉMENTS DU QUIZ
   ===================================================== */

const questionTitle =
    document.querySelector(".quiz-card h2");

const answersContainer =
    document.querySelector(".answers");

const submitButton =
    document.querySelector(".quiz-submit");

const quizTop =
    document.querySelector(".quiz-top");


/* =====================================================
   AFFICHER UNE QUESTION
   ===================================================== */

function showQuestion() {

    selectedAnswer = null;

    const question = questions[currentQuestion];

    questionTitle.textContent = question.question;

    answersContainer.innerHTML = "";

    question.answers.forEach(function (answer, index) {

        const button = document.createElement("button");

        button.className = "answer";

        button.textContent =
            String.fromCharCode(65 + index) + ". " + answer;

        button.addEventListener("click", function () {

            document
                .querySelectorAll(".answer")
                .forEach(function (btn) {
                    btn.style.borderColor = "";
                    btn.style.background = "";
                });

            button.style.borderColor = "#2563eb";

            button.style.background = "#eff6ff";

            selectedAnswer = index;

        });

        answersContainer.appendChild(button);

    });


    quizTop.innerHTML = `
        <span>
            Question ${currentQuestion + 1} / ${questions.length}
        </span>

        <span>
            🏆 ${score} points
        </span>
    `;

    submitButton.textContent =
        "Valider ma réponse →";

}


/* =====================================================
   VALIDATION
   ===================================================== */

submitButton.addEventListener("click", function () {

    if (selectedAnswer === null) {

        alert("⚠️ Choisis une réponse avant de continuer.");

        return;

    }


    const question = questions[currentQuestion];

    const answerButtons =
        document.querySelectorAll(".answer");


    if (selectedAnswer === question.correct) {

        score += 100;

        answerButtons[selectedAnswer].style.background =
            "#dcfce7";

        answerButtons[selectedAnswer].style.borderColor =
            "#22c55e";

        alert("🎉 Bonne réponse ! +100 points");

    } else {

        answerButtons[selectedAnswer].style.background =
            "#fee2e2";

        answerButtons[selectedAnswer].style.borderColor =
            "#ef4444";

        answerButtons[question.correct].style.background =
            "#dcfce7";

        answerButtons[question.correct].style.borderColor =
            "#22c55e";

        alert(
            "❌ Mauvaise réponse ! La bonne réponse était : " +
            question.answers[question.correct]
        );

    }


    currentQuestion++;


    if (currentQuestion < questions.length) {

        setTimeout(function () {

            showQuestion();

        }, 800);

    } else {

        setTimeout(function () {

            finishQuiz();

        }, 800);

    }

});


/* =====================================================
   FIN DU QUIZ
   ===================================================== */

function finishQuiz() {

    questionTitle.textContent =
        "🎉 Quiz terminé !";

    answersContainer.innerHTML = `
        <div style="
            text-align:center;
            padding:30px;
            font-size:20px;
        ">
            <p>
                Ton score final :
            </p>

            <strong style="
                display:block;
                font-size:45px;
                color:#2563eb;
                margin:15px;
            ">
                ${score} points
            </strong>

            <p>
                Bravo pour ta participation ! 🚀
            </p>
        </div>
    `;


    submitButton.textContent =
        "🔄 Recommencer le quiz";


    submitButton.onclick = function () {

        currentQuestion = 0;

        score = 0;

        showQuestion();

        submitButton.onclick = null;

    };

}


/* =====================================================
   DÉMARRER LE QUIZ
   ===================================================== */

showQuestion();
