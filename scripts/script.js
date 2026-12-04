/**
 * Acadia Clark
 * File: script.js
 */

var cards = document.querySelectorAll(".group-card");
for (var i = 0; i < cards.length; i++) {
    cards[i].addEventListener("click", function () {
        this.classList.toggle("flipped");
    });
}