function buy(name) {
  if (!playing) return;
  const price = prices[name];
  if (coins >= price) {             // 錢夠才買得起
    coins = coins - price;
    if (name === "worker") workers = workers + 1;
    if (name === "tool") {
      tools = tools + 1;
      clickPower = clickPower + 1;
    }
  }
  updateScreen();
}
