const quizQuestions = [
    { question: "What is the capital of France?", answer: "paris" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "What is 5 + 7?", answer: "12" },
    { question: "Who is the President of Russia?", answer: "vladimir putin" },
    { question: "Which language is used for web development?", answer: "javascript" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer !== null &&
            userAnswer.toLowerCase().trim() === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer!");
        } else {
            alert("Wrong Answer! Correct answer: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz()