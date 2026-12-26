// メール画面(お知らせ・ルーム招待・残高の履歴)と、運営(391x)のお知らせ送信画面
(()=>{
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const T=(ja,en)=>window.FNL?FNL.t(ja,en):ja;
const fmt=n=>Number(n||0).toLocaleString('ja-JP');
const date=ms=>new Date(ms).toLocaleString(window.FNL?.lang()==='en'?'en-US':'ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
const KIND={maintenance:['🛠',T('メンテナンス','Maintenance'),'#e0894a'],update:['✨',T('アップデート','Update'),'#5fb3ff'],notice:['📢',T('お知らせ','Notice'),'#d7b45f'],reward:['🎁',T('報酬','Reward'),'#7bd88f'],invite:['🃏',T('招待','Invite'),'#c58bff'],balance:['💎',T('残高','Balance'),'#8fd6c8']};
const kindOf=k=>{const [i,n,c]=KIND[k]||KIND.notice;return {i,n:({maintenance:T('メンテナンス','Maintenance'),update:T('アップデート','Update'),notice:T('お知らせ','Notice'),reward:T('報酬','Reward'),invite:T('招待','Invite'),balance:T('残高','Balance')})[k]||n,c}};
const REASON=r=>{r=String(r||'');if(r.startsWith('ADMIN:'))return T('運営から付与','From the operators')+(r.length>6?'：'+r.slice(6):'');
  return ({INITIAL_REGISTRATION_BONUS:T('登録ボーナス','Welcome bonus'),'5H_REWARD':T('5時間ボーナス','5-hour bonus'),MAHJONG_PT_BUY:T('麻雀ポイントを購入','Bought mahjong points'),MAHJONG_PT_SELL:T('麻雀ポイントを換金','Cashed out mahjong points'),POKER_BUYIN:T('ポーカーの買い入れ','Poker buy-in'),POKER_CASHOUT:T('ポーカーの払い戻し','Poker cash-out'),POKER_BUYIN_REFUND:T('ポーカー買い入れの返金','Poker buy-in refund')})[r]||r};
const api=(p,o)=>window.fnApi(p,o);
let unread=0,timer=null;
const css=document.createElement('style');css.textContent=`
.fn-mailbtn{position:relative;background:transparent;border:1px solid #6b5a2d;color:#f3ecd8;border-radius:10px;padding:6px 10px;font-size:18px;cursor:pointer;margin-left:8px}
.fn-mailbtn .fn-mbadge{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;border-radius:9px;background:#e0443a;color:#fff;font-size:11px;line-height:18px;text-align:center;padding:0 4px;font-weight:700}
#fnMail{position:fixed;inset:0;z-index:2147483000;background:rgba(5,8,7,.88);display:flex;align-items:center;justify-content:center;padding:12px}
#fnMail .box{width:min(560px,100%);max-height:92vh;display:flex;flex-direction:column;background:#10180f;border:1px solid #6b5a2d;border-radius:16px;color:#f3ecd8;overflow:hidden}
#fnMail header{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid #2c3b2d;font-weight:700;letter-spacing:.04em}
#fnMail .tabs{display:flex;gap:6px;padding:8px 12px;overflow-x:auto;border-bottom:1px solid #2c3b2d}
#fnMail .tabs button,#fnMail header button,#fnMail .act button{background:#1d2f28;color:#f3ecd8;border:1px solid #4d4223;border-radius:8px;padding:8px 12px;font-size:14px;cursor:pointer;white-space:nowrap}
#fnMail .tabs button.on{background:#b8923a;color:#1a1306;font-weight:700}
#fnMail .list{overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
#fnMail .item{border:1px solid #2c3b2d;border-radius:12px;padding:10px 12px;background:#0c130c}
#fnMail .item.new{border-color:#d7b45f;box-shadow:0 0 0 1px #d7b45f55}
#fnMail .chip{display:inline-block;font-size:11px;border-radius:6px;padding:1px 7px;margin-right:6px;color:#111;font-weight:700}
#fnMail .t{font-weight:700;margin:4px 0}#fnMail .b{white-space:pre-wrap;font-size:14px;opacity:.92}#fnMail .d{font-size:12px;opacity:.6;margin-top:4px}
#fnMail .plus{color:#7bd88f;font-weight:700}#fnMail .minus{color:#ff8f86;font-weight:700}
#fnMail .act{display:flex;gap:8px;margin-top:8px}
#fnMail .empty{padding:30px;text-align:center;opacity:.6}
.fn-admin-badge{display:inline-block;margin-left:6px;padding:0 6px;border-radius:5px;background:linear-gradient(135deg,#ffd56a,#b8923a);color:#1a1306;font-size:10px;font-weight:800;letter-spacing:.06em;vertical-align:middle}
`;document.head.appendChild(css);
function setBadge(n){unread=n;try{window.dispatchEvent(new CustomEvent('fn-mail-unread',{detail:n}))}catch(_){}const label=n>99?'99+':String(n);document.querySelectorAll('.fn-mailbtn .fn-mbadge').forEach(b=>{if(b.textContent!==label)b.textContent=label;if(b.hidden!==!n)b.hidden=!n})}
async function refreshUnread(){if(!window.__FN_AUTH_ROLE)return;try{const d=await api('/mail/unread');setBadge(d.unread||0)}catch(_){}}
function mount(){
  const hosts=[document.querySelector('header .topstats')].filter(Boolean);
  for(const h of hosts){if(h.querySelector('.fn-mailbtn'))continue;const b=document.createElement('button');b.className='fn-mailbtn';b.setAttribute('aria-label','mail');b.innerHTML='✉<span class="fn-mbadge" hidden>0</span>';b.onclick=openMail;h.appendChild(b)}
  setBadge(unread)}
async function openMail(){
  if(document.getElementById('fnMail'))return;
  const root=document.createElement('div');root.id='fnMail';root.innerHTML='<div class="box"><header><span>✉ '+T('メール','MAIL')+'</span><button data-x>✕</button></header><div class="tabs"></div><div class="list"><div class="empty">…</div></div></div>';document.body.appendChild(root);
  const close=()=>{root.remove();refreshUnread()};root.querySelector('[data-x]').onclick=close;root.onclick=e=>{if(e.target===root)close()};
  let data;try{data=await api('/mail')}catch(e){root.querySelector('.list').innerHTML='<div class="empty">'+esc(e.message==='MAINTENANCE'?T('メンテナンス中です','Under maintenance'):e.message)+'</div>';return}
  const seen=data.seenAt||0;
  const items=[
    ...data.invites.map(x=>({k:'invite',t:x.created_at,new:true,html:`<div class="t">${esc(x.name)} ${T('さんからの招待','invited you')}</div><div class="b">${x.game_type==='poker'?T('ポーカールーム','Poker room'):T('麻雀ルーム','Mahjong room')}  CODE ${esc(x.code)}</div><div class="act"><button data-acc="${Number(x.id)}">${T('参加する','Join')}</button><button data-rej="${Number(x.id)}">${T('断る','Decline')}</button></div>`})),
    ...data.mails.map(m=>({k:m.kind,t:m.created_at,new:m.created_at>seen,html:`<div class="t">${esc(m.title)}</div><div class="b">${esc(m.body)}</div>`})),
    ...data.ledger.map(l=>({k:'balance',t:l.created_at,new:l.created_at>seen&&String(l.reason).startsWith('ADMIN:'),html:`<div class="t">${esc(REASON(l.reason))}</div><div class="b"><span class="${l.delta>=0?'plus':'minus'}">${l.delta>=0?'+':''}${fmt(l.delta)}</span> ／ ${T('残高','Balance')} ${fmt(l.balance_after)}</div>`}))
  ].sort((a,b)=>b.t-a.t);
  let tab='all';
  const tabs=[['all',T('すべて','All')],['notice',T('お知らせ','Notices')],['invite',T('招待','Invites')],['balance',T('残高','Balance')]];
  const draw=()=>{
    root.querySelector('.tabs').innerHTML=tabs.map(([k,n])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${n}</button>`).join('');
    const show=items.filter(i=>tab==='all'||(tab==='notice'?['notice','maintenance','update','reward'].includes(i.k):i.k===tab));
    root.querySelector('.list').innerHTML=show.length?show.map(i=>{const k=kindOf(i.k);return `<div class="item ${i.new?'new':''}"><span class="chip" style="background:${k.c}">${k.i} ${esc(k.n)}</span><span class="d">${date(i.t)}</span>${i.html}</div>`}).join(''):'<div class="empty">'+T('メールはありません','No mail')+'</div>';
    root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;draw()});
    root.querySelectorAll('[data-acc],[data-rej]').forEach(b=>b.onclick=async()=>{
      const accept=b.dataset.acc!==undefined,id=Number(b.dataset.acc??b.dataset.rej);b.disabled=true;
      try{const d=await api('/rooms/invite/respond',{method:'POST',body:JSON.stringify({inviteId:id,action:accept?'accept':'reject'})});
        if(accept){close();if(d.room?.status==='playing'&&d.room.game_type==='poker')window.FN_POKER_OPEN?.();else window.FN_OPEN_SOCIAL?.('room')}else{const i=items.findIndex(x=>x.html.includes('data-rej="'+id+'"'));if(i>=0)items.splice(i,1);draw()}}
      catch(e){b.textContent=({ROOM_FULL:T('満席です','Full'),ROOM_NOT_FOUND:T('期限切れ','Expired')})[e.message]||T('失敗','Failed')}})};
  draw();
  setTimeout(()=>api('/mail/seen',{method:'POST',body:'{}'}).then(()=>setBadge(data.invites.length)).catch(()=>{}),1200);
}
window.FN_OPEN_MAIL=openMail;
// ---- 運営向け: お知らせ送信 ----
window.FN_ADMIN_MAIL=async(box,apiAdmin)=>{
  const KINDS=[['notice','お知らせ'],['maintenance','メンテナンス'],['update','アップデート'],['reward','報酬']];
  box.innerHTML=`<h3>お知らせ送信</h3>
   <div class="fn-admin-control"><label>種類</label><select id="mlKind">${KINDS.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select>
   <label>送信先</label><select id="mlTarget"><option value="all">全プレイヤー</option><option value="pick">選択したプレイヤー</option></select>
   <div id="mlPick" hidden><input id="mlQ" placeholder="名前で検索"><div id="mlList" style="max-height:160px;overflow:auto"></div></div>
   <label>タイトル（60文字まで）</label><input id="mlTitle" maxlength="60"><label>本文（1000文字まで）</label><textarea id="mlBody" rows="5" maxlength="1000" style="width:100%"></textarea>
   <button id="mlSend" class="primary">送信</button><div id="mlMsg" class="fn-admin-note"></div></div>
   <h3>メンテナンスモード</h3><div class="fn-admin-control"><input id="mtMsg" maxlength="300" placeholder="ログイン画面に出す案内文（例：12/25 3:00〜5:00 メンテナンス）"><label><input type="checkbox" id="mtMail" checked> 開始時にお知らせメールも送る</label>
   <button id="mtOn" class="danger">メンテナンス開始</button><button id="mtOff">メンテナンス終了</button><div id="mtState" class="fn-admin-note"></div></div>
   <h3>送信履歴</h3><div id="mlHist"></div>`;
  const $=s=>box.querySelector(s),picked=new Set();
  $('#mlTarget').onchange=()=>{$('#mlPick').hidden=$('#mlTarget').value!=='pick';if(!$('#mlPick').hidden)search()};
  const search=async()=>{try{const d=await apiAdmin('/admin/players?'+new URLSearchParams({q:$('#mlQ').value.trim()}));$('#mlList').innerHTML=(d.players||[]).map(p=>`<label style="display:block"><input type="checkbox" data-pid="${esc(p.player_id)}" ${picked.has(p.player_id)?'checked':''}> ${esc(p.name)}</label>`).join('')||'<small>該当なし</small>';$('#mlList').querySelectorAll('[data-pid]').forEach(c=>c.onchange=()=>c.checked?picked.add(c.dataset.pid):picked.delete(c.dataset.pid))}catch(e){$('#mlList').textContent=e.message}};
  $('#mlQ').oninput=()=>{clearTimeout(window.__mlT);window.__mlT=setTimeout(search,300)};
  const send=async(payload)=>apiAdmin('/admin/mail/send',{method:'POST',body:JSON.stringify(payload)});
  $('#mlSend').onclick=async()=>{const t=$('#mlTarget').value;if(t==='pick'&&!picked.size){$('#mlMsg').textContent='送信先を選んでください';return}
    try{const d=await send({target:t==='all'?'all':[...picked],kind:$('#mlKind').value,title:$('#mlTitle').value,body:$('#mlBody').value});$('#mlMsg').textContent='送信しました（'+(d.target==='all'?'全プレイヤー':d.sent+'人')+'）';$('#mlTitle').value='';$('#mlBody').value='';hist()}catch(e){$('#mlMsg').textContent='失敗: '+e.message}};
  const mt=async on=>{try{await apiAdmin('/admin/maintenance',{method:'POST',body:JSON.stringify({enabled:on,message:$('#mtMsg').value})});
      if(on&&$('#mtMail').checked&&$('#mtMsg').value.trim())await send({target:'all',kind:'maintenance',title:'メンテナンスのお知らせ',body:$('#mtMsg').value});
      $('#mtState').textContent=on?'メンテナンス中です（管理者以外は操作できません）':'メンテナンスを終了しました';hist()}catch(e){$('#mtState').textContent='失敗: '+e.message}};
  $('#mtOn').onclick=()=>{if(confirm('メンテナンスを開始します。プレイヤーは操作できなくなります。よろしいですか？'))mt(true)};$('#mtOff').onclick=()=>mt(false);
  const hist=async()=>{try{const d=await apiAdmin('/admin/mail/list');$('#mlHist').innerHTML=(d.mails||[]).map(m=>`<div class="friend-row"><span>[${esc(kindOf(m.kind).n)}] ${esc(m.title)}<br><small>${m.target==='all'?'全プレイヤー':esc(m.target_name||m.target)} ・ ${date(m.created_at)}</small></span><button data-del="${m.id}">削除</button></div>`).join('')||'<small>まだありません</small>';$('#mlHist').querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{await apiAdmin('/admin/mail/delete',{method:'POST',body:JSON.stringify({id:Number(b.dataset.del)})});hist()})}catch(e){$('#mlHist').textContent=e.message}};
  hist();
};
document.addEventListener('DOMContentLoaded',()=>{mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});refreshUnread();timer=setInterval(refreshUnread,20000)});
window.addEventListener('fn-auth-changed',()=>setTimeout(()=>{mount();refreshUnread()},400));
})();
