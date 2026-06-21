// ======================
// SCREEN NAVIGATION
// ======================

const screens = {
    welcome: document.getElementById("welcome-screen"),
    memory: document.getElementById("memory-screen"),
    maze: document.getElementById("maze-screen"),
    envelope: document.getElementById("envelope-screen"),
    message: document.getElementById("message-screen"),
    book: document.getElementById("book-screen"),
    final: document.getElementById("final-screen")
};

function showScreen(screen){
    Object.values(screens).forEach(s=>{
        s.classList.remove("active");
    });

    screen.classList.add("active");
}

// ======================
// START BUTTON
// ======================

document
.getElementById("startBtn")
.addEventListener("click",()=>{

    showScreen(screens.memory);

});

// ======================
// MEMORY GAME
// ======================

const memoryBoard =
document.getElementById("memory-board");

const icons = [
"💜","💜",
"🦋","🦋",
"🌸","🌸",
"🎂","🎂",
"🎁","🎁",
"⭐","⭐",
"📖","📖",
"✉️","✉️"
];

icons.sort(()=>Math.random()-0.5);

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matches = 0;

icons.forEach(icon=>{

    const card =
    document.createElement("div");

    card.classList.add("card");

    card.dataset.icon = icon;

    card.innerHTML = icon;

    card.addEventListener("click",()=>{

        if(lockBoard) return;

        if(card === firstCard) return;

        card.classList.add("flipped");

        if(!firstCard){

            firstCard = card;
            return;
        }

        secondCard = card;

        lockBoard = true;

        if(
            firstCard.dataset.icon ===
            secondCard.dataset.icon
        ){

            matches++;

            firstCard = null;
            secondCard = null;
            lockBoard = false;

            if(matches === 8){

                setTimeout(()=>{

                    alert("💜 Memory Complete!");

                    showScreen(screens.maze);

                    drawMaze();

                },500);

            }

        }else{

            setTimeout(()=>{

                firstCard.classList.remove("flipped");
                secondCard.classList.remove("flipped");

                firstCard = null;
                secondCard = null;

                lockBoard = false;

            },800);

        }

    });

    memoryBoard.appendChild(card);

});

// ======================
// MAZE GAME
// ======================

const mazeMap = [

["W","W","W","W","W","W","W"],
["W","P"," "," ","F"," ","W"],
["W"," ","W","W"," "," ","W"],
["W"," "," ","K"," "," ","W"],
["W","W"," ","W","W"," ","W"],
["W"," "," "," "," ","D","W"],
["W","W","W","W","W","W","W"]

];

let playerX = 1;
let playerY = 1;

let flower = false;
let key = false;

const maze =
document.getElementById("maze");

function drawMaze(){

    maze.innerHTML="";

    maze.style.gridTemplateColumns=
    "repeat(7,60px)";

    for(let y=0;y<mazeMap.length;y++){

        for(let x=0;x<mazeMap[y].length;x++){

            const cell =
            document.createElement("div");

            cell.classList.add("cell");

            let value =
            mazeMap[y][x];

            if(
                x===playerX &&
                y===playerY
            ){

                cell.innerHTML="🧕";
                cell.classList.add("player");

            }
            else if(value==="W"){

                cell.classList.add("wall");

            }
            else if(value==="F"){

                cell.innerHTML="⭐";

            }
            else if(value==="K"){

                cell.innerHTML="🔑";

            }
            else if(value==="D"){

                cell.innerHTML="🚪";

            }

            maze.appendChild(cell);

        }

    }

}

function move(dx,dy){

    let nx = playerX + dx;
    let ny = playerY + dy;

    let target =
    mazeMap[ny][nx];

    if(target==="W") return;

    playerX = nx;
    playerY = ny;

    if(target==="F"){

        flower = true;

        mazeMap[ny][nx] = " ";

        document
        .getElementById("flower-status")
        .innerHTML = "✅";

    }

    if(target==="K"){

        if(!flower){

            alert(
            "Cari bunga dulu ⭐"
            );

            playerX -= dx;
            playerY -= dy;

            drawMaze();

            return;
        }

        key = true;

        mazeMap[ny][nx] = " ";

        document
        .getElementById("key-status")
        .innerHTML = "✅";

    }

    if(target==="D"){

        if(!key){

            alert(
            "Kamu butuh kunci 🔑"
            );

        }else{

            showScreen(
            screens.envelope
            );

        }

    }

    drawMaze();

}

document
.addEventListener("keydown",(e)=>{

    if(
        screens.maze.classList.contains("active")
    ){

        if(
            e.key==="ArrowUp" ||
            e.key==="w"
        ){
            move(0,-1);
        }

        if(
            e.key==="ArrowDown" ||
            e.key==="s"
        ){
            move(0,1);
        }

        if(
            e.key==="ArrowLeft" ||
            e.key==="a"
        ){
            move(-1,0);
        }

        if(
            e.key==="ArrowRight" ||
            e.key==="d"
        ){
            move(1,0);
        }

    }

});

// ======================
// ENVELOPE
// ======================

document
.getElementById("envelope")
.addEventListener("click",()=>{

    showScreen(
    screens.message
    );

});

// ======================
// LETTERS
// ======================

const messages = [
  `Thanks for helping me out when I was struggling, even though I know you were going through a hard time too.`,
  `Always remember no matter what happens you'll forever be my best friend because you were there for me when no one else ever was.`,
  `You are so much more beautiful than you think.`
];

let currentMessage=0;

document
.getElementById("nextMessage")
.addEventListener("click",()=>{

    currentMessage++;

    if(currentMessage < messages.length){
        document
        .getElementById("messageText")
        .innerHTML =
        messages[currentMessage];

    }else{

        showScreen(
        screens.book
        );

    }

});

// ======================
// BOOK
// ======================

let currentPage = 1;

document
.getElementById("nextPage")
.addEventListener("click",()=>{

    document
    .getElementById(
        "page"+currentPage
    )
    .classList
    .remove("active-page");

    currentPage++;

    if(currentPage <= 4){

        document
        .getElementById(
            "page"+currentPage
        )
        .classList
        .add("active-page");

    }else{

        showScreen(
        screens.final
        );

        createConfetti();

    }

});

// ======================
// CONFETTI
// ======================

function createConfetti(){

    const container =
    document.getElementById(
    "confetti-container"
    );

    for(let i=0;i<60;i++){

        const confetti =
        document.createElement("div");

        confetti.classList
        .add("confetti");

        confetti.innerHTML =
        ["🎊","💜","✨","🌸"]
        [Math.floor(
        Math.random()*4)];

        confetti.style.left =
        Math.random()*100+"vw";

        confetti.style.animationDelay =
        Math.random()*5+"s";

        container.appendChild(
        confetti
        );

    }

}