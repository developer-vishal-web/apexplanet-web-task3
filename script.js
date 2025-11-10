// --- Carousel ---
const pics = [
  "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"
];
let imgIndex = 0;
const slideEl = document.getElementById('slide');
document.querySelector('.next-btn').onclick = function() {
  imgIndex = (imgIndex + 1) % pics.length;
  slideEl.src = pics[imgIndex];
};
document.querySelector('.prev-btn').onclick = function() {
  imgIndex = (imgIndex - 1 + pics.length) % pics.length;
  slideEl.src = pics[imgIndex];
};

// --- Interesting Quiz ---
const quizQuestions = [
  {
    question: "JavaScript was originally called what?",
    options: [ "Mocha", "Latte", "JScript", "CoffeeScript" ],
    answer: "Mocha"
  },
  {
    question: "Which tag is used for the largest heading in HTML?",
    options: [ "<h1>", "<head>", "<header>", "<title>" ],
    answer: "<h1>"
  },
  {
    question: "CSS property to make bold text is?",
    options: [ "fontBold", "font-weight", "bold", "weight" ],
    answer: "font-weight"
  },
  {
    question: "What year was React.js first released?",
    options: ["2013", "2015", "2012", "2016"],
    answer: "2013"
  }
];

let currentQ = 0;
let userScore = 0;

function showQuizQuestion() {
  const q = quizQuestions[currentQ];
  document.getElementById('questions').textContent = q.question;
  const optDiv = document.getElementById('options');
  optDiv.innerHTML = "";
  q.options.forEach(optTxt => {
    const opt = document.createElement('div');
    opt.className = "option";
    opt.textContent = optTxt;
    opt.onclick = () => handleQuizAnswer(opt, optTxt);
    optDiv.appendChild(opt);
  });
}
function handleQuizAnswer(opt, chosen) {
  const correctAns = quizQuestions[currentQ].answer;
  document.querySelectorAll('.option').forEach(o => o.classList.remove('correct','incorrect'));
  if (chosen === correctAns) {
    opt.classList.add('correct');
    userScore++;
  } else {
    opt.classList.add('incorrect');
    document.querySelectorAll('.option').forEach(o => {
      if (o.textContent === correctAns) o.classList.add('correct');
    });
  }
  document.getElementById('score').textContent = `Score: ${userScore}`;
}
document.getElementById('next-btn').onclick = function() {
  currentQ = (currentQ + 1) % quizQuestions.length;
  showQuizQuestion();
};
showQuizQuestion();

// --- Random Quotes ---
const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs!",
  "Why do Java developers wear glasses? Because they don't see sharp.",
  "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
  "What is a programmer's favourite hangout place? Foo Bar."
];

async function fetchJoke() {
  const jokeTextEl = document.getElementById('joke-text');
  jokeTextEl.textContent = "Loading joke...";

  try {
    // Try live joke API with CORS proxy for localhost dev
    const resp = await fetch("https://corsproxy.io/?https://v2.jokeapi.dev/joke/Any?type=single");
    if (!resp.ok) throw new Error("Network response was not ok");
    const data = await resp.json();

    // "joke" property for single jokes. "setup"/"delivery" for two-part jokes (rare for this endpoint)
    if (data.joke) {
      jokeTextEl.textContent = data.joke;
    } else if (data.setup && data.delivery) {
      jokeTextEl.textContent = `${data.setup} — ${data.delivery}`;
    } else {
      throw new Error("Malformed API joke. Using fallback.");
    }
  } catch (err) {
    // Always fallback so user gets a joke!
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    jokeTextEl.textContent = randomJoke;
    console.log("Joke fetch error, serving local joke instead:", err);
  }
}

document.getElementById('new-joke-btn').onclick = fetchJoke;
fetchJoke();


