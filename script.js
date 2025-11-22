const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
let modal = document.querySelector('.modal');
const startGame = document.querySelector('.start-game');
const gameOver = document.querySelector('.game-over');
const reStartButton = document.querySelector('.btn-restart');
let highScoreElement = document.querySelector('#high-score');
let scoreElement = document.querySelector('#score');
let timeElement = document.querySelector('#time');

const blockHeight = 30;
const blockWidth = 30;

let highScore = localStorage.getItem('highScore') || 0;
let score = 0;
let time = `00:00`;
highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

const blocks = [];
let snake = [{
    x: 3, y: 6
}, {
    x: 3, y: 7
}, {
    x: 3, y: 8
}]

let direction = 'right';

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add('foodColor');

    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y };
    } else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y };
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        // alert("Game Over");
        clearInterval(intervalId);
        modal.style.display = 'flex';
        startGame.style.display = 'none';
        gameOver.style.display = 'flex';
        return;
    }

    //food eaten condition
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('foodColor');
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        blocks[`${food.x}-${food.y}`].classList.add('foodColor');
        snake.unshift(head);

        score += 10;
        scoreElement.innerText = score;

        if(score > highScore){
            highScore = score;
            localStorage.setItem('highScore', highScore.toString());
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('snakeColor');
    });

    snake.unshift(head);
    snake.pop();
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('snakeColor');

    })
}

// intervalId = setInterval(() => {

//     render();
// }, 300);

startButton.addEventListener('click', () => {
    modal.style.display = 'none';
    intervalId = setInterval(() => { render() }, 300);
    timerIntervalId = setInterval(() => {
        let [mins, secs] = time.split(':').map(Number);

        if(secs === 59){
            mins += 1;
            secs = 0;
        }else{
            secs += 1;
        }

        time = `${mins}:${secs}`
        timeElement.innerText = time;
    }, 1000)
});

reStartButton.addEventListener('click', resetGame);

function resetGame() {

    blocks[`${food.x}-${food.y}`].classList.remove('foodColor');
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('snakeColor');
    });


    score = 0;
    time = `00:00`;
    
    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;
    
    modal.style.display = 'none';
    snake = [{
        x: 3, y: 6
    }, {
        x: 3, y: 7
    }, {
        x: 3, y: 8
    }]

    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    intervalId = setInterval(() => { render() }, 300);
}

addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        direction = 'up';
    } else if (e.key === "ArrowDown") {
        direction = 'down';
    } else if (e.key === "ArrowLeft") {
        direction = 'left';
    } else if (e.key === "ArrowRight") {
        direction = 'right';
    }
});