<script setup>
// Simplified mock of creating index.html in the student's GitHub repo (the real pages need a login).
// Labelled 示意圖; check against GitHub before class (NOTES.md).
//   step 'menu'   = Add file ▾ opened, "Create new file" highlighted
//   step 'name'   = new-file editor: file name box "index.html", the pasted code, "Commit changes..." button
//   step 'commit' = the small Commit changes window
//   step 'done'   = the repo's file list with index.html
const props = defineProps({ step: { type: String, default: 'menu' } })
const hot = s => props.step === s
</script>

<template>
  <div class="gh">
    <div class="badge">示意圖 · 實際畫面需登入 GitHub</div>

    <template v-if="step === 'menu' || step === 'done'">
      <div class="bar">
        <span class="crumb">你的帳號 / <b>space_shooter</b></span>
        <span class="btns">
          <span class="btn" :class="{ hot: hot('menu') }">Add file ▾</span>
          <span class="btn green">&lt;&gt; Code ▾</span>
        </span>
      </div>
      <div v-if="step === 'menu'" class="menu">
        <div class="hot">＋ Create new file</div>
        <div>⤒ Upload files</div>
      </div>
      <div class="files" :class="{ dim: step === 'menu' }">
        <div class="commit-row">👤 你的帳號 &nbsp;{{ step === 'done' ? 'Create index.html' : 'Add files via upload' }}</div>
        <div v-if="step === 'done'" class="hot new">📄 index.html</div>
        <div>📄 README.md</div>
        <div>🖼️ my-ship.gif</div>
      </div>
    </template>

    <template v-else>
      <div class="bar">
        <span class="crumb">space_shooter / <span class="name" :class="{ hot: hot('name') }">index.html</span> <span class="small">in main</span></span>
        <span class="btns">
          <span class="btn">Cancel changes</span>
          <span class="btn green" :class="{ hot: hot('name') }">Commit changes...</span>
        </span>
      </div>
      <div class="editor">
        <div class="tabs"><b>Edit</b><span>Preview</span></div>
        <pre><span>1</span>&lt;!DOCTYPE html&gt;
<span>2</span>&lt;html lang="zh-Hant-TW"&gt;
<span>3</span>&lt;head&gt;
<span>4</span>  &lt;meta charset="utf-8"&gt;
<span>5</span>  &lt;style&gt; …</pre>
      </div>
      <div v-if="step === 'commit'" class="dialog">
        <div class="d-title">Commit changes</div>
        <div class="small">Commit message</div>
        <div class="input">Create index.html</div>
        <div class="radio">◉ Commit directly to the <code>main</code> branch</div>
        <div class="radio off">○ Create a new branch for this commit…</div>
        <div class="d-btns"><span class="btn">Cancel</span><span class="btn green hot">Commit changes</span></div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.gh { position: relative; background: #fff; color: #1f2328; font-family: -apple-system, 'Segoe UI', 'Noto Sans TC', sans-serif; font-size: .95rem; border: 4px solid #fff; box-shadow: 8px 8px 0 #000; padding: .9rem 1rem 1rem; line-height: 1.4; min-height: 13rem; }
.badge { position: absolute; top: -.9rem; right: .6rem; background: var(--yellow); color: #000; font-weight: 900; font-size: .8rem; padding: .15rem .5rem; box-shadow: 3px 3px 0 #000; z-index: 3; }
.bar { gap: .5rem; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #d0d7de; padding-bottom: .5rem; }
.crumb { font-size: .9rem; white-space: nowrap; }
.name { border: 1px solid #d0d7de; border-radius: 6px; padding: .05rem .5rem; font-family: ui-monospace, Consolas, monospace; }
.btns { display: flex; gap: .4rem; }
.btn { white-space: nowrap; border: 1px solid #d0d7de; background: #f6f8fa; border-radius: 6px; padding: .15rem .6rem; font-weight: 600; font-size: .85rem; display: inline-block; }
.btn.green { background: #1f883d; color: #fff; border-color: #1f883d; }
.menu { position: absolute; right: 6.5rem; top: 2.6rem; width: 12rem; background: #fff; border: 1px solid #d0d7de; border-radius: 6px; box-shadow: 0 6px 16px #0003; z-index: 2; }
.menu div { padding: .35rem .7rem; }
.files { margin-top: .7rem; border: 1px solid #d0d7de; border-radius: 6px; }
.files.dim { opacity: .5; }
.files div { padding: .3rem .7rem; }
.files .commit-row { background: #f6f8fa; border-bottom: 1px solid #d0d7de; color: #59636e; font-size: .85rem; }
.files .new { font-weight: 700; }
.editor { margin-top: .6rem; border: 1px solid #d0d7de; border-radius: 6px; }
.tabs { display: flex; gap: 1rem; padding: .25rem .7rem; background: #f6f8fa; border-bottom: 1px solid #d0d7de; font-size: .85rem; }
pre { margin: 0; padding: .4rem .7rem; font-family: ui-monospace, Consolas, monospace; font-size: .82rem; line-height: 1.45; color: #1f2328; }
pre span { display: inline-block; width: 1.4rem; color: #8c959f; }
.dialog { position: absolute; left: 12%; right: 12%; top: 2.8rem; background: #fff; border: 1px solid #d0d7de; border-radius: 10px; box-shadow: 0 10px 30px #0006; padding: .7rem .9rem; display: flex; flex-direction: column; gap: .3rem; z-index: 2; }
.d-title { font-weight: 700; font-size: 1rem; border-bottom: 1px solid #d0d7de; padding-bottom: .3rem; }
.input { border: 1px solid #d0d7de; border-radius: 6px; padding: .15rem .5rem; font-size: .85rem; }
.radio { font-size: .85rem; }
.radio.off { color: #59636e; }
.radio code { background: #ddf4ff; padding: 0 .3rem; border-radius: 4px; }
.d-btns { display: flex; justify-content: flex-end; gap: .4rem; margin-top: .2rem; }
.small { font-size: .8rem; color: #59636e; }
.hot { outline: 4px solid var(--pink); outline-offset: 2px; animation: blink 1.2s ease-in-out infinite; }
@keyframes blink { 50% { outline-color: #ff5ea844; } }
</style>
