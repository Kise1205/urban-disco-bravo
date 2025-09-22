document.
    addEventListener("DOMContentLoaded",()=>{
    console.log("we workin'!");
    
    const randomDeckOfCards = makeDeckOfCards();
    console.log(makeDeckOfCards());
    //todo: make 'em random
    let j = 1;
    randomDeckOfCards.forEach((j,randomDeckOfCards) =>
        document.getElementById('stackOfCards').append(randomDeckOfCards + j)
);
    

    // document.getElementById('btnClicky').addEventListener('click',btnClicky);
    }
);

function makeDeckOfCards(){

    const suits = ["❤️","♠️","♦️","♣️"];

    let deck = [];

    for(let i = 1; i <= 13; i++){
        suits.forEach((suit) => {console.log(suit,i);
        deck.push(suit);
    });
        
    }
    return deck;
}