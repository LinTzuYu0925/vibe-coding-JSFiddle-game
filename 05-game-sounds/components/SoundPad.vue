<script setup>
// Plays sounds from the teacher's sound pack (public/audio, made by scripts/make-sounds.mjs) so the class can listen.
//   <SoundPad />                                  every sound in the pack, with its file name
//   <SoundPad only="kick-1,kick-2" />             only these
//   <SoundPad only="kick-1,goal-1,win-1,lose-1" guess />   numbered buttons, names hidden (the guessing game)
// A music file (bgm-*) toggles: press again to stop. Only one sound plays at a time.
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps({ only: { type: String, default: '' }, guess: { type: Boolean, default: false } })
const PACK = {
  'bgm-1': { icon: '🎵', name: '背景音樂 1（活潑）' },
  'bgm-2': { icon: '🎵', name: '背景音樂 2（冒險）' },
  'kick-1': { icon: '⚽', name: '踢球 1（咚）' },
  'kick-2': { icon: '⚽', name: '踢球 2（啪）' },
  'win-1': { icon: '🏆', name: '勝利 1' },
  'win-2': { icon: '🏆', name: '勝利 2' },
  'lose-1': { icon: '💀', name: '失敗 1' },
  'lose-2': { icon: '💀', name: '失敗 2' },
  'goal-1': { icon: '🎉', name: '進球歡呼' },
  'saved-1': { icon: '🧤', name: '被擋下（噢～）' },
}
const keys = props.only ? props.only.split(',').map(s => s.trim()) : Object.keys(PACK)
const playing = ref('')
let audio = null

function play(k) {
  if (audio) { audio.pause(); audio = null }
  if (playing.value === k) { playing.value = ''; return }
  audio = new Audio(`${import.meta.env.BASE_URL}audio/${k}.wav`)
  audio.loop = k.startsWith('bgm')
  audio.onended = () => { playing.value = '' }
  audio.play().catch(() => {})
  playing.value = k
}
onBeforeUnmount(() => audio?.pause())
</script>

<template>
  <div class="pad" :class="{ guess }">
    <button v-for="(k, i) in keys" :key="k" :class="{ on: playing === k }" @click="play(k)">
      <template v-if="guess"><span class="num">🔊 {{ i + 1 }}</span></template>
      <template v-else>
        <span>{{ PACK[k].icon }} {{ PACK[k].name }} <b>{{ playing === k ? '⏸' : '▶' }}</b></span>
        <code>{{ k }}.wav</code>
      </template>
    </button>
  </div>
</template>

<style scoped>
.pad { display: grid; grid-template-columns: repeat(2, 1fr); gap: .45rem; }
.pad.guess { grid-template-columns: repeat(4, 1fr); gap: .8rem; }
button { background: #0c1130; color: #fff; border: 3px solid var(--neon); padding: .3rem .6rem; box-shadow: 4px 4px 0 #000; cursor: pointer; font-size: 1rem; text-align: left; display: flex; flex-direction: column; gap: .05rem; font-family: inherit; }
button:active { transform: translate(3px, 3px); box-shadow: 1px 1px 0 #000; }
button.on { border-color: var(--yellow); background: #2a2208; }
button b { color: var(--yellow); }
button code { font-size: .8rem; color: var(--yellow); background: none; padding: 0; }
.num { font-size: 2rem; font-weight: 900; text-align: center; width: 100%; padding: .6rem 0; }
</style>
