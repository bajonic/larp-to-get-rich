let score = 0;
let clickPower = 1;
let multiplier = 1;

let autoLevel = 0;
let doubleLevel = 0;

let = autoprice = 50;
let doublePrice = 100;

let cursorOwned = false;
let megaOwned = false;

const scoreDisplay = document.getElementById('score');
const clickButton = document.getElementById('clickButton');

const shopOverlay = document.getElementById('shopOverlay');

document.getElementById("openShop").addEventListener("click", () =>{
    shopOverlay.classList.add("active")
});

document.getElementById("closeShop").addEventListener("click", closeShop);

function closeShop() {
    shopOverlay.classList.remove("active");

}

shopOverlay.addEventListener("click", function(event) {
if (event.target === shopOverlay) {
    closeShop();
   }
});

document.addEventListener("keydown", function(event) {
    if(event.key === "Escape" ) {
        closeShop();
    }
});

clickButton.addEventListener("click", function() {
    score += clickPower * multiplier;
    updateGame();
});

document.getElementById("autoBuy").addEventListener("click", function() {
    if (score < autoPrice) return;

    score -= autopricel;
    autoLevel++;
})