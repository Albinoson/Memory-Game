let memoryCards = [
    "🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🦁", "🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🦁"
] 

function shuffleCards() {
    for (let i = memoryCards.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i+1))
        let temp = memoryCards[i]
        memoryCards[i] = memoryCards[j]
        memoryCards[j] = temp
    }
}

shuffleCards()

let allSpans = document.querySelectorAll("span");

for (let i = 0; i < allSpans.length; i++) {
    allSpans[i].textContent = memoryCards[i];
    
}

let firstCard = null;
let secondCard = null;

function flipCard(event) {
    let card = event.currentTarget;
    
    // Don't flip if already flipped
    if (card.classList.contains('flipped')) {
        return;
    }
    
    // Flip the card by adding the class
    card.classList.add('flipped');
    
    // Track which card was flipped
    if (firstCard === null) {
        firstCard = card;
    } else {
        secondCard = card;
        
        // Get the emojis to compare
        let emoji1 = firstCard.querySelector("span").textContent;
        let emoji2 = secondCard.querySelector("span").textContent;
        
        if (emoji1 === emoji2) {
            // Match! Cards stay flipped
            
            // Check for win
            let allCards = document.querySelectorAll(".card");
            let flippedCount = 0;
            for (let i = 0; i < allCards.length; i++) {
                if (allCards[i].classList.contains('flipped')) {
                    flippedCount++;
                }
            }
            if (flippedCount === 16) {
                document.getElementById("message").style.display = "block";
            }
        } else {
            // No match - flip back after delay
            let card1 = firstCard;
            let card2 = secondCard;
            
            setTimeout(function() {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
            }, 1000);
        }
        
        // Reset
        firstCard = null;
        secondCard = null;
    }
}
