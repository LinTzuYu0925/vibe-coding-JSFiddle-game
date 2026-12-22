# Builds starter/my-game-doc.docx: the "我的遊戲文件" template students copy their results into.
# Teacher: upload it to Google Drive (Open with Google Docs), attach to the Classroom assignment as
# 「為每位學生建立副本」. Run: python 14-my-game-build/scripts/make-doc.py
import zipfile, os
from xml.sax.saxutils import escape

OUT = os.path.join(os.path.dirname(__file__), '..', 'starter', 'my-game-doc.docx')

def run(t, bold=False, color=None, italic=False, size=None):
    pr = ''
    if bold: pr += '<w:b/>'
    if italic: pr += '<w:i/>'
    if color: pr += f'<w:color w:val="{color}"/>'
    if size: pr += f'<w:sz w:val="{size}"/>'
    return f'<w:r><w:rPr><w:rFonts w:eastAsia="Microsoft JhengHei"/>{pr}</w:rPr><w:t xml:space="preserve">{escape(t)}</w:t></w:r>'

def p(*runs, style=None):
    st = f'<w:pPr><w:pStyle w:val="{style}"/></w:pPr>' if style else ''
    return f'<w:p>{st}{"".join(runs)}</w:p>'

def h1(t): return p(run(t, bold=True, size=36), style='Heading1')
def h2(t): return p(run(t, bold=True, size=30), style='Heading2')
def hint(t): return p(run(t, italic=True, color='7F7F7F', size=22))
def blank(): return p(run(''))

def cell(text, w, bold=False, fill=None, hintText=False):
    shade = f'<w:shd w:val="clear" w:color="auto" w:fill="{fill}"/>' if fill else ''
    r = run(text, bold=bold, color='7F7F7F' if hintText else None, italic=hintText)
    return f'<w:tc><w:tcPr><w:tcW w:w="{w}" w:type="dxa"/>{shade}</w:tcPr>{p(r)}</w:tc>'

def table(rows, widths):
    b = ''.join(f'<w:{s} w:val="single" w:sz="6" w:space="0" w:color="999999"/>' for s in ['top','left','bottom','right','insideH','insideV'])
    out = f'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>{b}</w:tblBorders></w:tblPr><w:tblGrid>' + ''.join(f'<w:gridCol w:w="{w}"/>' for w in widths) + '</w:tblGrid>'
    for r in rows:
        out += '<w:tr>' + ''.join(r) + '</w:tr>'
    return out + '</w:tbl>'

W = [1900, 7100]
card = table([
    [cell('目標', W[0], True, 'D9F5FF'), cell('我要做到什麼才算贏？（貼上設計卡）', W[1], hintText=True)],
    [cell('規則', W[0], True, 'DDFFE0'), cell('我可以做什麼？', W[1], hintText=True)],
    [cell('挑戰', W[0], True, 'FFD9EC'), cell('什麼讓它變難？', W[1], hintText=True)],
    [cell('回饋', W[0], True, 'FFE8CC'), cell('我做了，遊戲怎麼回答我？', W[1], hintText=True)],
    [cell('贏的畫面', W[0], True, 'FFF3B0'), cell('寫什麼？', W[1], hintText=True)],
    [cell('輸的畫面', W[0], True, 'FFF3B0'), cell('寫什麼？', W[1], hintText=True)],
], W)

body = ''.join([
    h1('我的遊戲文件'),
    p(run('第 14 堂：我的遊戲 ①　　名字：＿＿＿＿＿＿　　日期：＿＿＿＿＿＿', size=24)),
    hint('做法：每做完一步，就回來把結果「複製貼上」到下面的格子。灰色的字是提示，貼上自己的內容後可以刪掉。完成後，在 Google Classroom 按「繳交」。'),
    blank(),
    h2('1. 我的遊戲'),
    p(run('遊戲名字：', bold=True), run('＿＿＿＿＿＿＿＿')),
    p(run('我選的路：', bold=True), run('□ 路 A 自己做　□ 路 B 舊遊戲加變化（哪一個：＿＿＿＿）')),
    p(run('我的 fiddle 網址（要有版本編號）：', bold=True)),
    hint('例：jsfiddle.net/k3x9ab2q/5　（貼在這裡）'),
    blank(),
    h2('2. 我的點子'),
    p(run('AI 給我的 5 個點子：', bold=True)),
    hint('（把 AI 回答的 5 個點子複製貼上）'),
    blank(),
    p(run('我選＿＿＿＿，因為＿＿＿＿。', bold=True)),
    blank(),
    h2('3. 我的畫面草圖'),
    p(run('AI 畫的草圖（文字）：', bold=True)),
    hint('（第 11 頁：把 AI 畫的表情符號草圖複製貼上；字體用「等寬字體」比較整齊，例如 Courier New）'),
    blank(),
    p(run('我在 Google Drawings 修好的草圖：', bold=True)),
    hint('（第 12 頁）方法一：在 Drawings 全選 → 複製 → 回到這裡貼上（變成圖片）。方法二：貼上 Drawings 的連結。'),
    blank(),
    h2('4. 我的遊戲設計卡'),
    hint('（第 17 頁按「📋 複製」，貼在這裡；或照下面的表格填）'),
    card,
    blank(),
    h2('5. 夥伴試玩我的遊戲'),
    p(run('夥伴的名字：', bold=True), run('＿＿＿＿＿＿')),
    p(run('試玩記錄：', bold=True)),
    hint('（第 26 頁，玩的人選完後按「📋 複製」，貼在這裡）'),
    blank(),
    p(run('⭐ 我喜歡 ／ 💡 一個點子 ／ 🐛 一個 bug：', bold=True)),
    hint('（第 27 頁按「📋 複製」，貼在這裡）'),
    blank(),
    h2('6. 下一堂我要做的'),
    p(run('我要先修：', bold=True), run('＿＿＿＿＿＿＿＿＿＿＿＿')),
    p(run('我還想加：', bold=True), run('＿＿＿＿＿＿＿＿＿＿＿＿')),
])

doc = f'''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>{body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>'''

styles = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Microsoft JhengHei"/><w:sz w:val="26"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="320" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="120" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="1"/></w:pPr></w:style>
</w:styles>'''

ct = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'''
rels = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'''
docrels = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'''

with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('[Content_Types].xml', ct)
    z.writestr('_rels/.rels', rels)
    z.writestr('word/document.xml', doc)
    z.writestr('word/styles.xml', styles)
    z.writestr('word/_rels/document.xml.rels', docrels)
print('wrote', os.path.abspath(OUT))
