// オンラインポーカー卓の画面(サーバーが進行を管理。ここは表示と操作の送信のみ)
(()=>{
const $=(s,r=document)=>r.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=n=>Number(n||0).toLocaleString('ja-JP');
const SUIT={S:'♠',H:'♥',D:'♦',C:'♣'};
const card=c=>c?`<span class="pk-card ${c[1]==='H'||c[1]==='D'?'red':''}"><b>${c[0]==='T'?'10':c[0]}</b>${SUIT[c[1]]}</span>`:'<span class="pk-card back"></span>';
const css=document.createElement('style');css.textContent=`
#fnPoker{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(circle at 50% 40%,#12402f,#07130f);color:#f3ecd8;font-family:system-ui,sans-serif;display:flex;flex-direction:column;padding:10px;gap:8px;overflow:auto}
#fnPoker header{display:flex;justify-content:space-between;align-items:center;font-size:13px;opacity:.85}
#fnPoker button{background:#1d2f28;color:#f3ecd8;border:1px solid #6b5a2d;border-radius:8px;padding:10px 14px;font-size:15px}
#fnPoker button.primary{background:#b8923a;color:#1a1306;font-weight:700}
#fnPoker button:disabled{opacity:.4}
.pk-seats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
.pk-seat{border:1px solid #3c5a4d;border-radius:10px;padding:8px;background:#0c231b;position:relative;min-height:96px}
.pk-seat.turn{border-color:#ffd56a;box-shadow:0 0 12px #ffd56a88}.pk-seat.folded{opacity:.45}.pk-seat.me{background:#143427}
.pk-seat .bar{position:absolute;left:0;bottom:0;height:3px;background:#ffd56a}
.pk-name{font-weight:700}.pk-stack{color:#ffd56a}.pk-bet{font-size:12px;opacity:.85}.pk-tag{font-size:11px;background:#b8923a;color:#1a1306;border-radius:4px;padding:0 4px;margin-left:4px}
.pk-center{text-align:center;padding:10px;border-radius:14px;background:#0b2a20;border:1px solid #2f5a49}
.pk-board{display:flex;gap:6px;justify-content:center;margin:8px 0;min-height:54px}
.pk-card{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:38px;height:54px;border-radius:6px;background:#fffdf4;color:#111;font-size:15px;line-height:1.1}.pk-card.red{color:#c3202b}.pk-card.back{background:repeating-linear-gradient(45deg,#7a1f2b,#7a1f2b 4px,#5b1620 4px,#5b1620 8px);border:2px solid #fffdf4}
.pk-cards{display:flex;gap:4px;margin-top:4px}
.pk-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:8px;background:#0b2a20;border-radius:12px}
.pk-actions input[type=range]{width:min(280px,60vw)}
.pk-result{background:#2a2410;border:1px solid #b8923a;border-radius:10px;padding:8px;text-align:center}
`;document.head.appendChild(css);
let root,timer,tick,last,lastAt=0,busy=false,raiseTo=0;
const api=(p,o)=>window.fnApi(p,o);
async function poll(){
  if(busy||!root)return;
  try{const d=await api('/poker/state');last=d.game;lastAt=Date.now();render()}
  catch(e){if(/NOT_IN_POKER_ROOM|POKER_NOT_STARTED/.test(e.message))close();else if(root){const m=$('.pk-msg');if(m)m.textContent='通信エラー: '+e.message}}
}
async function act(action,amount){
  if(busy)return;busy=true;$('.pk-msg').textContent='';
  try{for(let i=0;i<3;i++){try{const d=await api('/poker/action',{method:'POST',body:JSON.stringify({action,amount})});last=d.game;lastAt=Date.now();break}catch(e){if(e.message!=='BUSY_RETRY'||i===2)throw e}}}
  catch(e){const t={NOT_YOUR_TURN:'あなたの手番ではありません',RAISE_TOO_SMALL:'レイズ額が小さすぎます',INSUFFICIENT_STACK:'チップが足りません',CANNOT_CHECK:'チェックできません（コールが必要）'}[e.message]||e.message;const m=$('.pk-msg');if(m)m.textContent=t}
  busy=false;render();
}
function render(){
  if(!root||!last)return;const g=last,me=g.players[g.me];if(!me){close();return}
  const myTurn=g.status==='playing'&&g.turn===g.me&&g.street!=='showdown';
  const toCall=Math.max(0,g.currentBet-me.bet),maxTo=me.stack+me.bet,minTo=Math.min(maxTo,g.currentBet+g.minRaise);
  if(!(raiseTo>=minTo&&raiseTo<=maxTo))raiseTo=minTo;
  const left=Math.max(0,g.msLeft-(Date.now()-lastAt));
  const T=(ja,en)=>window.FNL?FNL.t(ja,en):ja,nm=(n,id)=>window.fnName?fnName(n,id):esc(n);
  const seats=g.players.map((p,i)=>`<div class="pk-seat ${i===g.turn&&g.street!=='showdown'?'turn':''} ${p.folded||p.out?'folded':''} ${i===g.me?'me':''}">
    <div><span class="pk-name">${p.cpu?'🤖 ':''}${nm(p.name,p.playerId)}</span>${i===g.dealer?'<span class="pk-tag">D</span>':''}${p.allin&&!p.out?'<span class="pk-tag">ALL IN</span>':''}${p.out?'<span class="pk-tag">OUT</span>':''}</div>
    <div class="pk-stack">${fmt(p.stack)}</div><div class="pk-bet">${p.bet?'BET '+fmt(p.bet):''} ${esc(p.folded&&!p.out?'FOLD':p.lastAction&&p.lastAction!=='FOLD'?p.lastAction:'')}</div>
    <div class="pk-cards">${p.cards.map(card).join('')}</div>${i===g.turn&&g.street!=='showdown'?`<div class="bar" style="width:${Math.min(100,left/300)}%"></div>`:''}</div>`).join('');
  let res='';
  if(g.result){const names=id=>{const q=g.players.find(p=>p.playerId===id);return q?nm(q.name,q.playerId):''};
    res='<div class="pk-result">'+g.result.pots.map(p=>`${p.winners.map(w=>names(w.playerId)+' +'+fmt(w.share)).join(' / ')}${p.hand?'（'+esc(p.hand)+'）':''}`).join('<br>')+(g.status==='playing'?`<br><small>${T('次のハンドまで','Next hand in')} ${Math.ceil(left/1000)}${T('秒','s')}</small>`:'')+'</div>'}
  let ctl='';
  if(g.status==='finished')ctl=`<div class="pk-result">${T('対局終了。残りチップは払い出し済みです。','Game over. Your remaining chips have been paid out.')}<br><button class="primary" data-leave>${T('卓を離れる','Leave table')}</button></div>`;
  else if(me.out)ctl='<div class="pk-result">あなたはチップがなくなりました。観戦中です。</div>';
  else if(myTurn)ctl=`<div class="pk-actions"><button data-a="FOLD">FOLD</button>${toCall>0?`<button class="primary" data-a="CALL">CALL ${fmt(Math.min(toCall,me.stack))}</button>`:'<button class="primary" data-a="CHECK">CHECK</button>'}
    ${maxTo>g.currentBet?`<input type="range" id="pkRaise" min="${minTo}" max="${maxTo}" step="${PKSTEP(g)}" value="${raiseTo}"><b id="pkRaiseVal">${fmt(raiseTo)}</b><button data-a="${g.currentBet?'RAISE':'BET'}">${g.currentBet?'RAISE':'BET'}</button><button data-a="ALLIN">ALL IN</button>`:''}</div>`;
  else ctl=`<div class="pk-actions">${g.street==='showdown'?'ショーダウン':'他のプレイヤーの手番です'}</div>`;
  root.innerHTML=`<header><span>ONLINE HOLD'EM ・ ${T('ハンド','Hand')} #${g.handNo} ・ ${T('ブラインド','Blinds')} ${g.blinds.join('/')}</span><button data-leave>${T('退席','Leave')}</button></header>
    <div class="pk-center"><div>POT <b>${fmt(g.pot)}</b> ・ ${esc(g.street.toUpperCase())}</div><div class="pk-board">${[0,1,2,3,4].map(i=>g.board[i]?card(g.board[i]):'<span class="pk-card" style="opacity:.15"></span>').join('')}</div>${res}</div>
    <div class="pk-seats">${seats}</div>${ctl}<div class="pk-msg" style="min-height:18px;text-align:center;color:#ff9a8a"></div>`;
  root.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a,raiseTo));
  const sl=$('#pkRaise');if(sl)sl.oninput=()=>{raiseTo=Number(sl.value);$('#pkRaiseVal').textContent=fmt(raiseTo)};
  root.querySelectorAll('[data-leave]').forEach(b=>b.onclick=leave);
}
const PKSTEP=g=>g.blinds[0];
async function leave(){
  if(last&&last.status==='playing'&&!confirm('退席すると今のハンドは降りたことになり、残りのチップは払い出されます。退席しますか？'))return;
  try{await api('/rooms/leave',{method:'POST',body:'{}'})}catch(e){}
  close();document.dispatchEvent(new CustomEvent('fn-room-left'));
}
function close(){clearInterval(timer);clearInterval(tick);timer=null;tick=null;root?.remove();root=null;last=null}
window.FN_POKER_OPEN=async()=>{
  if(root)return;root=document.createElement('div');root.id='fnPoker';root.textContent='読み込み中…';document.body.appendChild(root);
  await poll();timer=setInterval(poll,1500);tick=setInterval(()=>{if(root&&last&&last.street==='showdown')render()},1000);
};
})();
