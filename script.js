"use strict";

{
  const result = document.getElementById("result");
  const rock = document.getElementById("rock").addEventListener("click", () => {
    playJanken(0);
  });
  const paper = document
    .getElementById("paper")
    .addEventListener("click", () => {
      playJanken(1);
    });
  const scissors = document
    .getElementById("scissors")
    .addEventListener("click", () => {
      playJanken(2);
    });
  const resultmessage = document.getElementById("resultmessage");
  const hands = ["✊", "✋", "✌️"];
  const voiceSounds = [
    new Audio("rock.mp4"),
    new Audio("paper.mp4"),
    new Audio("scissors.mp4"),
  ];

  function playJanken(playerHandIndex) {
    const selectedVoice = voiceSounds[playerHandIndex];
    selectedVoice.currentTime = 0;
    selectedVoice.play();
    const n = Math.floor(Math.random() * hands.length);
    result.textContent = hands[n];

    if (playerHandIndex === n) {
      resultmessage.textContent = "あいこ!";
    } else if (
      (playerHandIndex === 0 && n === 2) ||
      (playerHandIndex === 1 && n === 0) ||
      (playerHandIndex === 2 && n === 1)
    ) {
      resultmessage.textContent = "あなたの勝ち!";
    } else {
      resultmessage.textContent = "あなたの負け!";
    }
  }
}
