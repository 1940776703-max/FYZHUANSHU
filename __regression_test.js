const fs=require('fs'),vm=require('vm');
const testMode=process.argv[2]==='test';

let src=fs.readFileSync('app.js','utf8');
const start=src.indexOf('(function(){'),end=src.lastIndexOf('})();');
let body=src.slice(start+'(function(){'.length,end);
body=body.replace(/\ninit\(\);\s*$/,'');

function makeStyle(){const o={};o.setProperty=(k,v)=>{o[k]=String(v)};o.removeProperty=k=>{delete o[k]};return o;}
function el(tag){
  const classes=new Set(),attrs={};
  const o={tagName:tag,innerHTML:'',__inserted:'',style:makeStyle(),dataset:{},children:[],
    classList:{add(c){classes.add(c)},remove(c){classes.delete(c)},toggle(c,on){if(on===undefined){classes.has(c)?classes.delete(c):classes.add(c)}else{on?classes.add(c):classes.delete(c)}},contains(c){return classes.has(c)}},
    addEventListener(){},removeEventListener(){},setAttribute(k,v){attrs[k]=String(v)},removeAttribute(k){delete attrs[k]},
    getAttribute(k){return Object.prototype.hasOwnProperty.call(attrs,k)?attrs[k]:null},appendChild(c){this.children.push(c);return c},insertBefore(c){this.children.push(c);return c},
    insertAdjacentHTML(pos,html){this.__inserted+=html;this.innerHTML+=html;},
    remove(){},querySelector(){return null},querySelectorAll(){return []},
    closest(){return null},focus(){},setSelectionRange(){},scrollTop:0,scrollHeight:100,clientHeight:100};
  return o;
}
const chatBg=el('div'),chatScroll=el('div'),draft=el('textarea'),screenChat=el('div'),typingBar=el('div');
chatBg.id='chat-bg';chatScroll.id='chat-scroll';draft.id='draft';screenChat.id='screen-chat';typingBar.id='typing-bar';
const modalRoot=el('div'),toastRoot=el('div'),screenLetters=el('div'),appEl=el('div'),callRoot=el('div'),fileInput=el('div'),splashEl=el('div'),screenCards=el('div'),screenOwnCards=el('div'),screenCalendar=el('div');
screenLetters.id='screen-letters';screenCards.id='screen-cards';screenOwnCards.id='screen-owncards';screenCalendar.id='screen-calendar';
const byId={'chat-bg':chatBg,'chat-scroll':chatScroll,'draft':draft,'screen-chat':screenChat,'typing-bar':typingBar,'modal-root':modalRoot,'toast-root':toastRoot,'screen-letters':screenLetters,'screen-cards':screenCards,'screen-owncards':screenOwnCards,'screen-calendar':screenCalendar,'app':appEl,'call-root':callRoot,'file-input':fileInput,'splash':splashEl};
/* v227：拼字字库弹窗的轻量 DOM 夹具，用于验证搜索过滤与编辑下标 */
const spellCard=el('div'),spellHint=el('p'),spellGrid=el('div'),spellTitle=el('div'),spellSearch=el('input');
spellCard.querySelector=s=>s==='.spell-hint'?spellHint:s==='.spell-grid'?spellGrid:s==='.spell-group-title'?spellTitle:s==='[data-role=spell-search]'?spellSearch:null;
const document={querySelector:s=>{
  if(s==='.modal-card.spell-library')return spellCard;
  if(s==='[data-role=spell-search]')return spellSearch;
  return s&&s[0]==='#'?(byId[s.slice(1)]||null):null;
},querySelectorAll:()=>[],
  addEventListener(){},activeElement:draft,documentElement:el('html'),body:el('body'),head:el('head'),createElement:el};
const store={};
const ls={getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
const location={search:testMode?'?test=1':'',hash:'#conversations',href:'http://localhost/index.html'};
const window={document,location,navigator:{userAgent:'node',wakeLock:null},matchMedia:()=>({matches:false,addEventListener(){},addListener(){}}),
  addEventListener(){},requestAnimationFrame:()=>0,indexedDB:undefined,innerWidth:400};
window.window=window;
const context={window,document,location,screenLetters,spellSearch,spellTitle,spellGrid,localStorage:ls,sessionStorage:ls,navigator:window.navigator,
  setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:window.requestAnimationFrame,
  console,URL,Blob:function(){},FileReader:function(){},Date,Math,JSON,Set,Map,Array,Object,String,Number,Boolean,Promise,RegExp,Error,parseInt,parseFloat,isNaN};
vm.createContext(context);

body+=`
globalThis.__harness={
  state:()=>state,
  ui:()=>ui,
  setup:()=>{
    state.cards=[];state.groups=[{name:'默认',blocked:false},{name:'表情包',blocked:false},{name:'emoji',blocked:false},{name:'拍一拍文案',blocked:false}];
    state.conversations=[{id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null}];
    state.spellWords=['测试词'];state.config.spellEnabled=false;state.config.inspirationEnabled=true;
    state.replyChecks={};ui.replyCheckTimers={};ui.screen='chat';ui.convId='c1';
  },
  diary:()=>systemDiaryText('c1'),
  parts:()=>cardPoolParts('c1'),
  weights:()=>replySourceWeights('c1').weights,
  clearTimers:()=>{ui.replyCheckTimers.c1=setTimeout(()=>{},99999);state.replyChecks.c1={decided:false};clearRuntimeTimers();return {timers:Object.keys(ui.replyCheckTimers).length,checks:Object.keys(state.replyChecks).length};},
  append:(msg,conv)=>appendUserMessageDOM(msg,conv),
  screen:(v)=>{ui.screen=v;},
  appearance:()=>applyAppearance(),
  statusBarStyleFor:(dark)=>statusBarStyleFor(dark),
  shouldReloadForSystemTheme:(s,b,n)=>shouldReloadForSystemTheme(s,b,n),
  spellReset:()=>{state.spellWords=['甜蜜','春天','甜言','在吗'];ui.spellQuery='';spellSearch.value='';},
  spellMatches:(q)=>spellSearchResults(q).map(r=>({word:r.word,index:r.index})),
  spellHighlight:(w,q)=>spellWordHighlightHTML(w,q),
  spellOpen:(fresh)=>{openSpellLibrary(fresh);return $('#modal-root').innerHTML;},
  spellRender:()=>{renderSpellLibrary();return {title:spellTitle.textContent,grid:spellGrid.innerHTML,input:spellSearch.value};},
  setSpellQuery:(q)=>{ui.spellQuery=q;spellSearch.value=q;renderSpellLibrary();return {title:spellTitle.textContent,grid:spellGrid.innerHTML};},
  spellQuery:()=>ui.spellQuery,
  splashHide:()=>{const s=$('#splash');if(s)s.classList.add('hide');},
  html:(m)=>messageHTML(m),
  palettes:()=>PALETTES,
  normalize:()=>{state=normalize(state);return state;},
  todayKey:()=>todayKey(),
  otherDiaryCount:(key,convId)=>otherDiaryCount(key,convId),
  probe:()=>window.__rulesProbe,
  quizReset:()=>{state.quizLibrary=[];ui.quizDraft=null;ui.quizEditingId=null;},
  quizEditorHTML:()=>quizEditorHTML(),
  quizLibraryHTML:()=>quizLibraryHTML(),
  quizDraft:()=>ui.quizDraft,
  editingId:()=>ui.quizEditingId,
  setQuizDraft:(d)=>{ui.quizDraft=d;},
  openQuiz:()=>openQuizEditor(),
  quizSave:()=>saveDraftToLibrary(),
  quizUse:(id)=>loadQuizFromLibrary(id),
  quizEdit:(id)=>loadQuizFromLibrary(id,true),
  quizDelete:(id)=>{deleteQuizFromLibrary(id);const f=ui.pendingConfirm;ui.pendingConfirm=null;if(f)f();},
  lettersReset:()=>{
    state.letters=[];state.letterUnread=0;state.letterDrafts={};state.letterProactive={};
    ui.letterView='list';ui.letterActiveId=null;ui.letterComposeOpen=false;ui.letterReplyTo=null;ui.letterDraft=null;ui.letterQuoteExpanded=false;ui.letterTimers={};ui.letterContactId=null;ui.letterFoldOpen=new Set();
    state.config.notifySoundEnabled=false;state.config.notify=false;
  },
  letterHTML:()=>{renderLetters();return screenLetters.innerHTML;},
  homeHTML:()=>letterHomeHTML(),
  sentListHTML:()=>letterSentListHTML(),
  composeHTML:()=>letterComposeInnerHTML(),
  inboxHTML:()=>letterInboxListHTML(),
  contactThreadsHTML:(cid)=>letterContactThreadsHTML(cid),
  threadHTML:(id)=>{const t=letterThreadById(id);return t?letterThreadDetailHTML(t):'';},
  textHTML:(key,text)=>letterTextHTML(text,key),
  backView:()=>screenLetters.dataset.backView,
  incomingHTML:(id)=>{const t=letterThreadById(id);return t?letterThreadDetailHTML(t):'';},
  sendProactive:(cid)=>sendProactiveLetter(cid),
  proactive:(cid)=>state.letterProactive&&state.letterProactive[cid],
  startCycle:(cid,at)=>startNextProactiveCycle(cid,at),
  markLetterRead:(id)=>markLetterRead(id),
  reconcileLetters:()=>reconcileLetters(),
  letterTexts:(cid)=>letterReplyTexts(cid),
  act:(name,t)=>ACTIONS[name](t||{dataset:{}}),
  confirm:()=>{const f=ui.pendingConfirm;ui.pendingConfirm=null;if(f)f();},
  setLetterUI:(o)=>Object.assign(ui,o),
  passwordGateHTML:()=>{showPasswordGate();const r=$('#modal-root');return r.innerHTML;},
  passwordMode:()=>$('#modal-root').classList.contains('password-mode'),
  announcementHTML:()=>{showAnnouncement();const r=$('#modal-root');return r.innerHTML;},
  submitPassword:ok=>{const box={querySelector:s=>s==='[data-role=site-password]'?{value:ok?'261129':'bad',focus(){}}:(s==='[data-role=site-password-error]'?{}:null)};submitSitePassword(box);},
  resetGate:()=>{siteUnlocked=false;gateDone.password=false;gateDone.announcement=false;announcementShown=false;},
  normalModal:()=>showModal('<div class="modal-card">普通弹窗</div>'),
  closeModal:()=>closeModal(),
  inertState:()=>{const a=$('#app'),c=$('#call-root');return {app:a&&a.getAttribute('inert'),call:c&&c.getAttribute('inert')};},
  focusTrap:e=>gateFocusTrap(e),
  compileBubble:(raw,scope)=>compileBubbleCSS(raw,scope),
  purge:(id)=>purgeConversation(id),
  nextDiarySlot:(day)=>nextDiarySlotMs(day),
  normalizeMessages:(list)=>normalizeMessages(list),
  safeImageSrc:v=>safeImageSrc(v),
  safeMediaSrc:v=>safeMediaSrc(v),
  chatVisibleCount:(cid)=>chatVisibleCount(cid),
  visibleChatMessages:(conv)=>visibleChatMessages(conv),
  hasEarlierMessages:(conv)=>hasEarlierMessages(conv),
  loadEarlier:()=>loadEarlierMessages(),
  setChatVisible:(cid,n)=>{ui.chatVisible[cid]=n;},
  resetChatVisible:()=>{ui.chatVisible={};ui.chatLoadingMore=false;},
  renderChat:(keep)=>{const host=$('#screen-chat');if(host)host.innerHTML='';renderChat(keep);return host?host.innerHTML:'';},
  highlightLocate:(id)=>highlightLocatedMessage(id),
  syncLayoutMetrics:()=>syncLayoutMetrics(),
  parseCardText:(t)=>parseCardText(t),
  parseImportJSON:(d)=>parseImportJSON(d),
  addCards:(l)=>addCards(l),
  ownScopedCards:(l)=>ownScopedCards(l),
  ownGroups:(id)=>ownGroupsOf(id).map(g=>g.name),
  groupManagerHTML:()=>groupManagerHTML(),
  ownGroupManagerHTML:()=>ownGroupManagerHTML(),
  groupSelected:()=>Array.from(groupSelection('public')),
  ownGroupSelected:()=>Array.from(groupSelection('own')),
  setGroupSelected:(names)=>{ui.groupSelected=new Set(names||[]);},
  setOwnGroupSelected:(names)=>{ui.ownGroupSelected=new Set(names||[]);},
  renderOwnCardsHTML:()=>{renderOwnCards();return $('#screen-owncards').innerHTML;},
  resetOwn:()=>{state.cards=[];state.ownGroups={};state.ownDefaultRemoved={};state.groups=[{name:'默认',blocked:false},{name:'表情包',blocked:false},{name:'emoji',blocked:false},{name:'拍一拍文案',blocked:false}];state.conversations=[{id:'ownC',type:'single',name:'专属测试',messages:[],background:null}];ui.screen='owncards';ui.ownConvId='ownC';ui.ownGroup='默认';ui.ownFilter=TEXT_MODULE;ui.filter='默认';ui.query='';ui.selected.clear();ui.groupSelected.clear();ui.ownGroupSelected.clear();},
  addMsgs:(cid,n)=>{const c=state.conversations.find(x=>x.id===cid);c.messages=Array.from({length:n},(_,i)=>({id:'m'+i,role:'user',text:'消息'+i,ts:i*1000,type:'text'}));return c.messages.length;},
  wordStats:(cid)=>wordStatsByMonth(cid),
  stripEmoji:(t)=>stripEmoji(t),
  wordStatModalHTML:()=>{showWordStatModal();return $('#modal-root').innerHTML;},
  setWordStatConv:(id)=>{ui.wordStatConv=id;},
  persistGuard:()=>{
    const seed={v:3,savedAt:Date.now(),config:{theme:'light'},conversations:[{id:'savedC',type:'single',name:'SAVED_MARKER',messages:[{id:'sm',role:'user',text:'SAVED_MSG',ts:1}]}],cards:[],groups:[{name:'默认',blocked:false}]};
    const raw=JSON.stringify(seed);
    localStorage.setItem('duihua.v1',raw);
    state.conversations=[{id:'memC',type:'single',name:'MEMORY_MARKER',messages:[]}];
    stateLoaded=false;flushSave();
    const guarded=localStorage.getItem('duihua.v1')||'';
    stateLoaded=true;flushSave();
    const after=localStorage.getItem('duihua.v1')||'';
    return {guarded:guarded,after:after};
  },
  calendarHTML:()=>{
    state.conversations=[{id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null}];
    state.diary={'2026-12-06':{entries:[{id:'d1',who:'self',emoji:'😆',status:'开心',text:'日历贴纸测试',ts:Date.now(),convId:'c1'}]}};
    ui.screen='calendar';ui.calYear=2026;ui.calMonth=12;ui.calDay='2026-12-06';
    renderCalendar();
    return $('#screen-calendar').innerHTML;
  },
  setConversations:(list)=>{state.conversations=list;},
  onChange:(role,value)=>onChange({target:{dataset:{role:role},value:value,matches:()=>false}}),
  reactionEmojis:()=>REACTION_EMOJIS.slice(),
  reactionPickerHTML:(id)=>{openReactionPicker(id);return $('#modal-root').innerHTML;},
  manualCardSave:(o)=>{
    const opt=o||{};
    if(opt.own){
      state.cards=[];state.ownGroups={};state.ownDefaultRemoved={};
      state.groups=[{name:'默认',blocked:false},{name:'表情包',blocked:false},{name:'emoji',blocked:false},{name:'拍一拍文案',blocked:false}];
      state.conversations=[{id:'ownC',type:'single',name:'专属测试',messages:[],background:null}];
      ui.screen='owncards';ui.ownConvId='ownC';ui.ownGroup='默认';ui.ownFilter=TEXT_MODULE;
      ui.filter='默认';ui.query='';ui.selected.clear();ui.groupSelected.clear();ui.ownGroupSelected.clear();
    }
    else{
      state.cards=[];state.groups=[{name:'默认',blocked:false},{name:'表情包',blocked:false},{name:'emoji',blocked:false},{name:'拍一拍文案',blocked:false}];
      (opt.groupNames||[]).forEach(n=>state.groups.push({name:n,blocked:false}));
      state.conversations=[{id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null}];
      ui.screen='cards';ui.filter=TEXT_MODULE;ui.cardGroup=opt.cardGroup||'全部';ui.cardImages=[];ui.query='';ui.selected.clear();
    }
    openCardEditor(opt.text||'');
    const modalHTML=$('#modal-root').innerHTML;
    const groupMatch=modalHTML.match(/data-role="card-group"[^>]*>([\\s\\S]*?)<\\/select>/);
    const selectedMatch=groupMatch&&groupMatch[1].match(/<option[^>]*\\bselected\\b[^>]*value="([^"]+)"/);
    const autoGroup=selectedMatch?selectedMatch[1]:'默认';
    const box={querySelector:s=>{
      if(s==='[data-role=card-input]')return {value:opt.text||''};
      if(s==='[data-role=card-group]')return {value:opt.group!==undefined?opt.group:autoGroup};
      if(s==='[data-role=card-cat]')return {value:opt.cat||TEXT_MODULE};
      if(s==='[data-role=card-subgroup]')return {value:opt.subgroup||'默认'};
      return null;
    }};
    ACTIONS['card-save']({dataset:{id:opt.id||''},closest:()=>box});
    return state.cards.slice();
  },
  cardEditorHTML:(opt)=>{
    const o=opt||{};
    state.cards=[];state.groups=[{name:'默认',blocked:false},{name:'表情包',blocked:false},{name:'emoji',blocked:false},{name:'拍一拍文案',blocked:false}];
    (o.groupNames||[]).forEach(n=>state.groups.push({name:n,blocked:false}));
    state.conversations=[{id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null}];
    ui.screen='cards';ui.filter=TEXT_MODULE;ui.cardGroup=o.cardGroup||'全部';ui.cardImages=[];ui.query='';ui.selected.clear();
    openCardEditor('');
    return $('#modal-root').innerHTML;
  }
};
`;
vm.runInContext(body,context,{filename:'app.js'});
const h=context.__harness;
let pass=0,fail=0;
function check(name,ok,extra){console.log((ok?'PASS  ':'FAIL  ')+name+(extra?'  '+extra:''));ok?pass++:fail++;}
let threadSeq=0;
function mkUserThread(o){
  const ts=o.ts||Date.now()-10000,turn={id:o.turnId||'ut'+(++threadSeq),from:'user',kind:'letter',
    blocks:o.blocks||[{t:'text',v:o.text||''}],text:o.text||'',ts:ts,
    replyAt:o.replyAt||(o.waiting?Date.now()+60000:0)};
  return {id:o.id||'t'+(++threadSeq),toConvId:o.toConvId||'c1',origin:'user',createdAt:ts,updatedAt:ts,
    archived:!!o.archived,pendingReplyAt:o.waiting?turn.replyAt:0,turns:[turn]};
}
function mkSystemThread(o){
  const ts=o.ts||Date.now()-6000,turn={id:o.turnId||'st'+(++threadSeq),from:'system',kind:o.kind||'proactive',
    text:o.text||'',count:o.count||0,ts:ts,read:!!o.read};
  return {id:o.id||turn.id,toConvId:o.toConvId||'c1',origin:'system',createdAt:ts,updatedAt:ts,
    archived:!!o.archived,pendingReplyAt:0,turns:[turn]};
}

h.setup();
h.state().inspiration=[{id:'x1',text:'DIARY_MARKER',owner:null}];
let on=0;for(let i=0;i<200;i++)if(h.diary()==='DIARY_MARKER')on++;
check('灵感开关开启时日记抽取灵感',on===200,'命中 '+on+'/200');
h.state().config.inspirationEnabled=false;
let leak=0;for(let i=0;i<200;i++)if(h.diary()==='DIARY_MARKER')leak++;
check('灵感开关关闭后日记不再抽取灵感',leak===0,'泄漏 '+leak+'/200');
check('关闭后日记池确实为空',h.parts().insp.length===0);
const wOff=h.weights();
check('关闭后权重表无 insp/inspPublic 键',!('insp' in wOff)&&!('inspPublic' in wOff),JSON.stringify(wOff));
check('关闭后权重总和仍为100',Math.abs(Object.values(wOff).reduce((a,b)=>a+b,0)-100)<0.001);

h.setup();
const ct=h.clearTimers();
check('clearRuntimeTimers 清空 replyCheckTimers 与 replyChecks',ct.timers===0&&ct.checks===0,JSON.stringify(ct));

h.setup();
const conv=h.state().conversations[0];
const msg={id:'m1',role:'user',text:'增量测试',ts:Date.now()};
const appended=h.append(msg,conv);
check('聊天页走增量追加路径',appended===true);
check('增量追加写入消息节点',chatBg.__inserted.includes('data-msg="m1"'),'长度 '+chatBg.__inserted.length);
check('增量追加未重建整条消息列表',chatBg.__inserted.indexOf('chat-scroll')<0);
h.screen('conversations');
check('非聊天页回退到全量渲染',h.append({id:'m2',role:'user',text:'x',ts:Date.now()},conv)===false);

h.setup();
const conv2=h.state().conversations[0];
conv2.messages.push({id:'old1',role:'other',text:'很早以前',ts:Date.now()-40*60000});
const m3={id:'m3',role:'user',text:'新消息',ts:Date.now()};
conv2.messages.push(m3);
chatBg.__inserted='';
h.append(m3,conv2);
check('增量路径插入 ≥30 分钟时间分割线',chatBg.__inserted.includes('chat-divider'));
const m4={id:'m4',role:'user',text:'新消息2',ts:Date.now()};
conv2.messages.push(m4);
chatBg.__inserted='';
h.append(m4,conv2);
check('短间隔不插入时间分割线',!chatBg.__inserted.includes('chat-divider'));

h.setup();
const root=document.documentElement;
check('参考图 8 种莫兰迪配色齐全',h.palettes().length===8&&new Set(h.palettes().map(x=>x.id)).size===8);
h.state().config.theme='light';h.state().config.palette='graypink';h.appearance();
check('浅色配色覆盖顶栏/底栏/外层背景',root.style['--bg']==='#F3E8E8'&&root.style['--surface']==='#F3E8E8'&&root.style['--outer']==='#E4C8CA',JSON.stringify({bg:root.style['--bg'],surface:root.style['--surface'],outer:root.style['--outer']}));
check('对方气泡恒白、我方气泡跟随配色',root.style['--bubble-theirs']==='#ffffff'&&root.style['--bubble-mine']==='#846464',JSON.stringify({theirs:root.style['--bubble-theirs'],mine:root.style['--bubble-mine']}));
const cssText=fs.readFileSync('style.css','utf8');
check('气泡为微信风格圆角主体 + CSS border 三角尾巴（仅改形状不改配色）',
  !cssText.includes('-webkit-mask-image:url("data:image/svg+xml')&&
  /\.bubble\{[\s\S]*?padding:6px 8px;border-radius:4px;font-size:\.92em;/.test(cssText)&&
  !/\.msg-in \.bubble\{border-bottom-right-radius:18px/.test(cssText)&&
  cssText.includes(':root.custom-bubble .bubble:after{display:none}')&&cssText.includes(':root.palette-active .mine .bubble{color:#fff'));
/* ---- v203：按用户《仿微信气泡完全版》文档，改用纯 CSS border 三角尾巴 ---- */
check('v203 尾巴为零宽高 CSS border 三角（无 clip-path / 双层伪元素 / rotate）',
  /\.msg-in \.bubble:after\{[\s\S]*?top:12px;left:-4px;width:0;height:0;[\s\S]*?border-style:solid;border-width:4px 4px 4px 0;[\s\S]*?border-color:transparent var\(--bubble-theirs\) transparent transparent/.test(cssText)&&
  /\.msg-out \.bubble:after\{[\s\S]*?top:12px;right:-4px;width:0;height:0;[\s\S]*?border-style:solid;border-width:4px 0 4px 4px;[\s\S]*?border-color:transparent transparent transparent var\(--bubble-mine\)/.test(cssText)&&
  !/\.msg-(in|out) \.bubble:before/.test(cssText)&&
  !/\.msg-(in|out) \.bubble:after\{[^}]*(clip-path|rotate\(45deg\))/.test(cssText));
/* ---- v204：对方尾巴沿外侧三方向 drop-shadow 描边 var(--line)，与我方无描边区分 ---- */
check('v204 对方尾巴 drop-shadow 三方向描边 var(--line)，根部与气泡边框连成一体',
  /\.msg-in \.bubble:after\{[\s\S]*?filter:drop-shadow\(-1px 0 0 var\(--line\)\) drop-shadow\(0 -1px 0 var\(--line\)\) drop-shadow\(0 1px 0 var\(--line\)\)/.test(cssText));
check('v204 我方尾巴无描边（气泡边框透明），不新增伪元素',
  !/\.msg-out \.bubble:after\{[^}]*drop-shadow/.test(cssText)&&
  !/\.msg-(in|out) \.bubble:before/.test(cssText));
check('v203 尾巴颜色沿用项目变量（对方--bubble-theirs/我方--bubble-mine，文档硬编码绿白未引入）',
  !/#95EC69/i.test(cssText)&&
  /\.msg-in \.bubble:after\{[\s\S]*?border-color:transparent var\(--bubble-theirs\) transparent transparent/.test(cssText)&&
  /\.msg-out \.bubble:after\{[\s\S]*?border-color:transparent transparent transparent var\(--bubble-mine\)/.test(cssText));
/* ---- v209 尾巴尖中心仍对齐 32px 头像中心（top:12px + 半高 4px = 16px）---- */
check('v209 尾巴缩小后尖中心仍对齐头像中心，多行/矮气泡恒齐平',
  /\.msg-in \.bubble:after\{[\s\S]*?top:12px;/.test(cssText)&&
  /\.msg-out \.bubble:after\{[\s\S]*?top:12px;/.test(cssText)&&
  /\.msg-in \.bubble:after\{[\s\S]*?border-width:4px 4px 4px 0;/.test(cssText)&&
  /\.msg-out \.bubble:after\{[\s\S]*?border-width:4px 0 4px 4px;/.test(cssText)&&
  !/top:8px;width:11px;height:12px/.test(cssText)&&
  !/top:50%;margin-top:-6px/.test(cssText));
check('提示文字用加深实色并进入配色模式',root.style['--muted']==='#6b5151'&&root.classList.contains('palette-active')===true,root.style['--muted']);
h.state().config.theme='dark';h.appearance();
check('暗黑模式不写入任何配色变量',root.dataset.theme==='dark'&&!root.style['--bg']&&!root.style['--bubble-mine']&&!root.style['--accent']&&!root.classList.contains('palette-active'));
h.state().config.theme='light';h.state().config.palette='default';h.appearance();
check('默认配色清除全部覆盖变量',root.dataset.theme==='light'&&!root.style['--bg']&&!root.style['--outer']&&!root.style['--accent']&&!root.classList.contains('palette-active'));
h.state().config.palette='not-a-palette';
check('非法配色值归一化回退默认',h.normalize().config.palette==='default');
check('设置页与样式表含配色入口',src.includes('data-act="palette-set"')&&fs.readFileSync('style.css','utf8').includes('.palette-grid'));

/* ---- v225：状态栏按系统深浅色在启动时设置（深色 black / 浅色 default），不受网站主题影响 ---- */
h.splashHide();
h.state().config.theme='light';h.state().config.palette='default';h.appearance();
check('v225 状态栏样式按系统深浅色映射：深色 black、浅色 default',
  typeof h.statusBarStyleFor==='function'&&
  h.statusBarStyleFor(true)==='black'&&
  h.statusBarStyleFor(false)==='default'&&
  h.statusBarStyleFor(true)!==h.statusBarStyleFor(false));
const html225=fs.readFileSync('index.html','utf8');
check('v225 index.html head 内联脚本在最早时机按系统偏好设定状态栏（iOS 启动即读）',
  /<script>[\s\S]{0,600}?prefers-color-scheme: dark[\s\S]{0,300}?'black':'default'[\s\S]{0,200}?<\/script>/.test(html225)&&
  html225.includes("apple-mobile-web-app-status-bar-style")&&
  html225.indexOf("apple-mobile-web-app-status-bar-style")<html225.indexOf('<script src="app.js'));
check('v225 app.js 有启动兜底调用、且绝不写 black-translucent',
  src.includes('function statusBarStyleFor(dark){return dark?\'black\':\'default\';}')&&
  src.includes('function setStatusBarBySystem()')&&
  src.includes('setStatusBarBySystem(); /* v225')&&
  !src.includes('black-translucent')&&!html225.includes('black-translucent'));
/* applyAppearance 内不得出现任何状态栏操作——保证网站切主题不影响状态栏 */
const appAppBlock=src.slice(src.indexOf('function applyAppearance()'),src.indexOf('------------------------------------------------------------------- sound'));
check('v225 applyAppearance 完全不碰状态栏（网站主题切换不影响状态栏）',
  !/status-bar|statusBar|setAttribute\('content'|black-translucent/.test(appAppBlock));
check('v225 theme-color 维持静态双 media、无动态覆盖 meta',
  html225.includes('<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">')&&
  html225.includes('<meta name="theme-color" content="#141414" media="(prefers-color-scheme: dark)">')&&
  !src.includes('syncThemeColor')&&!src.includes('themeOverrideMeta')&&
  !src.includes('theme-override')&&!html225.includes('data-role="theme-override"'));
check('v225 网页顶部色带/旧变量全清',
  !html225.includes('id="status-bar-fill"')&&
  !cssText.includes('status-bar-fill')&&
  !cssText.includes('--sb-system')&&
  !cssText.includes('--sb-tone')&&
  !cssText.includes('--status-bar-bg')&&
  !src.includes("setProperty('--sb-tone'")&&
  !src.includes("setProperty('--status-bar-bg'")&&
  !src.includes('statusbar-themed')&&!src.includes('statusBarMode')&&!src.includes('statusBarColor'));
check('v225 applyAppearance 沿用 v210 配色映射（仅网站颜色随主题变）',
  /root\.setProperty\('--bubble-mine',paletteDarken\(main,\.72\)\)/.test(src)&&
  src.includes('applyPalette(dark)')&&
  h.state().config.palette==='default');
check('v225 保留 v211-v216 全部功能（其他不动）',
  src.includes('stateLoaded')&&
  src.includes('LETTER_THREAD_VERSION')&&
  src.includes('migrateLettersToThreads')&&
  src.includes('letterThreadDetailHTML')&&
  typeof h.lettersReset==='function');

/* ---- v226：iOS 主屏 App 系统深浅色变化时保存并 reload 一次，让 head 脚本重设状态栏 ---- */
check('v226 重载判定：仅 iOS 独立 App + 系统偏好相对快照变化才触发',
  h.shouldReloadForSystemTheme(true,false,true)===true&&
  h.shouldReloadForSystemTheme(true,true,false)===true&&
  h.shouldReloadForSystemTheme(true,false,false)===false&&
  h.shouldReloadForSystemTheme(true,true,true)===false&&
  h.shouldReloadForSystemTheme(false,false,true)===false&&
  h.shouldReloadForSystemTheme(true,null,true)===false);
check('v226 仅 iOS standalone 参与，普通浏览器/Android 不重载',
  /function isIOSStandaloneApp\(\)\{[\s\S]{0,120}?navigator\.standalone===true/.test(src));
check('v226 重载前先保存草稿并 flushSave，再 location.reload',
  /function maybeReloadForSystemTheme\(\)\{[\s\S]{0,400}?saveLetterDraft\(\)[\s\S]{0,120}?flushSave\(\)[\s\S]{0,120}?location\.reload\(\)/.test(src));
check('v226 挂接到系统主题 change 与回前台 visibilitychange 两处',
  /onSystemThemeChange=\(\)=>\{markThemeSwitch\(\);syncSystemTheme\(\);maybeReloadForSystemTheme\(\);\}/.test(src)&&
  /maybeReloadForSystemTheme\(\); \/\* v226：iOS 主屏 App 后台切了系统深浅色/.test(src));
check('v226 重载后重建系统偏好快照避免循环重载',
  /try\{bootSysDark=systemPrefersDark\(\);\}catch\(e\)\{\} \/\* v226/.test(src)&&
  src.includes('let bootSysDark=null;'));
check('v226 保留 v225 状态栏按系统深浅色设置（未回退）',
  h.statusBarStyleFor(true)==='black'&&
  h.statusBarStyleFor(false)==='default'&&
  src.includes('setStatusBarBySystem(); /* v225'));

const p=h.probe();
check('只读探针方法可用',typeof p.consts==='function'&&typeof p.replyWeights==='function');

/* v178：时间戳移到头像下方居中 */
h.setup();
const msgSample={id:'tm1',role:'user',text:'测试',ts:Date.now(),received:true,read:true};
const htmlAvatar=h.html(msgSample);
const avPos=htmlAvatar.indexOf('class="avatar-col"'),bodyPos=htmlAvatar.indexOf('class="msg-body');
check('头像开启时时间戳进入头像列并在头像下方',
  avPos>=0&&avPos<bodyPos&&htmlAvatar.slice(avPos,bodyPos).includes('class="ts"')&&
  !/class="meta[^"]*">[\s\S]*?class="ts"/.test(htmlAvatar.slice(bodyPos)),htmlAvatar.slice(avPos,bodyPos));
check('头像列与气泡下方戳共用 CSS 变量',cssText.includes('.avatar-col{display:flex;flex-direction:column;align-items:center;gap:2px;flex:none}')&&cssText.includes('.chat-canvas .avatar-col .ts,')&&cssText.includes('color:#000!important'));
h.state().config.showAvatar=false;
const htmlNoAvatar=h.html(msgSample);
check('头像关闭时时间戳回退到气泡下方 meta',
  !htmlNoAvatar.includes('avatar-col')&&/class="meta timestamp message-time">[\s\S]*?class="ts"/.test(htmlNoAvatar));
h.state().config.showAvatar=true;
check('注入层保护新位置的戳颜色',src.includes("root+' .msg .avatar-col .ts'"));
/* v179：头像列时间戳与已读共用 --meta-fs，字号一致 */
check('时间戳字号与已读共用 --meta-fs',
  cssText.includes('--meta-fs:9px')&&
  cssText.includes('.avatar-col .ts{line-height:1.2;font-size:var(--meta-fs)}')&&
  cssText.includes('font-size:var(--meta-fs);color:var(--muted)'));
/* v180：问卷库 */
h.quizReset();
check('问卷库初始为空且无预置问卷',
  Array.isArray(h.state().quizLibrary)&&h.state().quizLibrary.length===0&&
  h.quizLibraryHTML().includes('问卷库还是空的'));
h.openQuiz();
check('新建问卷右上角有问卷库入口',
  h.quizEditorHTML().includes('data-act="quiz-library"')&&h.quizEditorHTML().includes('quiz-lib-entry'));
h.setQuizDraft({title:'上次的问题',type:'multiple',options:['选项甲','选项乙','选项丙']});
h.openQuiz();
check('重新打开问卷保留上一次问题与选项',
  h.quizDraft().title==='上次的问题'&&h.quizDraft().type==='multiple'&&h.quizDraft().options.length===3);
h.quizSave();
const lib=h.state().quizLibrary;
check('保存当前问卷入库且字段完整',
  lib.length===1&&lib[0].title==='上次的问题'&&lib[0].type==='multiple'&&lib[0].options.length===3&&!!lib[0].id);
check('问卷库列表展示已存问卷',
  h.quizLibraryHTML().includes('上次的问题')&&h.quizLibraryHTML().includes('多选 · 3 个选项')&&
  h.quizLibraryHTML().includes('data-act="quiz-lib-use"'));
h.setQuizDraft({title:'临时改动',type:'single',options:['X','Y']});
h.quizUse(lib[0].id);
check('从问卷库载入恢复原问题与选项',
  h.quizDraft().title==='上次的问题'&&h.quizDraft().type==='multiple'&&h.quizDraft().options.length===3);
h.normalize();
check('normalize 保留问卷库条目（刷新后仍在）',
  h.state().quizLibrary.length===1&&h.state().quizLibrary[0].title==='上次的问题');
h.state().quizLibrary.push({title:'',options:['a','b']});
h.state().quizLibrary.push({title:'合法问卷',options:['仅一项']});
h.normalize();
check('normalize 过滤空标题与选项不足两项的问卷',h.state().quizLibrary.length===1&&h.state().quizLibrary[0].title==='上次的问题');
h.quizDelete(h.state().quizLibrary[0].id);
check('删除问卷后库恢复为空',h.state().quizLibrary.length===0&&h.quizLibraryHTML().includes('问卷库还是空的'));
h.state().quizLibrary=undefined;
h.normalize();
check('老存档无问卷库字段时为空库',Array.isArray(h.state().quizLibrary)&&h.state().quizLibrary.length===0);

/* v181：保存按钮位置、清空草稿移除、二次编辑 */
h.quizReset();
h.setQuizDraft({title:'按钮位置测试',type:'single',options:['甲','乙']});
const edHtml=h.quizEditorHTML();
check('保存问卷按钮位于添加选项下方且不再在问卷库弹窗',
  edHtml.indexOf('data-act="quiz-opt-add"')<edHtml.indexOf('data-act="quiz-lib-save"')&&
  !!h.quizEditorHTML().includes('quiz-editor-save')&&
  !h.quizLibraryHTML().includes('data-act="quiz-lib-save"'));
check('清空草稿按钮已删除',
  !h.quizEditorHTML().includes('quiz-lib-clear')&&!h.quizLibraryHTML().includes('quiz-lib-clear')&&
  !src.includes('clearQuizDraft'));
h.quizSave();
const editLib=h.state().quizLibrary;
check('保存后停留在编辑器而非跳到问卷库',h.quizEditorHTML().includes('quiz-editor-save'));
const editId=editLib[0].id;
const libWithEdit=h.quizLibraryHTML();
check('问卷库每条问卷有铅笔编辑按钮',libWithEdit.includes('data-act="quiz-lib-edit"')&&libWithEdit.includes('quiz-lib-edit'));
h.quizEdit(editId);
check('点编辑进入编辑模式且按钮变为保存修改',
  h.editingId()===editId&&h.quizEditorHTML().includes('编辑问卷')&&
  h.quizEditorHTML().includes('保存修改')&&!h.quizEditorHTML().includes('>新建问卷</h3>'));
h.setQuizDraft({title:'二次编辑后的问题',type:'multiple',options:['甲','乙','丙']});
h.quizSave();
check('二次编辑保存更新原条目而不新增重复',
  h.state().quizLibrary.length===1&&
  h.state().quizLibrary[0].id===editId&&
  h.state().quizLibrary[0].title==='二次编辑后的问题'&&
  h.state().quizLibrary[0].type==='multiple'&&
  h.state().quizLibrary[0].options.length===3);
check('保存修改后退出编辑模式',h.editingId()===null&&h.quizEditorHTML().includes('新建问卷'));
h.quizEdit(editId);
h.quizDelete(editId);
check('删除编辑中的问卷会清除编辑模式',h.editingId()===null&&h.state().quizLibrary.length===0);

/* v182：日历心情小记 convId 保留与每人每天 5 条上限 */
const dKey=h.todayKey();
h.state().conversations=[{id:'dA',type:'single',name:'甲',messages:[],inspOwn:false,background:null},{id:'dB',type:'single',name:'乙',messages:[],inspOwn:false,background:null}];
h.state().diary={};
h.state().diary[dKey]={quota:5,slots:[10,310,610,910,1210],entries:[]};
for(let i=0;i<5;i++)h.state().diary[dKey].entries.push({id:'da'+i,who:'other',convId:'dA',emoji:'😎',status:'心动',text:'甲',ts:1000+i});
for(let i=0;i<5;i++)h.state().diary[dKey].entries.push({id:'db'+i,who:'other',convId:'dB',emoji:'😊',status:'开心',text:'乙',ts:2000+i});
h.normalize();
check('normalize 保留日记条目的 convId（多联系人不再合并）',
  h.otherDiaryCount(dKey,'dA')===5&&h.otherDiaryCount(dKey,'dB')===5);
/* 历史坏存档：全部条目 convId 丢失，被归到首位；normalize 应按联系人裁剪到 5 */
h.state().diary[dKey].entries.forEach(e=>{e.convId=null;});
h.normalize();
check('历史丢失 convId 的日记按上限裁剪且不再超 5 次',
  h.otherDiaryCount(dKey,'dA')<=5&&h.otherDiaryCount(dKey,'dB')<=5&&
  h.state().diary[dKey].entries.length<=5);
/* 我方小记同样受 5 条上限约束 */
h.state().diary[dKey].entries=[];
for(let i=0;i<9;i++)h.state().diary[dKey].entries.push({id:'self'+i,who:'self',convId:'dA',emoji:'😎',status:'开心',text:'',ts:3000+i});
h.normalize();
check('我方小记按 5 条上限裁剪',
  h.state().diary[dKey].entries.filter(e=>e.who==='self').length===5);

/* v183：书信左右分区、系统主动寄信、查看状态、回信与归档 */
h.state().conversations=[
  {id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null},
  {id:'c2',type:'single',name:'乙',messages:[],inspOwn:false,background:null}
];
h.state().cards=[{id:'lc1',text:'字卡甲',image:null,group:'默认',createdAt:1,blocked:false}];
h.state().inspiration=[];h.state().spellWords=[];
h.lettersReset();
const splitHTML=h.letterHTML();
check('书信首页上下两个横向板块（上写信下收信）',
  splitHTML.includes('letter-home')&&splitHTML.includes('letter-tile')&&
  splitHTML.includes('data-act="letter-sent-list"')&&splitHTML.includes('data-act="letter-inbox-list"')&&
  splitHTML.indexOf('letter-sent-list')<splitHTML.indexOf('letter-inbox-list')&&
  splitHTML.includes('>写 信<')&&splitHTML.includes('>收 信<'));
h.setLetterUI({letterComposeOpen:false});
check('写信引导区已去掉开始写信按钮且顶栏写信入口保留',
  !h.composeHTML().includes('开始写信')&&h.letterHTML().includes('data-act="letter-compose"'));
check('收信区空列表不再显示「还没有信件」',
  h.state().letters.length===0&&!h.inboxHTML().includes('还没有信件')&&h.inboxHTML().includes('收 信'));
h.setLetterUI({letterComposeOpen:true});
check('写信表单在正文区渲染且保留铅笔入口',
  h.composeHTML().includes('data-role="letter-text"')&&h.letterHTML().includes('letter-body')&&
  h.letterHTML().includes('data-act="letter-compose"'));
h.setLetterUI({letterComposeOpen:false,letterView:'list',letterActiveId:null});
const savedCards=h.state().cards;
h.state().cards=[];
const emptyTexts=h.letterTexts('c1');
h.state().cards=savedCards;
check('字卡池为空时来信仍保持 10–20 条',emptyTexts.length>=10&&emptyTexts.length<=20);
const demoTexts=h.letterTexts('c1');
check('系统来信抽取 10–20 条字卡（与回信共用函数）',
  demoTexts.length>=10&&demoTexts.length<=20);
const incoming=h.sendProactive('c1');
check('系统按周期生成一封纯文字来信线程',
  !!incoming&&incoming.origin==='system'&&incoming.turns[0].kind==='proactive'&&
  incoming.toConvId==='c1'&&incoming.turns[0].count>=10&&incoming.turns[0].count<=20&&
  !incoming.turns[0].read&&!incoming.pendingReplyAt);
check('收信首页按联系人分类并提示未读',h.inboxHTML().includes('letter-contact-item')&&h.inboxHTML().includes('条未读回信'));
const pBefore=h.proactive('c1');
check('未查看期间不叠加新来信',!!pBefore&&pBefore.pending===true&&pBefore.nextAt===0);
h.markLetterRead(incoming.id);
const pAfter=h.proactive('c1');
check('查看后标记已查看并隔 3 天开启新寄信周期',
  incoming.turns[0].read===true&&h.incomingHTML(incoming.id).includes('已查看')&&
  Math.abs(pAfter.cycleStartAt-(Date.now()+3*24*60*60*1000))<5000&&
  pAfter.nextAt>=pAfter.cycleStartAt&&pAfter.nextAt<=pAfter.cycleStartAt+3*24*60*60*1000+1);
h.act('letter-incoming-reply',{dataset:{id:incoming.id}});
check('对来信回信会切到左栏并锁定来源来信线程',
  h.ui().letterReplyTo===incoming.id&&h.ui().letterComposeOpen===true&&h.composeHTML().includes('回信 ·'));
h.setLetterUI({letterDraft:[{t:'text',v:'我的回信'}]});
h.act('letter-save');
const myReply=incoming.turns.find(x=>x.from==='user');
check('回信只追加为原线程一轮，不生成顶层记录',
  !!myReply&&myReply.blocks[0].v==='我的回信'&&h.state().letters.length===1&&
  incoming.pendingReplyAt>0&&!h.sentListHTML().includes('data-id="'+incoming.id+'"'));
h.act('letter-incoming-archive');
check('已存档来信终止整条往来线程',
  incoming.archived===true&&incoming.turns[0].read===true&&incoming.pendingReplyAt===0&&h.ui().letterView==='inboxlist');
h.proactive('c1').cycleStartAt=123456;
h.normalize();
check('normalize 保留系统寄信周期与来信查看状态',
  h.proactive('c1').cycleStartAt===123456&&
  h.state().letters.some(t=>t.origin==='system'&&t.archived&&t.turns.some(x=>x.kind==='proactive'&&x.read)));

const splashHTML=fs.readFileSync('index.html','utf8'),splashCSS=fs.readFileSync('style.css','utf8');
check('启动页 F·Y 下方新增居中小字 tagline',
  splashHTML.includes('<div class="splash-tagline">科学解释不清的事情就交给爱吧</div>')&&
  splashHTML.indexOf('splash-tagline')>splashHTML.indexOf('splash-word')&&
  splashCSS.includes('.splash-tagline{')&&splashCSS.includes('font-size:11px'));
const gateHTML=h.passwordGateHTML(),gateCSS=fs.readFileSync('style.css','utf8');
check('网站密码界面使用全屏白底门禁样式',
  gateHTML.includes('modal-card password-gate')&&gateHTML.includes('网站密码')&&
  gateHTML.includes('请输入密码后进入')&&h.passwordMode()&&
  /#modal-root\.password-mode\{[^}]*background:#ffffff/.test(gateCSS)&&
  /\.password-gate,\.announcement-gate\{[^}]*height:100%/.test(gateCSS));
const appStatic=fs.readFileSync('app.js','utf8');
check('网站密码弹窗改到开屏动画结束后触发',
  appStatic.includes('const afterSplash=()=>{showPasswordGate();showAnnouncement();};')&&
  appStatic.includes('startSplash(afterSplash)')&&
  !/showPasswordGate\(\);\s*\/\* 主题切换重建时跳过开屏动画/.test(appStatic));

/* v189 高：全屏白底只用于密码与开屏公告，普通弹窗照旧且不残留门禁层级 */
h.resetGate();
h.passwordGateHTML();
const pwInert=h.inertState();
check('密码门禁期间背景容器 inert 且层级最高',
  h.passwordMode()&&modalRoot.style.zIndex==='999'&&pwInert.app===''&&pwInert.call===''&&
  appEl.getAttribute('aria-hidden')==='true');
h.submitPassword(false);
check('密码错误时不会解锁也不会移除门禁',h.passwordMode()&&!h.state().letterUnread&&true);
h.submitPassword(true);
check('密码正确后公告弹窗沿用全屏门禁且层级保持',h.passwordMode()&&modalRoot.innerHTML.includes('announcement-gate'));
h.act('announcement-ack');
check('确认公告后同步移除门禁样式与层级、恢复背景可聚焦',
  !h.passwordMode()&&modalRoot.style.zIndex===''&&appEl.getAttribute('inert')===null&&appEl.getAttribute('aria-hidden')===null);
h.normalModal();
check('普通弹窗不使用全屏白底样式',
  !h.passwordMode()&&modalRoot.style.zIndex===''&&modalRoot.innerHTML.includes('普通弹窗')&&!modalRoot.innerHTML.includes('password-gate'));
h.closeModal();
/* 焦点陷阱：门禁开启时 Escape 与 Tab 被拦截，背景不会拿到焦点 */
h.resetGate();h.passwordGateHTML();
let prevented=0;
h.focusTrap({key:'Escape',preventDefault(){prevented++;}});
h.focusTrap({key:'Tab',preventDefault(){prevented++;}});
check('门禁焦点陷阱拦截 Escape/Tab，防止焦点落到背景',prevented>=2&&h.passwordMode());
h.closeModal();h.resetGate();

/* v189 中：普通系统回信不重置主动寄信周期；读回信只标记已读 */
h.lettersReset();
h.state().conversations=[{id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null}];
const pro1=h.sendProactive('c1');
const cycleBefore=h.proactive('c1').cycleStartAt;
pro1.turns.push({id:'r1',from:'system',kind:'reply',text:'回信',count:10,ts:Date.now(),read:false});
h.markLetterRead('r1');
check('读取普通系统回信不会重置主动寄信周期',
  h.proactive('c1').cycleStartAt===cycleBefore&&
  h.state().letters.find(t=>t.id===pro1.id).turns.find(x=>x.id==='r1').read===true);
/* 未查看的主动来信直接存档：周期仍刷新，不再卡死 */
h.lettersReset();
const pro2=h.sendProactive('c1');
h.setLetterUI({letterActiveId:pro2.id,letterView:'incoming'});
h.act('letter-incoming-archive');
const cycleAfter=h.proactive('c1');
check('未查看主动来信存档后主动周期照常刷新',
  pro2.archived===true&&pro2.turns[0].read===true&&cycleAfter.pending===false&&
  cycleAfter.cycleStartAt>Date.now()+2*24*60*60*1000&&cycleAfter.nextAt>cycleAfter.cycleStartAt);
/* 每位联系人各自独立寄信判定 */
h.lettersReset();
h.state().conversations=[
  {id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null},
  {id:'c2',type:'single',name:'乙',messages:[],inspOwn:false,background:null}
];
h.reconcileLetters();
const pa=h.sendProactive('c1');
check('不同联系人各自独立计算寄信周期，互不阻塞',
  !!pa&&!!h.proactive('c1')&&!!h.proactive('c2')&&h.proactive('c1')!==h.proactive('c2')&&
  h.state().letters.filter(t=>t.turns.some(x=>x.kind==='proactive')).length===1);

/* v189 低：删除联系人清除其全部数据 */
h.state().conversations=[
  {id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null},
  {id:'c2',type:'single',name:'乙',messages:[],inspOwn:false,background:null}
];
h.lettersReset();
h.state().letters=[mkSystemThread({id:'L1',toConvId:'c1',text:'x',ts:1}),mkSystemThread({id:'L2',toConvId:'c2',text:'y',ts:2})];
h.state().letterProactive={c1:{cycleStartAt:1,nextAt:0,pending:true},c2:{cycleStartAt:2,nextAt:0,pending:true}};
h.state().letterDrafts={c1:{blocks:[{t:'text',v:'草稿'}],ts:1},c2:{blocks:[{t:'text',v:'草稿'}],ts:2}};
h.state().diary={[h.todayKey()]:{quota:5,slots:[],entries:[{id:'e1',who:'other',convId:'c1',ts:1},{id:'e2',who:'other',convId:'c2',ts:2}]}};
h.purge('c1');
check('删除联系人后其信件/周期/草稿/日记全部清除，其他联系人不受影响',
  !h.state().conversations.some(c=>c.id==='c1')&&h.state().letters.length===1&&h.state().letters[0].toConvId==='c2'&&
  !h.state().letterProactive.c1&&!h.state().letterDrafts.c1&&!!h.state().letterProactive.c2&&
  h.state().diary[h.todayKey()].entries.length===1&&h.state().diary[h.todayKey()].entries[0].convId==='c2');
/* 规则：normalize 也清除已删联系人的残留数据 */
h.state().letters.push(mkSystemThread({id:'L3',toConvId:'ghost',text:'z',ts:3}));
h.normalize();
check('normalize 清除失效联系人信件并同步未读数',h.state().letters.every(t=>['c2'].includes(t.toConvId)));

/* v189 低：自定义气泡关键帧/字体加前缀作用域 */
const scoped=h.compileBubble('@keyframes rise{0%{opacity:0}100%{opacity:1}}@font-face{font-family:MyFont;src:local(x)}.b{animation:rise 1s;font-family:MyFont}','.chat-canvas');
check('自定义气泡 @keyframes/@font-face 加唯一前缀并改写引用',
  scoped.includes('@keyframes fybub-rise')&&scoped.includes('font-family:fybub-MyFont')&&
  scoped.includes('animation:fybub-rise 1s')&&!scoped.includes('@keyframes rise{')&&!scoped.includes('animation:rise'));

/* v189 其他：消息排序与上限、远程资源限制、缩放与层级 */
h.setup();
const rawMsgs=[{id:'n1',role:'other',text:'new',ts:2000},{id:'n2',role:'user',text:'old',ts:1000}];
const sorted=h.normalizeMessages(rawMsgs);
check('normalizeMessages 按时间升序稳定排序',sorted[0].id==='n2'&&sorted[1].id==='n1');
check('备份仅允许本地图片/媒体，禁止远程 URL',
  h.safeImageSrc('https://example.com/a.png')===null&&h.safeMediaSrc('http://example.com/a.mp3')===null&&
  h.safeImageSrc('data:image/png;base64,AA')==='data:image/png;base64,AA');
check('通话缩略窗层级低于普通弹窗',/call-root\.mini\{z-index:110/.test(gateCSS));
/* v190：界面固定，消除四类位移 */
const idxHTML=fs.readFileSync('index.html','utf8'),pvHTML=fs.readFileSync('预览.html','utf8');
check('视口锁定缩放（index 与预览均禁止双指缩放）',
  /maximum-scale=1[^>]*user-scalable=no/.test(idxHTML)&&/maximum-scale=1[^>]*user-scalable=no/.test(pvHTML));
check('页面高度贴合可视区，不再使用 100dvh',
  /\.device\{[^}]*height:100vh;height:100%;max-height:100%[^}]*\}/.test(gateCSS)&&
  !/\.device\{[^}]*height:100dvh/.test(gateCSS)&&
  !/[^-]dvh/.test(gateCSS.replace(/\/\*[\s\S]*?\*\//g,'')));
check('body 固定定位并禁用橡皮筋回弹',
  /html,body\{[^}]*overflow:hidden[^}]*overscroll-behavior:none[^}]*position:fixed/.test(gateCSS));
check('所有可输入控件字号统一 16px，防止 iOS 聚焦放大',
  /\.search-input,\.text-input,\.select,\.text-area\{[^}]*font-size:16px/.test(gateCSS)&&
  /\.input-wrap textarea\{[^}]*font-size:16px/.test(gateCSS)&&
  /\.password-gate \.text-input\{[^}]*font-size:16px/.test(gateCSS)&&
  /\.field \.text-input,\.field \.text-area,\.field \.select\{font-size:16px\}/.test(gateCSS)&&
  /\.delay-num\{[^}]*font-size:16px/.test(gateCSS));
check('safeFocus 使用 preventScroll 避免聚焦时页面跳动',
  /function safeFocus\(el\)\{[\s\S]*?el\.focus\(\{preventScroll:true\}\)/.test(appStatic)&&
  /setTimeout\(\(\)=>safeFocus\(inp\),120\)/.test(appStatic));
/* 日记按联系人独立调度：一位刚写不该拖慢其他联系人 */
h.state().conversations=[
  {id:'dA',type:'single',name:'甲',messages:[],inspOwn:false,background:null},
  {id:'dB',type:'single',name:'乙',messages:[],inspOwn:false,background:null}
];
h.state().diary={};
const dk=h.todayKey();
h.state().diary[dk]={quota:5,slots:[1439],entries:[{id:'dA1',who:'other',convId:'dA',ts:Date.now()-5*60*1000}]};
const nextSlot=h.nextDiarySlot(h.state().diary[dk]);
check('日记调度按联系人取最早可写时刻，不被刚写过的联系人拖慢',nextSlot>0&&nextSlot<Date.now()+3*24*60*60*1000);

/* ---- v194 消息分页：首次只渲染最近 N 条，上滑增量加载，定位自动扩展 ---- */
h.setup();
h.resetChatVisible();
h.state().conversations=[{id:'pageC',type:'single',name:'分页测试',messages:[],background:null}];
h.addMsgs('pageC',350);
h.setChatVisible('pageC',100);
h.state().config.showAvatar=true;
check('分页默认只显示最近 100 条，超过部分判为有更早消息',
  h.chatVisibleCount('pageC')===100&&h.visibleChatMessages(h.state().conversations[0]).length===100&&
  h.visibleChatMessages(h.state().conversations[0])[0].id==='m250'&&
  h.hasEarlierMessages(h.state().conversations[0]));
const pageHTML=h.renderChat(false);
const msgDomCount=(pageHTML.match(/data-msg=/g)||[]).length;
check('renderChat 生成的消息节点被限制在 100 条内',msgDomCount===100,'实际 '+msgDomCount+' 条');
check('分页窗口顶部渲染"查看更早的消息"入口',pageHTML.includes('chat-load-earlier')&&pageHTML.includes('查看更早的消息'));
h.loadEarlier();
check('上滑加载一次后可见条数增加一页',h.chatVisibleCount('pageC')===200&&!h.ui().chatLoadingMore,'当前 '+h.chatVisibleCount('pageC'));
h.loadEarlier();h.loadEarlier();
check('加载直到全部展开后不再有更早消息',
  h.chatVisibleCount('pageC')===400&&!h.hasEarlierMessages(h.state().conversations[0]),'当前 '+h.chatVisibleCount('pageC'));
/* 定位到窗口外的旧消息：自动扩展可见范围 */
h.resetChatVisible();h.addMsgs('pageC',350);
h.highlightLocate('m10');
check('定位窗口外的旧消息会扩展可见范围',h.chatVisibleCount('pageC')>=340,'当前 '+h.chatVisibleCount('pageC'));
/* 单会话独立计数 */
h.resetChatVisible();
h.state().conversations.push({id:'pageD',type:'single',name:'B',messages:[],background:null});
h.addMsgs('pageD',5);
h.setChatVisible('pageC',100);
h.setChatVisible('pageD',5);
check('不同会话各自独立记录可见条数',h.chatVisibleCount('pageC')===100&&h.chatVisibleCount('pageD')===5);
/* 消息不足一页时不出现加载入口 */
h.state().conversations[0].messages=[{id:'x1',role:'user',text:'hi',ts:1}];
h.setChatVisible('pageC',100);
const fewHTML=h.renderChat(false);
check('消息不足一页时不渲染加载入口',!fewHTML.includes('chat-load-earlier'));

/* ---- v195/v206 底栏锁定：内容区写死 60px，安全区整条上移，适配机型 ---- */
const cssSrc=fs.readFileSync('style.css','utf8');
const appSrc=fs.readFileSync('app.js','utf8');
const tabbarBlock=cssSrc.match(/\.tabbar\{[\s\S]*?\}/);
check('v206 底栏内容高度写死 60px，安全区通过 bottom 上移而非内部 padding',
  !!tabbarBlock&&tabbarBlock[0].includes('bottom:var(--safe-bottom)')&&
  tabbarBlock[0].includes('height:60px;min-height:60px;padding-bottom:0')&&
  !tabbarBlock[0].includes('var(--tabh)'));
check('v206 安全区变量兼容 constant/env，并有 0 值兜底',
  /--safe-bottom:0px/.test(cssSrc)&&
  /constant\(safe-area-inset-bottom,0px\)/.test(cssSrc)&&
  /env\(safe-area-inset-bottom,0px\)/.test(cssSrc));
check('v195 每个 tab 固定 60px 内容高度，图标与文字完整显示',
  /\.tab\{\s*height:60px;/.test(cssSrc));
check('v206 ensureTabbar 运行时锁定底栏高度与安全区位置',
  appSrc.includes("bar.style.bottom='var(--safe-bottom)'")&&
  appSrc.includes("bar.style.minHeight='60px';bar.style.height='60px';bar.style.paddingBottom='0'")&&
  appSrc.includes("t.style.height='60px'"));
check('v206 按机型实测安全区并在尺寸/前台/主题变化时重新同步',
  typeof h.syncLayoutMetrics==='function'&&
  appSrc.includes('function syncLayoutMetrics()')&&
  appSrc.includes("root.style.setProperty('--safe-bottom'")&&
  appSrc.includes("window.addEventListener('resize',()=>{syncLayoutMetrics()")&&
  appSrc.includes("window.addEventListener('orientationchange',()=>{syncLayoutMetrics()"));
check('v206 页面内容避让同步使用安全区变量',
  /\.screen\{[^}]*padding-bottom:calc\(60px \+ var\(--safe-bottom\)\)/.test(cssSrc));

/* ---- v205 字卡导入：TXT / JSON 分组识别与对应 ---- */
h.resetOwn();
const txtSample='【绿茶型字卡】\n宝宝怎么现在才找我呀\n噢噢你先忙吧不用管我\n【st字卡】\n这里也属于我吗\n';
const txtParsed=h.parseCardText(txtSample);
check('v205 TXT【分组名】自动建立分组，一行一条',
  txtParsed.length===3&&txtParsed[0].group==='绿茶型字卡'&&txtParsed[2].group==='st字卡'&&
  txtParsed[0].text==='宝宝怎么现在才找我呀',JSON.stringify(txtParsed));
h.state().cards=[];h.state().groups=[{name:'默认',blocked:false}];
h.ui().screen='cards';h.ui().ownConvId=null;
const txtPublic=h.addCards(txtParsed);
const publicGroupNames=h.state().groups.map(g=>g.name);
check('v205 字卡库 TXT 自动建组且卡片落到对应分组',
  txtPublic.added===3&&publicGroupNames.includes('绿茶型字卡')&&publicGroupNames.includes('st字卡')&&
  h.state().cards.filter(c=>c.group==='绿茶型字卡').length===2,publicGroupNames.join('|'));
const jsonSample={
  customReplies:['甲','乙','丙','丁','戊'],
  customReplyGroups:[{name:'甜日常',items:['甲','乙']},{name:'吃醋查岗',items:['丙']},{name:'状态',items:['丁']}],
  customPokes:['拍一下'],customEmojis:['🥲']
};
const jsonParsed=h.parseImportJSON(jsonSample);
const jsonMap={};(jsonParsed||[]).forEach(x=>jsonMap[x.text]=x.group);
check('v205 JSON 按代码读取 customReplyGroups 做分组对应，忽略组落默认',
  jsonParsed.length===7&&jsonMap['甲']==='甜日常'&&jsonMap['乙']==='甜日常'&&
  jsonMap['丙']==='吃醋查岗'&&jsonMap['丁']==='默认'&&jsonMap['戊']==='默认'&&
  jsonMap['拍一下']==='拍一拍文案'&&jsonMap['🥲']==='emoji',JSON.stringify(jsonMap));
h.resetOwn();
const scopedTxt=h.ownScopedCards(txtParsed);
check('v205 专属 TXT 分组名映射为联系人子分组并自动建组',
  scopedTxt.length===3&&scopedTxt[0].group==='专属·专属测试'&&
  scopedTxt[0].subgroup==='绿茶型字卡'&&scopedTxt[2].subgroup==='st字卡'&&
  h.ownGroups('ownC').includes('绿茶型字卡')&&h.ownGroups('ownC').includes('st字卡'),
  JSON.stringify(h.ownGroups('ownC')));
h.resetOwn();
const scopedJson=h.ownScopedCards(jsonParsed);
const scopedJsonMap={};scopedJson.forEach(x=>scopedJsonMap[x.text]=x.subgroup);
check('v205 专属 JSON 分组名同样映射为联系人子分组',
  scopedJsonMap['甲']==='甜日常'&&scopedJsonMap['丙']==='吃醋查岗'&&
  h.ownGroups('ownC').includes('甜日常')&&h.ownGroups('ownC').includes('吃醋查岗'),
  JSON.stringify(h.ownGroups('ownC')));
h.resetOwn();h.ui().ownGroup='自定义';
const plainScoped=h.ownScopedCards([{text:'无分组卡',group:'默认'}]);
check('v205 无显式分组时仍沿用当前选中的专属子分组',
  plainScoped.length===1&&plainScoped[0].subgroup==='自定义'&&h.ownGroups('ownC').length===1,
  plainScoped[0].subgroup);

/* ---- v207 分组批量删除：两处分组管理页多选、默认分组持久删除 ---- */
h.resetOwn();
h.state().groups=[{name:'默认',blocked:false},{name:'表情包',blocked:false},{name:'emoji',blocked:false},{name:'拍一拍文案',blocked:false},{name:'专属·阿岚',blocked:false},{name:'自定义A',blocked:false},{name:'自定义B',blocked:false}];
h.ui().screen='cards';h.ui().ownConvId=null;
const publicGM=h.groupManagerHTML();
check('v207 字卡库分组管理左侧有选择框与批量删除条',
  publicGM.includes('data-role="group-check" data-name="默认"')&&
  publicGM.includes('data-role="group-check" data-name="表情包" disabled')&&
  publicGM.includes('data-role="group-check" data-name="专属·阿岚" disabled')&&
  publicGM.includes('data-act="group-bulk-del"')&&publicGM.includes('全选可删'),publicGM.slice(0,120));
h.setGroupSelected([]);h.act('group-select-all');
const publicAll=h.groupSelected();
check('v207 字卡库全选只选可删分组，排除固定模块与专属分组',
  publicAll.includes('默认')&&publicAll.includes('自定义A')&&publicAll.includes('自定义B')&&
  !publicAll.includes('表情包')&&!publicAll.includes('专属·阿岚'),publicAll.join('|'));
h.act('group-select-all');
check('v207 字卡库再次全选可取消选择',h.groupSelected().length===0);
h.state().cards=[
  {id:'p1',text:'默认卡',group:'默认'},
  {id:'p2',text:'自定义卡',group:'自定义A'},
  {id:'p3',text:'保留卡',group:'自定义B'},
  {id:'p4',text:'表情卡',group:'emoji'}
];
h.setGroupSelected(['默认','自定义A','表情包']);
h.act('group-bulk-del');h.confirm();
const publicNames=h.state().groups.map(g=>g.name);
const publicCardIds=h.state().cards.map(c=>c.id);
check('v207 字卡库批量删除所选分组及其字卡，固定分组不受影响',
  !publicNames.includes('默认')&&!publicNames.includes('自定义A')&&publicNames.includes('emoji')&&
  !publicCardIds.includes('p1')&&!publicCardIds.includes('p2')&&publicCardIds.includes('p3')&&publicCardIds.includes('p4'),
  publicNames.join('|')+' / '+publicCardIds.join(','));
h.normalize();
check('v207 字卡库默认分组被删后刷新不再自动补回',
  !h.state().groups.some(g=>g.name==='默认')&&h.state().defaultGroupRemoved===true);

h.resetOwn();
h.state().ownGroups.ownC=[{name:'默认',blocked:false},{name:'甜日常',blocked:false},{name:'吃醋',blocked:false}];
h.state().cards=[
  {id:'o1',text:'默认卡',group:'专属·专属测试',owner:'ownC',subgroup:'默认'},
  {id:'o2',text:'甜卡',group:'专属·专属测试',owner:'ownC',subgroup:'甜日常'},
  {id:'o3',text:'酸卡',group:'专属·专属测试',owner:'ownC',subgroup:'吃醋'}
];
const ownGM=h.ownGroupManagerHTML();
check('v207 专属分组管理左侧有选择框，默认分组也可勾选',
  ownGM.includes('data-role="own-group-check" data-name="默认" checked')===false&&
  ownGM.includes('data-role="own-group-check" data-name="默认"')&&
  ownGM.includes('data-act="own-group-bulk-del"')&&ownGM.includes('不会再自动恢复'),ownGM.slice(0,120));
h.setOwnGroupSelected([]);h.act('own-group-select-all');
check('v207 专属全选包含默认分组',h.ownGroupSelected().length===3&&h.ownGroupSelected().includes('默认'),h.ownGroupSelected().join('|'));
h.setOwnGroupSelected(['默认','甜日常']);
h.act('own-group-bulk-del');h.confirm();
const ownNames=h.ownGroups('ownC'),ownIds=h.state().cards.map(c=>c.id);
check('v207 专属批量删除含默认分组，组内字卡一并删除',
  ownNames.length===1&&ownNames[0]==='吃醋'&&
  !ownIds.includes('o1')&&!ownIds.includes('o2')&&ownIds.includes('o3')&&
  h.state().ownDefaultRemoved.ownC===true&&h.ui().ownGroup==='全部',
  ownNames.join('|')+' / '+ownIds.join(','));
h.normalize();
check('v207 专属默认分组删除后刷新与再次读取都不补回',
  h.ownGroups('ownC').join('|')==='吃醋'&&h.state().ownDefaultRemoved.ownC===true&&
  !h.state().cards.some(c=>c.id==='o1'||c.id==='o2'),
  h.ownGroups('ownC').join('|'));
h.ui().inputCache['new-own-group']='默认';
h.act('own-group-add');
check('v207 用户主动重建专属默认分组才清除删除标记',
  h.ownGroups('ownC').includes('默认')&&!h.state().ownDefaultRemoved.ownC,
  h.ownGroups('ownC').join('|'));

/* ---- v208 词汇频率统计：按联系人筛选、排除表情包与 emoji ---- */
h.setup();
check('v208 stripEmoji 剔除 emoji 但保留普通文字',
  h.stripEmoji('在一起😂🥰啦')==='在一起啦'&&h.stripEmoji('hello world')==='hello world',
  h.stripEmoji('在一起😂🥰啦'));
const ts208=new Date(2026,11,1).getTime();
h.setConversations([
  {id:'wc1',type:'single',name:'甲',messages:[
    {id:'a1',role:'user',text:'hello hello world',ts:ts208},
    {id:'a2',role:'other',text:'world msg',ts:ts208},
    {id:'a3',role:'user',text:'表情包',image:'data:image/png;base64,AAA',ts:ts208},
    {id:'a4',role:'other',text:'😂😂🥰',ts:ts208}
  ]},
  {id:'wc2',type:'single',name:'乙',messages:[
    {id:'b1',role:'user',text:'beta beta gamma',ts:ts208}
  ]}
]);
const all208=h.wordStats('')['2026-12'];
const allMeWords=(all208.me||[]).map(x=>x.word);
const allOtherWords=(all208.other||[]).map(x=>x.word);
check('v208 表情包图片消息不计入统计',!allMeWords.includes('表情包'),allMeWords.join('|'));
check('v208 纯 emoji 消息不计入统计',!allOtherWords.includes('😂')&&all208.otherTotal===2,
  allOtherWords.join('|')+' total='+all208.otherTotal);
check('v208 普通文字消息照常计入',(all208.me||[]).some(x=>x.word==='hello'&&x.count===2)&&all208.meTotal===6,
  allMeWords.join('|')+' total='+all208.meTotal);
const one208=h.wordStats('wc2')['2026-12'];
check('v208 按所选联系人筛选，只统计该联系人的消息',
  !!one208&&(one208.me||[]).some(x=>x.word==='beta'&&x.count===2)&&
  !(one208.me||[]).some(x=>x.word==='hello')&&one208.meTotal===3,
  JSON.stringify(one208&&one208.me));
h.setWordStatConv('wc2');
const modal208=h.wordStatModalHTML();
check('v208 统计弹窗含联系人选择器与全部联系人选项',
  modal208.includes('data-role="wordstat-conv"')&&modal208.includes('全部联系人')&&
  modal208.includes('>甲</option>')&&modal208.includes('>乙</option>')&&
  modal208.includes('表情包与 emoji 不计入'),modal208.slice(0,140));
h.onChange('wordstat-conv','wc1');
check('v208 切换联系人更新筛选状态并重算月份',
  h.ui().wordStatConv==='wc1'&&h.ui().wordStatMonth==='2026-12'&&
  h.wordStats(h.ui().wordStatConv)['2026-12'].meTotal===3,
  h.ui().wordStatConv+' / '+h.ui().wordStatMonth);
h.onChange('wordstat-conv','');
check('v208 可切回全部联系人',h.ui().wordStatConv==='');
h.setWordStatConv('wc2');
h.purge('wc2');
check('v208 删除统计对象联系人后自动回退全部',h.ui().wordStatConv==='');

/* ---- v216 信件线程模型：写信只存整封、收信按联系人分类、详情完整往来、百字折叠 ---- */
h.lettersReset();
h.state().conversations=[
  {id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null},
  {id:'c2',type:'single',name:'乙',messages:[],inspOwn:false,background:null}
];
const now216=Date.now();
const u216=mkUserThread({id:'u1',toConvId:'c1',text:'我的信',ts:now216-10000,waiting:true});
u216.turns.push({id:'s1',from:'system',kind:'reply',text:'对方回信',count:10,ts:now216-8000,read:false});
h.state().letters=[u216,mkSystemThread({id:'s2',toConvId:'c1',text:'系统来信',count:12,ts:now216-6000})];
h.state().letterUnread=2;
h.setLetterUI({letterView:'home',letterActiveId:null,letterComposeOpen:false});
const home216=h.homeHTML();
check('v216 首页两个板块按线程计数',
  (home216.match(/class="letter-tile"/g)||[]).length===2&&
  home216.includes('1 封往来')&&home216.includes('1 封来信')&&home216.includes('letter-tile-badge')&&
  home216.includes('12–24')&&home216.includes('3 天周期'));
h.act('letter-sent-list');
const sent216=h.sentListHTML(),sentView216=h.letterHTML();
check('v216 写信列表只有整封信，回信不单独出现且草稿不混入',
  h.ui().letterView==='sentlist'&&sent216.includes('data-id="u1"')&&
  !sent216.includes('data-id="s1"')&&!sent216.includes('data-id="s2"')&&
  !sent216.includes('letter-draftbox')&&sentView216.includes('letter-body'));
h.act('letter-inbox-list');
const inbox216=h.inboxHTML();
check('v216 收信首页按联系人一个分类入口',
  h.ui().letterView==='inboxlist'&&inbox216.includes('data-act="letter-contact-open" data-id="c1"')&&
  !inbox216.includes('data-id="s2"')&&!inbox216.includes('data-id="u1"'));
h.act('letter-contact-open',{dataset:{id:'c1'}});
const contact216=h.contactThreadsHTML('c1');
check('v216 联系人分类内列出该联系人的来信线程',
  h.ui().letterView==='contactthreads'&&contact216.includes('data-id="s2"')&&
  !contact216.includes('data-id="u1"'));
h.act('letter-open',{dataset:{id:'s2'}});
check('v216 来信详情来源为联系人分类并完整遍历 turns',
  h.ui().letterView==='incoming'&&h.ui().letterListFrom==='contactthreads'&&
  h.threadHTML('s2').includes('系统来信')&&h.letterHTML().includes('letter-subbar'));
h.act('letter-back');
check('v216 来信详情返回联系人线程列表',h.ui().letterView==='contactthreads');
h.act('letter-back');
check('v216 联系人线程列表返回收信分类页',h.ui().letterView==='inboxlist');
h.act('letter-back');
check('v216 收信分类页返回双板块首页',h.ui().letterView==='home');
h.act('letter-sent-list');
h.act('letter-open',{dataset:{id:'u1'}});
const detail216=h.threadHTML('u1');
check('v216 寄出详情同页显示原信、后续回信与完整进度',
  h.ui().letterView==='thread'&&detail216.includes('我的信')&&detail216.includes('对方回信')&&
  detail216.includes('letter-thread-sep')&&detail216.includes('共 2 次往来'));
h.act('letter-back');
check('v216 寄出详情返回写信列表',h.ui().letterView==='sentlist');
h.act('letter-back');
h.act('letter-compose');
check('v216 铅笔入口直接写信并锁定来源',
  h.ui().letterComposeOpen===true&&h.ui().letterListFrom==='sentlist'&&
  h.letterHTML().includes('data-role="letter-text"'));
h.act('letter-cancel');
h.state().letterDrafts={c1:{blocks:[{t:'text',v:'草稿内容'}],ts:Date.now()}};
h.act('letter-compose');
check('v216 草稿从写信入口恢复且不进写信列表',
  h.composeHTML().includes('草稿内容')&&!h.sentListHTML().includes('letter-draftbox'));
h.act('letter-cancel');h.act('letter-draft-discard');

const long216='字'.repeat(120),fold216=h.textHTML('fold216',long216);
check('v216 超过100字自动折叠并显示展开按钮',
  fold216.includes('letter-fold-toggle')&&fold216.includes('展开全文')&&
  fold216.includes('…')&&!fold216.includes(long216));
h.act('letter-fold-toggle',{dataset:{id:'fold216'}});
const open216=h.textHTML('fold216',long216);
check('v216 展开后显示全文并可收起',open216.includes(long216)&&open216.includes('收起全文'));
h.act('letter-fold-toggle',{dataset:{id:'fold216'}});
check('v216 折叠态只存内存，刷新后默认收起',!h.textHTML('fold216',long216).includes(long216));

h.lettersReset();
h.state().conversations=[
  {id:'c1',type:'single',name:'甲',messages:[],inspOwn:false,background:null},
  {id:'c2',type:'single',name:'乙',messages:[],inspOwn:false,background:null}
];
h.state().letters=[
  {id:'oldU',role:'user',toConvId:'c1',blocks:[{t:'text',v:'旧信'}],text:'旧信',ts:now216-5000,replied:true,replyAt:0,archived:false,replyTo:null,threadId:null},
  {id:'oldR',role:'system',kind:'reply',toConvId:'c1',toId:'oldU',threadId:'oldU',text:'旧回信',count:10,ts:now216-4500,read:false,archived:false},
  {id:'oldUR2',role:'user',toConvId:'c1',blocks:[{t:'text',v:'再回'}],text:'再回',ts:now216-4200,replyTo:'oldR',threadId:'oldU',replied:true,replyAt:0,archived:false},
  {id:'oldR3',role:'system',kind:'reply',toConvId:'c1',toId:'oldUR2',threadId:'oldU',text:'再回信',count:10,ts:now216-4000,read:false,archived:false},
  {id:'oldP',role:'system',kind:'proactive',toConvId:'c2',text:'旧来信',count:11,ts:now216-3000,read:true,archived:false},
  {id:'oldUR',role:'user',toConvId:'c2',blocks:[{t:'text',v:'旧追信'}],text:'旧追信',ts:now216-2000,replyTo:'oldP',threadId:'oldP',replied:false,replyAt:now216+60000,archived:false}
];
h.normalize();
const migrated216=h.state().letters;
check('v216 旧存档迁移不丢信且多轮回信归入同一线程',
  migrated216.length===2&&migrated216.some(t=>t.id==='oldU'&&t.turns.length===4&&
    ['oldU','oldR','oldUR2','oldR3'].every(id=>t.turns.some(x=>x.id===id)))&&
  migrated216.some(t=>t.id==='oldP'&&t.turns.some(x=>x.id==='oldUR'))&&
  h.state().lettersThreadVersion===2&&h.state().letterUnread===2);
h.lettersReset();

/* ---- v210 情绪反应面板 emoji 固定为指定 8 个 ---- */
const expected210=['😆','😭','🥰','😎','😋','❤️','💢','👍'];
const actual210=h.reactionEmojis();
check('v210 情绪反应 emoji 为指定 8 个且顺序一致',
  actual210.length===8&&actual210.every((e,i)=>e===expected210[i]),
  actual210.join(''));
const picker210=h.reactionPickerHTML('m1');
check('v210 情绪反应面板渲染全部 8 个按钮',
  expected210.every(e=>picker210.includes('data-emoji="'+e+'"'))&&
  (picker210.match(/data-act="reaction-pick"/g)||[]).length===8);

/* ---- v212 修复字卡库手动添加保存无效：非专属场景误读 oc.id 抛错 ---- */
const saved212=h.manualCardSave({text:'手动添加回归测试\n第二行',group:'默认'});
const savedTexts212=saved212.filter(c=>c.text==='手动添加回归测试'||c.text==='第二行');
check('v212 字卡库手动输入文字可保存且按行入库',
  savedTexts212.length===2&&savedTexts212.every(c=>c.group==='默认'&&!c.owner));
const savedOwn212=h.manualCardSave({own:true,text:'专属手动保存测试',group:'默认'});
check('v212 专属字卡手动保存仍落入当前联系人',
  savedOwn212.length===1&&savedOwn212[0].text==='专属手动保存测试'&&savedOwn212[0].owner==='ownC'&&
  savedOwn212[0].subgroup==='默认');

/* ---- v213 手动添加字卡自动带入当前分组 ---- */
const editor213=h.cardEditorHTML({cardGroup:'甜日常',groupNames:['甜日常']});
check('v213 手动新增弹窗自动选中当前查看的具体分组',
  /<option selected value="甜日常">甜日常<\/option>/.test(editor213)&&
  !/<option selected value="默认">默认<\/option>/.test(editor213));
const saved213=h.manualCardSave({text:'自动分组测试',cardGroup:'甜日常',groupNames:['甜日常']});
check('v213 手动新增保存后落入当前分组',
  saved213.length===1&&saved213[0].text==='自动分组测试'&&saved213[0].group==='甜日常');
const fallback213=h.manualCardSave({text:'全部分组回退测试',cardGroup:'全部'});
check('v213 全部分组时仍回退默认分组',
  fallback213.length===1&&fallback213[0].group==='默认');

/* ---- v214 日历日期格移除心情贴纸 emoji 展示 ---- */
const calendar214=h.calendarHTML();
check('v214 日历日期格不再渲染心情贴纸emoji模块',
  !/cal-emoji|cal-emojis/.test(calendar214));
check('v214 日记详情内仍显示心情emoji',
  calendar214.includes('class="diary-emoji">😆</span>')&&calendar214.includes('日历贴纸测试'));

/* ---- v215 存档读入前禁止写盘，避免刷新覆盖真实存档 ---- */
const persistGuard215=h.persistGuard();
check('v215 存档读入前触发刷新不会用默认状态覆盖已有存档',
  persistGuard215.guarded.includes('SAVED_MARKER')&&!persistGuard215.guarded.includes('MEMORY_MARKER'));
check('v215 存档就绪后写盘正常生效',
  !persistGuard215.after.includes('SAVED_MARKER')&&persistGuard215.after.includes('MEMORY_MARKER'));

/* ---- v227：拼字字库实时搜索 ---- */
h.spellReset();
const spellOpen227=h.spellOpen(true);
check('v227 拼字字库新增搜索框与清空按钮',
  spellOpen227.includes('data-role="spell-search"')&&
  spellOpen227.includes('placeholder="搜索拼字字卡"')&&
  spellOpen227.includes('data-act="spell-search-clear"'));
check('v227 搜索按词汇内容匹配并保留原数组下标',
  JSON.stringify(h.spellMatches('甜'))==='[{"word":"甜蜜","index":0},{"word":"甜言","index":2}]'&&
  h.spellMatches(' 春 ').length===1&&h.spellMatches('').length===4);
const spellFiltered227=h.setSpellQuery('甜');
check('v227 输入搜索词后只渲染命中字卡并高亮',
  spellFiltered227.title==='我的拼字库 · 2 / 4 个'&&
  spellFiltered227.grid.includes('<mark class="spell-hit">甜</mark>')&&
  spellFiltered227.grid.includes('data-idx="2"')&&!spellFiltered227.grid.includes('data-idx="1"'));
check('v227 命中高亮经过转义，避免注入',
  h.spellHighlight('<img src=x>','<img')==='<mark class="spell-hit">&lt;img</mark> src=x&gt;');
const spellNone227=h.setSpellQuery('不存在');
check('v227 无匹配时显示空结果且不改动词库',
  spellNone227.grid.includes('没有找到匹配「不存在」的词汇')&&h.state().spellWords.length===4);
h.act('spell-search-clear');
const spellCleared227=h.spellRender();
check('v227 清空搜索恢复完整字库',
  spellCleared227.input===''&&spellCleared227.title==='我的拼字库 · 4 个'&&
  spellCleared227.grid.includes('data-idx="3"'));
h.setSpellQuery('甜');h.act('spell-library-reopen');
check('v227 编辑取消返回字库时保留搜索词',h.spellQuery()==='甜');
h.act('spell-open');
check('v227 从设置页重新打开字库时清空搜索词',h.spellQuery()==='');
check('v227 搜索词不写入存档状态',JSON.stringify(h.state()).indexOf('spellQuery')<0);
check('v227 保留原有拼字编辑/删除入口',
  src.includes("data-act=\"spell-word-edit\" data-idx=\"'+r.index+'\"")&&
  src.includes("data-act=\"spell-word-del\" data-idx=\"'+r.index+'\"")&&
  typeof h.state().spellWords==='object');
const sw227=fs.readFileSync('sw.js','utf8');
check('v227 缓存名与资源版本同步',
  html225.includes('style.css?v=227')&&html225.includes('app.js?v=227')&&
  sw227.includes('duihua-shell-v227')&&sw227.includes('./style.css?v=227')&&
  sw227.includes('./app.js?v=227'));
check('v227 搜索条与高亮样式已加入',
  cssText.includes('.spell-search-bar{')&&cssText.includes('.spell-hit{'));

if(testMode){
  check('?test=1 时写方法可用',typeof p.setScene==='function'&&typeof p.normalizeCheck==='function'&&typeof p.capture==='function');
}else{
  check('默认不暴露写方法',typeof p.setScene==='undefined'&&typeof p.normalizeCheck==='undefined'&&typeof p.capture==='undefined');
}

console.log('\n'+pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
