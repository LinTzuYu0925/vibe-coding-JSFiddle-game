<script setup>
// Rescue B (deck 12): a game that is already ONE HTML file, kept in public/rescue/<name>.html.
// 📋 copies the whole file (to paste into GitHub's new index.html); 🎮 opens it in a new tab to play.
//   <CopyFile name="jump" label="跳跳平台" />
import { ref } from 'vue'

const props = defineProps({ name: { type: String, required: true }, label: { type: String, default: '' } })
const url = `${import.meta.env.BASE_URL}rescue/${props.name}.html`
const state = ref('')

async function copy() {
  try {
    const text = await (await fetch(url)).text()
    await navigator.clipboard.writeText(text)
    state.value = '✅ 已複製整個檔案'
  } catch {
    state.value = '⚠️ 沒複製到，請舉手'
  }
  setTimeout(() => (state.value = ''), 2500)
}
</script>

<template>
  <span class="cf">
    <button @click="copy">{{ state || `📋 複製 ${label || name} 的 HTML 檔` }}</button>
    <a :href="url" target="_blank" rel="noopener">🎮 先玩玩看</a>
  </span>
</template>

<style scoped>
.cf { display: inline-flex; flex-wrap: wrap; gap: .4rem; align-items: center; }
button { background: var(--green); color: #000; font-weight: 900; font-size: .95rem; padding: .1rem .6rem; border: 2px solid #000; box-shadow: 3px 3px 0 #000; cursor: pointer; }
a { color: var(--neon); font-weight: 900; font-size: .95rem; border-bottom: 2px solid var(--neon); }
</style>
