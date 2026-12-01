// 檢查碰到什麼：金幣、敵人、旗子
function checkThings() {
  // 金幣：碰到就拿走，分數加 1
  for (const c of coins) {
    if (!c.taken && touching(player, c)) {
      c.taken = true;
      score = score + 1;
      showMessage("🪙 +1");
      updateTop();
    }
  }

  // 敵人：碰到就少一顆愛心
  for (const e of enemies) {
    if (touching(player, e)) {
      loseLife();
      return;
    }
  }

  // 旗子：還有下一關就去下一關，最後一關才贏
  if (touching(player, flag)) {
    if (level < levels.length - 1) {
      loadLevel(level + 1);
    } else {
      winGame();
    }
  }
}
