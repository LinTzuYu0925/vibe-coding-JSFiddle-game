function everySecond() {
  if (!playing) return;
  timeLeft = timeLeft - 1;          // 倒數一秒
  updateScreen();
  if (timeLeft <= 0) loseGame();    // 時間到就輸
}
