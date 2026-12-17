<script setup>
// Mock (示意圖) of the Windows "開啟" file dialog that opens after "choose your files":
// left side 下載 (Downloads) highlighted, the downloaded sound file in the list, 開啟 button.
// The school laptops' real dialog may differ a little (Windows version, language): see NOTES.md.
defineProps({ file: { type: String, default: 'bgm-1.wav' } })
</script>

<template>
  <div class="dlg">
    <div class="badge">示意圖 · Windows 選檔案的視窗</div>
    <div class="title">開啟</div>
    <div class="body">
      <div class="side">
        <div>🖥️ 桌面</div>
        <div class="hot">⬇️ 下載</div>
        <div>📄 文件</div>
        <div>🖼️ 圖片</div>
      </div>
      <div class="list">
        <div class="head"><span>名稱</span><span>修改日期</span></div>
        <div class="row hot">🔊 {{ file }}<span>今天</span></div>
      </div>
    </div>
    <div class="foot">
      <span class="name">檔案名稱：<span class="box">{{ file }}</span></span>
      <span class="btn blue hot">開啟</span>
      <span class="btn">取消</span>
    </div>
  </div>
</template>

<style scoped>
.dlg { position: relative; background: #f3f3f3; color: #1b1b1b; font-family: 'Segoe UI', 'Noto Sans TC', sans-serif; font-size: .95rem; border: 4px solid #fff; box-shadow: 8px 8px 0 #000; line-height: 1.4; }
.badge { position: absolute; top: -.9rem; right: .6rem; background: var(--yellow); color: #000; font-weight: 900; font-size: .8rem; padding: .15rem .5rem; box-shadow: 3px 3px 0 #000; }
.title { background: #fff; padding: .3rem .7rem; font-weight: 600; border-bottom: 1px solid #ddd; }
.body { display: grid; grid-template-columns: 7.5rem 1fr; min-height: 7.5rem; }
.side { border-right: 1px solid #ddd; padding: .4rem; display: flex; flex-direction: column; gap: .25rem; }
.side div { padding: .1rem .4rem; }
.list { background: #fff; padding: .3rem .6rem; }
.head { display: flex; justify-content: space-between; color: #666; font-size: .8rem; border-bottom: 1px solid #eee; padding-bottom: .2rem; }
.row { display: flex; justify-content: space-between; padding: .2rem .4rem; margin-top: .3rem; font-family: ui-monospace, Consolas, monospace; }
.row span { font-family: 'Segoe UI', sans-serif; color: #666; font-size: .8rem; }
.foot { display: flex; align-items: center; gap: .5rem; padding: .5rem .7rem; border-top: 1px solid #ddd; }
.name { flex: 1; font-size: .85rem; }
.box { border: 1px solid #aaa; background: #fff; padding: 0 .4rem; font-family: ui-monospace, Consolas, monospace; }
.btn { border: 1px solid #aaa; background: #fff; padding: .1rem .9rem; border-radius: 4px; }
.btn.blue { background: #0067c0; color: #fff; border-color: #0067c0; }
.hot { outline: 4px solid var(--pink); outline-offset: 2px; animation: blink 1.2s ease-in-out infinite; }
@keyframes blink { 50% { outline-color: #ff5ea844; } }
</style>
