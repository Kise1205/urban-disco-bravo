const symbols = ["🍎","🍌","🍒","🍇","🍉","🍋","🍓","🍑"];
let deck = [];
let firstCard = null;
let secondCard = null;
let moves = 0;
let matches = 0;
let playerName = "Player";

// ====== COOKIE FUNCTIONS ======
function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
  const expires = "expires=" + d.toUTCString();
  document.cookie = name + "=" + encodeURIComponent(value) + ";" + expires + ";path=/";
}

function getCookie(name) {
  const cookies = document.cookie.split(";");
  for (let c of cookies) {
    c = c.trim();
    if (c.startsWith(name + "=")) {
      return decodeURIComponent(c.substring(name.length + 1));
    }
  }
  return "";
}

// ====== GAME FUNCTIONS ======
function startGame() {
  // Get saved name from cookie or ask again
  const savedName = getCookie("playerName");
  if (savedName) {
    playerName = savedName;
  } else {
    playerName = prompt("Enter your name:") || "Player";
    setCookie("playerName", playerName, 7);
  }

  // Reset state
  deck = symbols.concat(symbols);
  deck.sort(() => Math.random() - 0.5);
  firstCard = null;
  secondCard = null;
  moves = 0;
  matches = 0;

  $("#greeting").text("Welcome, " + playerName + "!");
  $("#status").text("Moves: 0 | Matches: 0");

  // Build board
  $("#gameBoard").empty();
  for (let i = 0; i < deck.length; i++) {
    let card = $("<div class='col'><div class='card-tile'>?</div></div>");
    card.find(".card-tile").attr("data-symbol", deck[i]);
    card.find(".card-tile").on("click", flipCard);
    $("#gameBoard").append(card);
  }

  console.clear();
  console.log("🎮 New game started for:", playerName);
}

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

function checkMatch() {
  if (firstCard.data("symbol") === secondCard.data("symbol")) {
    firstCard.addClass("matched");
    secondCard.addClass("matched");
    matches++;
    $("#status").text("Moves: " + moves + " | Matches: " + matches);
    resetTurn();
    checkWin();
  } else {
    setTimeout(() => {
      firstCard.removeClass("flipped").text("?");
      secondCard.removeClass("flipped").text("?");
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
}

function checkWin() {
  if (matches === symbols.length) {
    console.log("🏆 Game completed by", playerName);
    console.log("Moves:", moves, "| Matches:", matches);

    // Save stats to cookie
    const stats = `Name: ${playerName}, Moves: ${moves}, Matches: ${matches}`;
    setCookie("playerStats", stats, 7);

    // Show saved cookie info in console
    console.log("✅ Stats saved to cookie!");
    console.log("📦 Cookie data:", getCookie("playerStats"));

    setTimeout(() => {
      alert("🎉 Good job, " + playerName + "! You finished in " + moves + " moves.");
      
    }, 300);
  }
}

// ====== RESET BUTTON ======
$("#resetBtn").on("click", startGame);

// ====== ON PAGE LOAD ======
$(document).ready(function() {
  startGame();
  const savedStats = getCookie("playerStats");
  if (savedStats) {
    console.log("📋 Last saved stats:", savedStats);
  }
  console.log("💡 Easter Egg: type secretMessage() in console!");
});

// ====== SIMPLE EASTER EGG ======
function secretMessage() {
  console.log("👋 Hello " + playerName + "! Keep going!");
}

// Handle player name form
$("#playerForm").on("submit", function (e) {
  e.preventDefault();
  const input = $("#playerName").val().trim();

  if (input.length < 2) {
    alert("Please enter a valid name.");
    return;
  }

  // Save name to cookie
  playerName = input;
  document.cookie = `playerName=${playerName}; expires=Fri, 31 Dec 2027 23:59:59 GMT; path=/`;

  // Update greeting immediately
  $("#greeting").text("Welcome, " + playerName + "!");

  // Close modal safely
  const modal = bootstrap.Modal.getInstance($("#playerModal")[0]);
  modal.hide();

  // Log update in console
  console.log("👤 Player name changed to:", playerName);
});
