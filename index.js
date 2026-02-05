// PLAYER DATA
let player1 = {
  name: "Budi",
  health: 100,
  power: 10,
};

let player2 = {
  name: "Doremi",
  health: 100,
  power: 10,
};

// 1. showStatus
function showStatus(player) {
  console.log("==========");
  console.log("Name: " + player.name);
  console.log("Health: " + player.health);
  console.log("Power: " + player.power);
  console.log("==========");
}
// 2. randomItem
function randomItem() {
  let random = Math.floor(Math.random() * 3);

  if (random === 1) {
    return { health: 10, power: 0 };
  } else if (random === 2) {
    return { health: 0, power: 10 };
  } else {
    return { health: 0, power: 0 };
  }
}
// 3. useItem
function useItem(player) {
  let item = randomItem();
  console.log(player.name + " use random item.");
  console.log(
    player.name +
      " health increased by " +
      item.health +
      " and his power increased by " +
      item.power,
  );

  player.health += item.health;
  player.power += item.power;
}

// 4. damage
function damage(attacker, defender) {
  defender.health -= attacker.power;
  console.log(
    attacker.name +
      " hit " +
      defender.name +
      " for " +
      attacker.power +
      " damage",
  );
}
// 5. start (main game)
function start() {
  let turn = 1;

  while (player1.health > 0 && player2.health > 0) {
    if (turn === 1) {
      console.log("// PLAYER 1 TURN");
      showStatus(player1);
      useItem(player1);
      damage(player1, player2);
      turn = 2;
    } else {
      console.log("// PLAYER 2 TURN");
      showStatus(player2);
      useItem(player2);
      damage(player2, player1);
      turn = 1;
    }

    console.log("");
  }

  // RESULT
  if (player1.health <= 0) {
    console.log(player2.name + " WIN!");
  } else {
    console.log(player1.name + " WIN!");
  }
}

// RUN GAME
start();
