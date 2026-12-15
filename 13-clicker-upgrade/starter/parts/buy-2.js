function buy(name) {
  if (!playing) return;
  const price = prices[name];
  if (coins < price) {              // 錢不夠：告訴玩家還差多少
    showMessage("還差 " + (price - coins) + " " + theme.coin);
    return;
  }
  coins = coins - price;
  if (name === "worker") workers = workers + 1;
  if (name === "tool") {
    tools = tools + 1;
    clickPower = clickPower + 1;
  }
  prices[name] = Math.round(price * priceUp);   // 越買越貴（四捨五入成整數）
  updateScreen();
}
