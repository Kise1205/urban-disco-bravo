# 🧠 Memory Match Game - Thuan Nguyen Project Bravo

### Infomation
- **Course**: CIS 376
- **Instructor**: Dr. Barry Cumbie
- **Author**: Thuan Nguyen
- **Date**: October 13th 2025

### 🎮 Project Overview
This is a small single-page **Memory Card Game** built with **HTML5, Bootstrap 5, CSS, jQuery, and JavaScript**.  
Players flip two cards at a time to find matching pairs. The game tracks moves and matches, stores the player’s name and stats in browser cookies, and displays progress live.

---

### 🖼️ Wireframe
A wireframe was created to outline the structure of the homepage before development.  

![Wireframe](https://github.com/Kise1205/urban-disco-bravo/issues/3)  


---

### 🚀 Deployment
**Play Game:** [https://kise1205.github.io/urban-disco-bravo/](https://kise1205.github.io/urban-disco-bravo/)  
**Source Code:** [https://github.com/Kise1205/urban-disco-bravo](https://github.com/Kise1205/urban-disco-bravo)

---

**How to Play:**
1. Click any two cards to reveal symbols.  
2. If they match, they stay face-up.  
3. Continue until all pairs are matched.  
4. When the round finishes, your stats (moves + matches) are saved to a cookie.  

---

### ⚙️ Technologies Used
- **HTML5** – semantic structure with header, main, footer  
- **Bootstrap 5** – responsive layout, navbar, modal  
- **CSS3** – custom styles, hover effects, responsive grid  
- **JavaScript (ES + jQuery)** – DOM interaction and gameplay logic  
- **Cookies** – persist player name and last game stats  

---

### 🧠 Code Snippet
```js
// "Shuffle Cards"
deck = symbols.concat(symbols);
deck.sort(function() { return Math.random() - 0.5; });
```
#### ➡️ Explanation: 
    This snippet duplicates the array of card symbols and uses a simple random sort to shuffle them each time the game starts.
    It ensures the cards appear in a new random order every round.

---

```js
// "Flip Cards"
function flipCard(card) {
  if (card.hasClass("flipped") || card.hasClass("matched")) return;
  if (secondCard) return;

  card.addClass("flipped");
  card.text(card.attr("data-symbol"));

  if (!firstCard) {
    firstCard = card;
  } else {
    secondCard = card;
    moves++;
    $("#status").text("Moves: " + moves + " | Matches: " + matches);
    checkMatch();
  }
}
```
#### ➡️ Explanation: 
    Handles the click event for each card.  
    Ensures only two cards can be flipped at once and updates move count.

---

```js
// "Check Win"
function checkWin() {
  if (matches === symbols.length) {
    console.log("🏆 " + playerName + " completed the game!");
    console.log("Moves:", moves, "| Matches:", matches);

    var stats = "Name: " + playerName + ", Moves: " + moves + ", Matches: " + matches;
    setCookie("playerStats", stats, 7);

    console.log("✅ Stats saved to cookie!");
    console.log("📦 Cookie data:", getCookie("playerStats"));

    setTimeout(function() {
      alert("🎉 Great job, " + playerName + "! You finished in " + moves + " moves.");
    }, 400);
  }
}
```
#### ➡️ Explanation: 
    When a round finishes, the player's data is stored in a cookie allowing stats to persist after refresh.

---

### 🤝 Credit & Disclosure

- Created by: Thuan Nguyen

- Collaboration: With my brother and a bit of assistance of AI for JS parts

