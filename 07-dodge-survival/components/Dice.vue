<script setup>
// Class game for 「隨機」: press 🎲, the dice picks 1–6, and a rock appears above that column of a little sky.
// Every press adds a rock (the newest is bright), so after a few presses the class sees the rocks land in different places.
//   <Dice />
import { ref } from 'vue'

const rolled = ref(0)
const rocks = ref([])   // column numbers 1–6, newest last
const spinning = ref(false)

function roll() {
  if (spinning.value) return
  spinning.value = true
  let n = 0
  const t = setInterval(() => {
    rolled.value = 1 + Math.floor(Math.random() * 6)
    if (++n >= 8) {
      clearInterval(t)
      spinning.value = false
      rocks.value = [...rocks.value, rolled.value].slice(-6)
    }
  }, 70)
}
const faces = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅']
</script>

<template>
  <div class="dice">
    <div class="left">
      <button @click="roll">🎲 擲骰子</button>
      <div class="face" :class="{ spin: spinning }">{{ rolled ? faces[rolled] : '？' }}</div>
      <div class="num">{{ rolled ? `第 ${rolled} 格` : '還沒擲' }}</div>
      <button class="clear" @click="rocks = []; rolled = 0">清除</button>
    </div>
    <div class="sky">
      <div class="cols6"><span v-for="i in 6" :key="i" :class="{ hot: !spinning && rolled === i }">{{ i }}</span></div>
      <span v-for="(c, k) in rocks" :key="k" class="rock" :class="{ newest: k === rocks.length - 1 }"
        :style="{ left: `${(c - 1) * 16.66 + 3}%`, top: `${2.2 + (rocks.length - 1 - k) * 1.5}rem` }">🪨</span>
      <span class="me">🙂</span>
    </div>
  </div>
</template>

<style scoped>
.dice { display: grid; grid-template-columns: 9rem 1fr; gap: 1rem; align-items: stretch; }
.left { display: flex; flex-direction: column; align-items: center; gap: .3rem; }
button { font-weight: 900; font-size: 1.2rem; padding: .3rem .6rem; background: var(--yellow); color: #000; border: 3px solid #000; box-shadow: 4px 4px 0 #000; cursor: pointer; }
button.clear { font-size: .9rem; background: #0c1130; color: var(--neon); border-color: var(--neon); box-shadow: none; }
.face { font-size: 4.2rem; line-height: 1; color: #fff; }
.face.spin { animation: wob .14s infinite; }
.num { font-weight: 900; color: var(--yellow); }
@keyframes wob { 50% { transform: rotate(18deg); } }
.sky { position: relative; height: 13rem; background: #8fd3ff; border: 4px solid #fff; border-bottom: 12px solid #5bbf4a; box-shadow: 6px 6px 0 #000; }
.cols6 { display: grid; grid-template-columns: repeat(6, 1fr); text-align: center; font-weight: 900; color: #0c1130; }
.cols6 span { border-right: 2px dashed #0c113044; }
.cols6 span.hot { background: var(--yellow); }
.rock { position: absolute; font-size: 2rem; opacity: .45; transition: top .3s; }
.rock.newest { opacity: 1; }
.me { position: absolute; bottom: .1rem; left: 45%; font-size: 2rem; }
</style>
