// 檢查碰到什麼：金幣、旗子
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

  // 旗子：碰到就贏了
  if (touching(player, flag)) {
    winGame();
  }
}
