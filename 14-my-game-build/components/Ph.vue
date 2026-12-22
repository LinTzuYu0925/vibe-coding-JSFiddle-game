<script setup>
// A blank inside a <PromptBox>. Students fill it ON THE SLIDE; it turns green when properly filled,
// and PromptBox's 📋 button copies the whole prompt with what they filled in.
//   <Ph>怎麼玩來檢查？</Ph>                 text box (green when not empty)
//   <Ph number>幾</Ph>                      number box (green when it holds a number)
//   <Ph pick="保持翻開|蓋回去" answer="保持翻開" />   dropdown (green when the answer is chosen; without
//                                           `answer`, any choice is green)
//   <Ph code>貼上 JSFiddle 最新的 JavaScript</Ph>    box for the student's whole JavaScript (green when it looks like code)
//   <Ph code="html">貼上 HTML 窗格</Ph>  <Ph code="css">貼上 CSS 窗格</Ph>   same box for the HTML or CSS pane
// An unfilled blank is copied as 【hint】, so the AI still gets a readable sentence.
import { ref, computed, inject, useSlots, watch } from 'vue'
import { useSlideContext } from '@slidev/client'
import { activeBlank } from '../fill-store.js'

const props = defineProps({
  pick: { type: String, default: '' },
  answer: { type: String, default: '' },
  number: { type: Boolean, default: false },
  multi: { type: Boolean, default: false }, // several-line text (a pasted sketch): green when not empty
  code: { type: [Boolean, String], default: false }, // true = JavaScript; 'html' or 'css' for those panes (deck 12)
  drop: { type: String, default: '' }, // drag-and-drop blank: the words that may be dropped, A|B|C (use with answer)
  hover: { type: String, default: '' }, // small native tooltip (title) shown when the mouse rests on the box
})
const slots = useSlots()
const hint = (slots.default?.() ?? []).map(n => (typeof n.children === 'string' ? n.children : '')).join('').trim()
const options = props.pick.split('|').map(s => s.trim()).filter(Boolean)
const dropWords = props.drop.split('|').map(s => s.trim()).filter(Boolean)
const kind = dropWords.length ? 'drop' : options.length ? 'pick' : props.code ? 'code' : props.multi ? 'multi' : props.number ? 'number' : 'text'

const value = ref('')
// a word dragged from <Drag> can be dropped on a dropdown blank
const over = ref(false)
function drop(e) {
  over.value = false
  const w = e.dataTransfer.getData('text/plain')
  if (dropWords.includes(w)) value.value = w
}
const ok = computed(() => {
  const v = value.value.trim()
  if (kind === 'pick' || kind === 'drop') return props.answer ? v === props.answer : v !== ''
  if (kind === 'multi') return v !== '' && v !== hint
  if (kind === 'number') return /^\d+(\.\d+)?$/.test(v)
  if (kind === 'code') {
    if (props.code === 'html') return /<[a-z][^>]*>/i.test(v)
    if (props.code === 'css') return /\{[^}]*:[^}]*\}/.test(v)
    return v.split('\n').length >= 5 && /function|=>|const |let /.test(v)
  }
  return v !== '' && v !== hint
})
const wrong = computed(() => (kind === 'pick' || kind === 'drop') && props.answer && value.value && !ok.value)
const fallback = kind === 'drop' ? '【拖一個字卡到這裡】' : kind === 'pick' ? `【選一個：${options.join('／')}】` : `【${hint}】`
const lines = computed(() => value.value.split('\n').length)

// register with the PromptBox (counts unfilled blanks, builds the copied text)
// box.flash is bumped when 📋 is pressed with unfilled blanks: an unfilled box then blinks.
const box = inject('fill', null)
const flashing = ref(false)
if (box) watch(box.flash, () => {
  if (ok.value) return
  flashing.value = false
  requestAnimationFrame(() => { flashing.value = true })
  setTimeout(() => { flashing.value = false }, 1800)
})
const index = box ? box.add({ ok, code: kind === 'code', text: () => value.value.trim() || fallback }) : 0

// keep answers while the student moves between slides (not the code: it must always be the latest)
const { $page } = useSlideContext()
const key = `fill:${$page.value}:${index}`
if (kind !== 'code') {
  try { value.value = sessionStorage.getItem(key) ?? '' } catch {}
  watch(value, v => { try { sessionStorage.setItem(key, v) } catch {} })
}

function focus() {
  if (kind === 'text') activeBlank.value = { page: $page.value, append: w => { value.value = value.value.trim() ? `${value.value.trim()}、${w}` : w } }
}
// width follows the content: Chinese characters ≈ 1em, others ≈ .6em
const width = computed(() => {
  const s = value.value || hint
  const em = [...s].reduce((n, c) => n + (c.charCodeAt(0) > 255 ? 1 : 0.6), 0)
  return `${Math.min(Math.max(em + 1.4, 3), 22)}em`
})
</script>

<template>
  <span v-if="kind === 'drop'" class="ph dropbox" :class="{ ok, wrong, flash: flashing, over }" :title="hover || null"
    @dragover.prevent="over = true" @dragleave="over = false" @drop.prevent="drop">
    <b data-fill>{{ value || '拖字卡' }}</b>
  </span>
  <span v-else-if="kind === 'pick'" class="ph" :class="{ ok, wrong, flash: flashing, over }" :title="hover || null"
    @dragover.prevent="over = true" @dragleave="over = false" @drop.prevent="drop">
    <select v-model="value" data-fill @keydown.stop>
      <option value="" disabled>選一個 ▾</option>
      <option v-for="o in options" :key="o" :value="o">{{ o }}</option>
    </select><span v-if="wrong" class="tip">✗ 再看一次目標頁</span>
  </span>
  <span v-else-if="kind === 'multi'" class="ph code" :class="{ ok, flash: flashing }" :title="hover || null">
    <textarea v-model="value" data-fill rows="1" spellcheck="false" :placeholder="hint" @keydown.stop></textarea>
    <span v-if="ok" class="tip ok">✅ 已貼上 {{ lines }} 行</span>
  </span>
  <span v-else-if="kind === 'code'" class="ph code" :class="{ ok, flash: flashing }" :title="hover || null">
    <textarea v-model="value" data-fill rows="1" spellcheck="false" :placeholder="`點這裡 → Ctrl+V 貼上程式`" @keydown.stop></textarea>
    <span v-if="ok" class="tip ok">✅ 已貼上 {{ lines }} 行</span>
  </span>
  <span v-else class="ph" :class="{ ok, flash: flashing }" :title="hover || null">
    <input v-model="value" data-fill :inputmode="kind === 'number' ? 'numeric' : 'text'" :placeholder="hint"
      :style="{ width }" spellcheck="false" @focus="focus" @keydown.stop>
  </span>
</template>

<style scoped>
.ph { display: inline; }
input, select, textarea {
  font: inherit; font-weight: 900; color: #000; background: var(--pink);
  border: 2px solid #000; padding: 0 .25rem; line-height: 1.25; box-shadow: 2px 2px 0 #000; vertical-align: baseline;
}
input::placeholder, textarea::placeholder { color: #0009; font-weight: 700; }
input:focus, select:focus, textarea:focus { outline: 3px solid var(--yellow); }
select { cursor: pointer; }
option { background: #fff; color: #000; }
.dropbox b { display: inline-block; min-width: 4.2em; text-align: center; font-weight: 900; color: #000; background: var(--pink); border: 2px dashed #000; padding: 0 .3rem; box-shadow: 2px 2px 0 #000; }
.dropbox.ok b { background: var(--green); border-style: solid; }
.dropbox.wrong b { background: var(--orange); border-style: solid; }
.dropbox.over b { outline: 3px dashed var(--yellow); transform: scale(1.08); }
.dropbox.flash b { animation: blink .45s 4; }
.over select { outline: 3px dashed var(--yellow); transform: scale(1.06); }
.ok input, .ok select, .ok textarea { background: var(--green); }
.wrong select { background: var(--orange); }
.code textarea { width: 70%; height: 1.6rem; resize: none; overflow: hidden; white-space: nowrap; font-size: .95rem; vertical-align: middle; }
.tip { margin-left: .3rem; font-size: 1rem; color: var(--pink); }
.tip.ok { color: var(--green); }
/* blinks when 📋 was pressed while this box is not filled properly */
.flash input, .flash select, .flash textarea { animation: blink .45s 4; }
@keyframes blink { 50% { outline: 4px solid var(--yellow); box-shadow: 0 0 16px var(--yellow); transform: scale(1.08); } }
</style>
