// 『8月32日 ― カレンダーにない日』試作版（序章＋第1章）
// 物語データは設定バイブル（矛盾リスト／タイムライン）に準拠する。
'use strict';

var RECORDS = {
  r1: { name: '記録01 ― 8月32日の原稿', desc: '久世暦印刷所の来年分の原稿。8月31日の次に、存在しないはずの「8月32日」のページがあった。印刷前の原稿は、まだ誰も直していない。' },
  r2: { name: '記録02 ― スケッチブックの人数', desc: '凪のスケッチブックに描かれた生徒は、出席簿の人数より1人多い。凪はその顔を「夢で見る」と言った。' },
  r3: { name: '記録03 ― 陽向の影', desc: '午前10時40分、真昼陽向の影だけが、他の生徒と逆の方向に伸びていた。本人は気づいていない。' },
  r4: { name: '記録04 ― 13時がある時計', desc: '汐見町立図書館の壁時計にだけ、12の次に13の数字があった。誰も変だと思っていない。ずっと前からそうらしい。' },
  r5: { name: '記録05 ― 旧姓の呼びかけ', desc: '司書の暦谷叶は、朔を母の旧姓で呼んだ。その名字は、この町で朔が名乗ったことのない名前のはずだった。' }
};

// who: '' は地の文。img は images/ のファイル名（拡張子なし）。record は入手する記録ID。
// choice があるノードでは choices: [{label, goto, record?}] を使う。
var STORY = [
  // ===== 序章「8月31日」 =====
  { id:'p01', ch:'序章 ― 8月31日', who:'', img:'', text:'8月31日。夏休み最後の日。\n海辺の町、汐見町では、蝉の声がまだ昼の熱を持っていた。' },
  { id:'p02', ch:'序章 ― 8月31日', who:'', img:'saku', text:'久世暦印刷所。僕の実家は、町の暦を作っている。\n来年分のカレンダーの原稿チェックは、毎年、僕の仕事だ。' },
  { id:'p03', ch:'序章 ― 8月31日', who:'朔', img:'saku', text:'「……8月、28、29、30、31。よし、ここまでは合ってる」' },
  { id:'p04', ch:'序章 ― 8月31日', who:'', img:'saku', text:'ページをめくる。31日の次は、当然、9月1日のはずだった。\n――はず、だった。' },
  { id:'p05', ch:'序章 ― 8月31日', who:'朔', img:'saku', text:'「……え」\n原稿には、はっきりとこう印刷されていた。\n『8月32日』' },
  { id:'p06', ch:'序章 ― 8月31日', who:'', img:'saku', text:'曜日欄は空欄。予定を書き込む罫線だけが、他の日と同じように引かれている。\n誰の字でもない。印刷された文字だ。最初から、版に組み込まれていたとしか思えない。',
    choices:[
      { label:'原稿をよく見る', goto:'p07a', record:'r1' },
      { label:'気のせいだと思いたい', goto:'p07b', record:'r1' }
    ] },
  { id:'p07a', ch:'序章 ― 8月31日', who:'朔', img:'saku', text:'「裏まで……何もない。でも、このページ、他のページより少しだけ分厚い」\n紙の厚さまで測ってしまうのは、暦屋の息子の悪い癖だ。' , next:'p08'},
  { id:'p07b', ch:'序章 ― 8月31日', who:'朔', img:'saku', text:'「気のせい、気のせい……」\n目を逸らしたのに、32という数字だけが、網膜に焼き付いて離れなかった。', next:'p08' },
  { id:'p08', ch:'序章 ― 8月31日', who:'', img:'', text:'その夜。日記に今日の出来事を書こうとして、僕はペンを止めた。\n――昨日の鐘は、13回鳴った気がする。\n昨日って、いつのことだっけ。' },
  { id:'p09', ch:'序章 ― 8月31日', who:'', img:'', text:'窓の外では、時計塔の鐘が鳴り始めていた。\n1、2、3……数えるな、と誰かに言われた気がした。\nそれでも僕は、数えてしまった。' },

  // ===== 第1章「数える者」 =====
  { id:'c01', ch:'第1章 ― 数える者', who:'', img:'saku', text:'9月1日。始業式。\n……のはずなのに、目覚めた瞬間から、胸の奥がざわついていた。' },
  { id:'c02', ch:'第1章 ― 数える者', who:'朔', img:'saku', text:'「待って。今朝のこの感じ、昨日もあった。……昨日って、いつだっけ」' },
  { id:'c03', ch:'第1章 ― 数える者', who:'', img:'nagi', text:'教室。幼なじみの汐見凪が、窓際の席でスケッチブックを開いていた。\n休み時間のたびに、彼女は夢で見た顔を描いている。' },
  { id:'c04', ch:'第1章 ― 数える者', who:'凪', img:'nagi', text:'「おはよう、朔。……ねえ、この人、知ってる？　夢で会うの。名前は知らないのに、懐かしいの」' },
  { id:'c05', ch:'第1章 ― 数える者', who:'', img:'nagi', text:'描かれていたのは、見覚えのない女子生徒だった。\n数えてしまった。スケッチブックに描かれた、このクラスの生徒の顔。出席簿より、1人多い。',
    choices:[
      { label:'「この人、誰？」と聞く', goto:'c06a', record:'r2' },
      { label:'何も言わない', goto:'c06b', record:'r2' }
    ] },
  { id:'c06a', ch:'第1章 ― 数える者', who:'凪', img:'nagi', text:'「分からない。でも描かないと、忘れちゃう気がするの。……ごめんね、私だけ覚えてて」', next:'c07' },
  { id:'c06b', ch:'第1章 ― 数える者', who:'', img:'nagi', text:'何も言えなかった。言えば、数えたことが本当になってしまう気がした。\n凪は静かにページをめくり、次の顔を描き始めた。', next:'c07' },
  { id:'c07', ch:'第1章 ― 数える者', who:'', img:'hinata', text:'10時40分。休み時間の廊下で、後輩の真昼陽向が手を振った。\n「せんぱーい！　今日もいい天気ですね！」' },
  { id:'c08', ch:'第1章 ― 数える者', who:'朔', img:'hinata', text:'「……陽向。その影」\n床に落ちる影。僕の影は窓の反対側へ伸びているのに、陽向の影だけが、逆を向いていた。', record:'r3' },
  { id:'c09', ch:'第1章 ― 数える者', who:'陽向', img:'hinata', text:'「ん？　なんですか、影がどうかしました？　……ねえ、もしあたしがいなくなっても、鐘の音聞いたら思い出してね。冗談ですよ？」' },
  { id:'c10', ch:'第1章 ― 数える者', who:'', img:'', text:'放課後。あの原稿のことが頭から離れなくて、僕は町立図書館にいた。\n古い暦の記録なら、ここにある。' },
  { id:'c11', ch:'第1章 ― 数える者', who:'', img:'kanae', text:'受付の司書、暦谷叶さんはいつも穏やかだ。\nでも今日、彼女は僕の顔を見て、少しだけ目を見開いた。' },
  { id:'c12', ch:'第1章 ― 数える者', who:'叶', img:'kanae', text:'「あら……いらっしゃい。調べもの？」\n彼女の視線の先、壁時計を見て、僕は息を呑んだ。数字の12の次に、13があった。', record:'r4' },
  { id:'c13', ch:'第1章 ― 数える者', who:'朔', img:'kanae', text:'「叶さん、あの時計……」\n「ずっとあの通りよ。誰も変だと思わないの。ねえ、」' },
  { id:'c14', ch:'第1章 ― 数える者', who:'叶', img:'kanae', text:'「――暦谷くんは、今日が何日だと思う？」',
    choices:[
      { label:'「なぜ、その名字で呼ぶんですか」と聞く', goto:'c15a', record:'r5' },
      { label:'聞き返すことができない', goto:'c15b', record:'r5' }
    ] },
  { id:'c15a', ch:'第1章 ― 数える者', who:'朔', img:'kanae', text:'「僕は久世です。……その名字、母の旧姓だ。誰にも言ったことがないのに」\n叶さんは答えず、名札をそっと裏返した。文字が、薄れている気がした。', next:'c16' },
  { id:'c15b', ch:'第1章 ― 数える者', who:'', img:'kanae', text:'言葉が出なかった。暦谷。それは母の旧姓で、この町で僕が名乗ったことのない名前だ。\n叶さんは何も言わず、名札をそっと裏返した。', next:'c16' },
  { id:'c16', ch:'第1章 ― 数える者', who:'叶', img:'kanae', text:'「忘れるのは、優しさなんかじゃないよ。……さあ、閉館の時間。今日のことは、日記に書いておくといい」' },
  { id:'c17', ch:'第1章 ― 数える者', who:'', img:'saku', text:'帰り道。スマホの日付表示を見て、足が止まった。\n『8月32日』\n昨日も、今日も、同じ日付が表示されている。' },
  { id:'c18', ch:'第1章 ― 数える者', who:'朔', img:'saku', text:'「僕だけ覚えてるなら、僕が言わなきゃ、なかったことになる」\n遠くで、時計塔の鐘が鳴り始めた。1、2、3――。\n僕は、数えることをやめられなかった。' }
];

var SAVE_KEY = 'august32TrialV1';
var nodeIndex = {}; STORY.forEach(function(n, i){ nodeIndex[n.id] = i; });
var state = { idx: 0, records: {}, log: [] };
var typeTimer = null;

function $(id){ return document.getElementById(id); }
function showScreen(id){
  ['titleScreen','gameScreen','endScreen'].forEach(function(s){ $(s).classList.toggle('active', s === id); });
}
function cur(){ return STORY[state.idx]; }

function saveGame(){
  try{ localStorage.setItem(SAVE_KEY, JSON.stringify({ idx: state.idx, records: state.records, log: state.log })); }catch(e){}
}
function loadGame(){
  try{ var d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); return d; }catch(e){ return null; }
}

function render(){
  var n = cur(); if(!n){ return; }
  $('chapterLabel').textContent = n.ch || '';
  var img = $('charImg');
  if(n.img){ img.src = 'images/' + n.img + '.jpg'; img.style.display = 'block'; }
  else { img.removeAttribute('src'); img.style.display = 'none'; }
  $('speaker').textContent = n.who || '';
  typeText(n.text);
  var ch = $('choices'); ch.innerHTML = ''; ch.classList.remove('show');
  if(n.record){ giveRecord(n.record); }
  // ログ追加（同じノードの再表示では重複させない）
  var entry = (n.who ? n.who + '：' : '') + n.text;
  if(state.log[state.log.length - 1] !== entry){ state.log.push(entry); }
}
function typeText(full){
  var el = $('text'); el.textContent = '';
  if(typeTimer){ clearInterval(typeTimer); }
  var i = 0;
  typeTimer = setInterval(function(){
    i++; el.textContent = full.slice(0, i);
    if(i >= full.length){ clearInterval(typeTimer); typeTimer = null; }
  }, 18);
  el.onclick = function(){ if(typeTimer){ clearInterval(typeTimer); typeTimer = null; el.textContent = full; } };
}
function giveRecord(id){
  if(state.records[id]){ return; }
  state.records[id] = true;
  var t = $('recordToast');
  t.textContent = '記録を入手 ― ' + RECORDS[id].name;
  t.classList.add('show');
  setTimeout(function(){ t.classList.remove('show'); }, 2600);
}
function advance(){
  var n = cur();
  if(typeTimer){ return; } // タイプ中は dialogue 側で全文表示に任せる
  if(n.choices){ showChoices(n); return; }
  var nextId = n.next;
  if(nextId && nodeIndex[nextId] !== undefined){ state.idx = nodeIndex[nextId]; render(); return; }
  if(state.idx + 1 < STORY.length){ state.idx++; render(); }
  else { finishTrial(); }
}
function showChoices(n){
  var ch = $('choices'); ch.innerHTML = '';
  n.choices.forEach(function(c){
    var b = document.createElement('button');
    b.textContent = c.label;
    b.onclick = function(ev){
      ev.stopPropagation();
      if(c.record){ giveRecord(c.record); }
      state.idx = nodeIndex[c.goto];
      ch.classList.remove('show'); ch.innerHTML = '';
      render();
    };
    ch.appendChild(b);
  });
  ch.classList.add('show');
}
function finishTrial(){
  saveGame();
  var got = Object.keys(state.records).length;
  $('endRecords').textContent = '入手した記録 ― ' + got + ' / ' + Object.keys(RECORDS).length;
  $('endScreen').style.backgroundImage = 'linear-gradient(180deg,rgba(13,18,32,.86),rgba(13,18,32,.97)),url(images/hinata-fading.jpg)';
  showScreen('endScreen');
}
function openRecords(){
  var list = $('recordsList'); list.innerHTML = '';
  Object.keys(RECORDS).forEach(function(id){
    var got = !!state.records[id];
    var d = document.createElement('div');
    d.className = 'rec-item' + (got ? '' : ' locked');
    d.innerHTML = '<div class="rec-name"></div><div class="rec-desc"></div>';
    d.querySelector('.rec-name').textContent = got ? RECORDS[id].name : '？？？ ― 未入手の記録';
    d.querySelector('.rec-desc').textContent = got ? RECORDS[id].desc : '物語を進めると、ここに記録が残る。';
    list.appendChild(d);
  });
  $('recordsModal').classList.add('show');
}
function openLog(){
  var list = $('logList'); list.innerHTML = '';
  state.log.forEach(function(line){
    var d = document.createElement('div'); d.className = 'log-item'; d.textContent = line; list.appendChild(d);
  });
  if(!state.log.length){ list.textContent = 'まだログがありません。'; }
  $('logModal').classList.add('show');
}

$('dialogue').addEventListener('click', advance);
$('btnStart').addEventListener('click', function(){
  state = { idx: 0, records: {}, log: [] }; showScreen('gameScreen'); render();
});
$('btnContinue').addEventListener('click', function(){
  var d = loadGame();
  if(d && typeof d.idx === 'number' && STORY[d.idx]){ state = { idx: d.idx, records: d.records || {}, log: d.log || [] }; }
  else { state = { idx: 0, records: {}, log: [] }; }
  showScreen('gameScreen'); render();
});
$('btnSave').addEventListener('click', function(ev){ ev.stopPropagation(); saveGame();
  var t = $('recordToast'); t.textContent = 'セーブしました'; t.classList.add('show');
  setTimeout(function(){ t.classList.remove('show'); }, 1600);
});
$('btnRecords').addEventListener('click', function(ev){ ev.stopPropagation(); openRecords(); });
$('btnTitleRecords').addEventListener('click', openRecords);
$('btnEndRecords').addEventListener('click', openRecords);
$('btnCloseRecords').addEventListener('click', function(){ $('recordsModal').classList.remove('show'); });
$('btnLog').addEventListener('click', function(ev){ ev.stopPropagation(); openLog(); });
$('btnCloseLog').addEventListener('click', function(){ $('logModal').classList.remove('show'); });
$('btnToTitle').addEventListener('click', function(ev){ ev.stopPropagation(); saveGame(); showScreen('titleScreen'); });
$('btnEndTitle').addEventListener('click', function(){ showScreen('titleScreen'); });
