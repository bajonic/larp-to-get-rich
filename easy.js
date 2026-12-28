let score = 0;

function clicker() {
    score++;

    document.getElementById("score").innerText = "Score: " + score;

    console.log(score);
}