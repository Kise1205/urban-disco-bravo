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

### 🗺️ Page Map
- **index.html** → Homepage
- **/styles/style.css** → Custom styles  
- **/scripts/Scripts.js** → JavaScript functions  

---

### 🖼️ Wireframe
A wireframe was created to outline the structure of the homepage before development.  

![Wireframe](https://github.com/Kise1205/Project-Alpha/issues/3#issue-3423896524)  


---

### 🚀 Deployment
**Play Game:** [https://yourusername.github.io/memory-game/](https://yourusername.github.io/memory-game/)  
**Source Code:** [https://github.com/yourusername/memory-game](https://github.com/yourusername/memory-game)

---

### 🎯 Game Objective
Flip cards to match all pairs in the fewest moves possible.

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

### 🧩 Features
- ✅ 4×4 dynamic card grid (16 total)  
- ✅ Live move and match counter  
- ✅ Player name prompt + Bootstrap modal form  
- ✅ Stats saved in cookies and shown in console  
- ✅ Restart and re-shuffle function  
- ✅ Easter Egg: type `secretMessage()` in the console 

---

### 🧠 Code Snippet
```js
// "Shuffle Cards"
deck = symbols.concat(symbols);
deck.sort(() => Math.random() - 0.5);
```
#### ➡️ Explanation: 
    This snippet duplicates the array of card symbols and uses a simple random sort to shuffle them each time the game starts.
    It ensures the cards appear in a new random order every round.

---

```js
// "Flip Cards"
function flipCard() {
  let card = $(this);
  if (card.hasClass("flipped") || card.hasClass("matched")) return;
  if (secondCard) return;

  card.addClass("flipped").text(card.data("symbol"));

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
// "Save Stats in Cookies"
const stats = `Name: ${playerName}, Moves: ${moves}, Matches: ${matches}`;
setCookie("playerStats", stats, 7);

console.log("✅ Stats saved to cookie!");
console.log("📦 Cookie data:", getCookie("playerStats"));
```
#### ➡️ Explanation: 
    When a round finishes, the player's data is stored in a cookie
    that lasts seven days, allowing stats to persist after refresh.

---

### validation_links:
  html_validator: "https://validator.w3.org/nu/?doc=https%3A%2F%2Fyourusername.github.io%2Fmemory-game%2F"
  accessibility_checker: "https://wave.webaim.org/report#/https%3A%2F%2Fyourusername.github.io%2Fmemory-game%2F"

---

### 🤝 Credit & Disclosure

- Created by: Thuan Nguyen

- Collaboration: With my brother and a bit of assistance of AI for JS parts

