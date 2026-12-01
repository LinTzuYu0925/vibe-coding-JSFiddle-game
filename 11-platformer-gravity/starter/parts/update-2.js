// 移動玩家：走路、跳、往下掉、站上平台、掉進洞
function updatePlayer() {
  // 左右走
  if (keys.left) player.x = player.x - speed;
  if (keys.right) player.x = player.x + speed;
  if (player.x < 0) player.x = 0;                       // 不要走出畫面左邊
  if (player.x > W - player.w) player.x = W - player.w; // 不要走出畫面右邊

  // 跳：只有站在地上才能跳
  if (keys.jump && onGround) {
    player.vy = -jumpPower;   // 一下子給一個往上的速度
    onGround = false;
  }

  // 重力：往下的速度每一刻多一點，所以越掉越快
  const oldBottom = player.y + player.h;   // 移動前，腳在哪裡
  player.vy = player.vy + gravity;
  player.y = player.y + player.vy;

  // 站上平台：正在往下掉、腳碰到平台上面、左右在平台裡面
  onGround = false;
  for (const p of platforms) {
    const bottom = player.y + player.h;
    const falling = player.vy >= 0;
    const feetOnTop = oldBottom <= p.y && bottom >= p.y;
    const inside = player.x + player.w > p.x && player.x < p.x + p.w;
    if (falling && feetOnTop && inside) {
      player.y = p.y - player.h;
      player.vy = 0;
      onGround = true;
    }
  }

  // 掉到畫面下面（掉進洞）：少一顆愛心
  if (player.y > H) {
    loseLife();
  }
}
