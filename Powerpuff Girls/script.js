const screens = document.querySelectorAll('.screen');
const choose_girls_btns = document.querySelectorAll('.choose-girls-btn');
const start_btn = document.getElementById('start-btn');
const game_container = document.getElementById('game-container');
const timeEl = document.getElementById('time');
const scoreEl = document.getElementById('score');
const message = document.getElementById('message');

let seconds = 0;
let score = 0;
let selected_girls = {};

start_btn.addEventListener('click', () => screens[0].classList.add('up'));

choose_girls_btns.forEach(btn => {
    btn.addEventListener('click', () => {
        const img = btn.querySelector('img');
        const src = img.getAttribute('src');
        const alt = img.getAttribute('alt');

        selected_girls = { src, alt };

        screens[1].classList.add('up');
        setTimeout(createGirls, 1000);
        startGame();
    });
});

function startGame() {
    setInterval(increaseTime, 1000);
}

function increaseTime() {
    let m = Math.floor(seconds / 60);
    let s = seconds % 60;

    m = m < 10 ? `0${m}` : m;
    s = s < 10 ? `0${s}` : s;

    timeEl.innerHTML = `Time: ${m}:${s}`;
    seconds++;
}

function createGirls() {
    const girls = document.createElement('div');
    girls.classList.add('girls');

    const { x, y } = getRandomLocation();

    girls.style.top = `${y}px`;
    girls.style.left = `${x}px`;

    girls.innerHTML = `
        <img src="${selected_girls.src}" 
             alt="${selected_girls.alt}" 
             style="transform: rotate(${Math.random() * 360}deg)" />
    `;

    girls.addEventListener('click', catchGirls);

    game_container.appendChild(girls);
}

function getRandomLocation() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const x = Math.random() * (width - 200) + 100;
    const y = Math.random() * (height - 200) + 100;

    return { x, y };
}

function catchGirls() {
    increaseScore();

    this.classList.add('caught');

    setTimeout(() => this.remove(), 2000);

    addGirls();
}

function addGirls() {
    setTimeout(createGirls, 1000);
    setTimeout(createGirls, 1500);
}

function increaseScore() {
    score++;

    if (score > 19) {
        message.classList.add('visible');
    }

    scoreEl.innerHTML = `Score: ${score}`;
}