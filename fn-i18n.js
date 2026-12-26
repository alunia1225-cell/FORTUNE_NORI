// 日本語 / English 切り替え。画面の文言を辞書で置き換える(ログイン画面・ロビー・各ゲーム・麻雀・ポーカー)
(()=>{
const KEY='gb_profile_v2';
// [English, 日本語] の対応表
const P=[
// --- ログイン・共通 ---
['ENTER FORTUNE NOIR','ログイン'],['Player names are saved on the server.','プレイヤー名はサーバーに保存されます。'],['PLAYER NAME','プレイヤー名'],['PASSWORD (8+ characters for new accounts)','パスワード（新規登録は8文字以上）'],['SHOW','表示'],['ENTER','入る'],['NAME REGISTRATION READY','名前の登録ができます'],['SECURE ACCESS','セキュアアクセス'],
['TAP TO ENTER','タップして入る'],['INITIALIZING','初期化中'],['Preparing game runtime...','ゲームを準備中…'],['VIRTUAL COINS ONLY','バーチャルコイン専用'],['MOBILE GAME PLATFORM','モバイルゲームプラットフォーム'],['VIRTUAL','バーチャル'],['CASINO','カジノ'],
['Name or password is incorrect','名前かパスワードが違います'],['Passwords must be 8+ characters','パスワードは8文字以上にしてください'],['Under maintenance. Please wait.','ただいまメンテナンス中です。しばらくお待ちください'],
// --- ロビー ---
['WELCOME BACK','おかえりなさい'],['CHOOSE YOUR','テーブルを'],['TABLE.','選ぼう'],['Touch-first casino experience.','タッチで遊ぶカジノ体験'],['BALANCE','残高'],['NET PROFIT','収支'],['WAGERED','累計ベット'],['LEVEL','レベル'],['COIN','コイン'],['POINT','ポイント'],['CHIPS','チップ'],['CHIP','チップ'],
['ALL GAMES','すべてのゲーム'],['ALL','すべて'],['TABLE','テーブル'],['CLASSIC','クラシック'],['REWARDS','報酬'],['SHOP','ショップ'],['HOT','注目'],['LIVE','ライブ'],['● ONLINE','● オンライン'],['ONLINE','オンライン'],['OFFLINE','オフライン'],
['ULTIMATE SLOTS','アルティメットスロット'],['3 REELS • PAYLINES','3リール・ペイライン'],['HIGH DICE','ハイダイス'],['HIGH / LOW / EXACT','ハイ / ロー / ゾロ目'],['BLACKJACK','ブラックジャック'],['HIT / STAND / DOUBLE / SPLIT','ヒット / スタンド / ダブル / スプリット'],['HIT • STAND • DOUBLE','ヒット・スタンド・ダブル'],
["TEXAS HOLD'EM",'テキサスホールデム'],['2 HOLE CARDS / 5 COMMUNITY / BET & RAISE','手札2枚 / 場に5枚 / ベット&レイズ'],['4 PLAYER • AI TABLE','4人・AIテーブル'],['ROULETTE','ルーレット'],['RED / BLACK / ZERO','赤 / 黒 / ゼロ'],['RED • BLACK • ZERO','赤・黒・ゼロ'],['HIGH & LOW','ハイ&ロー'],['Guess the next card.','次のカードを予想'],
['CHO-HAN','丁半'],['Two dice.','2つのダイス'],['ODD / EVEN • DICE TABLE','丁 / 半・ダイステーブル'],['COIN FLIP','コイントス'],['Heads or tails.','表か裏か'],['HEADS • TAILS','表・裏'],['LOTTERY','宝くじ'],['Win up to 100,000 COIN.','最大100,000コイン'],['CRASH ×','クラッシュ ×'],['CRASH','クラッシュ'],['Cash out before it crashes.','倍率が落ちる前にキャッシュアウト'],['RIDE THE CURVE','曲線に乗れ'],
['DAILY VAULT','デイリーボルト'],['Free coins every 5 hours.','5時間ごとの無料コイン'],['CHIP SHOP','チップショップ'],['Limited collection.','限定コレクション'],['MAHJONG','麻雀'],['3 / 4 PLAYER • MAHJONG','3人・4人麻雀'],['REWARDS • EXCHANGE','報酬・交換'],['PRIVATE ROOM','プライベートルーム'],['PLAY WITH FRIENDS','友達と遊ぶ'],['CREATE INVITE →','招待を作る →'],['PROFILE','プロフィール'],['PLAYER • LV.1','プレイヤー・Lv.1'],['EDIT PROFILE →','プロフィール編集 →'],
['MAX','最大'],['PAYOUT','配当'],['JACKPOT','ジャックポット'],['RISK','リスク'],['BONUS','ボーナス'],['WIN','勝ち'],['ROYAL','ロイヤル'],['ZERO','ゼロ'],['BJ','BJ'],
['ENTER TABLE','テーブルに入る'],['PLAY','プレイ'],['PLAY →','プレイ →'],['OPEN →','開く →'],['SIT DOWN','着席する'],['DRAW','引く'],['CLAIM','受け取る'],['OPEN','開く'],['ITEMS','アイテム'],
['JACKPOT LIVE　•••　VIRTUAL COINS ONLY　•••　GOOD LUCK　•••　BIG WIN CHANCE　•••','ジャックポット開催中　•••　バーチャルコイン専用　•••　幸運を　•••　大当たりのチャンス　•••'],
['LIVE LEADERBOARD','ライブランキング'],['REALTIME','リアルタイム'],['HISTORY','履歴'],['LOCAL','ローカル'],['SOCIAL','ソーシャル'],['FRIENDS','フレンド'],['SEARCH • REQUESTS • ONLINE →','検索・申請・オンライン状況 →'],
// --- ソーシャル ---
['PROFILE & SETTINGS','プロフィールと設定'],['ICON','アイコン'],['FRAME','フレーム'],['LANGUAGE','言語'],['SOUND','効果音'],['NOTIFICATIONS','通知'],['SHOW ONLINE STATUS','オンライン状況を表示'],['REDUCED MOTION','動きを減らす'],['SAVE SETTINGS','設定を保存'],['CLOSE','閉じる'],['SAVED TO SERVER','サーバーに保存しました'],
['SEARCH PLAYER','プレイヤー検索'],['SEARCH','検索'],['FRIEND REQUESTS','フレンド申請'],['FRIEND LIST','フレンド一覧'],['NO PENDING REQUESTS','申請はありません'],['NO FRIENDS YET','まだフレンドがいません'],['ACCEPT','承認'],['REJECT','拒否'],['REMOVE','削除'],['ADD FRIEND','フレンド追加'],['PLAYER NOT FOUND','プレイヤーが見つかりません'],
['POKER ROOM','ポーカールーム'],['ROOM CODE','ルームコード'],['READY','準備OK'],['WAITING','待機中'],['START','開始'],['LEAVE','退出'],['REFRESH','更新'],['INVITE FRIEND','友達を招待'],['INVITE','招待'],['SENT','送信済み'],['ROOM INVITES','ルーム招待'],['JOIN','参加'],['JOIN ROOM','ルームに参加'],['CREATE POKER ROOM','ポーカールームを作成'],['ROOM STARTED','ルーム開始済み'],['OPEN ONLINE POKER','オンラインポーカーを開く'],['HOST:','ホスト:'],
['IN POKER GAME','ポーカー対戦中'],['IN LOBBY ROOM','ルーム待機中'],['IN MAHJONG ROOM','麻雀ルーム'],['ONLINE POKER','オンラインポーカー'],
// --- ゲーム共通 ---
['PLACE YOUR BET','ベットしてください'],['SET YOUR BET','ベット額を決める'],['SELECT BET','ベット額を選択'],['BET AMOUNT','ベット額'],['CHOOSE YOUR SIDE','サイドを選んでください'],['CHOOSE A SIDE','サイドを選択'],['SPIN','スピン'],['PULL LEVER','レバーを引く'],['PULL','引く'],['ROLL DICE','サイコロを振る'],['DEAL','配る'],['HIT','ヒット'],['STAND','スタンド'],['DOUBLE','ダブル'],['SPLIT','スプリット'],
['FOLD','フォールド'],['CHECK','チェック'],['CALL','コール'],['RAISE','レイズ'],['BET','ベット'],['ALL IN','オールイン'],['ALLIN','オールイン'],['CASH OUT','キャッシュアウト'],['HEADS','表'],['TAILS','裏'],['RED','赤'],['BLACK','黒'],['HIGH','ハイ'],['LOW','ロー'],['EXACT','ゾロ目'],['EVEN','半'],['ODD','丁'],
['DEALER','ディーラー'],['PLAYER','プレイヤー'],['DEALER WIN','ディーラーの勝ち'],['PLAYER WIN','プレイヤーの勝ち'],['BIG WIN','大勝ち'],['LOSE','負け'],['NO MORE BETS','ベット締め切り'],['SPINNING','回転中'],['ROLLING','ロール中'],['DRAWING…','抽選中…'],['PAYOUT TABLE','配当表'],['PRIZE TABLE','賞金表'],['RECENT DRAWS','最近の抽選'],
['PRE-FLOP','プリフロップ'],['FLOP','フロップ'],['TURN','ターン'],['RIVER','リバー'],['SHOWDOWN','ショーダウン'],['HIGH CARD','ハイカード'],['ONE PAIR','ワンペア'],['TWO PAIR','ツーペア'],['THREE OF A KIND','スリーカード'],['STRAIGHT','ストレート'],['FLUSH','フラッシュ'],['FULL HOUSE','フルハウス'],['FOUR OF A KIND','フォーカード'],['STRAIGHT FLUSH','ストレートフラッシュ'],
['NOT ENOUGH COINS','コインが足りません'],['CLAIM 5,000','5,000を受け取る'],['CLAIMABLE EVERY 5 HOURS','5時間ごとに受け取れます'],
// --- ショップ ---
['EXCHANGE POINTS FOR BALANCE','ポイントを残高に交換'],['PURCHASED','購入済み'],['FRAME','フレーム'],
// --- 管理 ---
['ADMIN CENTER','管理センター'],['OVERVIEW','概要'],['PLAYERS','プレイヤー'],['BALANCE CONTROL','残高管理'],['LOGS','ログ'],['GAME CONTROL','ゲーム管理'],['GLOBAL MAINTENANCE / EMERGENCY','全体メンテナンス・緊急停止'],['FORCE LOGOUT','強制ログアウト'],['FREEZE','凍結'],['UNFREEZE','凍結解除'],['DELETE PLAYER','アカウント削除'],['LOGOUT','ログアウト'],
['SELECT TABLE','卓を選択'],
];
// 以下は [日本語, English] の並び
const Q=[
['3リール / 777 / BIG WIN','3 reels / 777 / BIG WIN'],['次のカードを予想。','Guess the next card.'],['2つのダイス。','Two dice.'],['表か裏か。','Heads or tails.'],['一撃100,000 COIN。','Win up to 100,000 COIN.'],['倍率が落ちる前にCASH OUT。','Cash out before the multiplier drops.'],['5時間ごとの無料コイン。','Free coins every 5 hours.'],['限定コレクション。','Limited collection.'],['準備OK','READY'],
['ポン','Pon'],['チー','Chi'],['ロン','Ron'],['ツモ','Tsumo'],['リーチ','Riichi'],['立直','Riichi'],['パス','Pass'],['加槓','Kakan'],['暗槓','Ankan'],['大明槓','Daiminkan'],['カン','Kan'],['北抜き','Nuki (North)'],['和了','Win'],['流局','Draw'],['荒牌平局','Exhaustive Draw'],['途中流局','Abortive Draw'],['終局','Game End'],['対局終了','Game Over'],['次へ','Next'],['戻る','Back'],['再試行','Retry'],['閉じる','Close'],
['ドラ','Dora'],['ドラ表示牌','Dora Indicator'],['裏ドラ','Ura Dora'],['赤ドラ','Aka Dora'],['抜きドラ','Nuki Dora'],['供託','Riichi Sticks'],['残り牌','Tiles Left'],['所持金','Balance'],['フリテン','Furiten'],['待ち','Waits'],['役満','Yakuman'],['倍役満','Double Yakuman'],['満貫','Mangan'],['跳満','Haneman'],['倍満','Baiman'],['三倍満','Sanbaiman'],['役無し','No Yaku'],['役がありません','No yaku'],
['一発','Ippatsu'],['門前清自摸和','Menzen Tsumo'],['平和','Pinfu'],['断么九','Tanyao'],['一盃口','Iipeikou'],['役牌','Yakuhai'],['役牌（場風）','Yakuhai (Round Wind)'],['役牌（自風）','Yakuhai (Seat Wind)'],['役牌（連風牌）','Yakuhai (Double Wind)'],['嶺上開花','Rinshan Kaihou'],['槍槓','Chankan'],['海底摸月','Haitei Raoyue'],['河底撈魚','Houtei Raoyui'],['ダブル立直','Double Riichi'],['七対子','Chiitoitsu'],['三色同順','Sanshoku Doujun'],['一気通貫','Ittsu'],['混全帯么九','Chanta'],['対々和','Toitoi'],['三暗刻','Sanankou'],['三色同刻','Sanshoku Doukou'],['三槓子','Sankantsu'],['混老頭','Honroutou'],['小三元','Shousangen'],['二盃口','Ryanpeikou'],['純全帯么九','Junchan'],['混一色','Honitsu'],['清一色','Chinitsu'],
['国士無双','Kokushi Musou'],['国士無双十三面','Kokushi Musou 13-wait'],['四暗刻','Suuankou'],['四暗刻単騎','Suuankou Tanki'],['大三元','Daisangen'],['小四喜','Shousuushii'],['大四喜','Daisuushii'],['字一色','Tsuuiisou'],['緑一色','Ryuuiisou'],['清老頭','Chinroutou'],['九蓮宝燈','Chuuren Poutou'],['純正九蓮宝燈','Junsei Chuuren'],['四槓子','Suukantsu'],['天和','Tenhou'],['地和','Chiihou'],
['九種九牌','Nine Different Terminals'],['四風連打','Four Winds'],['四家立直','Four Riichi'],['四槓散了','Four Kans'],['流し満貫: ','Nagashi Mangan: '],['親継続・本場加算','Dealer repeats (honba +1)'],['オーラス終了','Final round over'],['西4局終了','West 4 over'],['サドンデス終了','Sudden death over'],['飛び終了','Ended by bust'],['あがりやめ','Stop at dealer win'],['テンパイやめ','Stop at tenpai'],
['牌を選んで打牌','Select a tile to discard'],['牌を選んで打牌（食い替え禁止）','Select a tile to discard (no swap-calls)'],['立直：宣言牌を選択','Riichi: select the discard'],['宣言牌を選択','Select the declaration tile'],['立直中','Riichi'],
['牌山と対局データを準備中…','Preparing the wall and game data…'],['牌を読み込み中…','Loading tiles…'],['読み込み中…','Loading…'],['読み込みに失敗しました。通信状態を確認してください。','Failed to load. Please check your connection.'],['ポイント精算中…','Settling points…'],
['麻雀ポイントが足りません','Not enough mahjong points'],['麻雀ポイントが足りません（参加費 1,000PT）。ショップで購入できます','Not enough mahjong points (entry fee 1,000 PT). You can buy more in the shop.'],['ショップでポイントを買う','Buy points in the shop'],['ロビーへ戻る','Back to lobby'],['対局エラー','Game error'],['対局を停止しました','Game stopped'],
['25,000点持ち ・ CPU 3人 ・ 参加費1,000PT','25,000 start ・ 3 CPUs ・ entry 1,000 PT'],['35,000点持ち ・ CPU 2人 ・ 北抜き ・ 参加費1,000PT','35,000 start ・ 2 CPUs ・ Nuki ・ entry 1,000 PT'],['三人麻雀','3-Player Mahjong'],['対局形式を選択してください','Choose a game mode'],
// --- ポーカー/メッセージ ---
['あなたの手番ではありません','It is not your turn'],['他のプレイヤーの手番です','Waiting for other players'],['ショーダウン','Showdown'],['卓を離れる','Leave table'],['退席','Leave'],['あなたはチップがなくなりました。観戦中です。','You are out of chips. Spectating.'],['コインが足りません','Not enough coins'],['チップが足りません','Not enough chips'],['レイズ額が小さすぎます','The raise is too small'],['満席です','The room is full'],['このゲームはメンテナンス中です','This game is under maintenance'],['このゲームは停止中です','This game is disabled'],['メンテナンス中です','Under maintenance'],['ログインが必要です','Login required'],['パスワード変更','Change password'],['仮パスワード発行','Issue temporary password'],
['勝負の途中です。閉じると賭けたコインは戻りません。閉じますか？','A round is in progress. If you close it, your bet will not be returned. Close anyway?'],
];
const EN2JA=new Map(),JA2EN=new Map();
for(const [en,ja] of P){EN2JA.set(en,ja);JA2EN.set(ja,en);EN2JA.set(ja,ja);JA2EN.set(en,en)}
for(const [ja,en] of Q){EN2JA.set(en,ja);JA2EN.set(ja,en);EN2JA.set(ja,ja);JA2EN.set(en,en)}
const ORD=n=>({1:'1st',2:'2nd',3:'3rd'}[n]||n+'th');
// 数字入りの文言(日本語→英語)
const PAT=[
 [/^東(\d)局$/,(m)=>`East ${m[1]}`],[/^南(\d)局$/,(m)=>`South ${m[1]}`],[/^西(\d)局$/,(m)=>`West ${m[1]}`],[/^(\d+)本場$/,m=>`${m[1]} honba`],
 [/^(\d)位\s*$/,m=>ORD(+m[1])],[/^([\d,]+)点$/,m=>`${m[1]} pts`],[/^精算 ([+-]?[\d.]+)$/,m=>`Result ${m[1]}`],
 [/^次のハンドまで (\d+)秒$/,m=>`Next hand in ${m[1]}s`],[/^ハンド #(\d+)$/,m=>`Hand #${m[1]}`],[/^所持 ([\d,]+) PT ・ 1位から順に払い戻し$/,m=>`Balance ${m[1]} PT ・ Payouts by rank`],
 [/^([\d,]+) PT を購入しました$/,m=>`Bought ${m[1]} PT`],[/^(\d)位 +\+?([\d,]+) PT$/,m=>`${ORD(+m[1])}  +${m[2]} PT`],
];
let lang0='ja';const getLang=()=>{try{const l=JSON.parse(localStorage.getItem(KEY)||'{}').language;return l==='en'?'en':'ja'}catch{return 'ja'}};
const listeners=[];
function conv(s,target){
  const t=s.trim();if(!t)return s;
  let r=(target==='ja'?EN2JA:JA2EN).get(t);
  if(r===undefined&&target==='en')for(const [re,f] of PAT){const m=t.match(re);if(m){r=f(m);break}}
  return r===undefined?s:s.replace(t,r)}
const orig=new WeakMap(),applied=new WeakMap(),SKIP='script,style,textarea,input,select option:checked,.fn-noi18n,.friend-row>span,.pk-name,#playerName,#avatarText';
function node(n,target){
  if(n.parentElement?.closest(SKIP))return;
  const cur=n.nodeValue;let base;
  if(applied.has(n)&&applied.get(n)===cur)base=orig.get(n);else{base=cur;orig.set(n,cur)}
  const out=conv(base,target);applied.set(n,out);if(out!==cur)n.nodeValue=out}
const ATTR=['placeholder','title','aria-label'];
function attrs(el,target){for(const a of ATTR){const v=el.getAttribute?.(a);if(!v)continue;const k='data-i18n-'+a;if(!el.hasAttribute(k))el.setAttribute(k,v);const out=conv(el.getAttribute(k),target);if(out!==v)el.setAttribute(a,out)}}
function walk(root,target){
  if(root.nodeType===3){node(root,target);return}
  if(root.nodeType!==1)return;attrs(root,target);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode())node(n,target);
  root.querySelectorAll?.('[placeholder],[title],[aria-label]').forEach(e=>attrs(e,target))}
let busy=false;
const obs=new MutationObserver(list=>{if(busy)return;busy=true;const target=getLang();
  for(const m of list){if(m.type==='characterData')node(m.target,target);else for(const n of m.addedNodes)walk(n,target)}
  busy=false;mountBtn()});
function apply(){const t=getLang();document.documentElement.lang=t;walk(document.body,t);mountBtn();listeners.forEach(f=>f(t))}
function setLang(l){
  try{const p=JSON.parse(localStorage.getItem(KEY)||'{}');p.language=l;p.pending=p.name||'';localStorage.setItem(KEY,JSON.stringify(p))}catch(_){}
  apply();
  // サーバーにも保存(ログイン中のみ)。失敗しても次回の同期で再送される
  try{if(window.__FN_AUTH_ROLE==='player'&&window.fnApi){const p=JSON.parse(localStorage.getItem(KEY)||'{}');window.fnApi('/profile/settings',{method:'POST',body:JSON.stringify({icon:p.icon,frame:p.frame,language:l,sound:p.sound,notifications:p.notifications,onlineStatus:p.onlineStatus,reducedMotion:p.reducedMotion})}).then(()=>{const q=JSON.parse(localStorage.getItem(KEY)||'{}');delete q.pending;localStorage.setItem(KEY,JSON.stringify(q))}).catch(()=>{})}}catch(_){}
}
window.FNL={lang:getLang,set:setLang,t:(ja,en)=>getLang()==='en'?en:ja,refresh:apply,onChange:f=>listeners.push(f)};
// 言語ボタン(ロビー・ヘッダー・ログイン画面)
const css=document.createElement('style');css.textContent='.fn-langbtn{background:transparent;border:1px solid #6b5a2d;color:#f3ecd8;border-radius:10px;padding:6px 10px;font-size:13px;cursor:pointer;margin-left:8px;font-weight:700;letter-spacing:.04em}.fn-langfloat{position:fixed;top:10px;right:10px;z-index:10000}';document.head.appendChild(css);
function mountBtn(){
  const hosts=[document.querySelector('header .topstats')].filter(Boolean);
  const login=document.getElementById('fnLoginOverlay');
  for(const h of hosts)if(!h.querySelector('.fn-langbtn'))h.appendChild(mk());
  if(login&&!login.querySelector('.fn-langbtn')){const b=mk();b.classList.add('fn-langfloat');login.appendChild(b)}
  const label='🌐 '+(getLang()==='en'?'EN':'日本語');document.querySelectorAll('.fn-langbtn').forEach(b=>{if(b.textContent!==label)b.textContent=label})}
function mk(){const b=document.createElement('button');b.className='fn-langbtn';b.type='button';b.title='Language / 言語';b.onclick=()=>setLang(getLang()==='en'?'ja':'en');return b}
document.addEventListener('DOMContentLoaded',()=>{apply();obs.observe(document.body,{childList:true,subtree:true,characterData:true})});
})();
