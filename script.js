const player = document.getElementById("player");
const monster = document.getElementById("monster");

let playerX = 100;
let playerY = 100;

let monsterX = 700;
let monsterY = 300;

const speed = 10;

// PLAYER HARAKATI

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowLeft") {
        playerX -= speed;
    }

    if (e.key === "ArrowRight") {
        playerX += speed;
    }

    if (e.key === "ArrowUp") {
        playerY -= speed;
    }

    if (e.key === "ArrowDown") {
        playerY += speed;
    }

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";
});

// MONSTER QUUVADI

function moveMonster() {

    if (monsterX > playerX) {
        monsterX -= 2;
    }

    if (monsterX < playerX) {
        monsterX += 2;
    }

    if (monsterY > playerY) {
        monsterY -= 2;
    }

    if (monsterY < playerY) {
        monsterY += 2;
    }

    monster.style.left = monsterX + "px";
    monster.style.top = monsterY + "px";

    // TO'QNASHUV

    if (
        Math.abs(playerX - monsterX) < 40 &&
        Math.abs(playerY - monsterY) < 40
    ) {
        alert("SIZNI MAHLUQ USHLADI 👻");
        location.reload();
    }
}

setInterval(moveMonster, 20);