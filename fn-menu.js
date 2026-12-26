// ロビー右上の歯車ボタン: 言語・設定・メール・フレンド・ルーム・管理者メニューへの入口
(()=>{
const T=(ja,en)=>window.FNL?FNL.t(ja,en):ja;
const css=document.createElement('style');css.textContent=`
#fnGear{position:fixed;top:max(4px,env(safe-area-inset-top));right:6px;z-index:2147482600;width:36px;height:36px;border-radius:50%;border:1px solid #6b5a2d;background:linear-gradient(#17181a,#0a0b0c);color:#e3c675;cursor:pointer;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.5);padding:0}
#fnGear svg{width:20px;height:20px}
#fnGear .dot{position:absolute;top:-3px;right:-3px;min-width:16px;height:16px;border-radius:8px;background:#e0443a;color:#fff;font-size:10px;line-height:16px;text-align:center;font-weight:800;padding:0 3px}
#fnGear[hidden]{display:none}
#fnMenu{position:fixed;inset:0;z-index:2147483100;background:rgba(4,6,6,.78);display:flex;justify-content:flex-end;align-items:flex-start;padding:max(48px,calc(env(safe-area-inset-top) + 44px)) 10px 10px}
#fnMenu .sheet{width:min(320px,100%);background:linear-gradient(160deg,#16171a,#0a0b0c);border:1px solid #6b5a2d;border-radius:16px;color:#f3ecd8;padding:14px;box-shadow:0 18px 50px rgba(0,0,0,.6)}
#fnMenu h3{margin:0 0 10px;font-size:14px;letter-spacing:.18em;color:#e3c675}
#fnMenu .seg{display:flex;gap:6px;margin-bottom:12px}
#fnMenu .seg button{flex:1;min-height:42px;border-radius:10px;border:1px solid #3a3320;background:#0d0e10;color:#cfc7b2;font-size:14px;cursor:pointer}
#fnMenu .seg button.on{background:linear-gradient(#e3c675,#ad8a37);color:#14100a;font-weight:800;border-color:transparent}
#fnMenu .item{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:0 12px;margin-top:6px;border-radius:12px;border:1px solid #2a2d30;background:#0d0e10;color:#f3ecd8;font-size:15px;cursor:pointer;text-align:left}
#fnMenu .item:hover{border-color:#6b5a2d}
#fnMenu .item .ic{width:24px;text-align:center;font-size:18px}
#fnMenu .item .badge{margin-left:auto;min-width:20px;height:20px;border-radius:10px;background:#e0443a;color:#fff;font-size:11px;line-height:20px;text-align:center;font-weight:800;padding:0 5px}
#fnMenu .item .badge[hidden]{display:none}
`;document.head.appendChild(css);
let unread=0,gear=null;
const lobbyShown=()=>{const l=document.getElementById('appLobby');return !!l&&!l.classList.contains('hidden')&&!document.getElementById('fnLoginOverlay')};
function sync(){if(!gear)return;const hide=!lobbyShown();if(gear.hidden!==hide)gear.hidden=hide;const d=gear.querySelector('.dot'),label=String(unread>99?'99+':unread);if(d.textContent!==label)d.textContent=label;if(d.hidden!==!unread)d.hidden=!unread}
function mount(){
  if(gear||!document.body)return;
  gear=document.createElement('button');gear.id='fnGear';gear.type='button';gear.setAttribute('aria-label','menu');
  gear.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.56-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h0A1.7 1.7 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56h0a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v0A1.7 1.7 0 0 0 20.91 10H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.56 1.03z"/></svg><span class="dot" hidden>0</span>';
  gear.onclick=openMenu;document.body.appendChild(gear);sync();
}
function openMenu(){
  if(document.getElementById('fnMenu'))return;
  const admin=window.__FN_AUTH_ROLE==='admin',cur=window.FNL?FNL.lang():'ja';
  const root=document.createElement('div');root.id='fnMenu';
  root.innerHTML=`<div class="sheet"><h3>${T('メニュー','MENU')}</h3>
    <div class="seg" role="group" aria-label="language"><button data-lang="ja" class="${cur==='ja'?'on':''}">日本語</button><button data-lang="en" class="${cur==='en'?'on':''}">English</button></div>
    <button class="item" data-go="mail"><span class="ic">✉</span>${T('メール','Mail')}<span class="badge" ${unread?'':'hidden'}>${unread>99?'99+':unread}</span></button>
    <button class="item" data-go="profile"><span class="ic">⚙</span>${T('設定・プロフィール','Settings & Profile')}</button>
    <button class="item" data-go="friends"><span class="ic">👥</span>${T('フレンド','Friends')}</button>
    <button class="item" data-go="room"><span class="ic">🃏</span>${T('ルーム','Rooms')}</button>
    ${admin?`<button class="item" data-go="admin"><span class="ic">🛠</span>${T('管理者メニュー','Admin menu')}</button>`:''}
  </div>`;
  document.body.appendChild(root);
  const close=()=>root.remove();
  root.onclick=e=>{if(e.target===root)close()};
  root.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{FNL.set(b.dataset.lang);close()});
  root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.go;close();
    if(k==='mail')window.FN_OPEN_MAIL?.();
    else if(k==='admin')window.FN_ADMIN_OPEN?.();
    else window.FN_OPEN_SOCIAL?.(k);
  });
}
window.addEventListener('fn-mail-unread',e=>{unread=e.detail||0;sync()});
document.addEventListener('DOMContentLoaded',()=>{mount();new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})});
window.addEventListener('fn-auth-changed',()=>setTimeout(sync,300));
})();
