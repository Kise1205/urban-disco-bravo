var symbols = ["🍎","🍌","🍒","🍇","🍉","🍋","🍓","🍑"];
var deck = [];
var firstCard = null;
var secondCard = null;
var moves = 0;
var matches = 0;
var playerName = "Player";

// === Start or Reset the Game ===
function startGame() {
  // Get saved player name or ask user
  var savedName = getCookie("playerName");
  if (savedName) {
    playerName = savedName;
  } else {
    playerName = prompt("Enter your name:") || "Player";
    setCookie("playerName", playerName, 7);
  }

  // Reset variables
  deck = symbols.concat(symbols);
  deck.sort(function() { return Math.random() - 0.5; }); // shuffle
  firstCard = null;
  secondCard = null;
  moves = 0;
  matches = 0;

  // Update display
  $("#greeting").text("Welcome, " + playerName + "!");
  $("#status").text("Moves: 0 | Matches: 0");
  $("#gameBoard").empty();

  // Build 16 cards
  for (var i = 0; i < deck.length; i++) {
    var col = $("<div class='col'></div>");
    var card = $("<div class='card-tile'>?</div>");
    card.attr("data-symbol", deck[i]);
    card.on("click", function() {
      flipCard($(this));
    });
    col.append(card);
    $("#gameBoard").append(col);
  }

  console.log("🎮 New game started for:", playerName);
  var savedStats = getCookie("playerStats");
  if (savedStats) {
    console.log("📋 Last saved stats:", savedStats);
  }
}

// === Flip a Card ===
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

// === Check Match ===
function checkMatch() {
  if (firstCard.attr("data-symbol") === secondCard.attr("data-symbol")) {
    firstCard.addClass("matched");
    secondCard.addClass("matched");
    matches++;
    $("#status").text("Moves: " + moves + " | Matches: " + matches);
    resetTurn();
    checkWin();
  } else {
    setTimeout(function() {
      firstCard.removeClass("flipped").text("?");
      secondCard.removeClass("flipped").text("?");
      resetTurn();
    }, 700);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
}

// === Check for Win ===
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

// === Change Player Name ===
$("#playerForm").on("submit", function(e) {
  e.preventDefault();

  var input = $("#playerName").val().trim();
  if (input.length < 2) {
    alert("Please enter a valid name.");
    return;
  }

  playerName = input;
  setCookie("playerName", playerName, 7);

  // Update greeting right away
  $("#greeting").text("Welcome, " + playerName + "!");
  console.log("👤 Player name changed to:", playerName);

  // Close Bootstrap modal (if exists)
  var modalElement = document.getElementById("playerModal");
  if (modalElement) {
    var modalInstance = bootstrap.Modal.getInstance(modalElement);
    if (modalInstance) {
      document.activeElement.blur();
      modalInstance.hide();
    }
  }
});

// === Reset Button ===
$("#resetBtn").on("click", function() {
  startGame();
});

// === Easter Egg ===
console.log("💡 Easter Egg: type secretMessage() in console!");
function secretMessage() {
  console.log("🌟 Hello " + playerName + "! Keep going, you're amazing!");
}

// === When Page Loads ===
$(document).ready(function() {
  startGame();
});
