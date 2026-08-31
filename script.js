/* =========================================
   RAGER
========================================= */


// Screens

const startScreen =
    document.getElementById("startScreen");

const gameScreen =
    document.getElementById("gameScreen");

const finalScreen =
    document.getElementById("finalScreen");


// Buttons

const startButton =
    document.getElementById("startButton");

const restartButton =
    document.getElementById("restartButton");


// Game elements

const board =
    document.getElementById("board");

const timerDisplay =
    document.getElementById("timer");

const levelDisplay =
    document.getElementById("levelNumber");

const message =
    document.getElementById("message");

const totalTimeDisplay =
    document.getElementById("totalTime");

const trollOverlay =
    document.getElementById("trollOverlay");


// Game settings

const SIZE = 10;

const LEVELS = 5;

const LEVEL_TIME = 5;


// Game state

let level = 1;

let playerRow = 5;
let playerCol = 5;

let cells = [];

let dangerCells = [];

let gameTimer;

let dangerTimer;

let levelStartTime;

let totalStartTime;

let gameRunning = false;


// =========================================
// START GAME
// =========================================

startButton.addEventListener(
    "click",
    startGame
);


restartButton.addEventListener(
    "click",
    restartGame
);


function startGame() {

    startScreen.classList.add(
        "hidden"
    );

    gameScreen.classList.remove(
        "hidden"
    );


    level = 1;

    totalStartTime = Date.now();


    startLevel();

}


// =========================================
// START LEVEL
// =========================================

function startLevel() {

    gameRunning = true;


    levelDisplay.textContent =
        level;


    playerRow = 5;
    playerCol = 5;


    createBoard();


    levelStartTime =
        Date.now();


    clearInterval(
        dangerTimer
    );


    // Danger changes faster each level

    const dangerSpeed =

        Math.max(
            900 - level * 130,
            220
        );


    changeDanger();


    dangerTimer = setInterval(

        changeDanger,

        dangerSpeed

    );


    message.textContent =

        getLevelMessage();


    startTimer();

}


// =========================================
// CREATE BOARD
// =========================================

function createBoard() {

    board.innerHTML = "";

    cells = [];


    for (

        let row = 0;

        row < SIZE;

        row++

    ) {

        for (

            let col = 0;

            col < SIZE;

            col++

        ) {

            const cell =

                document.createElement(
                    "div"
                );


            cell.classList.add(
                "cell"
            );


            board.appendChild(
                cell
            );


            cells.push(
                cell
            );

        }

    }


    renderPlayer();

}


// =========================================
// GET CELL
// =========================================

function getCell(

    row,
    col

) {

    return cells[
        row * SIZE + col
    ];

}


// =========================================
// PLAYER
// =========================================

function renderPlayer() {

    cells.forEach(

        cell => {

            cell.innerHTML = "";

        }

    );


    const playerCell =

        getCell(

            playerRow,
            playerCol

        );


    const player =

        document.createElement(
            "div"
        );


    player.classList.add(
        "player"
    );


    // Troll face

    player.textContent =
        "😈";


    playerCell.appendChild(
        player
    );

}


// =========================================
// DANGER
// =========================================

function changeDanger() {

    if (!gameRunning)
        return;


    // Remove old danger

    cells.forEach(

        cell =>

            cell.classList.remove(
                "danger"
            )

    );


    dangerCells = [];


    // More danger each level

    const dangerAmount =

        18 +
        level * 8;


    for (

        let i = 0;

        i < dangerAmount;

        i++

    ) {

        let index =

            Math.floor(

                Math.random()
                * cells.length

            );


        const cell =

            cells[index];


        // Don't make player position danger

        const playerIndex =

            playerRow
            * SIZE
            + playerCol;


        if (

            index ===
            playerIndex

        ) {

            continue;

        }


        cell.classList.add(
            "danger"
        );


        dangerCells.push(
            index
        );

    }


    // Check player again

    checkCollision();

}


// =========================================
// MOVE PLAYER
// =========================================

function movePlayer(

    direction

) {

    if (!gameRunning)
        return;


    let newRow =
        playerRow;

    let newCol =
        playerCol;


    // Ragebait controls sometimes swap 😈

    const trollMode =

        level >= 3
        &&
        Math.random()
        < 0.12;


    if (trollMode) {

        message.textContent =

            "oops.";

        direction =

            getOppositeDirection(
                direction
            );

    }


    if (

        direction === "up"

    ) {

        newRow--;

    }


    if (

        direction === "down"

    ) {

        newRow++;

    }


    if (

        direction === "left"

    ) {

        newCol--;

    }


    if (

        direction === "right"

    ) {

        newCol++;

    }


    // Board limits

    if (

        newRow < 0
        ||
        newRow >= SIZE
        ||
        newCol < 0
        ||
        newCol >= SIZE

    ) {

        rageMessage();

        return;

    }


    playerRow =
        newRow;

    playerCol =
        newCol;


    renderPlayer();


    checkCollision();

}


// =========================================
// OPPOSITE DIRECTION
// =========================================

function getOppositeDirection(
    direction
) {

    const opposite = {

        up: "down",

        down: "up",

        left: "right",

        right: "left"

    };


    return opposite[
        direction
    ];

}


// =========================================
// COLLISION
// =========================================

function checkCollision() {

    const playerIndex =

        playerRow
        * SIZE
        + playerCol;


    if (

        dangerCells.includes(
            playerIndex
        )

    ) {

        loseLevel();

    }

}


// =========================================
// LOSE LEVEL
// =========================================

function loseLevel() {

    if (!gameRunning)
        return;


    gameRunning = false;


    clearInterval(
        gameTimer
    );

    clearInterval(
        dangerTimer
    );


    message.textContent =

        "YOU LOST.";

    
    setTimeout(

        () => {

            message.textContent =

                "ANYWAY...";


            setTimeout(

                nextLevel,

                700

            );

        },

        700

    );

}


// =========================================
// TIMER
// =========================================

function startTimer() {

    clearInterval(
        gameTimer
    );


    gameTimer = setInterval(

        () => {

            const elapsed =

                (
                    Date.now()
                    - levelStartTime
                )
                / 1000;


            const remaining =

                Math.max(

                    0,

                    LEVEL_TIME
                    - elapsed

                );


            timerDisplay.textContent =

                remaining.toFixed(
                    2
                );


            if (

                remaining <= 0

            ) {

                winLevel();

            }

        },

        30

    );

}


// =========================================
// WIN LEVEL
// =========================================

function winLevel() {

    if (!gameRunning)
        return;


    gameRunning = false;


    clearInterval(
        gameTimer
    );

    clearInterval(
        dangerTimer
    );


    message.textContent =

        "YOU SURVIVED!";


    setTimeout(

        () => {

            message.textContent =

                "COOL. NEXT.";

            
            setTimeout(

                nextLevel,

                600

            );

        },

        600

    );

}


// =========================================
// NEXT LEVEL
// =========================================

function nextLevel() {

    level++;


    if (

        level > LEVELS

    ) {

        finalTroll();

        return;

    }


    startLevel();

}


// =========================================
// LEVEL MESSAGES
// =========================================

function getLevelMessage() {

    const messages = {

        1:

            "Easy. Probably.",

        2:

            "Still easy, right?",

        3:

            "Controls might be normal.",

        4:

            "You are doing great. 😈",

        5:

            "FINAL LEVEL. YOU GOT THIS."

    };


    return messages[
        level
    ];

}


// =========================================
// RAGE MESSAGE
// =========================================

function rageMessage() {

    const messages = [

        "NOPE.",

        "WHERE ARE YOU GOING?",

        "THAT'S A WALL.",

        "NICE TRY.",

        "BRO."

    ];


    message.textContent =

        messages[
            Math.floor(

                Math.random()
                * messages.length

            )
        ];

}


// =========================================
// KEYBOARD
// =========================================

document.addEventListener(

    "keydown",

    event => {

        if (!gameRunning)
            return;


        const key =

            event.key.toLowerCase();


        const controls = {

            arrowup: "up",

            w: "up",

            arrowdown: "down",

            s: "down",

            arrowleft: "left",

            a: "left",

            arrowright: "right",

            d: "right"

        };


        if (

            controls[key]

        ) {

            event.preventDefault();


            movePlayer(

                controls[key]

            );

        }

    }

);


// =========================================
// MOBILE BUTTONS
// =========================================

document.querySelectorAll(

    ".control-btn"

).forEach(

    button => {

        button.addEventListener(

            "click",

            () => {

                movePlayer(

                    button.dataset
                        .direction

                );

            }

        );

    }

);


// =========================================
// FINAL TROLL
// =========================================

function finalTroll() {

    gameScreen.classList.add(
        "hidden"
    );


    trollOverlay.classList.remove(
        "hidden"
    );


    // Fake win

    document.getElementById(
        "trollText"
    ).textContent =

        "YOU WON!";


    setTimeout(

        () => {

            document.getElementById(
                "trollText"
            ).textContent =

                "SIKE.";


            setTimeout(

                showFinalScreen,

                1500

            );

        },

        1200

    );

}


// =========================================
// FINAL SCREEN
// =========================================

function showFinalScreen() {

    trollOverlay.classList.add(
        "hidden"
    );


    finalScreen.classList.remove(
        "hidden"
    );


    const totalSeconds =

        Math.floor(

            (
                Date.now()
                - totalStartTime
            )
            / 1000

        );


    const minutes =

        Math.floor(
            totalSeconds
            / 60
        );


    const seconds =

        totalSeconds
        % 60;


    totalTimeDisplay.textContent =

        `${minutes} minutes and ${seconds} seconds`;

}


// =========================================
// RESTART
// =========================================

function restartGame() {

    finalScreen.classList.add(
        "hidden"
    );


    startGame();

}
