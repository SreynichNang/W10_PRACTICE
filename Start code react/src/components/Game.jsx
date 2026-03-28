// import { random } from "colors";
import React from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------

  const [playerHealth, setPlayerHealth] = React.useState(100);
  const [monsterHealth, setMonsterHealth] = React.useState(100);
  const [battleLogs, setBattleLogs] = React.useState([]);
  const [isGameOver, setIsGameOver] = React.useState(false);
  const [winner, setWinner] = React.useState("");
  const [attackCount, setAttackCount] = React.useState(0);

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS 
  // ----------------------------------------------------------------------------------------------------------

  const attackHandler = () => {
    const playerDamage = getRandomValue(5, 12);
    const monsterDamage = getRandomValue(8, 15);

    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));
    setMonsterHealth((prev) => Math.max(prev - playerDamage, 0));
    setAttackCount(prev => prev + 1);
    setBattleLogs((prev) => [createLogAttack(true, playerDamage), createLogAttack(false, monsterDamage), ...prev]);
  };

  const healHandler = () => {
    const healing = getRandomValue(8, 20);
    const monsterDamage = getRandomValue(5, 15);

    setPlayerHealth((prev) => Math.min(prev + healing, 100));
    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));
    setBattleLogs((prev) => [createLogHeal(healing), createLogAttack(false, monsterDamage), ...prev]);
  };

  const specialAttackHandler = () => {
    if (attackCount < 3) return;

    const playerDamage = getRandomValue(10, 25);
    const monsterDamage = getRandomValue(8, 15);

    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));
    setMonsterHealth((prev) => Math.max(prev - playerDamage, 0));
    setAttackCount(0);
    setBattleLogs((prev) => [createLogAttack(true, playerDamage), createLogAttack(false, monsterDamage), ...prev]);
  };

  const killYourselfHandler = () => {
    setPlayerHealth(0);
    setIsGameOver(true);
    setWinner("Monster");
  };

  const newGameHandler = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setBattleLogs([]);
    setIsGameOver(false);
    setWinner("");
  };

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  const displayBattleLog = () => {
    return battleLogs.map((battle, index) => <li key={index}> {battle.isPlayer ? "Player" : "Monster"} {battle.text}</li>);
  };

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------

  React.useEffect(() => {
    if (monsterHealth === 0) {
      setWinner("Player");
      setAttackCount(0);
      setIsGameOver(true);
    } else if (playerHealth === 0) {
      setWinner("Monster");
      setAttackCount(0);
      setIsGameOver(true);
    }
  }, [playerHealth, monsterHealth]);

  return (
    <>
    <section className="container">
      <h2>Your Health</h2>
      <div className="healthbar">
        <div className="healthbar__value" style={{ width: playerHealth + "%" }}></div>
      </div>
    </section>

    <section className="container">
      <h2>Monster Health</h2>
      <div className="healthbar">
        <div className="healthbar__value" style={{ width: monsterHealth + "%" }}></div>
      </div>
      
    </section>

    {!isGameOver && (
      <section id="controls">
        <button onClick={attackHandler}>ATTACK</button>
        <button onClick={specialAttackHandler} disabled={attackCount < 3}>SPECIAL!</button>
        <button onClick={healHandler}>HEAL</button>
        <button onClick={killYourselfHandler}>KILL YOURSELF</button>
      </section>
    )}

    {isGameOver && (
      <section className="container">
        <h1>Game Over!</h1>
        <h3> {winner} has won!</h3>
        <button onClick={newGameHandler}>NEW GAME</button>
      </section>
    )}

    <section className="container">
      <h2>Battle Log</h2>
      <ul>{displayBattleLog()}</ul>
    </section>
    </>
  )
}

export default Game;
