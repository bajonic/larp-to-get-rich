let score = 0;
let clickPower = 1;
let multiplier = 1;

const clickButton = document.getElementById("clickButton");

clickButton.addEventListener("click", function() {
    score += clickPower * multiplier;
    updateScore();
});

function updateScore() {
    document.getElementById("score").textContent = Math.floor(score);
}

const openShop = document.getElementById("openShop");
const shopOverlay = document.getElementById("shopOverlay");
const closeShop = document.getElementById("closeShop");

openShop.addEventListener("click", function() {
    shopOverlay.classList.add('active');
});

closeShop.addEventListener("click", function() {
    shopOverlay.classList.remove("active");
});

shopOverlay.addEventListener("click", function(event){
    if (event.target === shopOverlay) {
        shopOverlay.classList.remove("active");
    }
});

document.addEventListener("keydown", function(event){
    if ()
})
