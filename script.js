const questions = [
  {
    question: "Q1. 理想の休日は？",
    answers: ["自然の中でゆっくり", "街で買い物", "家でのんびり", "旅行に行く"]
  },
  {
    question: "Q2. 男性に一番求めるものは？",
    answers: ["誠実さ", "面白さ", "見た目", "お金"]
  },
  {
    question: "Q3. デートで行きたい場所は？",
    answers: ["海", "カフェ", "温泉", "高級レストラン"]
  },
  {
    question: "Q4. 頼れる男性は好き？",
    answers: ["かなり好き", "普通", "少し苦手", "分からない"]
  },
  {
    question: "Q5. 仕事を頑張る男性をどう思う？",
    answers: ["とても魅力的", "普通", "忙しすぎるのは苦手", "あまり気にしない"]
  },
  {
    question: "Q6. 年上男性はあり？",
    answers: ["かなりあり", "少しあり", "同年代が良い", "年下が良い"]
  },
  {
    question: "Q7. 行動力のある男性は？",
    answers: ["好き", "まあまあ好き", "落ち着いた人が良い", "苦手"]
  },
  {
    question: "Q8. 将来性は大事？",
    answers: ["かなり大事", "少し大事", "今が楽しければ良い", "気にしない"]
  },
  {
    question: "Q9. 一緒にいて安心できる人が良い？",
    answers: ["絶対に良い", "できれば良い", "刺激がある方が良い", "分からない"]
  },
  {
    question: "Q10. 最後に直感で選ぶなら？",
    answers: ["誠実な経営者タイプ", "明るい友達タイプ", "クールな都会タイプ", "自由な旅人タイプ"]
  }
];

let currentQuestion = 0;

const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");

function showQuestion() {
  questionText.textContent = questions[currentQuestion].question;
  answerButtons.innerHTML = "";

  questions[currentQuestion].answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.onclick = nextQuestion;
    answerButtons.appendChild(button);
  });
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
}

function restartQuiz() {
  currentQuestion = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  showQuestion();
}

showQuestion();
