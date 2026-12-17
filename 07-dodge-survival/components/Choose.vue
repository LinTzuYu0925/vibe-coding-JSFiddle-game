<script setup>
// A row of big buttons; only the part for the pressed button is shown (one menu, several ready prompts on one page).
//   <Choose labels="👾 大魔王|⭐ 補命|🔊 音效|👽 換樣子">
//     <div class="opt">…first…</div>
//     <div class="opt">…second…</div>
//   </Choose>
// Every direct child with class "opt" is one choice, in the same order as the labels.
// Nothing is shown until a button is pressed. The choice is kept while the student moves between slides.
import { ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps({ labels: { type: String, required: true } })
const labels = props.labels.split('|').map(s => s.trim())
const { $page } = useSlideContext()
const key = `choose:${$page.value}`
const sel = ref(-1)
try { sel.value = Number(sessionStorage.getItem(key) ?? -1) } catch {}
watch(sel, v => { try { sessionStorage.setItem(key, String(v)) } catch {} })
</script>

<template>
  <div class="choose" :data-sel="sel">
    <div class="btns">
      <button v-for="(l, i) in labels" :key="i" :class="{ on: sel === i }" @click="sel = i">{{ l }}</button>
    </div>
    <div v-if="sel < 0" class="none">👆 先按上面一個按鈕，選你在上一頁挑的那一張卡</div>
    <div class="opts"><slot /></div>
  </div>
</template>

<style>
.choose .btns { display: flex; gap: .4rem; margin-bottom: .4rem; }
.choose .btns button { flex: 1; font-weight: 900; font-size: 1.02rem; padding: .2rem .4rem; background: #0c1130; color: var(--yellow); border: 3px solid var(--yellow); cursor: pointer; }
.choose .btns button.on { background: var(--yellow); color: #000; box-shadow: 4px 4px 0 #000; }
.choose .none { font-weight: 900; color: var(--yellow); padding: 1.2rem; text-align: center; border: 3px dashed var(--yellow); }
.choose .opts > .opt { display: none; }
.choose[data-sel="0"] .opts > .opt:nth-child(1),
.choose[data-sel="1"] .opts > .opt:nth-child(2),
.choose[data-sel="2"] .opts > .opt:nth-child(3),
.choose[data-sel="3"] .opts > .opt:nth-child(4) { display: block; }
</style>
