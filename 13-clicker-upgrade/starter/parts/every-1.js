function everySecond() {
  if (!playing) return;
  const earned = workers * workerEarn;   // 工人這一秒賺的
  if (earned > 0) {
    coins = coins + earned;
    showPlus(earned);
  }
  timeLeft = timeLeft - 1;          // 倒數一秒
  updateScreen();
  checkWin();
  if (playing && timeLeft <= 0) loseGame();   // 時間到就輸
}
