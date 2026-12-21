// 表示言語の切り替え(設定の LANGUAGE に従う。既定は日本語)
(()=>{
const K='gb_profile_v2',lang=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}').language||'ja'}catch{return 'ja'}};
const JA={'PROFILE & SETTINGS':'プロフィールと設定','PLAYER NAME':'プレイヤー名','ICON':'アイコン','FRAME':'フレーム','LANGUAGE':'言語','SOUND':'効果音','NOTIFICATIONS':'通知','ONLINE STATUS':'オンライン表示','REDUCED MOTION':'動きを減らす','SAVE':'保存','CLOSE':'閉じる','FRIENDS':'フレンド','SEARCH PLAYER':'プレイヤー検索','SEARCH':'検索','FRIEND REQUESTS':'フレンド申請','ACCEPT':'承認','REJECT':'拒否','ADD FRIEND':'フレンド追加','SHOP':'ショップ','CHOOSE YOUR':'テーブルを','TABLE.':'選ぼう','WELCOME BACK':'おかえりなさい','PLAYERS':'プレイヤー','DELETE PLAYER':'アカウント削除','FORCE LOGOUT':'強制ログアウト','FREEZE':'凍結','UNFREEZE':'凍結解除','NO TRANSACTIONS':'取引履歴なし','NOT ENOUGH MAHJONG POINTS':'麻雀ポイントが足りません'};
let observer;
function walk(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  for(let n=w.currentNode;n;n=w.nextNode()){
    if(n.nodeType!==3||n.parentElement?.closest('script,style,.friend-row>span,.fn-player-row>span'))continue;
    const t=n.nodeValue.trim();if(Object.hasOwn(JA,t))n.nodeValue=n.nodeValue.replace(t,JA[t]);
  }
}
document.addEventListener('DOMContentLoaded',()=>{
  const current=lang();document.documentElement.lang=current;
  // 言語を保存したら再読み込みして反映
  document.addEventListener('click',e=>{if(e.target.id==='saveP')setTimeout(()=>{if(lang()!==current)location.reload()},800)});
  if(current!=='ja')return;
  walk(document.body);
  observer=new MutationObserver(list=>{for(const m of list)for(const n of m.addedNodes){if(n.nodeType===1)walk(n);else if(n.nodeType===3&&n.parentElement)walk(n.parentElement)}});
  observer.observe(document.body,{childList:true,subtree:true});
});
})();
