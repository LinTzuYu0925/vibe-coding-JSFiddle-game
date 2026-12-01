// 移動玩家：走路、跳、往下掉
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
  player.vy = player.vy + gravity;
  player.y = player.y + player.vy;

  // 碰到看不見的平平地板就站住
  if (player.y + player.h >= groundY) {
    player.y = groundY - player.h;
    player.vy = 0;
    onGround = true;
  }
}
