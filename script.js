
let questions = [
    { question: "Qual técnica você usaria para lidar com objeções?", options: ["Escuta ativa", "Ignorar", "Interromper"], answer: "Escuta ativa" },
    { question: "Como iniciar uma negociação?", options: ["Com empatia", "Com imposição", "Com julgamento"], answer: "Com empatia" },
    { question: "O que fazer após ouvir a objeção?", options: ["Responder com argumentos", "Ficar em silêncio", "Mudar de assunto"], answer: "Responder com argumentos" }
];

let currentQuestion = 0;

function startGame() {
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("game-screen").style.display = "block";
    playSound("start.mp3");
    showQuestion();
}

function showQuestion() {
    let q = questions[currentQuestion];
    let container = document.getElementById("question-container");
    container.innerHTML = "<h3>" + q.question + "</h3>";
    q.options.forEach(opt => {
        let btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt);
        container.appendChild(btn);
    });
}

function checkAnswer(selected) {
    let correct = questions[currentQuestion].answer;
    if (selected === correct) {
        document.getElementById("semaforo-img").src = "semaforo_green.png";
        playSound("green.mp3");
        animateCar();
        currentQuestion++;
        if (currentQuestion < questions.length) {
            setTimeout(() => {
                document.getElementById("semaforo-img").src = "semaforo_red.png";
                showQuestion();
            }, 2000);
        } else {
            setTimeout(() => {
                document.getElementById("game-screen").style.display = "none";
                document.getElementById("end-screen").style.display = "block";
                playSound("finish.mp3");
            }, 2000);
        }
    } else {
        alert("Resposta incorreta! Tente novamente.");
    }
}

function animateCar() {
    let car = document.getElementById("car-animation");
    car.style.display = "block";
    setTimeout(() => {
        car.style.display = "none";
    }, 2000);
}

function playSound(file) {
    let audio = new Audio(file);
    audio.play();
}
