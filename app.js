/* 对话 — personal messenger, offline-first, GitHub Pages ready
   v172 修复：① 系统日记补上灵感拾取开关过滤；② 恢复发送增量渲染；
   ③ 重置/导入/删联系人时清理 8 秒判定窗定时器；④ 测试写钩子仅在 ?test=1 暴露。
   v173 新增：外观页整体配色（参考图 8 种莫兰迪色 + 默认），顶栏/底栏/背景/气泡同步换色，暗黑模式不变。
   v174 调整：配色模式下说明小字改为加深实色并提高不透明度，解决浅色字看不清；默认/暗黑保持不变。
   v175 调整：默认气泡改为 iMessage 式圆角小尾巴；配色下对方气泡恒白、我方气泡跟随配色并用白字。
   v176 修复：气泡小尾巴从空心折线恢复为实心三角（伪元素显式 content-box，内外三角对齐）。
   v177 修复：18px 圆角让两层边框三角在连接处错位成交叉线，改为单层 clip-path 实心三角并收小连接侧圆角。
   v178 调整：消息时间戳移到头像正下方居中；关闭头像时回退到气泡下方 meta。
   v179 调整：头像列时间戳与已读状态共用 --meta-fs（9px），不再继承 body 的 15px。
   v180 新增：新建问卷右上角「问卷库」——用户自建问卷保存/载入/删除，空库起步，草稿与库内容均随存档持久化。
   v181 调整：保存问卷按钮移到编辑器「添加选项」下方、删除「清空草稿」，问卷库新增铅笔二次编辑（保存时更新原问卷不重复）。
   v182 修复：normalize 重建日记条目时保留 convId，并按「每人每天最多 5 条」裁剪，解决多联系人小记被合并到首位而超过 5 次的问题。
   v183 新增：书信页左写信/右收信双分区；系统每 3 天周期随机寄一封纯文字信（与回信共用字卡抽取），来信标注已查看/未查看，可回信与存档；查看后隔 3 天开启下一周期。
   v184 调整：移除书信页左栏的「开始写信」按钮，写信入口保留在右上角铅笔图标。
   v185 调整：移除书信页右栏收信区的「还没有信件」空状态文案。
   v186 调整：启动页 F·Y 下方新增居中小字「科学解释不清的事情就交给爱吧」。
   v187 调整：网站密码弹窗改为开场动画结束后再弹出，公告仍等密码通过后显示。
   v188 调整：网站密码界面改为全屏白底，输入密码前完全遮住网站内容。
   v189 修复：① 全屏白底仅用于密码与开屏公告弹窗，其余弹窗恢复普通样式且不残留门禁层级；
   ② 门禁期间背景 inert + 焦点陷阱，未输入正确密码前看不到也 Tab 不到控件；
   ③ 系统回信与主动寄信彻底分离，读回信不再重置周期，存档来信后周期照常刷新；
   ④ 删除联系人时清除其全部数据；⑤ 自定义气泡关键帧/字体加唯一前缀作用域；
   ⑥ 日记按联系人独立调度、消息按时间排序并加总量上限、限制远程图片、修正层级与缩放。
   v211 调整：书信首页由左右双栏改为上下两个横向板块——上「写信」、下「收信」；写信板块进入用户主动寄出的往来列表（含草稿箱），收信板块进入系统寄出的往来列表；两级返回，右上角铅笔写新信入口保留。
   v212 修复：字卡库/专属字卡手动新增点击保存无反应——非专属场景把三元兜底分支的 oc.id 无条件求值导致 TypeError；现在仅在专属场景计算子分组。
   v213 调整：公用字卡库手动新增时，分组下拉自动带入当前正在查看的具体分组；「全部分组」或分组已删除时回退「默认」。
   v214 调整：移除日历日期格子上的心情贴纸emoji展示模块；日记条目与心情选择功能保持不变。
   v215 修复：刷新后内容全部消失——bindEvents 在 loadState 完成前就注册了 beforeunload/visibilitychange，页面若在存档读入前被刷新或隐藏，flushSave 会用初始默认状态覆盖真实存档；现在存档就绪前禁止写盘。
   v216 重构：书信模块改为线程模型——一封信 = 一条 thread，每次回信只追加 turn；写信列表只列用户寄出的整封，收信按联系人分类，详情完整显示每轮往来；超 100 字自动折叠；草稿只在写信入口恢复；旧存档一次性迁移。
   v217-v223 状态栏多次调整（跟随配色 / 渐变衔接 / 透明栏无痕 / 逐版回退），效果均不理想。
   v224 曾将状态栏完全交还系统并写死 default，但实测 iOS 深色偏好下状态栏仍白底（default 恒为白底黑字）。
   v225 修正：状态栏改按「系统深浅色」在启动时设置——深色 black（黑底白字）、浅色 default（白底黑字），
   在 index.html head 内联脚本最早时机执行并由 app.js 兜底，与网站主题无关。
   v226 跟进：iOS 主屏 App 运行中切系统深浅色无法无痕改状态栏（meta 只在加载时读、iOS 不认 theme-color），
   故检测系统偏好相对启动快照变化、且仅 iOS 独立 App 时，保存数据后 reload 一次让 head 脚本重设 meta；
   普通浏览器/Android 不受影响。theme-color 维持静态双 media；v211-v216 的其它功能改动全部保留。
   v227 新增：拼字字库实时搜索——按关键字过滤拼字字卡并高亮命中词，编辑/删除仍作用于原词；搜索词不写存档。 */
(function(){
'use strict';

/* ------------------------------------------------------------------ utils */
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>Array.prototype.slice.call(r.querySelectorAll(s));
const clone = o=>JSON.parse(JSON.stringify(o));
const uid = ()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const esc = s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 导入的备份属于外部输入：颜色、图片地址与背景只允许明确的安全格式，避免 CSS/属性注入。 */
const HEX_COLOR=/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
function safeColor(v,fallback){
  const s=String(v==null?'':v).trim();
  return HEX_COLOR.test(s)?s:(fallback||'#8c8c8c');
}
/* v189：离线优先的备份只允许本地 data/blob 资源，禁止远程 URL，避免导入备份后偷偷向外部服务器发请求 */
function safeImageSrc(v){
  const s=String(v==null?'':v).trim();
  if(!s)return null;
  return /^(?:data:image\/|blob:)/i.test(s)?s:null;
}
function safeMediaSrc(v){
  const s=String(v==null?'':v).trim();
  if(!s)return null;
  return /^(?:data:(?:audio|video)\/|blob:)/i.test(s)?s:null;
}
function safeBackgroundCSS(v){
  const s=safeImageSrc(v);
  return s?s.replace(/["\\\r\n]/g,''):'';
}
/* ==================================================================
   气泡样式引擎 —— 所有气泡代码的唯一入口
   1. 用户粘贴的代码原样保存在输入框与 state.config.bubbleCSS，绝不改写。
   2. compileBubbleCSS 只在注入 <style> 时工作：整段 HTML 抽取 <style> 文本；
      递归处理 @media / @supports；给每条规则统一加作用域前缀，让代码只作用于聊天区。
   3. 只跳过作用于整页的规则（body / html / 通配 / 页面容器），它们的声明原样留给用户，
      但在聊天区没有对应节点，放行会改掉站点背景与整体布局。
      :root 变量改为挂在作用域根节点上，气泡里用 var() 依然有效。
   4. 气泡选择器与声明逐字保留（含 max-width:80%、渐变、阴影等），不重写、不裁剪。
   5. 真实聊天 scope=.chat-canvas，实时预览 scope=#bubble-preview；
      两处共用本函数、共用同一套消息 DOM 与 .custom-bubble 布局类，所见即所得。
   ================================================================== */
const BUBBLE_PAGE_SELECTOR=/^(?:html\b|body\b|\*|#app\b|\.screen\b|\.chat-screen\b|\.chat-scroll\b|\.chat-canvas\b|\.chat-card\b|\.chat-messages\b)/i;
function extractBubbleStyle(raw){
  const src=String(raw==null?'':raw).slice(0,20000);
  if(!/<\s*(?:!doctype|html|head|style|body)\b/i.test(src))return src;
  const blocks=[],re=/<\s*style\b[^>]*>([\s\S]*?)<\s*\/\s*style\s*>/gi;let m;
  while((m=re.exec(src)))blocks.push(m[1]);
  return blocks.join('\n');
}
/* 选择器按逗号拆分时必须避开 :has(a,b) / :is(a,b) / 属性选择器里的逗号，
   否则一整条规则会被拆成两段无效 CSS（画廊的「蝴蝶结」等样式就用了 :has 多选择器）。 */
function splitBubbleSelectors(pre){
  const out=[];let cur='',paren=0,bracket=0,quote='';
  for(let i=0;i<pre.length;i++){
    const ch=pre[i];
    if(quote){cur+=ch;if(ch==='\\')cur+=pre[++i]||'';else if(ch===quote)quote='';continue;}
    if(ch==='"'||ch==="'"){quote=ch;cur+=ch;continue;}
    if(ch==='('){paren++;cur+=ch;continue;}
    if(ch===')'){paren=Math.max(0,paren-1);cur+=ch;continue;}
    if(ch==='['){bracket++;cur+=ch;continue;}
    if(ch===']'){bracket=Math.max(0,bracket-1);cur+=ch;continue;}
    if(ch===','&&paren===0&&bracket===0){out.push(cur.trim());cur='';continue;}
    cur+=ch;
  }
  if(cur.trim())out.push(cur.trim());
  return out;
}
/* 画廊气泡的代码使用 .message / .message-sent / .message-received 这一套类名，
   本站真实 DOM 用 .msg-bubble + .msg-out/.msg-in。这里只改「注入层」的选择器，
   用户粘贴的代码与存档依旧逐字保留；同时兼容 .message .bubble 这类后代写法。 */
function translateBubbleSelector(sel){
  let s=String(sel||'').trim();
  /* 画廊里少量写法带 html/body 前缀，剥掉后仍按气泡规则注入；纯 html/body 规则仍被跳过 */
  s=s.replace(/^(?:(?:html|body)\s+)+/i,'');
  const pairs=[
    [/\.message\.message-sent\s+\.bubble\b/g,'.msg-out .msg-bubble'],
    [/\.message\.message-received\s+\.bubble\b/g,'.msg-in .msg-bubble'],
    [/\.message:not\(\.mine\)\s+\.bubble\b/g,'.msg-in .msg-bubble'],
    [/\.message\.mine\s+\.bubble\b/g,'.msg-out .msg-bubble'],
    [/\.message\.user\s+\.bubble\b/g,'.msg-out .msg-bubble'],
    [/\.message\.char\s+\.bubble\b/g,'.msg-in .msg-bubble'],
    [/\.msg-row\.sent\s+\.bubble-msg\b/g,'.msg-out .msg-bubble'],
    [/\.msg-row\.received\s+\.bubble-msg\b/g,'.msg-in .msg-bubble'],
    [/\.incoming\s+\.bubble\b/g,'.msg-in .msg-bubble'],
    [/\.outgoing\s+\.bubble\b/g,'.msg-out .msg-bubble'],
    [/\.message\s+\[class\*=["']quote["']\]/g,'.msg-body > .quote'],
    [/\.message\s+\.bubble\b/g,'.msg-bubble'],
    [/\.message\s+\.meta\b/g,'.msg-body > .meta'],
    [/\.message\s+\.nickname\b/g,'.msg-name']
  ];
  pairs.forEach(p=>{s=s.replace(p[0],p[1]);});
  return s;
}
/* v189：用户气泡代码里的 @keyframes / @font-face 是全局规则，会覆盖站点动画与外部字体。
   注入前给关键帧名与字体名加统一前缀，并同步改写 animation / font-family 中的引用；
   用户粘贴的源码与存档仍逐字保留，只在注入层做隔离。 */
function scopeBubbleGlobals(css){
  const src=String(css||''),prefix='fybub-',names=new Set();let m;
  const kfRe=/@(?:-\w+-)?keyframes\s+(['"]?)([\w-]+)\1/g;
  while((m=kfRe.exec(src)))names.add(m[2]);
  const ffRe=/@(?:-\w+-)?font-face\s*\{([\s\S]*?)\}/g;
  while((m=ffRe.exec(src))){
    const f=/font-family\s*:\s*(['"]?)([^;}"']+)\1/i.exec(m[1]);
    if(f)f[2].split(',').forEach(x=>{const n=x.trim().replace(/^['"]|['"]$/g,'');if(n&&!names.has(n))names.add(n);});
  }
  if(!names.size)return src;
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  let out=src;
  names.forEach(n=>{
    const e=esc(n),pre=prefix+n;
    out=out.replace(new RegExp('(@(?:-\\w+-)?keyframes\\s+)(["\']?)'+e+'\\2','g'),(a,p,q)=>p+q+pre+q);
    out=out.replace(new RegExp('(font-family\\s*:\\s*)([^;}]+)','gi'),(a,p,v)=>p+v.replace(new RegExp('(^|[^\\w-])'+e+'([^\\w-]|$)','g'),(x,b,c)=>b+pre+c));
    out=out.replace(new RegExp('(animation(?:-name)?\\s*:\\s*)([^;}]+)','gi'),(a,p,v)=>p+v.replace(new RegExp('(^|[^\\w-])'+e+'([^\\w-]|$)','g'),(x,b,c)=>b+pre+c));
  });
  return out;
}
function compileBubbleCSS(raw,scope){
  const root=String(scope||'.chat-canvas').trim();
  /* 规则拆分要跳过注释、字符串与括号里的大括号，否则 data:image/svg+xml 里的
     { } 或 content:"}" 会把整段样式截断（画廊里带 SVG 背景的气泡非常多）。 */
  const splitRules=css=>{
    const rules=[];let i=0,n=css.length,preStart=0,comment=false,quote='',paren=0;
    while(i<n){
      const ch=css[i];
      if(comment){if(ch==='*'&&css[i+1]==='/'){comment=false;i+=2;}else i++;continue;}
      if(quote){if(ch==='\\')i+=2;else{if(ch===quote)quote='';i++;}continue;}
      if(ch==='/'&&css[i+1]==='*'){comment=true;i+=2;continue;}
      if(ch==='('){paren++;i++;continue;}
      if(ch===')'){paren=Math.max(0,paren-1);i++;continue;}
      if(ch==='"'||ch==="'"){quote=ch;i++;continue;}
      if(ch==='{'&&paren===0){
        const pre=css.slice(preStart,i).trim();
        let depth=1,j=i+1;comment=false;quote='';paren=0;
        while(j<n&&depth){
          const c=css[j];
          if(comment){if(c==='*'&&css[j+1]==='/'){comment=false;j+=2;}else j++;continue;}
          if(quote){if(c==='\\')j+=2;else{if(c===quote)quote='';j++;}continue;}
          if(c==='/'&&css[j+1]==='*'){comment=true;j+=2;continue;}
          if(c==='('){paren++;j++;continue;}
          if(c===')'){paren=Math.max(0,paren-1);j++;continue;}
          if(c==='"'||c==="'"){quote=c;j++;continue;}
          if(c==='{'&&paren===0)depth++;
          else if(c==='}'&&paren===0)depth--;
          j++;
        }
        rules.push({pre:pre,body:css.slice(i+1,j-1)});
        i=j;preStart=i;continue;
      }
      i++;
    }
    return rules;
  };
  const compile=css=>{
    let out='';
    for(const r of splitRules(css)){
      /* 只清掉选择器里的注释，声明块（含注释）保持原样，用户代码观感不变 */
      const pre=r.pre.replace(/\/\*[\s\S]*?\*\//g,'').trim();
      if(!pre||/^@(?:import|charset|namespace|page)\b/i.test(pre))continue;
      /* 条件规则递归处理；关键帧与字体声明保持原样（本身不影响页面布局） */
      if(/^@(?:media|supports|layer)\b/i.test(pre)){
        const inner=compile(r.body);if(inner)out+=pre+'{'+inner+'}';continue;
      }
      if(/^@(?:-\w+-)?(?:keyframes|font-face)\b/i.test(pre)){out+=pre+'{'+r.body+'}';continue;}
      if(pre.charAt(0)==='@')continue;
      const sels=splitBubbleSelectors(pre).map(s=>{
        const translated=translateBubbleSelector(s);
        if(!translated)return null;
        if(/^:root\b/i.test(s))return root;                 /* 变量挂到作用域根，气泡内可用 */
        if(BUBBLE_PAGE_SELECTOR.test(s)&&translated===s)return null; /* 整页规则不注入 */
        return root+' '+translated;                            /* 气泡规则只加前缀 */
      }).filter(Boolean);
      if(sels.length)out+=sels.join(',')+'{'+r.body+'}';
    }
    return out;
  };
  const compiled=compile(scopeBubbleGlobals(extractBubbleStyle(raw))).slice(0,30000);
  /* 拍一拍是独立系统提示，不是聊天气泡：用户气泡代码可能给 .message/.bubble-wrap
     设置左右浮动、宽度或 margin，这里在注入层末尾把它锁定为整行居中，代码本身不改。 */
  const pokeGuard=[
    root+' .msg.poke, '+root+' .msg.poke.msg.poke{width:100%!important;max-width:100%!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;margin:0 auto!important;float:none!important}',
    root+' .msg.poke>.bubble-wrap, '+root+' .msg.poke .bubble-wrap.poke-wrap{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;width:100%!important;max-width:100%!important;margin:0 auto!important;float:none!important}',
    root+' .msg.poke .poke-body{display:inline-flex!important;width:max-content!important;max-width:100%!important;flex:0 0 auto!important;align-self:center!important;margin:0 auto!important;text-align:center!important}',
    root+' .msg.poke .meta{display:flex!important;width:100%!important;justify-content:center!important;margin:0 auto!important}'
  ].join('\n');
  /* 已读文案与消息时间戳：浅色纯黑、深色纯白。用户气泡代码逐字保留，
     这里只在注入层末尾追加保护规则，防止 .message .meta / .ts / .read 的自定义颜色覆盖。 */
  const metaSel=[
    root+' .msg .meta',root+' .msg-body .meta',
    root+' .msg .meta .ts',root+' .msg-body .meta .ts',
    root+' .msg .avatar-col .ts',
    root+' .msg .meta .read',root+' .msg-body .meta .read',
    root+' .msg .meta .read.tick',root+' .msg-body .meta .read.tick',
    root+' .msg .meta .read.tick.done',root+' .msg-body .meta .read.tick.done'
  ].join(',');
  const metaColorGuard=metaSel+'{color:#000!important}\n'+
    metaSel.split(',').map(s=>':root[data-theme="dark"] '+s).join(',')+'{color:#fff!important}';
  return compiled+'\n'+pokeGuard+'\n'+metaColorGuard;
}
const fmtTime = ts=>{const d=new Date(ts);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
const stamp = ()=>{const d=new Date();return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0');};
function getPath(o,p){return p.split('.').reduce((a,k)=>a==null?undefined:a[k],o);}
function setPath(o,p,v){const k=p.split('.');let a=o;for(let i=0;i<k.length-1;i++)a=a[k[i]];a[k[k.length-1]]=v;}
const STICKER_GROUP='表情包',EMOJI_GROUP='emoji',POKE_GROUP='拍一拍文案',POKE_RATE=8,STICKER_REPLY_RATE=20;
const BURST_WINDOW_MS=8000;    /* v171：连发判定窗口 8 秒；上一轮回复全部落地后才启动下一轮；新增灵感拾取开关 */
const BURST_REPLY_RATE=15;     /* 连发判定：8 秒窗口内多条消息时，每条按 15% 概率判定是否命中；全部未命中时兜底至少回一条 */
const JOIN_MODE_OFF='off',JOIN_MODE_1_3='1-3',JOIN_MODE_2_4='2-4';
/* v173：整体配色。四阶色值取自参考图（由深到浅），仅作用于浅色主题；暗黑模式保持原样。
   colors: [主色/强调, 中色, 浅色, 最浅底色] */
const PALETTES=[
  {id:'graypink', name:'莫兰迪灰粉', colors:['#B88B8B','#D1B3B3','#E4C8CA','#F3E8E8']},
  {id:'beangreen',name:'莫兰迪豆绿', colors:['#7D9487','#9FB3A8','#BFC9C4','#E3EBE9']},
  {id:'clay',     name:'莫兰迪陶土', colors:['#A68473','#BC9E8F','#D2B8AA','#F0E8E3']},
  {id:'grayorange',name:'莫兰迪灰橘',colors:['#B98C74','#CDA793','#E0C2B2','#F2E8E2']},
  {id:'graypurple',name:'莫兰迪灰紫',colors:['#8E7F99','#A99BB3','#C3B8CC','#ECE9EF']},
  {id:'mistblue', name:'莫兰迪雾蓝青',colors:['#6B8C8C','#8EABAB','#B1C5C5','#E4EAEA']},
  {id:'grayblue', name:'莫兰迪灰蓝', colors:['#748699','#97A6B5','#B9C2CC','#E6E9ED']},
  {id:'nudecoffee',name:'莫兰迪裸咖',colors:['#947E70','#AD998D','#C7B4AA','#EBE4E0']}
];
const DEFAULT_PALETTE='default';
function paletteById(id){return PALETTES.find(p=>p.id===id)||null;}
function paletteRGBA(hex,a){
  const h=String(hex||'').replace('#','');
  if(!/^[0-9a-fA-F]{6}$/.test(h))return 'rgba(0,0,0,0)';
  return 'rgba('+parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)+','+a+')';
}
/* v174：把主色按系数压暗成实色，避免半透明灰字叠上半透明提示后看不清 */
function paletteDarken(hex,f){
  const h=String(hex||'').replace('#','');
  if(!/^[0-9a-fA-F]{6}$/.test(h))return '#1b1b1b';
  const ch=i=>Math.max(0,Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*f))).toString(16).padStart(2,'0');
  return '#'+ch(0)+ch(2)+ch(4);
}
const DEFAULT_WORDS=['嗯','好','哈哈','知道了','稍等','可以','好的','收到','是的','不是','谢谢','对不起','没关系','在吗','来了','马上','明白了','辛苦了','不错','加油'];
/* 拼字默认词库：用户可自行添加、修改、删除，数量不限。
   词库实际数据保存在 state.spellWords，此处仅为首次初始化与数据迁移的默认值。 */
const DEFAULT_SPELL_WORDS=Array.from(new Set(('我喜欢你,我爱你,在努力,正在适应,系统在抢话,没有不理你,别讨厌我,感觉还可以,感觉不太行,正在忙,我在,不在,别担心,在尽力,宝宝,宝贝老婆,今天吃饭了吗,今天喝水了吗,真棒乖乖,奖励你亲亲,怎么还不陪我,想和你贴贴,宝宝很聪明,感觉很满意,在等你消息,我想想怎么回答,很可爱,很喜欢').split(',')));
/* 默认词库迁移（一次性）：v24 95 词 → v26 103 词 → v32 删内置二字词 → v33 增删指定自带词；迁移后打标记，之后词库完全由用户编辑 */
const SPELL_LIB_VERSION=7;
const SPELL_LIB_DELETE='你们,他们,清楚,事情,加入,电话,认识,记得,信息,办法,地方,生活,手机,朋友,时间,聊天'.split(',');
const SPELL_LIB_ADD='哥哥,老公,想要,知道,你要做什么,你想做什么,你是怎么想的,你不开心了吗,别难过了,我喜欢你,我爱你,在努力,连接,正在适应,系统在抢话,没有不理你,别讨厌我,感觉还可以,感觉不太行,我在,不在,正在忙,准备休息'.split(',');
/* v3 一次性删除：原 103 词默认库里的全部 87 个内置二字词语。仅按固定名单清理，用户自行添加的二字词不受影响 */
const SPELL_LIB_TWO_CHAR='宝宝,真棒,真乖,想你,爱你,感动,贴贴,正在,努力,我们,这样,如果,那样,虽然,因为,然后,什么,所以,现在,怎么,但是,以前,以后,晚上,一直,可能,今天,已经,明天,一些,一定,昨天,一下,一般,还是,早上,一点,可以,或者,么么,喜欢,讨厌,生气,开心,难过,吃醋,撒娇,哄我,陪我,等我,小心,吃饭,睡觉,起床,家人,聪明,等等,东西,工作,天气,满意,认真,稍等,感觉,告诉,时候,学习,消息,好吃,好吧,回答,休息,高兴,漂亮,加油,好的,问题,可爱,马上,收到,哥哥,老公,想要,知道,连接,我在,不在'.split(',');
/* v4 一次性增删：删掉 3 个自带短语词，补入 27 个新的自带词（含指定回归的二字词「哥哥」「宝宝」）。
   按固定名单操作，不触碰用户自行添加的同名词；添加时去重，不会覆盖用户改过的词。 */
const SPELL_LIB_DELETE_V4='你要做什么,你想做什么,你是怎么想的'.split(',');
const SPELL_LIB_ADD_V4='哥哥,你的好哥哥,宝宝,我的好宝宝,宝贝老婆,今天吃饭了吗,今天喝水了吗,真棒乖乖,奖励你亲亲,哥哥想你了,怎么还不陪我,想和你贴贴,早点睡觉,我现在很生气,我现在很难过,宝宝很聪明,天气怎么样,感觉很满意,在等你消息,我想想怎么回答,不太好回答,要注意休息,你是小猪吧,宝宝加油,问题会解决,很可爱,很喜欢'.split(',');
/* v5 一次性删除：从默认词库去掉用户指定的 12 个自带词。仅按固定名单清理，用户自行添加的同名词保留。 */
const SPELL_LIB_DELETE_V5='哥哥,你的好哥哥,你不开心了吗,别难过了,准备休息,哥哥想你了,我现在很生气,不太好回答,要注意休息,你是小猪吧,宝宝加油,问题会解决'.split(',');
/* v6 一次性删除：再去掉用户指定的 4 个自带词。仅按固定名单清理，用户自行添加的同名词保留。 */
const SPELL_LIB_DELETE_V6='早点睡觉,我现在很难过,天气怎么样,我的好宝宝'.split(',');
/* v7 一次性补入：加入用户指定的 4 个自带词（我在/不在/别担心/在尽力）。放在全部旧迁移之后执行，
   避免「我在/不在」被 v3 的二字词删除名单清掉；已有同名词不重复补入。 */
const SPELL_LIB_ADD_V7='我在,不在,别担心,在尽力'.split(',');
const EMOJI_TEXTS=Array.from(new Set([
  /* 表情与情绪 */
  '😀','😃','😄','😁','😆','😅','😂','🤣','😊','🙂','🙃','😉','😍','🥰','😘','😗','😙','😚','🤗','🤩','😬','🤪','😜','😝','🤭','😌','😇','🥺','😔','😢','😭','😤','😠','😡','🤬','🤯','😳','🥵','🥶','😱','😨','😰','😥','😓','🤔','🤨','😐','😑','😶','😏','😒','🙄','🤐','🤥','😪','😴','🤤','😷','🤒','🤕','🤧','🥴','😵','🤠','🥳','😎','🤓','🧐','😕','🙁','😖','😞','😟','😩','😫','🥱','😮','😯','😲',
]));
/* 已移除的 emoji；normalize 时据此清理老数据中的对应字卡（v97 起含心形整组，v98 起含 🤢 🤮） */
const LEGACY_EMOJI_TEXTS='👋 🤚 🖐 ✋ 🖖 👌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 🙌 👏 🙏 💪 🤝 👀 💋 👄 👅 👦 👧 👨 👩 🧑 👴 👵 👶 🧒 👮 👷 🎅 🤶 🧙 🧛 🧟 🧞 🧝 👼 😈 👿 💀 👻 🤖 🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🦆 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🐛 🐜 🕷 🐢 🐙 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐆 🦓 🦌 🦕 🐍 🦖 🐚 🌱 🌿 🍀 🌵 🌴 🌳 🌲 🌸 🌺 🌻 🌼 🌷 🍁 🍂 🍃 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥕 🌽 🌶 🥒 🍄 🥔 🍞 🧀 🥚 🍳 🥞 🧇 🥐 🥯 🍕 🍔 🍟 🌭 🥪 🥗 🍝 🍜 🍲 🍛 🍣 🍱 🍤 🍙 🍚 ☕ 🍵 🧃 🥤 🍺 🍷 🍻 🥂 🍾 🍦 🍪 🍫 🍬 🍭 🍰 🎂 🍮 🍯 🍿 🧂 ⚽ 🏀 🏈 ⚾ 🎾 🏐 🏓 🏸 🏒 🏑 🏉 🎱 🎯 🎮 🎲 🎨 🎭 🎤 🎧 🎼 🎵 🎶 🎬 🎥 📷 📸 📹 🏆 🥇 🥈 🥉 🏅 🎖 🏊 🏄 🚴 🏃 🚶 🧘 🏋 🚣 🏇 ⛷ 🏂 🪂 🤺 🥋 🥊 🎣 🧗 🚵 🏌 ⛳ 🚗 🚕 🚌 🏎 🚑 🚒 🚓 🚔 🚨 🚲 🛵 🏍 🚂 🚆 🚇 🚊 ✈️ 🛫 🛬 🚀 🛸 🚁 ⛵ 🚤 🛶 🚢 ⚓ 🚉 🗺 🧭 🏔 ⛰ 🌋 🏖 🏝 🏜 🏙 🌆 🌃 🌌 🌍 🌎 🌏 🗽 🗼 🏰 🏯 🛕 ⛪ 🕌 🏠 🏡 🏢 🏥 🏫 🏦 🏛 ⛺ 🏕 💡 🔦 🕯 📱 💻 ⌨ 🖥 🖨 📺 📻 🎙 ⏰ ⏳ ⌛ ⌚ 📅 📆 🗓 📌 📍 📎 ✂️ 📏 📐 📝 ✏️ 🖊 🖌 📚 📖 📜 📃 📄 📋 📁 📂 🗂 🗄 🔒 🔓 🔑 🔐 🔏 📔 📕 📗 📘 📙 📓 📒 🧾 💰 💴 💵 💶 💳 💸 💎 🏧 📈 📉 💹 ⚖️ 🔧 🔨 ⚙️ 🛠 🔩 🔗 ⛓ 🧲 🔬 🔭 🧪 🧬 🔮 🪄 🎩 👑 💍 💐 🎁 🎈 🎊 🏷 🎫 🎟 🧧 🧨 🧯 🧹 🧺 🧻 🧼 🧽 🚮 ♻️ ⚠️ 🚫 ⛔ ✅ ❌ ❗ ❓ 💯 ‼️ ⁉️ 🔅 🔆 ♨️ 💧 🔥 🌊 ❄️ 🌤 ⛅ 🌥 ☁️ 🌧 ⛈ 🌩 🌨 🌀 🌪 🌫 🌬 ☂️ ☃️ ⛄ ⚡ 🔋 🔌 ✨ ⭐ 🌠 ☄️ 🌈 🌙 🌛 🌜 ☀️ ♠️ ♦️ ♣️ 🃏 🎴 🀄 ✳️ ✴️ ❇️ 🔱 ⚜️ 🕊 🏳 🏴 🇨🇳 🇺🇸 🇯🇵 🇰🇷 🇬🇧 🇫🇷 🇩🇪 🇮🇹 🇪🇸 🇨🇦 🇦🇺 🇧🇷 🇮🇳 🇷🇺 ❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 💕 💞 💓 💗 💖 💘 💝 💟 ❣️ ♥️ 🤢 🤮'.split(' ');
/* 情绪反应面板固定这 8 个，与字卡库/灵感拾取中用户新增的 emoji 完全无关 */
const REACTION_EMOJIS=Object.freeze(['😆','😭','🥰','😎','😋','❤️','💢','👍']);
/* 日历小记：心情贴纸固定 8 个 emoji（不可增改），心情状态默认 12 种（用户可自行添加，添加后系统共用） */
const DIARY_MOOD_EMOJIS=Object.freeze(['😊','🥰','😎','🤔','😢','😠','😴','🥳']);
const DEFAULT_DIARY_STATUSES=Object.freeze(['开心','心动','平静','想念','疲惫','委屈','惊喜','感动','安心','期待','难过','满足']);
/* 用户侧每日固定最多可更换 5 次（1-5 次由用户自己决定用几次，用完即止不补足）；
   系统侧每天随机写 1-5 条（完全随机，不强制写满 5 条、没满也不补），两侧展示容量统一为 5 */
const DIARY_CHANGE_MIN=1,DIARY_CHANGE_MAX=5;
/* 系统写小记的最小间隔：距上一条系统记录不足 3 小时不再写入，跨天同样生效 */
const DIARY_MIN_GAP_MIN=180,DIARY_MIN_GAP_MS=DIARY_MIN_GAP_MIN*60*1000;
/* 信件：系统回信延迟 12-24 小时，纯随机无权重；每封回信从「字卡库/灵感拾取/拼字卡」三源中以等概率逐条抽取 10-20 条，纯文字无图片。
   letterUnread 统计未读的系统回信数（用户信不计），打开该信往来页时清零；底栏与单封仅用小圆点提示，不计数。 */
const LETTER_REPLY_MIN_MS=12*60*60*1000,LETTER_REPLY_MAX_MS=24*60*60*1000;
/* v183：系统主动寄信周期 3 天；每个周期内随机一个时刻寄一封，查看来信后隔 3 天开启下一周期 */
const LETTER_PROACTIVE_CYCLE_MS=3*24*60*60*1000;
const LETTER_REPLY_MIN_COUNT=10,LETTER_REPLY_MAX_COUNT=20;
const LETTER_TEXT_MAX=12000,LETTER_IMG_MAX=1200;
/* v216：信件改为线程模型——一封信 = 一条 thread，内部 turns 按时间保存每一次往来；
   列表只遍历线程，回复只追加 turn，不再作为独立顶层记录出现在写信/收信列表。 */
const LETTER_THREAD_VERSION=2,LETTER_FOLD_LIMIT=100,MAX_LETTER_TURNS=80;
const DIARY_SELF_LIMIT=DIARY_CHANGE_MAX;
/* v189：聊天消息/信件/字卡的总量上限，避免长期使用逼近 localStorage 配额（保留最新记录） */
const MAX_MESSAGES_PER_CONV=5000,MAX_LETTERS=3000,MAX_CARDS=5000;
/* v194：聊天消息分页——首次只渲染最近 CHAT_PAGE_SIZE 条，上滑到顶再增量加载更早的消息。
   根治进入对话时一次性重建数千条消息 DOM、触发强制同步布局造成的卡顿。
   每个会话各自记住已展开的条数（ui.chatVisible），切回时保留阅读进度。 */
const CHAT_PAGE_SIZE=100;
/* 已读不回：概率固定 15%，不可由用户调整 */
const IGNORE_RATE=15;
const POKE_TEXTS=['拍了拍对方的肩膀','亲了亲对方的脸','拍了拍对方的小脑袋','戳了戳对方的脸','拍了拍对方的背','给对方比了个心','拍了拍对方的头像','轻轻拍了拍对方','揉了揉对方的头发','捏了捏对方的脸','拍了拍对方的胳膊','戳了戳对方的小脑袋','给对方送了一个拥抱','拍了拍对方说加油'];
const isSpecialGroup=n=>n===STICKER_GROUP||n===EMOJI_GROUP||n===POKE_GROUP;
/* v109：联系人的专属字卡分组以「专属·」开头，owner 字段指向联系人 convId；公用字卡 owner 为空。 */
const CONTACT_GROUP_PREFIX='专属·';
const isContactGroup=n=>String(n||'').indexOf(CONTACT_GROUP_PREFIX)===0;
const contactGroupName=conv=>CONTACT_GROUP_PREFIX+String((conv&&conv.name)||'对方');
/* 字卡库顶层 4 大模块：文字类字卡 / 表情包 / emoji / 拍一拍文案。
   v110：联系人专属字卡已从此处移出，改由聊天页「…」进入独立页面。 */
const TEXT_MODULE='文字类字卡';
const CARD_MODULES=[TEXT_MODULE,STICKER_GROUP,EMOJI_GROUP,POKE_GROUP];
function allCardModules(){return CARD_MODULES.slice();}
const isCardModule=n=>CARD_MODULES.indexOf(n)>=0||isContactGroup(n);
const MAX_REACTIONS=1;
/* emoji 反馈：用户每条消息独立 10% 概率被反馈；命中则该条消息在 10 秒~3 分钟后获得一个随机 emoji */
const REACTION_RATE=10;
const REACTION_DELAY_MIN_MS=10*1000;
const REACTION_DELAY_MAX_MS=3*60*1000;
function normalizeReactions(m){
  const raw=Array.isArray(m&&m.reactions)?m.reactions:(m&&m.reaction?[m.reaction]:[]);
  const out=[];
  raw.forEach(r=>{
    if(!r||!r.emoji||out.length>=MAX_REACTIONS)return;
    const emoji=String(r.emoji);
    if(out.some(x=>x.emoji===emoji))return;
    out.push({emoji:emoji,by:r.by==='self'?'self':'system',ts:Number(r.ts)||Date.now()});
  });
  return out;
}
function reactionList(m){return normalizeReactions(m);}
function hasSystemReaction(m){return reactionList(m).some(r=>r.by==='system');}
function addReaction(msg,emoji,by){
  if(!msg||!emoji)return false;
  const list=normalizeReactions(msg);
  if(list.length>=MAX_REACTIONS||list.some(r=>r.emoji===emoji))return false;
  list.push({emoji:String(emoji),by:by==='self'?'self':'system',ts:Date.now()});
  msg.reactions=list;
  msg.reaction=list[0];
  return true;
}
function findMessageById(id){
  const conv=(state.conversations||[]).find(c=>convMessages(c).some(m=>m.id===id));
  return conv?{conv:conv,msg:convMessages(conv).find(m=>m.id===id)}:null;
}

/* ----------------------------------------------------------------- icons */
const ICONS={
 back:'<path d="M15 18l-6-6 6-6"/>',
 more:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 check:'<path d="M4 12l5 5L20 6"/>',
 'check-double':'<path d="M2 12l4 4 8-9M11 15l2 2 8-9"/>',
 chat:'<path d="M20 15a3 3 0 0 1-3 3H8l-5 3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3z"/><path d="M8 9h8M8 13h5"/>',
 cards:'<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 sliders:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
 users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1"/><path d="M16 5.5a3 3 0 0 1 0 5.5M18 15a5 5 0 0 1 3 5"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 0-4H12a2 2 0 0 1 0-4h3a4 4 0 0 0 4-4 6 6 0 0 0-7-6z"/><circle cx="7.5" cy="11" r=".8" fill="currentColor" stroke="none"/>',
 db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
 send:'<path d="M4 12l16-8-6 16-3-6-7-2z"/><path d="M11 14l9-10"/>',
 speak:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
 edit:'<path d="M4 20h4l11-11-4-4L4 16zM14 6l4 4"/>',
 block:'<circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/>',
 lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 move:'<path d="M4 12h15M15 8l4 4-4 4M4 5h6"/>',
 download:'<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>',
 upload:'<path d="M12 17V5M7 9l5-5 5 5M4 20h16"/>',
 reset:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>',
 play:'<path d="M8 5l11 7-11 7z"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="M4 17l5-5 4 4 3-3 4 4"/>',
 sticker:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/>',
 chevron:'<path d="M9 6l6 6-6 6"/>',
 'chevron-down':'<path d="M6 9l6 6 6-6"/>',
 'chevron-up':'<path d="M6 15l6-6 6 6"/>',
 archive:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/>',
 quote:'<path d="M9 7H5v5h4v5H5M19 7h-4v5h4v5h-4"/>',
 sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18 16l.7 2L21 19l-2.3.7L18 22l-.7-2.3L15 19l2.3-1z"/>',
 shuffle:'<path d="M4 7h3c5 0 5 10 10 10h3M17 14l3 3-3 3M4 17h3c2 0 3-1.5 4-3M17 4l3 3-3 3"/>',
 bell:'<path d="M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 20h4"/>',
 volume:'<path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
 sort:'<path d="M7 4v16M4 17l3 3 3-3M15 20V4M12 7l3-3 3 3"/>',
 folder:'<path d="M3 6h6l2 2h10v11H3z"/>',
 filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
 layers:'<rect x="4" y="4" width="11" height="11" rx="2"/><path d="M9 20h9a2 2 0 0 0 2-2V9"/>',
 minute:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 second:'<circle cx="12" cy="13" r="8"/><path d="M12 13V9M9 2h6M12 2v3"/>',
 at:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.2 2.2h4.8c.1-.9.6-1.7 1.2-2.2A6 6 0 0 0 12 3z"/>',
 phone:'<path d="M6.6 3h3l1.5 4-2 1.4a12 12 0 0 0 5.5 5.5l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3z"/>',
 'phone-off':'<path d="M6.6 3h3l1.5 4-2 1.4a12 12 0 0 0 5.5 5.5l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2 17 17 0 0 1-12.2-12.2A2 2 0 0 1 6.6 3z"/><path d="M3 3l18 18"/>',
 video:'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-4v12l-6-4z"/>',
 'video-off':'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-4v12l-6-4zM3 3l18 18"/>',
 minimize:'<path d="M5 14h6v6M19 10h-6V4"/>',
 expand:'<path d="M11 5v6H5M13 19v-6h6"/>',
 'mini-vertical':'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M9 7h6"/>',
 'mini-wide':'<rect x="2" y="7" width="20" height="10" rx="4"/><path d="M7 12h10"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h6"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
};
function ic(n,s=20){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[n]||'')+'</svg>';}

/* ---------------------------------------------------------------- calendar */
/* 日期键：统一使用本地时区的 YYYY-MM-DD，避免 UTC 造成跨日错位 */
function dateKey(y,m,d){return y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');}
function todayKey(){const d=new Date();return dateKey(d.getFullYear(),d.getMonth()+1,d.getDate());}
function parseKey(k){const p=String(k||'').split('-');return{y:Number(p[0])||0,m:Number(p[1])||0,d:Number(p[2])||0};}
const LUNAR_INFO=[
  0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,
  0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x1d255,0x0b540,0x0d6a0,0x0ada2,0x095b0,0x14977,
  0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,
  0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,
  0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,
  0x06ca0,0x0b550,0x15355,0x04da0,0x0a5d0,0x14573,0x052d0,0x0a9a8,0x0e950,0x06aa0,
  0x0aea6,0x0ab50,0x04b60,0x0aae4,0x0a570,0x05260,0x0f263,0x0d950,0x05b57,0x056a0,
  0x096d0,0x04dd5,0x04ad0,0x0a4d0,0x0d4d4,0x0d250,0x0d558,0x0b540,0x0b5a0,0x195a6,
  0x095b0,0x049b0,0x0a974,0x0a4b0,0x0b27a,0x06a50,0x06d40,0x0af46,0x0ab60,0x09570,
  0x04af5,0x04970,0x064b0,0x074a3,0x0ea50,0x06b58,0x055c0,0x0ab60,0x096d5,0x092e0,
  0x0c960,0x0d954,0x0d4a0,0x0da50,0x07552,0x056a0,0x0abb7,0x025d0,0x092d0,0x0cab5,
  0x0a950,0x0b4a0,0x0baa4,0x0ad50,0x055d9,0x04ba0,0x0a5b0,0x15176,0x052b0,0x0a930,
  0x07954,0x06aa0,0x0ad50,0x05b52,0x04b60,0x0a6e6,0x0a4e0,0x0d260,0x0ea65,0x0d530,
  0x05aa0,0x076a3,0x096d0,0x04afb,0x04ad0,0x0a4d0,0x1d0b6,0x0d250,0x0d520,0x0dd45,
  0x0b5a0,0x056d0,0x055b2,0x049b0,0x0a577,0x0a4b0,0x0aa50,0x1b255,0x06d20,0x0ada0,
  0x14b63,0x09370,0x049f8,0x04970,0x064b0,0x168a6,0x0ea50,0x06b20,0x1a6c4,0x0aae0,
  0x0a2e0,0x0d2e3,0x0c960,0x0d557,0x0d4a0,0x0da50,0x05d55,0x056a0,0x0a6d0,0x055d4,
  0x052d0,0x0a9b8,0x0a950,0x0b4a0,0x0b6a6,0x0ad50,0x055a0,0x0aba4,0x0a5b0,0x052b0,
  0x0b273,0x06930,0x07337,0x06aa0,0x0ad50,0x14b55,0x04b60,0x0a570,0x054e4,0x0d160,
  0x0e968,0x0d520,0x0daa0,0x16aa6,0x056d0,0x04ae0,0x0a9d4,0x0a2d0,0x0d150,0x0f252,
  0x0d520
];
const LUNAR_MONTHS=['正','二','三','四','五','六','七','八','九','十','冬','腊'];
const LUNAR_DAYS=['初一','初二','初三','初四','初五','初六','初七','初八','初九','初十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十','廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十'];
function lunarLeapMonth(y){return LUNAR_INFO[y-1900]&0xf;}
function lunarLeapDays(y){return (LUNAR_INFO[y-1900]&0x10000)?30:29;}
function lunarMonthDays(y,m){return (LUNAR_INFO[y-1900]&(0x10000>>m))?30:29;}
/* 该农历年的月份序列：正常月 1-12，遇到闰月在其后插入一个同号的闰月，天数各自独立 */
function lunarMonths(y){
  const list=[],leap=lunarLeapMonth(y);
  for(let i=1;i<=12;i++){
    list.push({m:i,leap:false,days:lunarMonthDays(y,i)});
    if(leap===i)list.push({m:i,leap:true,days:lunarLeapDays(y)});
  }
  return list;
}
function lunarDate(y,m,d){
  if(y<1900||y>2100)return null;
  let offset=Math.floor((Date.UTC(y,m-1,d)-Date.UTC(1900,0,31))/86400000);
  let ly=1900;
  for(;ly<=2100&&offset>0;ly++){
    const months=lunarMonths(ly),yearDays=months.reduce((s,x)=>s+x.days,0);
    if(offset<yearDays)break;offset-=yearDays;
  }
  if(ly>2100)return null;
  const months=lunarMonths(ly);let cur=null;
  for(let i=0;i<months.length;i++){if(offset<months[i].days){cur=months[i];break;}offset-=months[i].days;}
  if(!cur)return null;
  const ld=offset+1;
  return{y:ly,m:cur.m,d:ld,leap:cur.leap,text:(cur.leap?'闰':'')+LUNAR_MONTHS[cur.m-1]+'月'+LUNAR_DAYS[ld-1]};
}
const SOLAR_FESTIVALS={'1-1':'元旦','2-14':'情人节','3-8':'妇女节','3-12':'植树节','4-1':'愚人节','5-1':'劳动节','5-4':'青年节','6-1':'儿童节','7-1':'建党节','8-1':'建军节','9-10':'教师节','10-1':'国庆','12-25':'圣诞'};
const LUNAR_FESTIVALS={'1-1':'春节','1-15':'元宵','2-2':'龙头节','5-5':'端午','7-7':'七夕','7-15':'中元','8-15':'中秋','9-9':'重阳','12-8':'腊八','12-23':'小年'};
function dayLabel(y,m,d){
  const solar=SOLAR_FESTIVALS[m+'-'+d];if(solar)return solar;
  const l=lunarDate(y,m,d);if(!l)return '';
  const lf=LUNAR_FESTIVALS[l.m+'-'+l.d];if(lf&&!l.leap)return lf;
  if(l.d===1)return LUNAR_MONTHS[l.m-1]+'月';
  return LUNAR_DAYS[l.d-1];
}
/* 月历网格：周一为起始（中国习惯），6 行 7 列；返回每个格子的日期信息与日期键 */
function monthCells(y,m){
  const first=new Date(y,m-1,1),start=(first.getDay()+6)%7,days=new Date(y,m,0).getDate();
  const cells=[];
  for(let i=0;i<42;i++){
    const day=i-start+1,inMonth=day>=1&&day<=days;
    cells.push({day:inMonth?day:null,key:inMonth?dateKey(y,m,day):''});
  }
  return cells;
}
/* 每日心情可更换次数：1-5 纯随机；生成后写入当日记录，之后固定不再变 */
function diaryQuota(){return DIARY_CHANGE_MIN+Math.floor(Math.random()*(DIARY_CHANGE_MAX-DIARY_CHANGE_MIN+1));}
/* 生成当天 1-5 个写入时刻：把 24 小时等分为 quota 段，每段内纯随机取一点。
   段长足够容纳 3 小时间隔，因此任意相邻两时刻至少相隔 DIARY_MIN_GAP_MIN 分钟，
   不会再出现「11:38 / 11:39」这种紧贴的记录。 */
function makeDiarySlots(n){
  const count=Math.max(DIARY_CHANGE_MIN,Math.min(DIARY_CHANGE_MAX,Number(n)||DIARY_CHANGE_MIN));
  const step=Math.floor(1440/count),jitter=Math.max(0,step-DIARY_MIN_GAP_MIN);
  const out=[];
  for(let i=0;i<count;i++)out.push(i*step+Math.floor(Math.random()*(jitter+1)));
  return out;
}
function diarySlotsValid(slots,quota){
  if(!Array.isArray(slots)||slots.length!==quota)return false;
  const s=slots.slice().sort((a,b)=>a-b);
  return s.every((m,i)=>m>=0&&m<1440&&(i===0||m-s[i-1]>=DIARY_MIN_GAP_MIN));
}
/* 最近一条系统小记的时间戳（跨天查找），用于强制最小间隔。
   v109：传入 convId 时只统计该联系人，实现每个联系人各自独立的小记节奏。 */
function lastSystemDiaryTs(convId){
  let last=0;
  const days=(state&&state.diary)||{};
  Object.keys(days).forEach(k=>{
    const entries=(days[k]||{}).entries||[];
    entries.forEach(e=>{
      if(!e||e.who!=='other')return;
      if(convId&&e.convId!==convId)return;
      const ts=Number(e.ts)||0;if(ts>last)last=ts;
    });
  });
  return last;
}

/* --------------------------------------------------------------- defaults */
const ACCENTS=['#8c8c8c','#6b7280','#5f8f83','#7c83b8','#b08d57','#9a7b95'];
function makeMembers(){
  return [{id:uid(),name:'阿岚',avatar:null,color:'#8d8d8d'},{id:uid(),name:'小满',avatar:null,color:'#9a7b95'}];
}
function makeDefaults(){
  const now=Date.now(),members=makeMembers();
  return {
    v:3,
    groups:[{name:'默认',blocked:false},{name:STICKER_GROUP,blocked:false},{name:EMOJI_GROUP,blocked:false},{name:POKE_GROUP,blocked:false}],
    defaultGroupRemoved:false,  /* 用户在分组管理中主动删除「默认」分组后记住，后续不再自动补回 */
    defaultCardsCleared:true,  /* v134：默认字卡已清空；老存档首次加载时清掉内置默认字卡，之后不再动用户自己的卡 */
    deletedBuiltinCards:[],  /* v158：用户主动删除的内置 emoji/拍一拍文案（按文字记录），normalize 不再补回 */
    ownGroups:{},  /* v115：专属字卡的内部子分组，按联系人 convId 独立存储，与公用分组完全隔离 */
    ownDefaultRemoved:{},  /* v207：专属联系人主动删除「默认」子分组后记住，后续不再自动补回 */
    inspOwnMigrated:false,  /* v123：老存档一次性迁移标记，用于给已存在的额外联系人补上专属灵感拾取分类 */
    /* v134：默认分组里不再放任何内置字卡；emoji 与拍一拍仍为固定内容 */
    cards:EMOJI_TEXTS.map((t,i)=>({id:uid(),text:t,image:null,group:EMOJI_GROUP,createdAt:now-100-i,blocked:false}))
      .concat(POKE_TEXTS.map((t,i)=>({id:uid(),text:t,image:null,group:POKE_GROUP,createdAt:now-200-i,blocked:false}))),
    messages:[],
    inspiration:[],
    spellWords:clone(DEFAULT_SPELL_WORDS),
    spellLibVersion:SPELL_LIB_VERSION,
    pendingReplies:{},  /* v148：待落地回复按联系人 convId 分开存储，刷新/重启后各自按原定时间补发，互不占用通道 */
    replyChecks:{},  /* v164：8 秒检测窗，按联系人独立；窗内只累计消息，窗口结束时统一判定一次并锁定 */
    pendingReactions:{},
    reactionUnread:{},
    quizUnread:{},
    quizLibrary:[],  /* v180：用户自建问卷库，空库起步，无任何预置问卷；随存档持久化 */
    diary:{},
    diaryStatuses:clone(DEFAULT_DIARY_STATUSES),
    letters:[],
    lettersThreadVersion:LETTER_THREAD_VERSION,
    letterUnread:0,
    letterDrafts:{},  /* v160：信件草稿箱，按联系人 convId 独立暂存未寄出的信件 */
    letterProactive:{},  /* v183：系统主动寄信周期，按联系人独立；查看来信后 3 天开启下一轮 */
    callLogs:[],  /* v163：通话记录，仅记录已接通的通话时间与时长 */
    conversations:[
      {id:uid(),type:'single',name:'对方',avatar:null,color:'#8c8c8c',messages:[],background:null}
    ],
    config:{
      delayMin:0,delayMinUnit:'s',delayMax:4,delayMaxUnit:'s',
      quizDelayMin:2,quizDelayMinUnit:'s',quizDelayMax:6,quizDelayMaxUnit:'s',
      proactiveMin:0,
      ignoreRate:IGNORE_RATE,ignoreEnabled:false,
      quoteReply:false,quoteRate:0,
      joinSentences:false,joinMode:JOIN_MODE_OFF,  /* v162：连句三档 off/1-3/2-4；joinSentences 保留仅为兼容旧存档 */
      spellEnabled:false,spellCount:'2-3',
      inspirationEnabled:true,  /* v171：灵感拾取开关，默认开启；关闭后不再拾取、公共与专属灵感均不参与抽取 */
      notify:false,
      keepAlive:false,
      autoHangup:false,
      soundEnabled:true,notifySoundEnabled:true,
      lastProactiveAt:0,
      groupChat:false,
      members:members,
      selfName:'我',otherName:'对方',selfAvatar:null,otherAvatar:null,
      showName:false,showAvatar:true,showTimestamp:true,showRead:true,timestampDefaultV1:false,
      readMode:'text',typingText:'正在输入',
      background:null,theme:'auto',palette:DEFAULT_PALETTE,bubbleCSS:''
    }
  };
}
function normalizeMessages(list){
  if(!Array.isArray(list))return [];
  return list.filter(m=>m&&m.type!=='quiz-answer'&&(m.text||m.audio||m.image)).map(m=>{
    const reactions=normalizeReactions(m);
    const image=safeImageSrc(m.image),audio=safeMediaSrc(m.audio);
    if(!m.text&&!image&&!audio)return null;
    return {id:m.id||uid(),role:m.role==='user'?'user':'other',text:String(m.text||(audio?'语音消息':(image?'表情包':''))),ts:Number(m.ts)||Date.now(),received:m.received!==false,read:!!m.read,memberId:m.memberId||null,quote:m.quote?String(m.quote):null,quoteId:typeof m.quoteId==='string'&&m.quoteId?m.quoteId:null,type:(m.type==='poke'||m.type==='ignored'||m.type==='quiz'||m.type==='photo'||m.type==='call-end')?m.type:null,image:image,audio:audio,duration:Number(m.duration)||0,reaction:reactions[0]||null,reactions:reactions,quizId:typeof m.quizId==='string'?m.quizId:null,quiz:m.quiz&&typeof m.quiz==='object'?{title:String(m.quiz.title||''),type:m.quiz.type==='multiple'?'multiple':'single',options:Array.isArray(m.quiz.options)?m.quiz.options.map(o=>String(o)):[],status:m.quiz.status==='answered'?'answered':'waiting',answers:Array.isArray(m.quiz.answers)?m.quiz.answers.map(n=>Number(n)||0):[],at:Number(m.quiz.at)||0,answeredAt:Number(m.quiz.answeredAt)||(m.quiz.status==='answered'&&Number(m.quiz.at)>0?Number(m.quiz.at):0)}:null};
  }).filter(Boolean).sort((a,b)=>a.ts-b.ts).slice(-MAX_MESSAGES_PER_CONV);
}
function normalizeMembers(list){
  return Array.isArray(list)&&list.length?list.filter(m=>m&&m.name).map(m=>({id:m.id||uid(),name:String(m.name),avatar:safeImageSrc(m.avatar),color:safeColor(m.color)})):makeMembers();
}
function normalizeConversation(c,idx){
  const type=c&&c.type==='group'?'group':'single';
  return {
    id:(c&&c.id)||uid(),
    type:type,
    name:String((c&&c.name)||(type==='group'?'群聊':'对方')),
    avatar:safeImageSrc(c&&c.avatar),
    color:safeColor(c&&c.color,type==='group'?'#9a7b95':'#8c8c8c'),
    members:type==='group'?normalizeMembers(c.members):[],
    messages:normalizeMessages(c&&c.messages),
    unread:Math.max(0,Number(c&&c.unread)||0),
    /* v140：每位联系人/群聊独立聊天背景，安全校验后保存；默认无背景 */
    background:safeBackgroundCSS(c&&c.background)||null,
    /* v156：用户自己的昵称/头像按联系人独立保存；null 表示沿用全局默认，兼容老存档 */
    selfName:String((c&&c.selfName)||'').slice(0,24)||null,
    selfAvatar:safeImageSrc(c&&c.selfAvatar)||null,
    /* v123：用户新增的联系人带独立灵感拾取分类；默认联系人不带该标记，行为与旧版完全一致 */
    inspOwn:type==='single'&&!!(c&&c.inspOwn)
  };
}
/* v216 信件线程模型：把旧版「平铺消息数组」一次性迁移为「线程数组」。
   一条线程 = 用户寄出的一整封信或系统主动寄来的一封信 + 其内部所有 turns。
   迁移按 threadId / replyTo / toId 逐级找回父线程，孤儿记录按联系人兜底建线程，不丢信。 */
function letterTurnFromRecord(l){
  const from=l.role==='user'?'user':'system';
  const turn={id:l.id||uid(),from:from,kind:from==='user'?'letter':(l.kind==='proactive'?'proactive':'reply'),ts:Number(l.ts)||Date.now()};
  if(from==='user'){
    turn.blocks=Array.isArray(l.blocks)?l.blocks.filter(b=>b&&(b.t==='text'||b.t==='image')&&typeof b.v==='string'&&(b.t!=='image'||safeImageSrc(b.v))).map(b=>({t:b.t,v:b.t==='image'?safeImageSrc(b.v):String(b.v).slice(0,LETTER_TEXT_MAX)})).slice(0,80):[];
    turn.text=String(l.text||'').slice(0,LETTER_TEXT_MAX);
    turn.replyAt=Math.max(0,Number(l.replyAt)||0);
  }else{
    turn.text=String(l.text||'').slice(0,LETTER_TEXT_MAX);
    turn.count=Math.max(0,Number(l.count)||0);
    turn.read=!!l.read;
  }
  return turn;
}
function letterFinalizeThread(t){
  const turns=(Array.isArray(t.turns)?t.turns:[]).filter(x=>x&&(x.from==='user'||x.from==='system')).map(x=>{
    const o={id:x.id||uid(),from:x.from==='system'?'system':'user',kind:x.kind==='proactive'?'proactive':(x.kind==='reply'?'reply':'letter'),ts:Number(x.ts)||Date.now()};
    if(o.from==='user'){
      o.blocks=Array.isArray(x.blocks)?x.blocks.filter(b=>b&&(b.t==='text'||b.t==='image')&&typeof b.v==='string'&&(b.t!=='image'||safeImageSrc(b.v))).map(b=>({t:b.t,v:b.t==='image'?safeImageSrc(b.v):String(b.v).slice(0,LETTER_TEXT_MAX)})).slice(0,80):[];
      o.text=String(x.text||'').slice(0,LETTER_TEXT_MAX);
      o.replyAt=Math.max(0,Number(x.replyAt)||0);
    }else{
      o.text=String(x.text||'').slice(0,LETTER_TEXT_MAX);
      o.count=Math.max(0,Number(x.count)||0);
      o.read=!!x.read;
    }
    return o;
  }).sort((a,b)=>a.ts-b.ts||String(a.id).localeCompare(String(b.id))).slice(0,MAX_LETTER_TURNS);
  const first=turns[0],last=turns[turns.length-1];
  const lastUser=turns.slice().reverse().find(x=>x.from==='user')||null;
  const answered=lastUser?turns.some(x=>x.from==='system'&&x.ts>lastUser.ts):false;
  return {
    id:t.id||uid(),
    toConvId:typeof t.toConvId==='string'&&t.toConvId?t.toConvId:null,
    origin:t.origin==='system'?'system':'user',
    createdAt:Math.max(0,Number(t.createdAt)||(first&&first.ts)||Date.now()),
    updatedAt:Math.max(0,Number(t.updatedAt)||(last&&last.ts)||Date.now()),
    archived:!!t.archived,
    pendingReplyAt:!!t.archived||!lastUser||answered?0:Math.max(0,Number(t.pendingReplyAt)||lastUser.replyAt||0),
    turns:turns
  };
}
function migrateLettersToThreads(flat){
  const list=Array.isArray(flat)?flat:[],byId=new Map(),byFlat=new Map();
  const ensure=(id,toConvId,origin,ts,archived)=>{
    const key=id||uid();
    if(!byId.has(key))byId.set(key,{id:key,toConvId:toConvId||null,origin:origin,createdAt:ts,updatedAt:ts,archived:!!archived,pendingReplyAt:0,turns:[]});
    return byId.get(key);
  };
  const add=(thread,turn,flatId)=>{
    if(!thread||thread.turns.some(x=>x.id===turn.id))return;
    thread.turns.push(turn);
    if(flatId)byFlat.set(flatId,thread);
  };
  /* 按时间正序处理：父记录一定先于回信出现，一次遍历即可把多轮往来归到同一线程 */
  list.slice().sort((a,b)=>(a&&a.ts||0)-(b&&b.ts||0)).forEach(l=>{
    if(!l)return;
    const isRoot=(l.role==='user'&&!l.replyTo)||(l.role==='system'&&l.kind==='proactive');
    let t;
    if(isRoot){
      t=ensure(l.threadId||l.id,l.toConvId,l.role,l.ts,l.archived);
    }else if(l.role==='system'){
      /* 系统回信：挂回 toId/threadId 指向的原信线程；孤儿按联系人兜底建线程 */
      const parentId=l.threadId||l.toId;
      t=(parentId&&(byId.get(parentId)||byFlat.get(parentId)))||ensure(l.threadId||l.id,l.toConvId,'system',l.ts,l.archived);
    }else{
      /* 用户回信：原线程内追加一个 turn，不再单独进入列表 */
      t=byFlat.get(l.replyTo)||byId.get(l.threadId)||byId.get(l.replyTo)||ensure(l.threadId||l.id,l.toConvId,'user',l.ts,l.archived);
    }
    add(t,letterTurnFromRecord(l),l.id);
  });
  return Array.from(byId.values()).map(letterFinalizeThread).sort((a,b)=>a.createdAt-b.createdAt);
}
function normalizeLetterThreads(raw){
  return (Array.isArray(raw)?raw:[]).filter(t=>t&&typeof t==='object'&&Array.isArray(t.turns)).map(letterFinalizeThread).sort((a,b)=>a.createdAt-b.createdAt);
}
function normalize(s){
  const d=makeDefaults();
  if(!s||typeof s!=='object')return d;
  const out=clone(d);
  /* v109：字卡 owner=联系人 convId（专属字卡），空表示公用字卡库。专属字卡由用户主动导入，
     不参与默认补卡；normalize 会剔除已删除联系人的专属卡与专属分组。 */
  out.cards=Array.isArray(s.cards)?s.cards.filter(c=>c&&(c.text||c.image)).map(c=>({id:c.id||uid(),text:String(c.text||'表情包'),image:safeImageSrc(c.image),group:String(c.group||'默认'),createdAt:Number(c.createdAt)||Date.now(),blocked:!!c.blocked,owner:typeof c.owner==='string'&&c.owner?c.owner:null,cat:typeof c.cat==='string'&&c.cat?c.cat:null,subgroup:typeof c.subgroup==='string'&&c.subgroup?c.subgroup:'默认'})).filter(c=>c.text||c.image):clone(d.cards);
  /* v189：字卡总量上限（内置表情/emoji/拍一拍在后面补入，这里先限制用户字卡） */
  out.cards=out.cards.slice(-MAX_CARDS);
  /* v134：老存档一次性清掉内置默认字卡；只按内置文案名单清理，用户自己加的卡不动 */
  out.defaultCardsCleared=s.defaultCardsCleared===true||!Array.isArray(s.cards);
  if(!out.defaultCardsCleared){
    const builtinWords=new Set(DEFAULT_WORDS);
    out.cards=out.cards.filter(c=>!(c.group==='默认'&&!c.owner&&builtinWords.has(String(c.text||'').trim())));
    out.defaultCardsCleared=true;
  }
  const legacyEmoji=new Set(LEGACY_EMOJI_TEXTS);
  out.cards=out.cards.filter(c=>c.group!==EMOJI_GROUP||!legacyEmoji.has(c.text));
  /* v158：用户主动删除的内置条目记入墓碑，刷新后不再补回（只认内置名单内的文字，用户自建同名卡不受影响） */
  out.deletedBuiltinCards=Array.isArray(s.deletedBuiltinCards)?
    Array.from(new Set(s.deletedBuiltinCards.filter(x=>typeof x==='string'&&x).map(x=>String(x)))):[];
  out.inspiration=Array.isArray(s.inspiration)?s.inspiration.filter(c=>c&&c.text&&String(c.text).trim()).map(c=>({id:c.id||uid(),text:String(c.text),createdAt:Number(c.createdAt)||Date.now(),owner:typeof c.owner==='string'&&c.owner?c.owner:null})):[];
  /* 拼字词库：用户可编辑、数量不限；去重去空白、允许清空（运行时 spellText 用默认词库兜底）。
     一次性迁移：旧数据（无 spellLibVersion 标记）删掉 v24 默认词、补入新默认词，之后打标记，词库交由用户编辑。 */
  out.spellWords=Array.isArray(s.spellWords)?Array.from(new Set(s.spellWords.map(w=>String(w==null?'':w).trim()).filter(Boolean))):clone(d.spellWords);
  const spellVer=Number(s.spellLibVersion||0);
  if(spellVer<2){
    out.spellWords=out.spellWords.filter(w=>SPELL_LIB_DELETE.indexOf(w)<0);
    SPELL_LIB_ADD.forEach(w=>{if(out.spellWords.indexOf(w)<0)out.spellWords.push(w);});
  }
  /* v32：把旧数据里 87 个内置二字词语一次性清掉；按固定名单删除，用户自己添加的二字词保留 */
  if(spellVer<3)out.spellWords=out.spellWords.filter(w=>SPELL_LIB_TWO_CHAR.indexOf(w)<0);
  /* v33：删 3 个旧自带词、补 27 个新自带词；顺序在 v3 之后，保证「哥哥/宝宝」能被重新补回 */
  if(spellVer<4){
    out.spellWords=out.spellWords.filter(w=>SPELL_LIB_DELETE_V4.indexOf(w)<0);
    SPELL_LIB_ADD_V4.forEach(w=>{if(out.spellWords.indexOf(w)<0)out.spellWords.push(w);});
  }
  /* v99/v5：从默认词库去掉指定的 12 个自带词；放在 v4 补回之后，确保被 v4 重新补入的词也会被清掉。用户自行添加的同名词按名单一并清理（一次性）。 */
  if(spellVer<5)out.spellWords=out.spellWords.filter(w=>SPELL_LIB_DELETE_V5.indexOf(w)<0);
  /* v100/v6：再去掉指定的 4 个自带词（早点睡觉/我现在很难过/天气怎么样/我的好宝宝），同样在 v4 补回之后执行。 */
  if(spellVer<6)out.spellWords=out.spellWords.filter(w=>SPELL_LIB_DELETE_V6.indexOf(w)<0);
  /* v102/v7：补入指定的 4 个自带词；放在所有旧迁移最后，避免「我在/不在」被 v3 二字词删除名单清掉。 */
  if(spellVer<7)SPELL_LIB_ADD_V7.forEach(w=>{if(out.spellWords.indexOf(w)<0)out.spellWords.push(w);});
  out.spellLibVersion=SPELL_LIB_VERSION;
  /* v95：用户主动删除「默认」分组后不再自动补回该分组。
     三个特殊分组（表情包/emoji/拍一拍）为固定模块，仍按原逻辑始终保留。
     若保存的数据里已存在「默认」分组，说明用户之后又主动重建了它。
     v134：默认字卡不再自动补回，默认分组本身保留。 */
  out.defaultGroupRemoved=!!s.defaultGroupRemoved;
  if(out.defaultGroupRemoved&&Array.isArray(s.groups)&&s.groups.some(g=>g&&g.name==='默认'))out.defaultGroupRemoved=false;
  out.groups=Array.isArray(s.groups)&&s.groups.length?s.groups.filter(g=>g&&g.name).map(g=>({name:String(g.name).slice(0,40),blocked:!!g.blocked})):clone(d.groups);
  if(out.defaultGroupRemoved)out.groups=out.groups.filter(g=>g.name!=='默认');
  [STICKER_GROUP,EMOJI_GROUP,POKE_GROUP].forEach(name=>{if(!out.groups.some(g=>g.name===name))out.groups.push({name:name,blocked:false});});
  const deletedBuiltin=new Set(out.deletedBuiltinCards);
  [[EMOJI_GROUP,EMOJI_TEXTS],[POKE_GROUP,POKE_TEXTS]].forEach(pair=>{
    const g=pair[0];
    const has=new Set(out.cards.filter(c=>c.group===g).map(c=>c.text));
    pair[1].forEach((t,i)=>{
      /* v158：用户删过的内置条目跳过补回；用户之后自行加回同名卡则 has 命中，照常保留 */
      if(!has.has(t)&&!deletedBuiltin.has(t))out.cards.push({id:uid(),text:t,image:null,group:g,createdAt:Date.now()-200-i,blocked:false});
    });
  });
  out.cards.forEach(c=>{if(c.group===STICKER_GROUP&&!c.image&&EMOJI_TEXTS.indexOf(c.text)>=0)c.group=EMOJI_GROUP;});
  /* 公用图片卡统一归入表情包模块，避免混进文字池或落在不可见分组 */
  out.cards.forEach(c=>{if(c.image&&!c.owner)c.group=STICKER_GROUP;});
  out.config=Object.assign(d.config,s.config&&typeof s.config==='object'?s.config:{});
  delete out.config.soundRandom;
  delete out.config.soundList;
  /* 布尔开关统一收敛，避免导入的字符串/对象让界面状态与权限判断出现歧义 */
  ['notify','soundEnabled','notifySoundEnabled','showName','showAvatar','showTimestamp','showRead','quoteReply','joinSentences','ignoreEnabled','groupChat'].forEach(k=>{out.config[k]=!!out.config[k];});
  /* v162：连句三档迁移。旧存档只有布尔 joinSentences=true → 映射到 1-3 档；false → off。
     合法值只接受 off/1-3/2-4，其它一律回落到由旧布尔推断出的档位。 */
  const legacyJoin=out.config.joinSentences?JOIN_MODE_1_3:JOIN_MODE_OFF;
  if([JOIN_MODE_OFF,JOIN_MODE_1_3,JOIN_MODE_2_4].indexOf(s.config&&s.config.joinMode)<0)out.config.joinMode=legacyJoin;
  out.config.selfName=String(out.config.selfName==null?'我':out.config.selfName).slice(0,24)||'我';
  out.config.otherName=String(out.config.otherName==null?'对方':out.config.otherName).slice(0,24)||'对方';
  out.config.typingText=String(out.config.typingText==null?'正在输入':out.config.typingText).slice(0,20)||'正在输入';
  out.config.selfAvatar=safeImageSrc(out.config.selfAvatar);
  out.config.otherAvatar=safeImageSrc(out.config.otherAvatar);
  out.config.background=safeBackgroundCSS(out.config.background)||null;
  out.config.bubbleCSS=String(out.config.bubbleCSS==null?'':out.config.bubbleCSS).slice(0,20000);
  out.config.proactiveMin=Math.max(0,Number(out.config.proactiveMin)||0);
  delete out.config.silentRestartMin;/* v106：沉默重启功能已移除，清理旧配置 */
  out.config.lastProactiveAt=Math.max(0,Number(out.config.lastProactiveAt)||0);
  /* v116：始终显示时间戳默认开启；旧存档首次加载时打开一次，之后尊重用户手动设置 */
  if(!out.config.timestampDefaultV1){out.config.showTimestamp=true;out.config.timestampDefaultV1=true;}
  /* v37：后台保活默认关闭，必须由用户手动开启；只有显式 true 才保留开启状态 */
  out.config.keepAlive=out.config.keepAlive===true;
  out.config.autoHangup=!!out.config.autoHangup;
  /* 已读不回概率固定 15%，忽略历史数据中用户自设值 */
  out.config.ignoreRate=IGNORE_RATE;
  out.config.spellEnabled=!!out.config.spellEnabled;
  /* v171：灵感拾取默认开启；只有显式 false 才是关闭，老存档不受影响 */
  out.config.inspirationEnabled=out.config.inspirationEnabled!==false;
  if(['1-2','2-3','3-4'].indexOf(out.config.spellCount)<0)out.config.spellCount='2-3';
  if(['text','check'].indexOf(out.config.readMode)<0)out.config.readMode='text';
  delete out.config.readText;
  if(['auto','light','dark'].indexOf(out.config.theme)<0)out.config.theme='auto';
  /* v173：配色只允许内置 id 或 default，老存档与非法值统一回退默认黑白 */
  if(out.config.palette!==DEFAULT_PALETTE&&!paletteById(out.config.palette))out.config.palette=DEFAULT_PALETTE;
  /* v108：安卓安装为独立应用后锁定手动主题——不允许「跟随系统」。
     旧数据里的 auto 在这里迁移为当前系统主题对应的固定值，避免升级后仍随系统跳变。 */
  if(out.config.theme==='auto'&&androidStandalone())out.config.theme=systemPrefersDark()?'dark':'light';
  delete out.config.fontSize;
  delete out.config.fontBase;
  delete out.config.fontBubble;
  delete out.config.extraCSS;
  delete out.config.accent;
  out.config.bubbleCSS=String(out.config.bubbleCSS==null?'':out.config.bubbleCSS).slice(0,20000);
  if(s.config&&typeof s.config.delaySec==='number'&&!('delayMax' in s.config)){
    out.config.delayMin=0;out.config.delayMinUnit='s';out.config.delayMax=Number(s.config.delaySec)||0;out.config.delayMaxUnit='s';
  }
  out.config.delayMin=Number(out.config.delayMin)||0;out.config.delayMax=Number(out.config.delayMax)||0;
  if(['s','m'].indexOf(out.config.delayMinUnit)<0)out.config.delayMinUnit='s';
  if(['s','m'].indexOf(out.config.delayMaxUnit)<0)out.config.delayMaxUnit='s';
  out.config.quizDelayMin=Number(out.config.quizDelayMin)||0;out.config.quizDelayMax=Number(out.config.quizDelayMax)||0;
  if(['s','m'].indexOf(out.config.quizDelayMinUnit)<0)out.config.quizDelayMinUnit='s';
  if(['s','m'].indexOf(out.config.quizDelayMaxUnit)<0)out.config.quizDelayMaxUnit='s';
  /* v138：概率独立于开关保存；关闭引用回复不影响已选概率，只让其在开启时生效 */
  if([20,40,60,80,100].indexOf(Number(out.config.quoteRate))<0)out.config.quoteRate=20;
  const legacy=normalizeMessages(s.messages);
  if(Array.isArray(s.conversations)&&s.conversations.length){
    out.conversations=s.conversations.map(normalizeConversation);
  }else{
    const single=normalizeConversation({id:uid(),type:'single',name:out.config.otherName||'对方',avatar:out.config.otherAvatar||null,color:'#8c8c8c',messages:legacy.map(m=>Object.assign({},m,{id:uid()}))});
    out.conversations=[single];
  }
  if(!out.conversations.length)out.conversations=clone(d.conversations);
  if(Number(s.v||1)<3)out.conversations=out.conversations.filter(c=>c.type!=='group'||c.messages.length);
  /* v123：老存档一次性补标记——已存在的额外联系人也拥有专属灵感拾取；只有一位联系人时保持旧行为 */
  out.inspOwnMigrated=!!s.inspOwnMigrated;
  if(!out.inspOwnMigrated){
    const singles=out.conversations.filter(c=>c.type==='single');
    if(singles.length>1)singles.slice(1).forEach(c=>{c.inspOwn=true;});
    out.inspOwnMigrated=true;
  }
  /* v123：专属灵感拾取只属于仍存在且已开启该分类的单聊联系人；失效归属直接清除，不回流到公共池 */
  out.inspiration=out.inspiration.filter(c=>!c.owner||out.conversations.some(x=>x.id===c.owner&&x.inspOwn));
  out.messages=[];
  const groupConv=out.conversations.find(c=>c.type==='group');
  if(groupConv)out.config.members=groupConv.members||[];
  out.cards.forEach(c=>{if(out.defaultGroupRemoved&&c.group==='默认')return;if(!out.groups.some(g=>g.name===c.group))out.groups.push({name:c.group,blocked:false});});
  if(!out.groups.length)out.groups=[{name:out.defaultGroupRemoved?STICKER_GROUP:'默认',blocked:false}];
  out.reactionUnread={};
  if(s.reactionUnread&&typeof s.reactionUnread==='object'){
    Object.keys(s.reactionUnread).forEach(cid=>{
      const conv=out.conversations.find(c=>c.id===cid);
      if(!conv||!Array.isArray(s.reactionUnread[cid]))return;
      const ids=s.reactionUnread[cid].filter(mid=>conv.messages.some(m=>m.id===mid&&m.role==='user'&&hasSystemReaction(m)));
      if(ids.length)out.reactionUnread[cid]=ids;
    });
  }
  out.quizUnread={};
  if(s.quizUnread&&typeof s.quizUnread==='object'){
    Object.keys(s.quizUnread).forEach(cid=>{
      const conv=out.conversations.find(c=>c.id===cid),mid=s.quizUnread[cid];
      if(conv&&conv.messages.some(m=>m.id===mid&&m.type==='quiz'&&m.quiz&&m.quiz.status==='answered'))out.quizUnread[cid]=mid;
    });
  }
  /* v180：问卷库——只保留用户自己保存的问卷；老存档/非法存档一律空库，不注入任何默认问卷。
     同时限制条目数与字段长度，避免损坏的存档把 localStorage 撑爆。 */
  out.quizLibrary=[];
  if(Array.isArray(s.quizLibrary)){
    const ids=new Set();
    s.quizLibrary.slice(0,100).forEach(item=>{
      if(!item||typeof item!=='object')return;
      const title=String(item.title||'').trim().slice(0,200);
      const options=(Array.isArray(item.options)?item.options:[]).map(o=>String(o||'').trim().slice(0,200)).filter(Boolean).slice(0,20);
      if(!title||options.length<2)return;
      const id=(typeof item.id==='string'&&item.id&&!ids.has(item.id))?item.id:uid();
      ids.add(id);
      const at=Number(item.createdAt)||Date.now();
      out.quizLibrary.push({id:id,title:title,type:item.type==='multiple'?'multiple':'single',options:options,createdAt:at,updatedAt:Number(item.updatedAt)||at});
    });
  }
  /* v148：待回复按联系人独立保存；v159：改为每位一条队列，连续发言各自落地互不打断。
     兼容旧存档里单条对象 pendingReplies[cid]={at,force} 与更早的 pendingReply。 */
  out.pendingReplies={};
  const pushPending=(cid,p)=>{
    if(!out.conversations.some(c=>c.id===cid)||!(Number(p.at)>0))return;
    (out.pendingReplies[cid]||(out.pendingReplies[cid]=[])).push({
      id:String(p.id||uid()),at:Number(p.at),force:!!p.force,kind:p.kind==='cycle'?'cycle':'normal'
    });
  };
  if(s.pendingReplies&&typeof s.pendingReplies==='object'){
    Object.keys(s.pendingReplies).forEach(cid=>{
      const p=s.pendingReplies[cid];if(!p)return;
      if(Array.isArray(p))p.forEach(x=>x&&pushPending(cid,x));
      else pushPending(cid,p);
    });
  }
  if(s.pendingReply&&typeof s.pendingReply==='object'){
    const p=s.pendingReply;
    if(!(out.pendingReplies[p.convId]||[]).length)pushPending(p.convId,p);
  }
  /* v164：8 秒检测窗持久化。只保留仍存在的联系人、end 有效的窗口；
     v169：waiting 窗口尚未开始计时，end 为 0 也要保留，落地后再启动。
     decided/hit 用于标记"本次窗口是否已判定/是否命中"，判定后锁定到下一条用户消息。 */
  out.replyChecks={};
  if(s.replyChecks&&typeof s.replyChecks==='object'){
    Object.keys(s.replyChecks).forEach(cid=>{
      const c=s.replyChecks[cid];if(!c)return;
      if(!out.conversations.some(x=>x.id===cid))return;
      const waiting=!!c.waiting&&!c.decided;
      const end=Number(c.end);
      if(!waiting&&!(end>0))return;
      out.replyChecks[cid]={
        start:waiting?0:(Number(c.start)||(end-BURST_WINDOW_MS)),
        end:waiting?0:end,
        count:Math.max(1,Number(c.count)||1),
        decided:!!c.decided,
        hit:!!c.hit,
        naturalHit:!!c.naturalHit,
        waiting:waiting
      };
    });
  }
  out.pendingReactions={};
  if(s.pendingReactions&&typeof s.pendingReactions==='object'){
    /* 每条消息独立一条待反馈记录（以消息 id 为键天然去重）；仅校验消息仍存在且反应未满 */
    Object.keys(s.pendingReactions).forEach(mid=>{
      const p=s.pendingReactions[mid];if(!p)return;
      const conv=out.conversations.find(c=>c.id===p.convId);if(!conv)return;
      const msg=conv.messages.find(m=>m.id===mid&&m.role==='user');
      if(!msg||reactionList(msg).length>=MAX_REACTIONS)return;
      out.pendingReactions[mid]={convId:conv.id,at:Number(p.at)||Date.now(),emoji:typeof p.emoji==='string'&&p.emoji?p.emoji:REACTION_EMOJIS[0]};
    });
  }
  /* 日历小记：心情状态默认 12 种 + 用户自行添加（去重、去空白），系统下次可共用；
     每日记录按日期键存储，含当日额度与多条心情/小记（每次更换都留取，不覆盖） */
  out.diaryStatuses=Array.isArray(s.diaryStatuses)?Array.from(new Set(s.diaryStatuses.map(v=>String(v==null?'':v).trim()).filter(Boolean))).slice(0,60):clone(d.diaryStatuses);
  DEFAULT_DIARY_STATUSES.forEach(v=>{if(out.diaryStatuses.indexOf(v)<0)out.diaryStatuses.push(v);});
  out.diary={};
  if(s.diary&&typeof s.diary==='object'){
    Object.keys(s.diary).forEach(k=>{
      if(!/^\d{4}-\d{2}-\d{2}$/.test(k))return;
      const day=s.diary[k];if(!day||typeof day!=='object')return;
      const quota=Math.min(DIARY_CHANGE_MAX,Math.max(DIARY_CHANGE_MIN,Number(day.quota)||DIARY_CHANGE_MIN));
      const entriesRaw=Array.isArray(day.entries)?day.entries.filter(e=>e&&typeof e==='object'&&(e.who==='self'||e.who==='other')):[];
      const entries=entriesRaw.map(e=>({
        id:e.id||uid(),who:e.who,
        /* v182：必须保留 convId——否则下方「归属联系人」会把所有联系人的条目都塞给第一位，
           导致对方小记条数累加超过当日 quota（看起来像突破 5 次限制） */
        convId:typeof e.convId==='string'&&e.convId?e.convId:null,
        emoji:DIARY_MOOD_EMOJIS.indexOf(e.emoji)>=0?e.emoji:DIARY_MOOD_EMOJIS[0],
        status:String(e.status==null?'':e.status).trim().slice(0,24),
        text:String(e.text==null?'':e.text).trim().slice(0,500),
        ts:Number(e.ts)||Date.now()
      }));
      const rawSlots=Array.isArray(day.slots)?day.slots.filter(n=>Number(n)>=0&&Number(n)<1440).map(n=>Number(n)).slice(0,DIARY_CHANGE_MAX):[];
      /* 旧数据里可能残留挨得过近的时刻（如 11:38/11:39），一次性重排为满足 3 小时间隔的时刻 */
      const slots=diarySlotsValid(rawSlots,quota)?rawSlots.slice().sort((a,b)=>a-b):makeDiarySlots(quota);
      out.diary[k]={quota:quota,slots:slots,entries:entries};
    });
  }
  /* 信件：v216 线程模型。旧存档（平铺 role 记录）一次性迁移为线程，
     新存档直接规范化线程；letterUnread 统计所有未读系统 turn 数。 */
  const flatLetters=Array.isArray(s.letters)?s.letters.filter(l=>l&&typeof l==='object'&&(l.role==='user'||l.role==='system')).map(l=>{
    const role=l.role==='system'?'system':'user';
    const item={id:l.id||uid(),role:role,ts:Number(l.ts)||Date.now(),toConvId:typeof l.toConvId==='string'&&l.toConvId?l.toConvId:null};
    if(role==='user'){
      item.blocks=Array.isArray(l.blocks)?l.blocks.filter(b=>b&&(b.t==='text'||b.t==='image')&&typeof b.v==='string'&&(b.t!=='image'||safeImageSrc(b.v))).map(b=>({t:b.t,v:b.t==='image'?safeImageSrc(b.v):String(b.v).slice(0,LETTER_TEXT_MAX)})).slice(0,80):[];
      item.text=String(l.text||'').slice(0,LETTER_TEXT_MAX);
      item.replyAt=Number(l.replyAt)||0;
      item.replied=!!l.replied;
      item.archived=!!l.archived;
      item.replyTo=typeof l.replyTo==='string'?l.replyTo:null;
      item.threadId=typeof l.threadId==='string'?l.threadId:null;
      if(item.archived||item.replied)item.replyAt=0;
    }else{
      item.text=String(l.text||'').slice(0,LETTER_TEXT_MAX);
      item.kind=l.kind==='proactive'?'proactive':(l.kind==='reply'||l.toId?'reply':'proactive');
      item.toId=item.kind==='reply'&&typeof l.toId==='string'?l.toId:null;
      item.threadId=typeof l.threadId==='string'?l.threadId:(item.toId||null);
      item.read=!!l.read;
      item.count=Number(l.count)||0;
      item.archived=!!l.archived;
    }
    return item;
  }):[];
  /* 版本标记为 2 且每条都带 turns 才按线程读取；混合/旧结构一律走迁移，避免丢信 */
  const threadSave=(Number(s.lettersThreadVersion)||0)>=LETTER_THREAD_VERSION&&Array.isArray(s.letters)&&
    s.letters.every(x=>x&&Array.isArray(x.turns));
  out.letters=threadSave?normalizeLetterThreads(s.letters):migrateLettersToThreads(flatLetters);
  out.letters=out.letters.slice(-MAX_LETTERS);
  out.lettersThreadVersion=LETTER_THREAD_VERSION;
  out.letterUnread=out.letters.reduce((n,t)=>n+t.turns.filter(x=>x.from==='system'&&!x.read).length,0);
  /* v160：信件草稿箱规范化。草稿按收件联系人独立，blocks 结构复用信件校验；失效收件人的草稿直接丢弃，不回流到别的联系人。 */
  out.letterDrafts={};
  if(s.letterDrafts&&typeof s.letterDrafts==='object'&&!Array.isArray(s.letterDrafts)){
    Object.keys(s.letterDrafts).forEach(cid=>{
      const raw=s.letterDrafts[cid];if(!raw||typeof raw!=='object')return;
      const blocks=Array.isArray(raw.blocks)?raw.blocks.filter(b=>b&&(b.t==='text'||b.t==='image')&&typeof b.v==='string'&&(b.t!=='image'||safeImageSrc(b.v))).map(b=>({t:b.t,v:b.t==='image'?safeImageSrc(b.v):String(b.v).slice(0,LETTER_TEXT_MAX)})).slice(0,80):[];
      if(!blocks.length)return;
      out.letterDrafts[cid]={blocks:blocks,ts:Number(raw.ts)||Date.now()};
    });
  }
  /* v109：多联系人数据归属统一规范化。所有归属字段指向仍存在的联系人，否则回落到第一个联系人。 */
  const convIds=out.conversations.map(c=>c.id);
  const primary=convIds[0]||null;
  const validConv=id=>convIds.indexOf(id)>=0;
  /* 专属字卡：owner 指向已删除联系人则剔除；分组名随联系人当前名字刷新 */
  out.cards=out.cards.filter(c=>{
    if(!c.owner)return true;
    const conv=out.conversations.find(x=>x.id===c.owner);
    if(!conv)return false;
    c.group=contactGroupName(conv);
    return true;
  });
  /* 清理改名后残留的旧专属分组 */
  const validContactGroups=new Set(out.cards.filter(c=>c.owner).map(c=>c.group));
  out.groups=out.groups.filter(g=>!isContactGroup(g.name)||validContactGroups.has(g.name));
  /* v115：专属子分组按联系人独立保存，删除的联系人连同其分组一起清理。
     v207：若用户主动删除过「默认」，这里不再自动补回；重新建出「默认」时自动清除标记。 */
  const ownGroups=(s.ownGroups&&typeof s.ownGroups==='object'&&!Array.isArray(s.ownGroups))?s.ownGroups:{};
  const ownDefaultRemoved=(s.ownDefaultRemoved&&typeof s.ownDefaultRemoved==='object'&&!Array.isArray(s.ownDefaultRemoved))?s.ownDefaultRemoved:{};
  out.ownGroups={};
  out.ownDefaultRemoved={};
  convIds.forEach(id=>{
    const raw=Array.isArray(ownGroups[id])?ownGroups[id]:[];
    const names=[],seen=new Set();
    let hasDefault=false;
    raw.forEach(g=>{
      const n=String((g&&g.name)||'').trim().slice(0,40);
      if(n==='默认'){hasDefault=true;return;}
      if(n&&!seen.has(n)){seen.add(n);names.push(n);}
    });
    const removed=!!ownDefaultRemoved[id]&&!hasDefault;
    if(removed)out.ownDefaultRemoved[id]=true;
    const finalNames=removed?names:['默认'].concat(names);
    out.ownGroups[id]=finalNames.map(n=>({name:n,blocked:!!(raw.find(g=>g&&String(g.name).trim()===n)||{}).blocked}));
  });
  out.cards.forEach(c=>{
    if(!c.owner)return;
    const groups=out.ownGroups[c.owner]||[];
    if(!groups.some(g=>g.name===c.subgroup))c.subgroup=(groups[0]&&groups[0].name)||'未分组';
  });
  /* 日记条目归属联系人；v182：归属完成后按「每人每天最多 5 条」裁剪，
     修复历史存档因 convId 丢失被合并到首位、显示超过 5 次的问题（保留最新条目） */
  Object.keys(out.diary).forEach(k=>{
    const day=out.diary[k],list=day.entries||[];
    list.forEach(e=>{e.convId=validConv(e.convId)?e.convId:primary;});
    /* 我方小记：全天最多 5 条 */
    const self=list.filter(e=>e.who==='self').sort((a,b)=>b.ts-a.ts).slice(0,DIARY_SELF_LIMIT);
    const selfKeep=new Set(self.map(e=>e.id));
    /* 对方小记：按联系人分别裁剪，每人最多 5 条 */
    const otherKeep=new Set();
    const byConv={};
    list.filter(e=>e.who==='other').forEach(e=>{
      const id=e.convId||'';
      (byConv[id]||(byConv[id]=[])).push(e);
    });
    Object.keys(byConv).forEach(id=>{
      byConv[id].sort((a,b)=>b.ts-a.ts).slice(0,DIARY_CHANGE_MAX).forEach(e=>otherKeep.add(e.id));
    });
    day.entries=list.filter(e=>selfKeep.has(e.id)||otherKeep.has(e.id));
  });
  /* 信件归属联系人：v189 已删除联系人的信件直接清除，不再回流到其他联系人；v216 按线程过滤 */
  out.letters=out.letters.filter(t=>validConv(t.toConvId));
  out.letterUnread=out.letters.reduce((n,t)=>n+t.turns.filter(x=>x.from==='system'&&!x.read).length,0);
  /* v183：系统主动寄信周期。已删除联系人对应周期直接丢弃，其余字段收敛防止脏数据影响调度。 */
  out.letterProactive={};
  if(s.letterProactive&&typeof s.letterProactive==='object'&&!Array.isArray(s.letterProactive)){
    Object.keys(s.letterProactive).forEach(cid=>{
      if(!validConv(cid))return;
      const raw=s.letterProactive[cid];if(!raw||typeof raw!=='object')return;
      out.letterProactive[cid]={
        cycleStartAt:Math.max(0,Number(raw.cycleStartAt)||0),
        nextAt:Math.max(0,Number(raw.nextAt)||0),
        lastLetterId:typeof raw.lastLetterId==='string'?raw.lastLetterId:null,
        seenAt:Math.max(0,Number(raw.seenAt)||0),
        pending:!!raw.pending
      };
    });
  }
  /* v160：草稿箱归属联系人，收件人已删除的草稿一并丢弃 */
  Object.keys(out.letterDrafts).forEach(cid=>{if(!validConv(cid))delete out.letterDrafts[cid];});
  /* v163：通话记录。仅保留「已接通」的记录：必须有有效联系人、接通时间(at)与通话时长(duration>0)；
     未接通/时长为 0 的不计入统计。字段收敛防止脏数据影响展示。 */
  out.callLogs=(Array.isArray(s.callLogs)?s.callLogs:[]).filter(r=>r&&validConv(r.convId)&&Number(r.at)>0&&Number(r.duration)>0).map(r=>({
    id:String(r.id||uid()),
    convId:String(r.convId),
    at:Number(r.at),
    duration:Math.max(1,Math.round(Number(r.duration))),
    mode:r.mode==='video'?'video':'voice',
    role:r.role==='incoming'?'incoming':'outgoing'
  })).sort((a,b)=>b.at-a.at).slice(0,1000);
  return out;
}
/* v158：用户删除字卡时，若删除的是内置 emoji/拍一拍文案，记入墓碑，刷新后不再补回。
   只认「特殊分组 + 内置名单原文」的条目；用户自建同名卡与自定义分组一律不记，避免误伤。 */
function markDeletedBuiltinCards(cards){
  if(!Array.isArray(cards))return;
  if(!Array.isArray(state.deletedBuiltinCards))state.deletedBuiltinCards=[];
  let changed=false;
  cards.forEach(c=>{
    if(!c)return;
    const builtin=c.group===EMOJI_GROUP?EMOJI_TEXTS.indexOf(c.text)>=0:c.group===POKE_GROUP&&POKE_TEXTS.indexOf(c.text)>=0;
    if(!builtin||state.deletedBuiltinCards.indexOf(c.text)>=0)return;
    state.deletedBuiltinCards.push(c.text);changed=true;
  });
  return changed;
}

/* ---------------------------------------------------------- local storage */
let db=null,state=makeDefaults(),saveTimer=null,hadSavedState=false,stateLoaded=false;
function reqP(r){return new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
function openDB(){
  return new Promise(res=>{
    if(!window.indexedDB)return res(null);
    try{
      const r=indexedDB.open('duihua',1);
      r.onupgradeneeded=()=>{try{r.result.createObjectStore('kv');}catch(e){}};
      r.onsuccess=()=>res(r.result);
      r.onerror=()=>res(null);
      r.onblocked=()=>res(null);
    }catch(e){res(null);}
  });
}
async function loadState(){
  db=await openDB();
  hadSavedState=false;
  let idbRaw=null,lsRaw=null;
  if(db){try{idbRaw=await reqP(db.transaction('kv','readonly').objectStore('kv').get('state'));}catch(e){}}
  try{lsRaw=localStorage.getItem('duihua.v1');}catch(e){}
  const savedAt=raw=>{try{return Number(JSON.parse(raw).savedAt)||0;}catch(e){return 0;}};
  /* IndexedDB 写入是异步的，失败时 localStorage 可能更新；按 savedAt 选较新的一份，老数据无时间戳时仍优先 IDB */
  const candidates=[];
  if(idbRaw)candidates.push({raw:idbRaw,at:savedAt(idbRaw)});
  if(lsRaw)candidates.push({raw:lsRaw,at:savedAt(lsRaw)});
  candidates.sort((a,b)=>b.at-a.at);
  for(const item of candidates){
    try{
      const parsed=JSON.parse(item.raw);
      if(parsed&&typeof parsed==='object')hadSavedState=true;
      return normalize(parsed);
    }catch(e){}
  }
  return makeDefaults();
}
/* v135：用户新建的公用分组与其字卡都随存档保存，刷新后按原分组恢复。
   默认字卡保持为空；表情包、emoji、拍一拍和联系人专属分组照常保存。 */
function persistableState(){
  return clone(state);
}
function flushSave(){
  /* v215：init 里 bindEvents 会立即注册 beforeunload/visibilitychange，而 loadState 是异步的。
     若页面在存档读入前被刷新/隐藏，此时 state 还是 makeDefaults() 的初始值，
     直接写盘会把用户真实存档覆盖成默认空数据（刷新后"内容全部消失"）。
     存档就绪前一律不写盘，宁可丢一次无内容的刷新，也绝不覆盖已有数据。 */
  if(!stateLoaded)return;
  clearTimeout(saveTimer);
  let json;
  try{
    const snapshot=persistableState();
    snapshot.savedAt=Date.now();
    json=JSON.stringify(snapshot);
    /* 运行时状态也同步时间戳，避免下次 flush 前被判定为旧数据 */
    state.savedAt=snapshot.savedAt;
  }catch(e){return;}
  /* 双写兜底：IndexedDB 为主，localStorage 同步镜像；任一失败不影响另一处，避免单点写入失败导致数据丢失 */
  try{
    if(db){const tx=db.transaction('kv','readwrite');tx.objectStore('kv').put(json,'state');tx.onerror=()=>{};tx.onabort=()=>{};}
  }catch(e){}
  try{localStorage.setItem('duihua.v1',json);}catch(e){}
}
function saveState(){clearTimeout(saveTimer);saveTimer=setTimeout(flushSave,100);}

/* ----------------------------------------------------------- small pieces */
const ui={screen:'conversations',convId:null,draft:'',draftConv:null,draftComposing:false,typing:false,typingConv:null,typingText:'正在输入',peek:new Set(),locatedId:null,selected:new Set(),groupSelected:new Set(),ownGroupSelected:new Set(),filter:TEXT_MODULE,cardGroup:'全部',query:'',moveTargets:[],pendingConfirm:null,replyTimers:{},replyBatch:{},userMsgTick:{},replyCheckTimers:{},proTimer:null,nextProactiveAt:0,keepAliveTimer:null,wakeLock:null,wakeLockGen:0,toastTimer:null,recording:null,voiceAudio:null,voicePlayingId:null,profileTarget:null,contactDraft:null,editingContactId:null,chatFrom:null,longPressAt:0,lastPokeTap:0,cardImages:[],cssDraft:null,quizDraft:null,quizEditingId:null,quizTimers:{},reactionTimers:{},quoteTarget:null,call:null,callTimer:null,callIncomingTimer:null,callConnectTimer:null,callAutoHangTimer:null,callMissTimer:null,callMiniDrag:null,plusOpen:false,calYear:0,calMonth:0,calDay:null,diaryEmoji:null,diaryStatus:null,diaryText:'',diaryTimer:null,diaryNextAt:0,letterDraft:null,letterTo:null,letterView:'list',letterListFrom:'',letterActiveId:null,letterTimers:{},letterQuoteExpanded:false,letterDraftExit:null,letterComposeOpen:false,letterReplyTo:null,letterContactId:null,letterFoldOpen:new Set(),keepAliveExampleAt:0,keepAliveExampleDue:0,ownConvId:null,ownFilter:TEXT_MODULE,ownGroup:'默认',spellQuery:'',inspFilter:'global',inputCache:{},wordStatMonth:'',wordStatConv:'',callLogPage:0,chatVisible:{},chatLoadingMore:false};
/* v139：iOS 上中文输入法组合期间点击按钮会让输入框先失焦并把未上屏文本清空，
   导致 group-add 等从 DOM 读到空值而判定「请输入名称」。这里在 input / compositionend
   阶段把弹窗输入框的值实时缓存，按钮读取时以缓存兜底，避免 iOS 上添加分组失败。 */
function cacheInputValue(t){
  const role=t&&t.dataset&&t.dataset.role;
  if(!role)return;
  if(/^(new-group|new-own-group|rename-group|rename-own-group)$/.test(role))ui.inputCache[role]=t.value;
}
function readInputValue(role,fallback){
  const el=$('[data-role='+role+']');
  const v=(el&&el.value)||ui.inputCache[role]||fallback||'';
  ui.inputCache[role]='';
  return v;
}
/* 通话：纯装饰，无任何采集能力；来电/接通时刻与挂断时刻纯随机，接通/拒接固定各 50%，无开关、无人为干预 */
const CALL_REJECT_REASONS=[
  '对方正在忙，暂时无法接听',
  '对方现在不方便接听电话',
  '对方暂时无法接通',
  '对方拒绝了本次通话',
  '对方没有听到来电',
  '对方稍后联系你'
];
const CALL_AUTO_HANGUP_REASONS=[
  '对方现在打算去忙了挂断了电话',
  '对方现在有些事情不方便挂断了电话',
  '对方手头有点事挂断了电话',
  '对方暂时先去处理一点事情挂断了电话',
  '对方现在不太方便继续通话挂断了电话'
];
function activeConv(){
  const list=state.conversations||[];
  return list.find(c=>c.id===ui.convId)||list[0]||null;
}
function convById(id){return (state.conversations||[]).find(c=>c.id===id)||null;}
/* v156：用户自己的昵称/头像按联系人独立；会话未单独设置时回退全局默认，兼容老存档 */
function selfIdentity(conv){
  const c=conv||activeConv();
  return {
    name:(c&&c.selfName)||state.config.selfName||'我',
    avatar:(c&&c.selfAvatar)||state.config.selfAvatar||null
  };
}
/* v110：专属字卡库是独立页面，不再挂在字卡库顶部模块栏。
   ownConvId 指向当前正在查看的联系人（仅单聊）；所有归属判断统一走这里。 */
function ownConv(){
  const c=convById(ui.ownConvId);
  return c&&c.type!=='group'?c:null;
}
const isOwnScreen=()=>ui.screen==='owncards'&&!!ui.ownConvId;
/* v114：专属字卡的模块分类。沿用字卡库 4 个固定模块名，但存到卡片的 cat 字段，
   不再把 group 改成模块名——group 仍是「专属·联系人」，保证归属与回复池规则不变。
   图片卡自动归入表情包，其余按当前选中的模块；旧专属卡无 cat 时按内容推断，平滑迁移。 */
const OWN_CATS=CARD_MODULES.slice();
function ownCardCat(c){
  if(c&&OWN_CATS.indexOf(c.cat)>=0)return c.cat;
  if(c&&c.image)return STICKER_GROUP;
  return TEXT_MODULE;
}
/* v115：专属子分组——每位联系人一套，存于 state.ownGroups[convId]，卡片的 subgroup 记名称。
   与公用 state.groups 完全隔离；分组本身不参与系统回复，只用于专属页归类展示。
   v207：默认分组被用户主动删除后不再自动补回，新增卡片落到实际存在的第一个分组。 */
const OWN_DEFAULT_GROUP='默认',OWN_FALLBACK_GROUP='未分组';
function ownDefaultWasRemoved(id){return !!(state.ownDefaultRemoved&&state.ownDefaultRemoved[id]);}
function ownGroupsOf(id){
  const s=state.ownGroups||(state.ownGroups={});
  if(!Array.isArray(s[id]))s[id]=ownDefaultWasRemoved(id)?[]:[{name:OWN_DEFAULT_GROUP,blocked:false}];
  if(!ownDefaultWasRemoved(id)&&!s[id].some(g=>g.name===OWN_DEFAULT_GROUP))s[id].unshift({name:OWN_DEFAULT_GROUP,blocked:false});
  return s[id];
}
function ownFallbackGroup(id){
  const groups=ownGroupsOf(id);
  return (groups[0]&&groups[0].name)||OWN_FALLBACK_GROUP;
}
function ownCardGroup(c){return (c&&c.subgroup)||OWN_DEFAULT_GROUP;}
function ownGroupOptions(convId){
  const groups=ownGroupsOf(convId);
  return '<option value="全部" '+(ui.ownGroup==='全部'?'selected':'')+'>全部分组</option>'+
    groups.map(g=>'<option value="'+esc(g.name)+'" '+(ui.ownGroup===g.name?'selected':'')+'>'+esc(g.name)+'</option>').join('');
}
/* v207：分组管理多选。系统固定分组与联系人专属分组不可批量删除，其余分组（含「默认」）可选。 */
function isPublicGroupDeletable(name){return !isSpecialGroup(name)&&!isContactGroup(name);}
function groupSelection(scope){
  const set=scope==='own'?(ui.ownGroupSelected||(ui.ownGroupSelected=new Set())):(ui.groupSelected||(ui.groupSelected=new Set()));
  const c=scope==='own'?ownConv():null;
  const names=new Set(scope==='own'?(c?ownGroupsOf(c.id).map(g=>g.name):[]):state.groups.filter(g=>isPublicGroupDeletable(g.name)).map(g=>g.name));
  Array.from(set).forEach(n=>{if(!names.has(n))set.delete(n);});
  return set;
}
function syncGroupBatchBar(scope){
  const set=groupSelection(scope),own=scope==='own';
  const bar=$(own?'#own-gm-batch':'#gm-batch');if(!bar)return;
  const count=bar.querySelector('.gm-batch-count');if(count)count.textContent='已选 '+set.size+' 个';
  const del=bar.querySelector('[data-act="'+(own?'own-group-bulk-del':'group-bulk-del')+'"]');if(del)del.disabled=set.size===0;
  const allBtn=bar.querySelector('[data-act="'+(own?'own-group-select-all':'group-select-all')+'"]');
  if(allBtn){
    const c=own?ownConv():null;
    const names=own?(c?ownGroupsOf(c.id).map(g=>g.name):[]):state.groups.filter(g=>isPublicGroupDeletable(g.name)).map(g=>g.name);
    allBtn.textContent=(names.length&&names.every(n=>set.has(n)))?'取消全选':'全选可删';
  }
}
function groupBatchHTML(scope){
  const set=groupSelection(scope),own=scope==='own';
  const c=own?ownConv():null;
  const names=own?(c?ownGroupsOf(c.id).map(g=>g.name):[]):state.groups.filter(g=>isPublicGroupDeletable(g.name)).map(g=>g.name);
  const all=names.length>0&&names.every(n=>set.has(n));
  return '<div class="gm-batch" id="'+(own?'own-gm-batch':'gm-batch')+'">'+
    '<button class="mini-btn" data-act="'+(own?'own-group-select-all':'group-select-all')+'">'+(all?'取消全选':'全选可删')+'</button>'+
    '<span class="gm-batch-count">已选 '+set.size+' 个</span>'+
    '<button class="mini-btn danger" data-act="'+(own?'own-group-bulk-del':'group-bulk-del')+'"'+(set.size?'':' disabled')+'>删除所选</button>'+
  '</div>';
}
/* v115：专属子分组管理弹窗——只操作当前联系人的分组，与公用分组管理完全隔离 */
function ownGroupManagerHTML(){
  const c=ownConv();if(!c)return '';
  const groups=ownGroupsOf(c.id),selected=groupSelection('own');
  const rows=groups.map(g=>{
    const n=state.cards.filter(x=>x.owner===c.id&&ownCardGroup(x)===g.name).length;
    return '<div class="group-manage-row'+(selected.has(g.name)?' selected':'')+'">'+
      '<input class="gm-checkbox" type="checkbox" data-role="own-group-check" data-name="'+esc(g.name)+'"'+(selected.has(g.name)?' checked':'')+' aria-label="选择分组">'+
      '<span class="gm-name">'+esc(g.name)+'</span>'+
      '<span class="gm-count">'+n+' 张</span>'+
      (g.name===OWN_DEFAULT_GROUP?'':'<button class="icon-btn" data-act="own-group-rename" data-name="'+esc(g.name)+'" aria-label="重命名">'+ic('edit',16)+'</button>')+
      '<button class="icon-btn danger" data-act="own-group-del" data-name="'+esc(g.name)+'" aria-label="删除">'+ic('trash',16)+'</button>'+
    '</div>';
  }).join('');
  return '<div class="modal-card"><h3>分组管理 · '+(c.name||'对方')+'</h3>'+
    '<div class="group-manage">'+rows+'</div>'+
    groupBatchHTML('own')+
    '<div class="field"><label>新建分组</label><div class="gm-new"><input class="text-input" data-role="new-own-group" placeholder="输入分组名称"><button class="mini-btn primary" data-act="own-group-add">'+ic('plus',14)+'新建</button></div></div>'+
    '<div class="join-hint">勾选分组左侧方框可批量删除；「默认」也可删除，删除后不会再自动恢复。</div>'+
    '<div class="modal-actions"><button class="btn primary" data-act="modal-close">完成</button></div></div>';
}
/* 未读角标：系统消息落地时 +1；正在该会话聊天页查看时不计数。
   对话列表预览与角标必须与当前所在页面无关地保持最新：任意页面收到系统消息都刷新列表 DOM，
   避免"系统发消息后，对话列表里的最新消息预览不更新"。 */
function bumpUnread(convId){
  const conv=convById(convId)||activeConv();if(!conv)return;
  const viewing=ui.screen==='chat'&&ui.convId===conv.id&&!document.hidden;
  if(!viewing)conv.unread=(Number(conv.unread)||0)+1;
  saveState();
  updateConvTabBadge();
  /* 无条件刷新列表预览（含时间、角标），并保留滚动位置，避免列表跳动 */
  const scroller=$('#screen-conversations .scroll-area');
  const pos=scroller?scroller.scrollTop:0;
  renderConversations();
  const next=$('#screen-conversations .scroll-area');
  if(next)next.scrollTop=pos;
}
function clearUnread(convId){
  const conv=convById(convId);if(!conv||!conv.unread){updateConvTabBadge();return;}
  conv.unread=0;saveState();updateConvTabBadge();
}
function convMessages(conv){const c=conv||activeConv();return c&&Array.isArray(c.messages)?c.messages:[];}
/* v194：聊天消息分页。每个会话独立记住已展开条数，默认只渲染最近 CHAT_PAGE_SIZE 条。
   visibleChatMessages() 取末尾 N 条交给 chatListHTML，避免进入对话时一次性生成整条列表。 */
function chatVisibleCount(convId){
  const n=Number(ui.chatVisible&&ui.chatVisible[convId]);
  return n>0?n:CHAT_PAGE_SIZE;
}
function visibleChatMessages(conv){
  const all=convMessages(conv),n=chatVisibleCount(conv&&conv.id);
  return all.length<=n?all:all.slice(all.length-n);
}
function hasEarlierMessages(conv){
  const all=convMessages(conv);
  return all.length>chatVisibleCount(conv&&conv.id);
}
/* 上滑触顶增量加载更早消息：把可见条数增加一页，重渲染后把视口锚定到原来的第一条消息，
   避免顶部插入新节点后内容跳动。用 rAF 节流，防止 scroll 事件连续触发重复加载。 */
function loadEarlierMessages(){
  if(ui.chatLoadingMore||ui.screen!=='chat')return;
  const conv=activeConv(),scroller=$('#chat-scroll');
  if(!conv||!scroller||!hasEarlierMessages(conv))return;
  const canvas=$('#chat-bg');
  const firstMsg=canvas?canvas.querySelector('.msg[data-msg]'):null;
  const anchorId=firstMsg&&firstMsg.dataset.msg;
  const anchorTop=anchorId&&firstMsg?firstMsg.getBoundingClientRect().top:null;
  ui.chatLoadingMore=true;
  ui.chatVisible[conv.id]=chatVisibleCount(conv.id)+CHAT_PAGE_SIZE;
  renderChat(true);
  /* 重渲染后按锚点消息的新位置回补滚动量，保持用户正在看的那条不动 */
  if(anchorId&&anchorTop!=null){
    requestAnimationFrame(()=>{
      const el=$$('[data-msg]').find(x=>x.dataset.msg===anchorId);
      const s=$('#chat-scroll');
      if(el&&s){const delta=el.getBoundingClientRect().top-anchorTop;if(delta)s.scrollTop+=delta;}
      ui.chatLoadingMore=false;
    });
  }else{
    ui.chatLoadingMore=false;
  }
}
function syncConfigToConv(conv){
  if(!conv)return;
  state.config.groupChat=conv.type==='group';
  state.config.otherName=conv.name;
  state.config.otherAvatar=conv.avatar;
  if(conv.type==='group')state.config.members=conv.members;
}
function toast(msg){
  const r=$('#toast-root');if(!r)return;
  r.innerHTML='<div class="toast">'+esc(msg)+'</div>';
  clearTimeout(ui.toastTimer);ui.toastTimer=setTimeout(()=>{r.innerHTML='';},2100);
}
/* v189：门禁弹窗（密码 / 开屏公告）单独走全屏白底样式，普通弹窗保持原有底部卡片。
   门禁期间给背景容器加 inert + aria-hidden，并用 Tab 焦点陷阱把键盘焦点锁在弹窗内，
   未输入正确密码前既看不见、也 Tab 不到背景控件。 */
const GATE_BG_IDS=['app','call-root','toast-root','file-input','splash'];
function setGateBackground(on){
  GATE_BG_IDS.forEach(id=>{
    const el=$('#'+id);if(!el)return;
    try{
      if(on){el.setAttribute('inert','');el.setAttribute('aria-hidden','true');}
      else{el.removeAttribute('inert');el.removeAttribute('aria-hidden');}
    }catch(e){}
  });
}
function setGateRoot(on){
  const r=$('#modal-root');if(!r)return;
  if(on){r.classList.add('password-mode');r.style.zIndex='999';}
  else{r.classList.remove('password-mode');r.style.zIndex='';}
  setGateBackground(on);
}
function gateFocusTrap(e){
  const r=$('#modal-root');
  if(!r||!r.classList.contains('password-mode'))return;
  if(e.key==='Escape'){if(e.preventDefault)e.preventDefault();return;}
  if(e.key!=='Tab')return;
  const f=$$('button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])',r);
  if(!f.length){if(e.preventDefault)e.preventDefault();return;}
  const first=f[0],last=f[f.length-1],idx=f.indexOf(document.activeElement);
  if(e.shiftKey&&(idx<=0)){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&(idx===f.length-1||idx<0)){e.preventDefault();first.focus();}
}
/* v190：统一安全聚焦。移动端浏览器默认会在聚焦输入框时滚动页面使元素可见，
   配合虚拟键盘弹起会造成整页上下跳动；preventScroll 让输入框获得焦点但不触发任何滚动。 */
function safeFocus(el){
  if(!el||!el.focus)return;
  try{el.focus({preventScroll:true});}catch(e){try{el.focus();}catch(_){}}
}
function showModal(html,gate){
  const r=$('#modal-root');r.innerHTML='<div class="overlay" data-act="modal-close"></div>'+html;
  setGateRoot(!!gate);
  requestAnimationFrame(()=>r.classList.add('open'));
}
function closeModal(){
  const r=$('#modal-root');r.classList.remove('open');
  setGateRoot(false);
  setTimeout(()=>{if(!r.classList.contains('open'))r.innerHTML='';},220);
}
function confirmBox(title,text,yes){
  ui.pendingConfirm=yes;
  showModal('<div class="modal-card small"><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p><div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button><button class="btn danger" data-act="confirm-yes">确定</button></div></div>');
}
function alertBox(title,text,onOk){
  ui.pendingConfirm=typeof onOk==='function'?onOk:null;
  showModal('<div class="modal-card small"><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p><div class="modal-actions"><button class="btn primary" data-act="'+(ui.pendingConfirm?'confirm-yes':'modal-close')+'">知道了</button></div></div>');
}
/* v136：进入界面公告。每个浏览器/桌面安装容器里点过「我已知晓」后不再弹出；
   刷新、新开网页、iOS/安卓添加到桌面后的独立存储都各自只弹一次。 */
const ANNOUNCEMENT_TEXT=[
  '感谢大家对我制作的网站有非常大的期待',
  '本意是想和我哥一起做一个专属的网站作为沟通渠道',
  '但是有朋友建议我分享出来一起使用',
  '所以“翻译”这个网站诞生了',
  '-------------------------------',
  '部分均有借鉴老师',
  '因为我不喜欢很繁琐的网站所以一切从简',
  '灵感拾取借鉴【星叩】',
  '情绪反应借鉴【星叩】',
  '字卡网站用途基本原理借鉴【milk】',
  '字卡格式兼容和导入借鉴【milk】【言序】',
  '还有其他基础的功能（如问卷、拍一拍等）',
  '但是我实在没找到对应老师，在此表达歉意并再次感谢老师们的付出',
  '目前仍在测试试用阶段',
  '关于任何反馈请反馈至QQ群',
  '群号：1127829904',
  '--------------------------------',
  '关于我的网站请勿随意二传',
  '再次感谢大家的支持'
].join('\n');
/* v136：门禁完成标记。localStorage 与 IndexedDB 双写；iOS/安卓添加到桌面后若使用独立存储，
   会在该容器内重新记一次，不会跟着网页版重复弹出，也不会在刷新/新开标签页时再次出现。 */
const GATE_STORAGE_KEY='duihua.gate.v1';
const gateDone={password:false,announcement:false};
function gateLocal(){
  try{
    const o=JSON.parse(localStorage.getItem(GATE_STORAGE_KEY)||'{}');
    return {password:o&&o.password===true,announcement:o&&o.announcement===true};
  }catch(e){return {password:false,announcement:false};}
}
function persistGateDone(){
  const v={password:!!gateDone.password,announcement:!!gateDone.announcement};
  try{localStorage.setItem(GATE_STORAGE_KEY,JSON.stringify(v));}catch(e){}
  try{
    if(db){const tx=db.transaction('kv','readwrite');tx.objectStore('kv').put(v,'gate');tx.onerror=()=>{};tx.onabort=()=>{};}
  }catch(e){}
}
function hasUsageTraces(s){
  if(!s)return false;
  if((s.messages||[]).length||(s.conversations||[]).some(c=>(c.messages||[]).length))return true;
  if((s.inspiration||[]).length||(s.letters||[]).length)return true;
  if(Object.keys(s.diary||{}).some(k=>(((s.diary[k]||{}).entries)||[]).length))return true;
  if((s.cards||[]).some(c=>!c.owner&&!isSpecialGroup(c.group)&&!isContactGroup(c.group)&&c.group!=='默认'))return true;
  if((s.groups||[]).some(g=>g&&g.name!=='默认'&&!isSpecialGroup(g.name)&&!isContactGroup(g.name)))return true;
  return false;
}
async function loadGateDone(){
  const local=gateLocal();
  let idb=null;
  if(db){try{idb=await reqP(db.transaction('kv','readonly').objectStore('kv').get('gate'));}catch(e){}}
  gateDone.password=local.password||!!(idb&&idb.password===true);
  gateDone.announcement=local.announcement||!!(idb&&idb.announcement===true);
  /* 老用户已有实际使用痕迹但还没有门禁标记：不再补弹，直接记为已完成 */
  if(!local.password&&!local.announcement&&!idb&&hadSavedState&&hasUsageTraces(state)){
    gateDone.password=true;gateDone.announcement=true;
  }
  if(gateDone.password||gateDone.announcement)persistGateDone();
}
let announcementShown=false;
function showAnnouncement(){
  /* 密码未通过时不弹公告；解锁成功后由 submitSitePassword 主动调用 */
  if(!passwordUnlocked())return;
  if(announcementShown||gateDone.announcement)return;
  announcementShown=true;
  /* v189：开屏公告与密码同属门禁，使用全屏白底；确认后由 closeModal 同步清理门禁状态 */
  showModal('<div class="modal-card announcement-gate"><h3>公告</h3><p>'+esc(ANNOUNCEMENT_TEXT).replace(/\r?\n/g,'<br>')+'</p><div class="modal-actions"><button class="btn primary" data-act="announcement-ack">我已知晓</button></div></div>',true);
  const ov=$('#modal-root .overlay');if(ov)ov.removeAttribute('data-act');
}
/* v136：网站密码界面。浏览器/桌面安装容器内验证一次后不再弹出；刷新、新开网页也不会再出现。
   v187：开屏动画结束后才弹出，不再压在开场画面上；未通过时遮罩不可点、公告也不会弹出。
   v188：改为全屏白色门禁页，输入密码前完全遮住网站内容；暗黑模式下也保持白底黑字。
   注意：本应用是纯前端离线程序，密码与校验逻辑都在本地代码里，只能防止误触/随意翻看，
   不是安全边界；查看源码即可绕过，请勿用它保护敏感数据。 */
const SITE_PASSWORD='261129';
let siteUnlocked=false;
function passwordUnlocked(){return siteUnlocked||gateDone.password;}
function showPasswordGate(){
  if(passwordUnlocked())return;
  showModal('<div class="modal-card password-gate"><h3>网站密码</h3>'+
    '<p class="modal-hint">请输入密码后进入</p>'+
    '<input class="text-input" data-role="site-password" type="password" inputmode="numeric" autocomplete="off" placeholder="密码">'+
    '<p class="modal-hint" data-role="site-password-error" style="color:#b45c5c;margin-top:9px"></p>'+
    '<div class="modal-actions"><button class="btn primary" data-act="site-password-submit">进入</button></div></div>',true);
  const ov=$('#modal-root .overlay');if(ov)ov.removeAttribute('data-act');
  const box=$('#modal-root .modal-card'),inp=box&&$('[data-role=site-password]',box);
  if(inp){
    setTimeout(()=>safeFocus(inp),120);
    inp.addEventListener('keydown',e=>{if(e.key==='Enter')submitSitePassword(box);});
  }
}
function submitSitePassword(box){
  const inp=box&&$('[data-role=site-password]',box);
  const err=box&&$('[data-role=site-password-error]',box);
  if(inp&&inp.value.trim()===SITE_PASSWORD){
    siteUnlocked=true;
    gateDone.password=true;persistGateDone();
    closeModal();
    showAnnouncement();
    return;
  }
  if(err)err.textContent='密码错误，请重新输入';
  if(inp){inp.value='';safeFocus(inp);}
}
function openPokeModal(){
  const conv=activeConv();if(!conv)return;
  const tpls=pokeTemplates();
  if(!tpls.length){toast('拍一拍文案为空');return;}
  const name=conv.name||state.config.otherName||'对方';
  const items=tpls.map(t=>'<button class="poke-option" data-act="poke-send" data-text="'+esc(t)+'">'+esc(pokeText(t,name))+'</button>').join('');
  showModal('<div class="modal-card"><h3>拍一拍</h3><p class="modal-hint">选择一条拍一拍文案</p><div class="poke-options">'+items+'</div><div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button></div></div>');
}
function openReactionPicker(msgId){
  const found=findMessageById(msgId);
  const used=found?reactionList(found.msg).map(r=>r.emoji):[];
  const full=used.length>=MAX_REACTIONS;
  const items=REACTION_EMOJIS.map(e=>{
    const picked=used.indexOf(e)>=0;
    return '<button class="reaction-option'+(picked?' used':'')+'" data-act="reaction-pick" data-id="'+esc(msgId)+'" data-emoji="'+esc(e)+'"'+(picked||full?' disabled':'')+'>'+esc(e)+'</button>';
  }).join('');
  const hint=full?'这条消息已反馈 '+used.length+' 个 emoji，达到上限':('已反馈 '+used.length+'/'+MAX_REACTIONS+' 个，最多 '+MAX_REACTIONS+' 个');
  showModal('<div class="modal-card"><h3>情绪反应</h3><p class="modal-hint">'+esc(hint)+'</p><div class="reaction-options">'+items+'</div><div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button></div></div>');
}
function openMenu(items){
  showModal('<div class="modal-card menu">'+items.map(i=>'<button class="menu-item '+(i.danger?'danger':'')+'" data-act="'+i.act+'">'+ic(i.icon,18)+'<span>'+esc(i.label)+'</span></button>').join('')+'<button class="menu-item cancel" data-act="modal-close">取消</button></div>');
}
function pickFile(accept,cb){
  const inp=$('#file-input');inp.value='';inp.accept=accept;inp.multiple=false;inp.onchange=()=>{const f=inp.files&&inp.files[0];if(f)cb(f);};inp.click();
}
/* 多选文件（表情包批量添加）：用完复位 multiple，避免影响头像/背景/导入等单文件入口 */
function pickFiles(accept,cb){
  const inp=$('#file-input');inp.value='';inp.accept=accept;inp.multiple=true;
  inp.onchange=()=>{const fs=Array.from(inp.files||[]);inp.multiple=false;if(fs.length)cb(fs);};
  inp.click();
}
function readDataURL(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(f);});}
async function readImage(f,max){
  const src=await readDataURL(f);
  if(!max)return src;
  return new Promise(res=>{
    const img=new Image();
    img.onload=()=>{
      const scale=Math.min(1,max/Math.max(img.width,img.height));
      if(scale===1)return res(src);
      const c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      res(c.toDataURL('image/jpeg',.86));
    };
    img.onerror=()=>res(src);
    img.src=src;
  });
}
function download(name,content,mime){
  const blob=new Blob([content],{type:mime||'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function ensureGroups(names){
  names.forEach(n=>{
    const g=String(n||'').trim().slice(0,40)||'默认';
    if(!state.groups.some(x=>x.name===g))state.groups.push({name:g,blocked:false});
  });
}
/* 字卡查重键：只按内容，不按分组。图片卡用图片数据本身，文字卡用文字；
   这样同一段文字无论在哪个分组都只算一张，跨分组重复也能查出来。 */
function cardDedupKey(c){
  return String((c&&c.image)||(c&&c.text)||'').trim().toLowerCase();
}
function addCards(list){
  /* 查重视图按内容建立，并记录每个内容第一次出现时所在的分组。
     导入项若在任意分组已存在，直接判重跳过、保留原分组，不再落进「默认」造成翻倍。 */
  const homeByKey=new Map();
  state.cards.forEach(c=>{const k=cardDedupKey(c);if(k&&!homeByKey.has(k))homeByKey.set(k,c.group);});
  const keys=new Set(homeByKey.keys());
  let added=0,dup=0;
  list.forEach(item=>{
    const image=safeImageSrc(item.image);
    const owner=convById(item.owner)?item.owner:null;
    let group=String(item.group||'默认').trim().slice(0,40)||'默认';
    /* 图片卡：公用一律归表情包；专属跟随联系人的专属分组，避免混进文字池 */
    if(image&&!owner)group=STICKER_GROUP;
    else if(owner)group=contactGroupName(convById(owner));
    let subgroup=String(item.subgroup||OWN_DEFAULT_GROUP).trim().slice(0,40)||OWN_DEFAULT_GROUP;
    if(owner){
      const groups=ownGroupsOf(owner);
      if(!groups.length)groups.push({name:OWN_FALLBACK_GROUP,blocked:false});
      if(!groups.some(g=>g.name===subgroup)||(subgroup===OWN_DEFAULT_GROUP&&ownDefaultWasRemoved(owner)))subgroup=(groups[0]&&groups[0].name)||OWN_FALLBACK_GROUP;
    }
    const text=String(item.text||(image?'表情包':'')).trim();
    if(!text&&!image)return;
    const k=cardDedupKey({image:image,text:text});
    if(keys.has(k)){dup++;return;}
    ensureGroups([group]);
    keys.add(k);homeByKey.set(k,group);
    state.cards.push({id:uid(),text:text||'表情包',image:image,group:group,owner:owner,cat:typeof item.cat==='string'?item.cat.slice(0,40):null,subgroup:subgroup,createdAt:Date.now()+Math.random(),blocked:false});added++;
  });
  saveState();
  return {added:added,dup:dup};
}
function parseCardText(text){
  let group='默认',explicit=false;const out=[];
  String(text||'').split(/\r?\n/).forEach(line=>{
    const m=line.match(/^\s*【(.+?)】\s*$/)||line.match(/^\s*\[(.+?)\]\s*$/);
    if(m){group=m[1].trim()||'默认';explicit=true;return;}
    const t=line.trim();if(t)out.push({text:t,group:group,groupExplicit:explicit});
  });
  return out;
}
function cardsTXT(list){
  const cards=list||state.cards;
  const groups=state.groups.map(g=>g.name).slice();
  cards.forEach(c=>{if(!groups.includes(c.group))groups.push(c.group);});
  return groups.map(g=>{
    const items=cards.filter(c=>c.group===g);
    return '【'+g+'】\n'+items.map(c=>c.text).join('\n');
  }).join('\n\n');
}

/* ------------------------------------------------------------- appearance */
function systemPrefersDark(){
  try{return window.matchMedia('(prefers-color-scheme: dark)').matches;}catch(e){return false;}
}
/* v225：状态栏样式只由系统深浅色决定——深色 black（黑底白字）、浅色 default（白底黑字）。
   与网站主题无关。iOS 独立 App 真正的设置点在 index.html head 的内联脚本（启动时最早时机），
   这里再设一次作为其它 WebView 的兜底；绝不在 applyAppearance 中调用，避免网站切主题改状态栏。 */
function statusBarStyleFor(dark){return dark?'black':'default';}
function setStatusBarBySystem(){
  try{
    const sb=$('meta[name=apple-mobile-web-app-status-bar-style]');
    if(sb)sb.setAttribute('content',statusBarStyleFor(systemPrefersDark()));
  }catch(e){}
}
/* v226：iOS 主屏 App 运行中切系统深浅色时状态栏不跟随（meta 只在加载时读一次，iOS 又不认 theme-color）。
   唯一可行办法是检测系统偏好相对启动快照发生变化时，保存数据后 reload 一次，
   让 index.html head 内联脚本按新偏好重设状态栏 meta。仅 iOS 独立 App 参与：
   普通浏览器状态栏由浏览器控制、Android WebAPK 切深浅色会自行重建 Activity，都不该 reload。
   reload 后重新建立快照，故不会循环。 */
let bootSysDark=null;
try{bootSysDark=systemPrefersDark();}catch(e){}
function isIOSStandaloneApp(){
  try{return navigator.standalone===true;}catch(e){return false;}
}
function shouldReloadForSystemTheme(standalone,bootDark,nowDark){
  return !!(standalone&&typeof bootDark==='boolean'&&typeof nowDark==='boolean'&&nowDark!==bootDark);
}
function maybeReloadForSystemTheme(){
  let now=false;
  try{now=systemPrefersDark();}catch(e){return;}
  if(!shouldReloadForSystemTheme(isIOSStandaloneApp(),bootSysDark,now))return;
  try{saveLetterDraft();}catch(e){}
  flushSave();
  try{location.reload();}catch(e){}
}
/* v108：仅安卓独立应用（WebAPK/桌面快捷方式）锁定手动主题。
   判定必须同时满足：UA 含 Android、以 standalone/fullscreen 显示、且不是 iOS（navigator.standalone 为 iOS）。
   普通安卓浏览器标签页与所有 iOS 设备（含 iOS 主屏应用）均不命中，照旧可用「跟随系统」。 */
function androidStandalone(){
  try{
    const ua=String(navigator.userAgent||'');
    if(!/Android/i.test(ua)||navigator.standalone)return false;
    const mq=window.matchMedia;
    return !!(mq&&(mq('(display-mode: standalone)').matches||mq('(display-mode: fullscreen)').matches));
  }catch(e){return false;}
}
/* 页面实例启动时的系统主题，整个生命周期内固定不变。saveNav 始终写这个值，不再每次实时读取：
   Android 切换深浅会重建 Activity，销毁前 visibilitychange/滚动仍可能再次调用 saveNav，
   若那时读到的是「新主题」就会污染快照 sysDark，导致重建后对比一致、rebuild 判定失败。 */
const BOOT_DARK=systemPrefersDark();
/* 导航现场快照：Android 把 PWA 作为独立应用安装后，切换系统深浅模式会触发 uiMode 配置变更，
   系统重建 Activity 导致页面整页重载（网页端无法阻止）。这里把当前页面/会话/滚动位置与
   当时的系统主题一起记到 localStorage；下次启动若发现系统主题与快照不一致，即判定为
   「主题切换引起的重建」，恢复原现场并跳过开屏动画，做到无感。 */
const NAV_KEY='duihua.nav';
/* 主题切换标记：Android 在 theme change 事件与 Activity 重建之间的时序不稳定，
   快照 sysDark 可能在重建前被重写。这里在事件发生时额外打一个短时标记，
   下次启动在解析阶段（index.html 内联脚本）就隐藏开屏，并在 init 中作为重建判定依据。 */
const THEME_SWITCH_KEY='duihua.theme-switch';
function markThemeSwitch(){
  const t=String(Date.now());
  try{sessionStorage.setItem(THEME_SWITCH_KEY,t);}catch(e){}
  try{localStorage.setItem(THEME_SWITCH_KEY,t);}catch(e){}
}
function consumeThemeSwitch(){
  let t=0;
  try{t=Number(sessionStorage.getItem(THEME_SWITCH_KEY)||localStorage.getItem(THEME_SWITCH_KEY)||0);}catch(e){}
  try{sessionStorage.removeItem(THEME_SWITCH_KEY);localStorage.removeItem(THEME_SWITCH_KEY);}catch(e){}
  return !!t&&Date.now()-t<120000;
}
let navScrollTimer=null;
function readNav(){
  try{const s=localStorage.getItem(NAV_KEY);if(!s)return null;const o=JSON.parse(s);return o&&typeof o==='object'?o:null;}catch(e){return null;}
}
function saveNav(patch){
  try{
    const cur=readNav()||{};
    const sc=$('#chat-scroll');
    const data={
      screen:ui.screen||cur.screen||'conversations',
      convId:ui.convId||cur.convId||null,
      scroll:typeof (patch&&patch.scroll)==='number'?patch.scroll:(sc?sc.scrollTop:(typeof cur.scroll==='number'?cur.scroll:0)),
      sysDark:BOOT_DARK,
      /* v194：把当前会话的分页展开条数随导航快照保存，重建后按同一窗口恢复滚动位置 */
      chatVisible:ui.convId&&ui.chatVisible&&ui.chatVisible[ui.convId]?ui.chatVisible[ui.convId]:(typeof cur.chatVisible==='number'?cur.chatVisible:0),
      ts:Date.now()
    };
    if(patch)Object.keys(patch).forEach(k=>{if(k!=='scroll'&&k!=='chatVisible')data[k]=patch[k];});
    localStorage.setItem(NAV_KEY,JSON.stringify(data));
  }catch(e){}
}
/* v224：系统状态栏完全交给系统原生——浅色保持浅色、深色保持深色，不受网站主题影响。
   JS 不再改写 apple-mobile-web-app-status-bar-style，也不动态插入/覆盖 theme-color；
   index.html 里预置的静态 meta（default + 按系统偏好 media 的 theme-color）由系统原生处理。 */
/* v140：聊天背景按会话独立。图片挂在滚动容器上，滚动时背景不跟随移动；
   暗色模式把半透明黑层作为第一层，只压暗背景不影响消息。切换会话时由 renderChat 调用。 */
function applyChatBackground(){
  const bg=$('#chat-scroll');if(!bg)return;
  const conv=activeConv();
  const bgSrc=safeBackgroundCSS(conv&&conv.background);
  if(bgSrc){
    let dark=false;
    try{
      const th=state.config.theme;
      dark=th==='dark'||(th==='auto'&&systemPrefersDark());
    }catch(e){}
    const veil=dark?'linear-gradient(rgba(0,0,0,.42),rgba(0,0,0,.42)),':'';
    bg.style.backgroundImage=veil+'url("'+bgSrc+'")';
  }else bg.style.backgroundImage='';
}
/* v173：把配色映射到站点语义色变量。深→浅四阶分别用于强调、描边、气泡与底色。
   只在浅色主题写入内联变量；暗黑模式一律清除，保证暗黑外观完全不变。 */
const PALETTE_VARS=['--outer','--bg','--surface','--surface-2','--muted','--line','--line-strong',
  '--bubble-mine','--bubble-theirs','--shadow','--switch-off','--surface-50','--line-50','--accent'];
function applyPalette(dark){
  const root=document.documentElement.style;
  const p=paletteById(state.config.palette);
  /* v174：仅在浅色 + 非默认配色时打标记，用来提高说明文字的可读性；默认/暗黑保持原样 */
  document.documentElement.classList.toggle('palette-active',!!p&&!dark);
  if(dark||!p){PALETTE_VARS.forEach(k=>root.removeProperty(k));return null;}
  const main=p.colors[0],mid=p.colors[1],light=p.colors[2],pale=p.colors[3];
  root.setProperty('--outer',light);
  root.setProperty('--bg',pale);
  root.setProperty('--surface',pale);
  root.setProperty('--surface-2',light);
  root.setProperty('--muted',paletteDarken(main,.58));
  root.setProperty('--line',paletteRGBA(mid,.45));
  root.setProperty('--line-strong',paletteRGBA(main,.55));
  /* v175：对方气泡恒为白色；我方气泡用加深后的主色，保证白字可读且随配色变化 */
  root.setProperty('--bubble-mine',paletteDarken(main,.72));
  root.setProperty('--bubble-theirs','#ffffff');
  root.setProperty('--shadow','0 12px 34px '+paletteRGBA(main,.14));
  root.setProperty('--switch-off',light);
  root.setProperty('--surface-50',paletteRGBA(pale,.5));
  root.setProperty('--line-50',paletteRGBA(mid,.45));
  root.setProperty('--accent',main);
  return p;
}
function applyAppearance(){
  const c=state.config;
  const dark=c.theme==='dark'||(c.theme==='auto'&&systemPrefersDark());
  document.documentElement.dataset.theme=dark?'dark':'light';
  /* 独立 App 标记：iOS 用 navigator.standalone，其它 PWA 用 display-mode；顶栏据此下拉并与系统栏同色 */
  let standalone=false;
  try{standalone=!!(navigator.standalone||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches));}catch(e){}
  document.documentElement.classList.toggle('standalone',standalone);
  /* v224：系统状态栏不参与任何网站逻辑——由系统按自身浅/深色偏好原生绘制，
     网站主题切换（含开屏）都不改写状态栏 meta，也不动态覆盖 theme-color。 */
  /* 字号、配色与字体固定由样式表控制，清除旧版本可能残留的覆盖 */
  const root=document.documentElement.style;
  ['--accent','--fs','--font-base','--font-bubble'].forEach(k=>root.removeProperty(k));
  /* v173：浅色主题套用所选配色；暗黑模式不写任何覆盖变量，保持原样 */
  applyPalette(dark);
  let st=$('#custom-style');
  if(!st){st=document.createElement('style');st.id='custom-style';document.head.appendChild(st);}
  /* 气泡代码只编译到聊天区；预览使用同一编译函数，仅作用域不同 */
  st.textContent=compileBubbleCSS(c.bubbleCSS,'.chat-canvas');
  /* 有自定义代码时给消息节点确定宽度的布局上下文，max-width:80% 才不会收缩成竖排 */
  document.documentElement.classList.toggle('custom-bubble',!!String(c.bubbleCSS||'').trim());
  /* v140：聊天背景按会话独立，由 applyChatBackground 统一处理 */
  applyChatBackground();
  /* 清理旧版本留在消息容器上的背景，避免两层背景叠加 */
  const oldBg=$('#chat-bg');
  if(oldBg)oldBg.style.backgroundImage='';
  /* 主题切换常伴随 Android Activity 重建，顺带校正底栏节点与显隐状态 */
  ensureTabbar();
}

/* ------------------------------------------------------------------- sound */
let audioCtx=null;
function beep(){
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    audioCtx=audioCtx||new AC();
    if(audioCtx.state==='suspended')audioCtx.resume();
    const t=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type='sine';o.frequency.setValueAtTime(680,t);o.frequency.exponentialRampToValueAtTime(430,t+.1);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.17);
    o.connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+.18);
  }catch(e){}
}
function playSendSound(){
  /* v117：发送是用户主动操作，不再被 document.hidden 误判为后台而静音；只由开关控制 */
  if(!state.config.soundEnabled)return;
  beep();
}
/* v119：Web Audio 不可用或被自动播放策略拦截时的兜底提示音（运行时生成短 WAV） */
function playNotifyFallback(){
  try{
    const rate=8000,dur=.34,len=Math.floor(rate*dur);
    const buf=new ArrayBuffer(44+len*2),v=new DataView(buf);
    const str=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
    str(0,'RIFF');v.setUint32(4,36+len*2,true);str(8,'WAVE');str(12,'fmt ');
    v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
    v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);
    str(36,'data');v.setUint32(40,len*2,true);
    for(let i=0;i<len;i++){
      const t=i/rate,phase=t<.16?t:t-.16,f=t<.16?880:660;
      const env=Math.min(1,phase/.012)*Math.max(0,1-phase/.15);
      v.setInt16(44+i*2,Math.sin(2*Math.PI*f*t)*14000*env,true);
    }
    const url=URL.createObjectURL(new Blob([buf],{type:'audio/wav'}));
    const a=new Audio(url);a.volume=.7;
    const done=()=>{try{URL.revokeObjectURL(url);}catch(e){}};
    a.onended=done;a.onerror=done;
    const p=a.play();if(p&&p.catch)p.catch(done);
  }catch(e){}
}
/* v118：收到新消息时的提醒音（页面进程存活时可播放）。系统通知栏的提示音由浏览器/安卓系统控制，网页无法设置。 */
function playNotifySound(){
  const c=state.config;
  if(!c.notifySoundEnabled)return;
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC){playNotifyFallback();return;}
    audioCtx=audioCtx||new AC();
    const play=()=>{
      const t=audioCtx.currentTime;
      [880,660].forEach((f,i)=>{
        const at=t+i*.16,o=audioCtx.createOscillator(),g=audioCtx.createGain();
        o.type='sine';o.frequency.setValueAtTime(f,at);
        g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.07,at+.015);g.gain.exponentialRampToValueAtTime(.0001,at+.14);
        o.connect(g).connect(audioCtx.destination);o.start(at);o.stop(at+.15);
      });
    };
    if(audioCtx.state==='suspended'){
      const p=audioCtx.resume();
      if(p&&p.then)p.then(()=>{if(audioCtx&&audioCtx.state==='running')play();else playNotifyFallback();}).catch(()=>playNotifyFallback());
      else if(audioCtx.state==='running')play();else playNotifyFallback();
    }else play();
  }catch(e){playNotifyFallback();}
}
/* 首次用户操作时解锁音频上下文，避免第一次收到消息时浏览器拦截自动播放 */
function unlockAudio(){
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    audioCtx=audioCtx||new AC();
    if(audioCtx.state==='suspended')audioCtx.resume();
  }catch(e){}
}
['pointerdown','keydown'].forEach(ev=>{try{document.addEventListener(ev,unlockAudio,{once:true,passive:true});}catch(e){}});

/* ------------------------------------------------------------------ voice */
function fmtDur(sec){return Math.max(1,Math.round(Number(sec)||1))+'″';}
function messagePreview(m){
  if(!m)return '暂无消息';
  if(m.image)return m.type==='photo'?'[图片]':'[表情包]';
  if(m.type==='poke')return '[拍一拍] '+m.text;
  if(m.type==='ignored')return '[已读不回] '+m.text;
  if(m.type==='quiz')return '[问卷] '+(m.quiz&&m.quiz.title||m.text||'');
  return m.audio?'[语音] '+fmtDur(m.duration):m.text;
}
function quoteTextOf(m){
  if(!m)return '';
  let t=m.text||'';
  if(m.type==='photo')t='[图片]';
  else if(m.image)t='[表情包]';
  else if(m.audio)t='[语音] '+fmtDur(m.duration);
  else if(m.type==='poke')t='[拍一拍] '+t;
  else if(m.type==='ignored')t='[已读不回] '+t;
  else if(m.type==='quiz')t='[问卷] '+((m.quiz&&m.quiz.title)||t);
  return t.length>42?t.slice(0,42)+'…':t;
}
/* 引用图片/表情包时显示原图小缩略图，而不是 "[表情包]" 文字。
   优先按 quoteId 找原文；旧备份没有 ID 时沿用文本回溯。 */
function quoteSourceMessage(m,conv){
  if(!m||!m.quote||!conv)return null;
  const id=findQuoteSourceId(m,conv);
  return id?convMessages(conv).find(x=>x.id===id):null;
}
function quoteThumbHTML(src){
  if(!src||!src.image)return '';
  const alt=src.type==='photo'?'图片':'表情包';
  return '<img class="quote-thumb" src="'+esc(src.image)+'" alt="'+alt+'缩略图">';
}
function voiceWaveHTML(){
  let s='';for(let i=0;i<14;i++)s+='<i style="--d:-'+(i*.085).toFixed(3)+'s"></i>';
  return '<span class="voice-wave">'+s+'</span>';
}
function voiceBubbleHTML(m){
  return '<div class="bubble msg-bubble voice-bubble'+(ui.voicePlayingId===m.id?' playing':'')+'" data-act="voice-play" data-msg-id="'+esc(m.id)+'" role="button" aria-label="播放语音">'+
    voiceWaveHTML()+'<span class="voice-dur">'+fmtDur(m.duration)+'</span></div>';
}
function recordingHTML(){
  return '<div class="voice-panel" id="voice-panel">'+
    '<div class="voice-rec-head"><span class="rec-dot"></span><span>录音中</span><span class="rec-time" id="rec-time">'+fmtDur(ui.recording.sec)+'</span></div>'+
    '<div class="rec-wave">'+voiceWaveHTML()+'</div>'+
    '<div class="voice-rec-actions"><button class="btn ghost" data-act="voice-cancel">取消</button><button class="btn primary" data-act="voice-send">发送</button></div>'+
  '</div>';
}
function updateRecordTimer(){
  const el=$('#rec-time');if(el&&ui.recording)el.textContent=fmtDur(ui.recording.sec);
}
function stopMicStream(r){
  try{if(r&&r.stream)r.stream.getTracks().forEach(t=>{try{t.stop();}catch(e){}});}catch(e){}
}
function cleanupVoice(r){
  clearInterval(r.timer);r.timer=null;
  stopMicStream(r);
  if(ui.recording===r)ui.recording=null;
}
function finalizeVoice(r){
  if(r.finished)return;r.finished=true;
  setTimeout(()=>{
    const dur=Math.max(1,Math.round((Date.now()-r.startedAt)/1000));
    const wasCurrent=ui.recording===r;
    cleanupVoice(r);
    if(wasCurrent)renderChat(true);
    if(!r.send)return;
    if(!r.chunks.length){toast('录音失败');return;}
    const blob=new Blob(r.chunks,{type:(r.recorder&&r.recorder.mimeType)||'audio/webm'});
    const reader=new FileReader();
    reader.onload=()=>{
      const conv=convById(r.convId)||activeConv();
      /* 仅发送可收听的语音条，不做语音转文本；text 为占位文案，用于引用/导出展示 */
      const msg={id:uid(),role:'user',text:'语音消息',ts:Date.now(),received:true,read:false,memberId:null,quote:null,audio:String(reader.result),duration:dur};
      convMessages(conv).push(msg);
      maybeSystemReaction(msg.id,conv.id);
      const draftEl=$('#draft');if(draftEl){draftEl.value='';if(!ui.draftComposing)autoGrow(draftEl);}
      ui.draft='';ui.draftConv=conv.id;saveState();playSendSound();
      if(!appendUserMessageDOM(msg,conv))renderChat();
      triggerReply(false,conv.id);
      const d=$('#draft');safeFocus(d);
    };
    reader.onerror=()=>toast('录音失败');
    reader.readAsDataURL(blob);
  },420);
}
function stopVoiceRecording(send){
  const r=ui.recording;if(!r||r.stopping)return;
  r.stopping=true;if(typeof send==='boolean')r.send=send;
  clearInterval(r.timer);r.timer=null;
  if(r.recorder&&r.recorder.state!=='inactive'){
    try{r.recorder.stop();}catch(e){finalizeVoice(r);}
  }else finalizeVoice(r);
}
async function startVoice(){
  if(ui.recording)return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){toast('麦克风功能未打开');return;}
  const conv=activeConv();if(!conv){toast('请先添加联系人');return;}
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}
  catch(e){toast(e&&e.name==='NotFoundError'?'未检测到麦克风':'麦克风功能未打开');return;}
  const r={convId:conv.id,stream:stream,chunks:[],startedAt:Date.now(),sec:0,timer:null,recorder:null,send:true,stopping:false,finished:false};
  let mime='';
  const types=['audio/webm;codecs=opus','audio/webm','audio/mp4'];
  for(let i=0;i<types.length;i++){
    if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(types[i])){mime=types[i];break;}
  }
  try{r.recorder=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);}
  catch(e){stopMicStream(r);toast('麦克风功能未打开');return;}
  r.recorder.ondataavailable=e=>{if(e.data&&e.data.size)r.chunks.push(e.data);};
  r.recorder.onstop=()=>finalizeVoice(r);
  ui.recording=r;
  try{r.recorder.start();}
  catch(e){cleanupVoice(r);toast('麦克风功能未打开');return;}
  r.timer=setInterval(()=>{
    const s=Math.floor((Date.now()-r.startedAt)/1000);r.sec=s;updateRecordTimer();
    if(s>=60)stopVoiceRecording(true);
  },200);
  renderChat(true);
}
function playVoice(m,bubble){
  if(!m||!m.audio)return;
  if(ui.voiceAudio){try{ui.voiceAudio.pause();}catch(e){}ui.voiceAudio=null;}
  $$('.voice-bubble').forEach(b=>b.classList.remove('playing'));
  if(ui.voicePlayingId===m.id){ui.voicePlayingId=null;return;}
  ui.voicePlayingId=m.id;
  if(bubble)bubble.classList.add('playing');
  const a=new Audio(m.audio);ui.voiceAudio=a;
  a.onended=()=>{
    if(ui.voicePlayingId===m.id)ui.voicePlayingId=null;
    if(ui.voiceAudio===a)ui.voiceAudio=null;
    if(bubble)bubble.classList.remove('playing');
  };
  a.play().catch(()=>{
    ui.voicePlayingId=null;ui.voiceAudio=null;
    if(bubble)bubble.classList.remove('playing');
    toast('播放失败');
  });
}

/* ------------------------------------------------------------ chat engine */
function randomMember(conv){
  const ms=((conv||activeConv())&&(conv||activeConv()).members)||[];
  return ms.length?ms[Math.floor(Math.random()*ms.length)]:null;
}
/* 文字类抽取池：字卡（含用户自定义分组与 emoji 文字卡）+ 灵感拾取。
   表情包单独成池（stickerCards），与文字类并列作为系统回复的独立来源，不再混入此处被稀释。
   cardPoolParts 保留两类边界，供 30%/30%/30%/10% 分类抽取使用；cardPool 仍是合并后的文字池。 */
/* v111：回复字卡池 = 公用字卡（owner 为空）+ 当前联系人自己的专属字卡（owner===convId）。
   其他联系人的专属字卡一律不进池；convId 无效时退化为只用公用字卡，保持旧行为。 */
function replyOwnerId(convId){return convById(convId)?convId:null;}
/* v123：只有用户新增的联系人（inspOwn）才有专属灵感拾取分类；
   未新增联系人时不存在任何专属分类，全部逻辑与旧版一致。 */
function inspirationOwnerId(convId){
  const conv=convById(convId);
  return conv&&conv.type==='single'&&conv.inspOwn?conv.id:null;
}
function ownInspirationConvs(){return (state.conversations||[]).filter(c=>c.type==='single'&&c.inspOwn);}
/* 专属联系人只用自己分类里的灵感；其余（含默认联系人、群聊与无效会话）继续只用公共灵感 */
function inspirationPool(convId){
  const owner=inspirationOwnerId(convId);
  return (state.inspiration||[]).filter(c=>c&&String(c.text||'').trim()&&(owner?c.owner===owner:!c.owner));
}
function cardPoolParts(convId){
  const blocked=new Set(state.groups.filter(g=>g.blocked).map(g=>g.name));
  const ownId=replyOwnerId(convId);
  /* 专属图片卡单独进表情包池（stickerPool），不混进文字池；公用卡维持原过滤规则 */
  const cards=state.cards.filter(c=>
    (!c.owner||c.owner===ownId)&&!c.blocked&&c.group!==POKE_GROUP&&c.group!==STICKER_GROUP&&
    !blocked.has(c.group)&&!(c.owner&&c.image)&&(!c.image||c.text));
  /* v171：灵感拾取关闭时，公共与联系人专属灵感都不进入任何抽取池（含「完全随机」与系统日记） */
  const insp=state.config.inspirationEnabled===false?[]:inspirationPool(convId).map(c=>({text:String(c.text),image:null}));
  return {cards:cards,insp:insp};
}
function cardPool(convId){
  const parts=cardPoolParts(convId);
  return parts.cards.concat(parts.insp);
}
// 拼字：按用户选择的 1-2 / 2-3 / 3-4 随机决定词段个数，再从用户可编辑词库中完全随机不重复抽取，无任何概率权重
function spellText(){
  const pool=(state.spellWords&&state.spellWords.length)?state.spellWords:DEFAULT_SPELL_WORDS;
  const range=state.config.spellCount==='1-2'?[1,2]:(state.config.spellCount==='3-4'?[3,4]:[2,3]);
  const n=range[0]+Math.floor(Math.random()*(range[1]-range[0]+1));
  const used=new Set(),parts=[];
  while(parts.length<n){
    /* 词库不足时允许复用，避免 while 因凑不满 n 而死循环卡死页面 */
    if(used.size>=pool.length){parts.push(pool[Math.floor(Math.random()*pool.length)]);continue;}
    const i=Math.floor(Math.random()*pool.length);
    if(used.has(i))continue;
    used.add(i);parts.push(pool[i]);
  }
  return parts.join(SEPS[Math.floor(Math.random()*SEPS.length)]);
}
/* v161 系统文字来源规则（按「单/多联系人」×「是否有专属字卡」×「拼字开关」六档）：
   ① 单联系人：拼字开 = 公共字卡30/公共灵感20/拼字20/完全随机30；拼字关 = 公共字卡30/公共灵感30/完全随机40。
   ② 多联系人且有专属字卡：拼字关 = 公共20/专属字卡30/专属灵感20/公共灵感不抽/完全随机30；
                          拼字开 = 公共15/专属字卡30/专属灵感15/拼字10/公共灵感不抽/完全随机30。
   ③ 多联系人且无专属字卡：拼字开 = 公共字卡30/专属灵感20/拼字20/公共灵感不抽/完全随机30；
                          拼字关 = 公共字卡45/专属灵感35/公共灵感不抽/完全随机20。
   公共灵感仅在单联系人档参与；多联系人档权重表不含 pubInsp，即「公共灵感拾取完全不抽取」。
   某来源池为空时，其权重按占比分摊给其它可用来源；完全随机从所有可见字卡/灵感/拼字按条目等概率抽。
   表情包仍由 pickReplyContents 按 STICKER_REPLY_RATE 单独判定，不参与这里的权重。 */
function singleConversation(){
  return (state.conversations||[]).filter(c=>c.type!=='group').length<=1;
}
/* v171：灵感拾取关闭时移除灵感来源（公共 inspPublic + 联系人专属 insp），
   并把这两项原本的权重等额平分给其余仍在参与抽取的项目，权重总和保持 100。 */
function inspirationWeightsOff(w){
  if(state.config.inspirationEnabled!==false)return w;
  const out=Object.assign({},w),freed=[];
  Object.keys(out).forEach(k=>{if(k==='insp'||k==='inspPublic'){freed.push(Number(out[k])||0);delete out[k];}});
  const sum=freed.reduce((a,b)=>a+b,0),keys=Object.keys(out);
  if(sum>0&&keys.length){const each=sum/keys.length;keys.forEach(k=>{out[k]=(Number(out[k])||0)+each;});}
  return out;
}
function replySourceWeights(convId){
  const parts=cardPoolParts(convId);
  const ownId=replyOwnerId(convId);
  const hasOwn=parts.cards.some(c=>c.owner===ownId);
  const spell=!!state.config.spellEnabled;
  const single=singleConversation();
  let w;
  if(single){
    /* 单独只有一位联系人：用公共灵感，无视专属字卡/专属灵感分类 */
    w=spell?{pub:30,inspPublic:20,spell:20,random:30}:{pub:30,inspPublic:30,random:40};
  }else if(hasOwn){
    /* 多位联系人且有专属字卡：公共灵感完全不抽 */
    w=spell?{pub:15,own:30,insp:15,spell:10,random:30}:{pub:20,own:30,insp:20,random:30};
  }else{
    /* 多位联系人但无专属字卡：公共灵感完全不抽 */
    w=spell?{pub:30,insp:20,spell:20,random:30}:{pub:45,insp:35,random:20};
  }
  return {weights:inspirationWeightsOff(w),parts:parts,ownId:ownId,hasOwn:hasOwn,spell:spell,single:single};
}
/* v162：本函数只产出「文字」内容。拍一拍(8%)与表情包(20%)已改为在 finishReply 中各自独立
   按概率生成、作为单独消息发送，不进入文字池、不占用文字条数，故此处不再含任何 sticker 逻辑。
   textOnly 参数保留仅为兼容旧调用，不再影响结果。 */
function pickCards(n,textOnly,convId){
  const info=replySourceWeights(convId);
  const weights=info.weights,parts=info.parts,ownId=info.ownId,spell=info.spell;
  const publicCards=parts.cards.filter(c=>!c.owner);
  const ownCards=parts.cards.filter(c=>c.owner===ownId);
  /* v161 灵感拆成两个独立池：专属灵感=inspOwn 联系人 owner===convId 条目；公共灵感=owner 为空条目 */
  /* v171：开关关闭时公共与专属灵感池一律视为空，任何来源都不会带出灵感内容 */
  const inspOn=state.config.inspirationEnabled!==false;
  const ownInspiration=(inspOn&&inspirationOwnerId(convId)?state.inspiration:[]).filter(c=>c&&String(c.text||'').trim()&&c.owner===ownId);
  const inspItems=ownInspiration.map(c=>({text:String(c.text||''),image:null}));
  const publicInspiration=(inspOn?state.inspiration:[]).filter(c=>c&&!c.owner&&String(c.text||'').trim());
  const publicInspItems=publicInspiration.map(c=>({text:String(c.text||''),image:null}));
  /* 「完全随机」的条目来源：所有可见字卡 + 该会话可见灵感 +（拼字开时）一条拼字结果 */
  const randomItems=parts.cards.concat(parts.insp);
  const hasText=publicCards.length>0||ownCards.length>0||inspItems.length>0||publicInspItems.length>0||spell;
  if(!hasText)return[{text:'…',image:null}];
  /* 各来源按可用性保留权重；空来源的权重记入分摊池，最后按比例分给可用来源 */
  const avail={};
  let taken=0;
  const put=(key,ok)=>{if(ok&&weights[key]>0){avail[key]=weights[key];taken+=weights[key];}else avail[key]=0;};
  put('pub',publicCards.length>0);
  put('own',ownCards.length>0);
  put('insp',inspItems.length>0);
  put('inspPublic',publicInspItems.length>0);
  put('spell',spell);
  put('random',randomItems.length>0||spell);
  const free=100-taken;
  const keys=Object.keys(avail).filter(k=>avail[k]>0);
  keys.forEach(k=>{avail[k]+=free*(avail[k]/taken||0);});
  const total=keys.reduce((a,k)=>a+avail[k],0)||100;
  const usedPub=new Set(),usedOwn=new Set(),usedInsp=new Set(),usedInspPublic=new Set(),usedRandom=new Set(),out=[];
  const takeFrom=(list,used)=>{
    let left=[];for(let i=0;i<list.length;i++)if(!used.has(i))left.push(i);
    if(!left.length){left=list.map((_,i)=>i);} /* 池耗尽后允许复用，避免死循环 */
    const idx=left[Math.floor(Math.random()*left.length)];used.add(idx);
    const p=list[idx];return{text:p.text||'',image:p.image||null};
  };
  const takeSpell=()=>({text:spellText(),image:null});
  const pickByWeight=()=>{
    let r=Math.random()*total;
    for(const k of keys){r-=avail[k];if(r<0)return k;}
    return keys[keys.length-1];
  };
  while(out.length<n){
    if(!keys.length){out.push({text:'…',image:null});continue;}
    const src=pickByWeight();
    /* 只读诊断钩子：测试时可置 window.__pickTrace=[] 收集每次来源，产品默认不启用 */
    if(window.__pickTrace)window.__pickTrace.push(src);
    if(src==='pub')out.push(takeFrom(publicCards,usedPub));
    else if(src==='own')out.push(takeFrom(ownCards,usedOwn));
    else if(src==='insp')out.push(takeFrom(inspItems,usedInsp));
    else if(src==='inspPublic')out.push(takeFrom(publicInspItems,usedInspPublic));
    else if(src==='spell')out.push(takeSpell());
    else{
      /* 完全随机：所有可见字卡/灵感条目 + 一条拼字结果按条目等概率 */
      const left=[];for(let i=0;i<randomItems.length;i++)if(!usedRandom.has(i))left.push(i);
      const pool=left.length?left:randomItems.map((_,i)=>i);
      const totalItems=pool.length+(spell?1:0);
      if(!totalItems){out.push({text:'…',image:null});continue;}
      const k=Math.floor(Math.random()*totalItems);
      if(k<pool.length){const i=pool[k];usedRandom.add(i);const p=randomItems[i];out.push({text:p.text||'',image:p.image||null});}
      else out.push(takeSpell());
    }
  }
  return out;
}
function pokeTemplates(){
  const blocked=new Set(state.groups.filter(g=>g.blocked).map(g=>g.name));
  return state.cards.filter(c=>c.group===POKE_GROUP&&!c.blocked&&!blocked.has(c.group)).map(c=>c.text);
}
function pokeText(tpl,replacement){
  return String(tpl||'').split('对方').join(replacement||'对方');
}
function pushPoke(role,text){
  const conv=activeConv();if(!conv)return;
  convMessages(conv).push({id:uid(),role:role,type:'poke',text:text,ts:Date.now(),read:false,memberId:null,quote:null});
  saveState();
}
/* 用户手动发送用的表情包：屏蔽分组不影响手动挑选（屏蔽仅针对系统自动回复）
   v112：与系统回复池同样按联系人归属分开——字卡库（公用分组）添加的表情包为公用池，
   所有联系人聊天页都能看到并手动发送；专属字卡里添加的表情包为单独池，
   仅在该联系人自己的聊天页出现，别人的专属表情包一律不显示。 */
function stickerCards(convId){
  const ownId=replyOwnerId(convId);
  return state.cards.filter(c=>c.image&&!c.blocked&&
    ((c.group===STICKER_GROUP&&!c.owner)||(ownId&&c.owner===ownId)));
}
/* 系统回复用的表情包池：与 cardPool 一致遵守分组屏蔽；被屏蔽分组的表情包不参与系统回复 */
function stickerPool(convId){
  const blocked=new Set(state.groups.filter(g=>g.blocked).map(g=>g.name));
  const ownId=replyOwnerId(convId);
  /* v111：公用表情包 + 当前联系人专属图片卡；别人专属图片卡不参与 */
  return state.cards.filter(c=>!c.blocked&&!blocked.has(c.group)&&c.image&&
    ((c.group===STICKER_GROUP&&!c.owner)||(ownId&&c.owner===ownId)));
}
/* 随机取一张可用表情包，作为一条独立消息；无可用表情包返回 null */
function pickSticker(convId){
  const list=stickerPool(convId);
  if(!list.length)return null;
  const c=list[Math.floor(Math.random()*list.length)];
  return {text:c.text||'表情包',image:c.image||null};
}
/* v162：文字内容组合。拍一拍与表情包已各自独立按 8%/20% 在 finishReply 中作为单独消息发送，
   不占文字条数、不受来源权重影响，故这里只按连句档位产出 n 条纯文字。 */
function pickReplyContents(n,stickerHit,convId){
  return pickCards(n,true,convId);
}
function openStickerPicker(){
  const conv=activeConv();
  const list=stickerCards(conv&&conv.id);
  if(!list.length){toast('表情包为空，请到字卡库或专属字卡添加');return;}
  const items=list.map(c=>'<button class="sticker-option'+(c.owner?' own':'')+'" data-act="sticker-send" data-id="'+esc(c.id)+'" title="'+(c.owner?'专属表情包（仅本联系人）':'公用表情包')+'"><img src="'+esc(c.image)+'" alt="表情包"></button>').join('');
  showModal('<div class="modal-card"><h3>表情包</h3><p class="modal-hint">公用表情包所有联系人可用；带「专」角标的是本联系人的专属表情包</p><div class="sticker-picker">'+items+'</div><div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button></div></div>');
}
/* 拼字分隔符：只用逗号，其余符号（顿号/省略号/间隔号/波浪号/斜杠）全部移除 */
const SEPS=['，'];
/* ------------------------------------------------------------- diary data */
function diaryDay(key){
  if(!state.diary)state.diary={};
  if(!state.diary[key])state.diary[key]={quota:diaryQuota(),entries:[],slots:[]};
  const day=state.diary[key];
  if(!day.entries)day.entries=[];
  if(!Array.isArray(day.slots))day.slots=[];
  if(!day.quota)day.quota=diaryQuota();
  return day;
}
function selfDiaryCount(key){const d=state.diary&&state.diary[key];return d&&d.entries?d.entries.filter(e=>e.who==='self').length:0;}
/* v109：按联系人统计对方小记。convId 为空时统计全部（兼容旧的合计口径）。 */
function otherDiaryCount(key,convId){
  const d=state.diary&&state.diary[key];
  if(!d||!d.entries)return 0;
  return d.entries.filter(e=>e.who==='other'&&(convId?e.convId===convId:true)).length;
}
function diaryConvIds(){return (state.conversations||[]).filter(c=>c.type!=='group').map(c=>c.id);}
/* 系统日记内容：从用户字卡 / 拼字卡 / 灵感拾取中纯随机取一条，三源等权；均为空时的兜底短句 */
function systemDiaryText(convId){
  const spell=!!state.config.spellEnabled;
  /* v111：按联系人取字卡池，专属小记只用公用卡 + 该联系人自己的专属卡 */
  const parts=cardPoolParts(convId);
  const cards=parts.cards;
  /* v171：灵感拾取关闭时公共与专属灵感都不参与系统日记，与聊天/信件保持一致。
     这里必须走 cardPoolParts（已按开关过滤），不能直接调 inspirationPool 绕过开关。 */
  const insp=parts.insp;
  const pool=[];
  if(cards.length)pool.push(()=>{const p=cards[Math.floor(Math.random()*cards.length)];return String(p.text||'').trim();});
  if(spell)pool.push(()=>spellText());
  if(insp.length)pool.push(()=>String(insp[Math.floor(Math.random()*insp.length)].text).trim());
  if(!pool.length)return '今天也在想你';
  const text=pool[Math.floor(Math.random()*pool.length)]();
  return String(text||'').trim()||'今天也在想你';
}
/* 系统写一条日记到「对方」区：心情 emoji 与状态都从共用池随机，且严格遵守当天额度；
   系统只写 other 区，绝不改动用户 self 区的任何记录 */
function writeSystemDiary(key,convId){
  key=key||todayKey();
  convId=convId||diaryConvIds()[0]||null;
  if(!convId)return false;
  const conv=convById(convId);if(!conv)return false;
  const day=diaryDay(key);
  if(otherDiaryCount(key,convId)>=day.quota)return false;
  /* 硬间隔：距该联系人上一条系统记录不足 3 小时一律不写，定时器/回前台补写/跨天都同样受约束 */
  if(Date.now()-lastSystemDiaryTs(convId)<DIARY_MIN_GAP_MS)return false;
  const statuses=(state.diaryStatuses&&state.diaryStatuses.length)?state.diaryStatuses:clone(DEFAULT_DIARY_STATUSES);
  day.entries.push({
    id:uid(),who:'other',convId:convId,
    emoji:DIARY_MOOD_EMOJIS[Math.floor(Math.random()*DIARY_MOOD_EMOJIS.length)],
    status:statuses[Math.floor(Math.random()*statuses.length)],
    text:systemDiaryText(convId),ts:Date.now()
  });
  saveState();
  if(ui.screen==='calendar')renderCalendar();
  return true;
}
/* 系统全天调度：每天为「对方」区随机安排 1-5 次写入时刻，分段散布在 24 小时内且相邻至少相隔 3 小时；
   写入前再做一次 3 小时硬校验（跨天同样生效），到点即写，回前台由 reconcileBackground 对账补写 */
function ensureDiarySlots(day){
  if(!diarySlotsValid(day.slots,day.quota))day.slots=makeDiarySlots(day.quota);
  else day.slots=day.slots.slice().sort((a,b)=>a-b);
}
/* v109：系统小记按联系人分别记录。每天按共享的 slots 时刻，到点给每位尚未满额度、
   且距各自上一条记录满 3 小时的联系人各写一条；调度只需覆盖“最靠近的下一个可写时刻”。 */
function writeSystemDiaryForAll(key){
  diaryConvIds().forEach(id=>writeSystemDiary(key,id));
}
function nextDiarySlotMs(day,afterMin){
  const now=new Date();const nowMin=now.getHours()*60+now.getMinutes();
  const future=day.slots.filter(min=>min>nowMin).sort((a,b)=>a-b);
  if(!future.length)return 0;
  const slotAt=new Date(now.getFullYear(),now.getMonth(),now.getDate(),Math.floor(future[0]/60),future[0]%60,0).getTime();
  /* v189：每位联系人独立计算最早可写时刻，取所有仍未满额度联系人中的最小值。
     旧逻辑对所有联系人取 max，只要第一位刚写过就把其他联系人一并推迟到 3 小时后。 */
  const ids=diaryConvIds().filter(id=>otherDiaryCount(todayKey(),id)<day.quota);
  if(!ids.length)return slotAt;
  let next=Infinity;
  ids.forEach(id=>{next=Math.min(next,Math.max(slotAt,lastSystemDiaryTs(id)+DIARY_MIN_GAP_MS));});
  return next===Infinity?slotAt:next;
}
function scheduleDiaryWrites(){
  clearTimeout(ui.diaryTimer);ui.diaryTimer=null;ui.diaryNextAt=0;
  const key=todayKey(),day=diaryDay(key);
  const anyNeed=diaryConvIds().some(id=>otherDiaryCount(key,id)<day.quota);
  if(!anyNeed)return;
  ensureDiarySlots(day);
  const next=nextDiarySlotMs(day);
  if(!next)return;/* 今日剩余时刻已过，等 reconcile 补写，不再空转定时器 */
  ui.diaryNextAt=next;
  ui.diaryTimer=setTimeout(()=>{
    ui.diaryTimer=null;ui.diaryNextAt=0;
    writeSystemDiaryForAll(key);
    scheduleDiaryWrites();
  },Math.max(1000,next-Date.now()));
}
function reconcileDiary(){
  const key=todayKey(),day=diaryDay(key);
  const now=new Date(),nowMin=now.getHours()*60+now.getMinutes();
  ensureDiarySlots(day);
  /* 已到点的时刻补写；3 小时间隔（writeSystemDiary 内）与每人当天额度共同约束 */
  day.slots.forEach(min=>{if(min<=nowMin)writeSystemDiaryForAll(key);});
  scheduleDiaryWrites();
}
/* --------------------------------------------------------- notifications */
let swReg=null;
let deferredInstallPrompt=null;
function isIOSDevice(){
  const ua=String(navigator.userAgent||'');
  return /iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&Number(navigator.maxTouchPoints)>1);
}
function isAndroidDevice(){return /Android/i.test(String(navigator.userAgent||''));}
function notifyPermissionState(){
  try{
    if(!('Notification' in window))return 'unsupported';
    return Notification.permission||'default';
  }catch(e){return 'unsupported';}
}
function notifyPlatformInfo(){
  const ios=isIOSDevice(),android=isAndroidDevice(),standalone=isStandaloneApp();
  const permission=notifyPermissionState();
  return {ios:ios,android:android,standalone:standalone,permission:permission,supported:permission!=='unsupported'};
}
function notifyStatusText(){
  const p=notifyPlatformInfo();
  if(p.ios&&!p.standalone)return '需先添加到主屏幕';
  if(!p.supported)return p.ios?'系统版本不支持':'浏览器不支持';
  if(p.permission==='granted')return '已允许';
  if(p.permission==='denied')return '已拒绝';
  return '未申请';
}
function notifyHelpText(){
  const p=notifyPlatformInfo();
  /* iOS 只有主屏应用才开放系统通知；浏览器标签页里的 Notification 状态不可靠，统一先引导安装 */
  if(p.ios&&!p.standalone)return 'iOS 的系统通知只对已添加到主屏幕的网页应用开放（iOS 16.4 及以上）。请先在 Safari 打开本页，点底部「分享」→「添加到主屏幕」，再从主屏幕图标打开并申请权限。';
  if(!p.supported){
    if(p.ios)return '当前 iOS 版本不支持网页系统通知。请升级到 iOS 16.4 或以上，并把本页添加到主屏幕后再试。';
    if(p.android)return '当前浏览器不支持系统通知。请使用 Chrome 等支持通知的浏览器，并确保页面通过 HTTPS 打开。';
    return '当前浏览器不支持系统通知。请使用 Chrome、Edge 或 Safari 等支持通知的浏览器，并确保页面通过 HTTPS 打开。';
  }
  if(p.permission==='granted')return '系统通知已允许。开启上方「系统通知」开关后，新消息会通过系统通知栏提醒；iOS 主屏应用同样生效。';
  if(p.permission==='denied'){
    if(p.ios)return '通知权限已被拒绝。请打开 iPhone「设置」→「通知」→ 找到「F·Y」→ 打开「允许通知」，修改后回到本页点「检查」。';
    if(p.android)return '通知权限已被拒绝。请打开 Chrome「⋮」→「设置」→「网站设置」→「通知」，找到本站改为「允许」；或到系统「设置」→「应用」→ Chrome →「通知」中开启。修改后回到本页点「检查」。';
    return '通知权限已被拒绝。请在浏览器的网站设置中允许本站发送通知，然后回到本页重试。';
  }
  return '点击「申请」后，系统会弹出通知权限询问，请选择「允许」。若没有弹窗，请检查浏览器或系统的通知设置。';
}
function requestNotificationPermission(){
  return new Promise(resolve=>{
    let done=false;
    const finish=value=>{
      if(done)return;done=true;
      let ok=false;
      try{ok=Notification.permission==='granted'||value==='granted';}catch(e){}
      resolve(ok);
    };
    try{
      if(!('Notification' in window))return finish(false);
      if(Notification.permission==='granted')return finish(true);
      if(Notification.permission==='denied')return finish(false);
      const ret=Notification.requestPermission(result=>finish(result));
      if(ret&&typeof ret.then==='function')ret.then(finish).catch(()=>finish(false));
      else if(typeof ret==='string')finish(ret);
      else setTimeout(()=>{try{finish(Notification.permission);}catch(e){finish(false);}},30000);
    }catch(e){finish(false);}
  });
}
function ensureNotifyPermission(){return requestNotificationPermission();}
function registerSW(){
  if(!('serviceWorker' in navigator))return Promise.resolve(null);
  if(swReg)return Promise.resolve(swReg);
  return navigator.serviceWorker.register('./sw.js?v=140',{scope:'./'})
    .then(reg=>{swReg=reg;syncSWConfig();syncPeriodic();return reg;})
    .catch(()=>null);
}
/* 安装到桌面：保留 Chrome 的 beforeinstallprompt，未触发时按平台给出手动步骤 */
function isStandaloneApp(){
  try{return !!(navigator.standalone||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches));}catch(e){return false;}
}
function installGuideText(){
  const ua=navigator.userAgent||'';
  if(/iPad|iPhone|iPod/.test(ua))return '在 Safari 中打开本页，点底部「分享」→「添加到主屏幕」。';
  if(/Android/i.test(ua))return '请在 Chrome 中打开本页，先点一下页面并停留 30 秒以上，再点右上角 ⋮ →「安装应用」或「添加到主屏幕」。';
  return '请在系统浏览器（Chrome / Edge）中打开本页，再从浏览器菜单选择「安装应用」或「添加到主屏幕」。';
}
function showInstallGuide(){
  showModal('<div class="modal-card"><h3>安装到桌面</h3><p>'+esc(installGuideText())+'</p>'+
    '<div class="modal-actions"><button class="btn primary" data-act="modal-close">知道了</button></div></div>');
}
async function installApp(){
  if(isStandaloneApp()){toast('已经是桌面应用');return;}
  if(!deferredInstallPrompt){showInstallGuide();return;}
  try{
    await deferredInstallPrompt.prompt();
    const choice=await deferredInstallPrompt.userChoice;
    deferredInstallPrompt=null;
    toast(choice&&choice.outcome==='accepted'?'正在添加到桌面':'已取消安装');
  }catch(e){
    deferredInstallPrompt=null;showInstallGuide();
  }
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstallPrompt=e;});
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;});
function syncSWConfig(){
  if(!('serviceWorker' in navigator))return;
  const granted=notifyPermissionState()==='granted';
  const msg={type:'config',notify:!!state.config.notify&&granted,keepAlive:!!state.config.keepAlive,proactiveMin:Number(state.config.proactiveMin)||0,lastProactiveAt:Number(state.config.lastProactiveAt)||0};
  const send=client=>{try{client.postMessage(msg);}catch(e){}};
  if(navigator.serviceWorker.controller)send(navigator.serviceWorker.controller);
  else navigator.serviceWorker.ready.then(reg=>{if(reg.active)send(reg.active);}).catch(()=>{});
}
function syncPeriodic(){
  if(!('serviceWorker' in navigator)||!state.config.keepAlive||!state.config.notify||Number(state.config.proactiveMin)<=0)return;
  if(notifyPermissionState()!=='granted')return;
  navigator.serviceWorker.ready.then(reg=>{
    if(!reg.periodicSync||!reg.periodicSync.register)return;
    const interval=Math.max(Number(state.config.proactiveMin)*60000,15*60000);
    return reg.periodicSync.register('proactive-tick',{minInterval:interval});
  }).catch(()=>{});
}
function unregisterPeriodic(){
  if(!('serviceWorker' in navigator))return;
  navigator.serviceWorker.ready.then(reg=>{
    if(reg.periodicSync&&reg.periodicSync.unregister)return reg.periodicSync.unregister('proactive-tick');
  }).catch(()=>{});
}
function notify(text,sender,conv){
  const c=state.config;
  /* v119：提醒音独立于系统通知开关，即使未开启通知或未授权也能在页面存活时发声 */
  playNotifySound();
  if(!c.notify)return Promise.resolve(false);
  if(notifyPermissionState()!=='granted')return Promise.resolve(false);
  const cc=conv||activeConv();
  const name=String(cc&&cc.type==='group'?(sender&&sender.name||cc.name):(cc&&cc.name||c.otherName)||'F·Y');
  const body=String(text||'[表情包]');
  const opts={
    body:body.length>70?body.slice(0,70)+'…':body,
    icon:(cc&&cc.type==='group'?(sender&&sender.avatar):(cc&&cc.avatar))||'./icon-192.png',
    tag:'duihua-'+Date.now(),
    vibrate:[80,40,80],
    data:{url:'./index.html'}
  };
  const fallback=()=>{
    try{
      if(notifyPermissionState()!=='granted')return false;
      new Notification(name,opts);
      return true;
    }catch(e){return false;}
  };
  if(!('serviceWorker' in navigator))return Promise.resolve(fallback());
  return new Promise(resolve=>{
    let done=false;
    const finish=value=>{
      if(done)return;done=true;clearTimeout(timer);
      resolve(!!value);
    };
    /* SW 未就绪时不能让页面一直等待；超时后用普通 Notification 兜底 */
    const timer=setTimeout(()=>finish(fallback()),2200);
    navigator.serviceWorker.ready.then(reg=>{
      if(!reg||!reg.showNotification)return finish(fallback());
      let p;
      try{p=reg.showNotification(name,opts);}catch(e){return finish(fallback());}
      if(p&&typeof p.then==='function')p.then(()=>finish(true)).catch(()=>finish(fallback()));
      else finish(true);
    }).catch(()=>finish(fallback()));
  });
}
/* 系统通知测试开关：沿用真实 notify() 通道，不绕过用户的通知开关与浏览器权限 */
function testNotification(){
  if(!state.config.notify){toast('请先开启系统通知');return;}
  requestNotifyPermissionFlow().then(ok=>{
    if(!ok)return;
    notify('【通知测试】这是一条测试消息。收到它，说明系统通知已正常工作，之后新消息都会这样提醒你',null,null).then(sent=>{
      toast(sent?'测试通知已发送，请查看系统通知栏':'系统通知未发出，请检查通知权限或系统设置');
    });
  });
}
function showNotifyHelp(){
  const p=notifyPlatformInfo();
  const needInstall=p.ios&&!p.standalone;
  const canRequest=p.supported&&p.permission==='default'&&!needInstall;
  showModal('<div class="modal-card"><h3>系统通知权限</h3><p>'+esc(notifyHelpText())+'</p>'+
    '<div class="modal-actions">'+
      (canRequest?'<button class="btn primary" data-act="notify-permission-request">申请通知权限</button>':'')+
      (needInstall?'<button class="btn primary" data-act="install-app">查看安装方法</button>':'')+
      '<button class="btn ghost" data-act="modal-close">知道了</button>'+
    '</div></div>');
}
async function requestNotifyPermissionFlow(){
  const p=notifyPlatformInfo();
  if(p.ios&&!p.standalone){showNotifyHelp();return false;}
  if(!p.supported||p.permission==='denied'){showNotifyHelp();return false;}
  if(p.permission==='granted'){
    await registerSW();syncSWConfig();
    toast('通知权限已允许');
    return true;
  }
  const ok=await requestNotificationPermission();
  if(ok){
    await registerSW();syncSWConfig();
    if(state.config.keepAlive)syncPeriodic();
    toast('通知权限已允许');
    if(ui.screen==='settings')renderCurrent();
    return true;
  }
  showNotifyHelp();
  return false;
}
function notifyPermissionRow(){
  const p=notifyPlatformInfo();
  const label=notifyStatusText();
  const needInstall=p.ios&&!p.standalone;
  const btn=needInstall?'安装':(p.permission==='granted'?'检查':(p.supported&&p.permission==='default'?'申请':'处理'));
  return '<div class="row"><span>通知权限</span><span class="push-actions"><span class="rate-off">'+esc(label)+'</span>'+
    '<button class="mini-btn" data-act="notify-permission">'+btn+'</button></span></div>'+
    '<div class="join-hint">'+esc(notifyHelpText())+'</div>';
}
/* --------------------------------------------------------------- calling */
/* 通话仅作界面装饰：不申请麦克风/摄像头权限、不采集任何环境信息 */
function callPeer(){
  const conv=convById((ui.call&&ui.call.convId)||ui.convId)||activeConv();
  const c=state.config;
  return {name:(conv&&conv.name)||c.otherName||'对方',avatar:(conv&&conv.avatar)||c.otherAvatar||null,color:(conv&&conv.color)||'#8c8c8c'};
}
function callElapsed(){
  if(!ui.call)return '00:00';
  /* 未接通不计时：计时从接通时刻开始，全屏通话与缩略窗共用同一时间源 */
  if(ui.call.status!=='connected')return '等待对方接通中';
  const base=Number(ui.call.connectedAt)||Number(ui.call.startedAt)||Date.now();
  const s=Math.max(0,Math.floor((Date.now()-base)/1000));
  return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
}
function callSafeTop(){
  const bar=$('.topbar');
  return bar?Math.max(0,Math.round(bar.getBoundingClientRect().height-58)):0;
}
function renderCall(){
  const root=$('#call-root');if(!root)return;
  if(!ui.call){root.innerHTML='';root.classList.remove('mini');return;}
  /* 来电等待接听阶段只显示来电弹窗，不铺满通话界面 */
  if(ui.call.status==='ringing'&&ui.call.role==='incoming'&&!ui.call.mini){root.innerHTML='';root.classList.remove('mini');return;}
  const peer=callPeer(),mode=ui.call.mode;
  const avatar=avatarHTML(peer.avatar,peer.name,peer.color,96);
  if(ui.call.mini){
    root.classList.add('mini');
    /* 缩略窗坐标始终相对手机容器计算，并限制在容器内 */
    const boundsW=root.clientWidth||Math.min(window.innerWidth||390,430);
    const boundsH=root.clientHeight||window.innerHeight||844;
    const vertical=ui.call.miniStyle==='vertical';
    const estW=vertical?78:170,estH=vertical?148:56;
    const safeTop=callSafeTop();
    const defX=Math.max(8,boundsW-estW-12);
    const defY=vertical?Math.max(safeTop+10,Math.round(boundsH*0.18)):safeTop+12;
    const vx=Math.max(0,Math.min(Number(ui.call.miniX)>0?ui.call.miniX:defX,Math.max(0,boundsW-estW-8)));
    const vy=Math.max(0,Math.min(Number(ui.call.miniY)>0?ui.call.miniY:defY,Math.max(0,boundsH-estH-8)));
    const pos=' style="left:'+vx+'px;top:'+vy+'px"';
    const timeCls=ui.call.status!=='connected'?' waiting':'';
    ui.call.miniX=vx;ui.call.miniY=vy;
    root.innerHTML=vertical
      ? '<div class="call-mini vertical" data-act="call-restore"'+pos+'>'+
          avatar+'<span class="call-mini-time'+timeCls+'" data-call-time>'+callElapsed()+'</span>'+
          '<span class="call-mini-grip">'+ic('mini-vertical',16)+'</span></div>'
      : '<div class="call-mini wide" data-act="call-restore"'+pos+'>'+
          avatar+'<span class="call-mini-time'+timeCls+'" data-call-time>'+callElapsed()+'</span>'+
          '<span class="call-mini-grip">'+ic('mini-wide',16)+'</span></div>';
    return;
  }
  root.classList.remove('mini');
  const waiting=ui.call.status!=='connected';
  const label=ui.call.status==='connected'?(mode==='video'?'视频通话中':'语音通话中'):(ui.call.role==='incoming'?'来电':'正在呼叫');
  root.innerHTML='<div class="call-screen">'+
    '<div class="call-top"><span class="call-mode">'+ic(mode==='video'?'video':'phone',18)+'<span>'+label+'</span></span>'+
      '<button class="call-icon-btn" data-act="call-minimize" aria-label="缩小">'+ic('minimize',20)+'</button></div>'+
    '<div class="call-center">'+avatar+'<div class="call-peer">'+esc(peer.name)+'</div>'+
      '<div class="call-time'+(waiting?' waiting':'')+'" data-call-time>'+callElapsed()+'</div>'+
      '<div class="call-note">仅通话界面展示，不会使用麦克风或摄像头</div></div>'+
    '<div class="call-actions">'+
      '<button class="call-icon-btn ghost" data-act="call-switch-mini" aria-label="切换缩小样式">'+ic(ui.call.miniStyle==='vertical'?'mini-wide':'mini-vertical',20)+'</button>'+
      '<button class="call-hangup" data-act="call-hangup" aria-label="挂断">'+ic('phone-off',26)+'</button>'+
      '<span class="call-action-spacer"></span>'+
    '</div></div>';
}
function startCallTick(){
  clearInterval(ui.callTimer);
  ui.callTimer=setInterval(()=>{
    if(!ui.call){clearInterval(ui.callTimer);ui.callTimer=null;return;}
    if(state.config.autoHangup&&ui.call.status==='connected')reconcileAutoHangup();
    if(!ui.call)return;
    $$('[data-call-time]').forEach(el=>{el.textContent=callElapsed();});
  },1000);
}
function addCallNotice(text,convId){
  const conv=convById(convId)||activeConv();if(!conv)return;
  convMessages(conv).push({id:uid(),role:'other',type:'call-end',text:String(text),ts:Date.now(),received:true,read:true,memberId:null,quote:null});
  saveState();bumpUnread(conv.id);
  if(ui.screen==='chat'&&ui.convId===conv.id)renderChat(true);
}
/* v163：通话结束统一记录。只记录「已接通」的通话（status=connected 且有 connectedAt），
   时长从接通时刻算到结束时刻（至少 1 秒）。logged 标记防止同一次通话被多个出口重复记录。 */
function recordCallLog(){
  const call=ui.call;
  if(!call||call.logged||call.status!=='connected'||!Number(call.connectedAt))return;
  call.logged=true;
  const convId=call.convId;
  if(!convById(convId))return; /* 联系人已删除则不记 */
  const duration=Math.max(1,Math.round((Date.now()-Number(call.connectedAt))/1000));
  if(!Array.isArray(state.callLogs))state.callLogs=[];
  state.callLogs.unshift({id:uid(),convId:convId,at:Number(call.connectedAt),duration:duration,mode:call.mode==='video'?'video':'voice',role:call.role==='incoming'?'incoming':'outgoing'});
  if(state.callLogs.length>1000)state.callLogs.length=1000;
  saveState();
}
function stopCallRuntime(){
  recordCallLog();
  clearInterval(ui.callTimer);ui.callTimer=null;
  clearTimeout(ui.callConnectTimer);ui.callConnectTimer=null;
  clearTimeout(ui.callAutoHangTimer);ui.callAutoHangTimer=null;
  clearTimeout(ui.callMissTimer);ui.callMissTimer=null;
  if(ui.call)ui.call.autoHangupAt=0;
}
function clearCallAutoHangup(){
  clearTimeout(ui.callAutoHangTimer);ui.callAutoHangTimer=null;
  if(ui.call)ui.call.autoHangupAt=0;
}
function scheduleCallAutoHangup(){
  clearCallAutoHangup();
  if(!state.config.autoHangup||!ui.call||ui.call.status!=='connected')return;
  /* 开启后只随机决定挂断时刻，不设置任何概率或人为干预：接通后 1~3 小时内随机挂断 */
  const wait=(60+Math.floor(Math.random()*120))*60*1000;
  ui.call.autoHangupAt=Date.now()+wait;
  ui.callAutoHangTimer=setTimeout(()=>{
    ui.callAutoHangTimer=null;
    if(!ui.call||!state.config.autoHangup||ui.call.status!=='connected')return;
    systemHangupCall();
  },wait);
}
function reconcileAutoHangup(){
  if(!ui.call||ui.call.status!=='connected'||!state.config.autoHangup)return;
  if(ui.call.autoHangupAt&&Date.now()>=ui.call.autoHangupAt){
    clearCallAutoHangup();systemHangupCall();
  }
}
function systemHangupCall(){
  if(!ui.call||ui.call.status!=='connected')return;
  const convId=ui.call.convId;
  const reason=CALL_AUTO_HANGUP_REASONS[Math.floor(Math.random()*CALL_AUTO_HANGUP_REASONS.length)];
  stopCallRuntime();ui.call=null;renderCall();refreshIncomingCall();
  addCallNotice('通话已结束 · '+reason,convId);
  toast('通话已结束');
}
function addCallMessage(text){
  const conv=convById((ui.call&&ui.call.convId)||ui.convId)||activeConv();if(!conv)return;
  const convId=conv.id;
  stopCallRuntime();ui.call=null;
  renderCall();refreshIncomingCall();
  addCallNotice('通话已结束 · '+text,convId);
}
function beginCall(mode,role){
  const conv=activeConv();if(!conv){toast('请先打开对话');return;}
  closeModal();stopCallRuntime();
  ui.call={mode:mode,status:role==='incoming'?'ringing':'calling',role:role,convId:conv.id,startedAt:Date.now(),connectedAt:0,autoHangupAt:0,mini:false,miniStyle:'vertical',miniX:0,miniY:0};
  pauseIncomingCall(); /* 通话建立，暂停来电周期 */
  ui.screen='chat';ui.convId=conv.id;
  renderScreen('chat');renderCall();startCallTick();
  if(role==='outgoing'){
    toast(mode==='video'?'正在视频呼叫…':'正在语音呼叫…');
    /* 主动拨打：1~15 秒纯随机等待后，50% 接通、50% 拒接；拒接原因 6 选 1，无人为干预 */
    const wait=1000+Math.floor(Math.random()*15000);
    clearTimeout(ui.callConnectTimer);
    ui.callConnectTimer=setTimeout(()=>{
      ui.callConnectTimer=null;
      if(!ui.call||ui.call.role!=='outgoing'||ui.call.status!=='calling')return;
      if(Math.random()<0.5){connectCall();return;}
      const convId=ui.call.convId;
      const reason=CALL_REJECT_REASONS[Math.floor(Math.random()*CALL_REJECT_REASONS.length)];
      stopCallRuntime();ui.call=null;
      renderCall();refreshIncomingCall();
      addCallNotice('通话已结束 · '+reason,convId);
      toast('对方已拒绝通话');
    },wait);
  }
}
function connectCall(){
  if(!ui.call)return;
  clearTimeout(ui.callConnectTimer);ui.callConnectTimer=null;
  clearTimeout(ui.callMissTimer);ui.callMissTimer=null;
  ui.call.status='connected';ui.call.connectedAt=Date.now();
  /* 来电从接听开始计时；主动拨打从拨号界面出现就开始计时 */
  if(ui.call.role==='incoming')ui.call.startedAt=Date.now();
  renderCall();startCallTick();scheduleCallAutoHangup();
  toast(ui.call.mode==='video'?'视频已接通':'语音已接通');
}
function hangupCall(){
  if(!ui.call)return;
  const convId=ui.call.convId,wasIncoming=ui.call.role==='incoming';
  stopCallRuntime();ui.call=null;renderCall();refreshIncomingCall();
  addCallNotice('通话已结束',convId);
  toast(wasIncoming?'已挂断':'通话已结束');
}
function scheduleIncomingMiss(){
  clearTimeout(ui.callMissTimer);ui.callMissTimer=null;
  if(!ui.call||ui.call.status!=='ringing'||ui.call.role!=='incoming')return;
  /* 来电 30 秒未接自动挂断：固定时长，与自动挂断开关无关，始终生效 */
  ui.callMissTimer=setTimeout(()=>{
    ui.callMissTimer=null;
    if(!ui.call||ui.call.status!=='ringing'||ui.call.role!=='incoming')return;
    const convId=ui.call.convId;
    closeModal();stopCallRuntime();ui.call=null;renderCall();refreshIncomingCall();
    addCallNotice('未接来电',convId);
    toast('未接来电');
  },30000);
}
function openIncomingCall(mode){
  if(ui.call)return;
  const conv=activeConv();if(!conv)return;
  const c=state.config;
  const me=selfIdentity(conv).name,peer=(conv&&conv.name)||c.otherName||'对方';
  stopCallRuntime();
  ui.call={mode:mode||(Math.random()<0.5?'voice':'video'),status:'ringing',role:'incoming',convId:conv.id,startedAt:Date.now(),connectedAt:0,autoHangupAt:0,mini:false,miniStyle:'vertical',miniX:0,miniY:0};
  pauseIncomingCall(); /* 来电建立，暂停来电周期 */
  renderCall();
  showModal('<div class="modal-card call-incoming">'+
    '<div class="call-incoming-icon">'+ic(ui.call.mode==='video'?'video':'phone',30)+'</div>'+
    '<h3>来电显示</h3>'+
    '<p>您的宝贝在给您来电</p>'+
    '<div class="call-incoming-names"><span>'+esc(me)+' · '+esc(peer)+'</span></div>'+
    '<div class="call-incoming-actions">'+
      '<button class="call-answer" data-act="call-answer" aria-label="接听">'+ic('phone',28)+'</button>'+
      '<button class="call-hangup" data-act="call-decline" aria-label="挂断">'+ic('phone-off',26)+'</button>'+
    '</div></div>');
  if(state.config.notify)notify('您的宝贝在给您来电',null,conv);
  /* 来电 30 秒未接自动挂断；接通后的系统随机挂断仅在开关开启时触发 */
  scheduleIncomingMiss();
}
/* 来电周期：从上一次通话挂断起 1 分钟~5 小时内随机来电；通话中周期暂停、系统不再来电；挂断后刷新为新周期 */
function scheduleIncomingCall(){
  clearTimeout(ui.callIncomingTimer);ui.callIncomingTimer=null;
  if(ui.call)return; /* 通话中不排期 */
  /* 1 分钟~5 小时纯随机，无开关、无概率配置、无人为触发 */
  const wait=(1+Math.floor(Math.random()*300))*60*1000;
  ui.callIncomingAt=Date.now()+wait;
  ui.callIncomingTimer=setTimeout(()=>{
    ui.callIncomingTimer=null;ui.callIncomingAt=0;
    if(ui.call)return; /* 通话中，系统不会来电 */
    if(!document.hidden&&ui.screen==='chat')openIncomingCall();
    else scheduleIncomingCall(); /* 不在前台/聊天页，重新排一个周期 */
  },wait);
}
/* 通话建立时暂停周期计时：清除待触发的来电定时器 */
function pauseIncomingCall(){
  clearTimeout(ui.callIncomingTimer);ui.callIncomingTimer=null;ui.callIncomingAt=0;
}
/* 通话挂断后刷新周期：从挂断时刻重新随机 1 分钟~5 小时 */
function refreshIncomingCall(){
  ui.callIncomingAt=0;scheduleIncomingCall();
}
/* v148：每个联系人各自一套待回复与正在输入状态，互不占用同一通道
   v169：一条回复会拆成多条消息依次落地，只要本联系人仍有排队回复或批次内尚未落地的消息，
   输入提示就必须保持显示——每一条消息落地前都能看到，而不是只有第一条有。 */
function typingVisibleFor(convId){
  if(!convId)return false;
  return !!((state.pendingReplies&&state.pendingReplies[convId]||[]).length)
      || !!((ui.replyBatch&&ui.replyBatch[convId]||[]).length)
      || !!(ui.typing&&ui.typingConv===convId);
}
/* v169：上一轮回复尚未全部落地（排队未到点，或批次内还有消息没发出） */
function replyRoundBusy(convId){
  if(!convId)return false;
  return !!((state.pendingReplies&&state.pendingReplies[convId]||[]).length)
      || !!((ui.replyBatch&&ui.replyBatch[convId]||[]).length);
}
function updateTyping(){
  const bar=$('#typing-bar');if(!bar)return;
  const conv=activeConv();
  bar.hidden=!conv||!typingVisibleFor(conv.id);
  const sp=bar.querySelector('.typing-text');if(sp)sp.textContent=ui.typingText||'正在输入';
}
/* v164 消息回复判定（替换 v162 的"每条各自判定"）：
   用户发言先开启/加入一个 8 秒检测窗，窗内只累计消息、不做判定；
   窗口结束时统一判定一次：窗内仅 1 条 → 100% 回复；超过 1 条 → 每条按 BURST_REPLY_RATE(15%) 判定，若整批都未命中则兜底至少判定一条回复。
   判定后该窗口锁定，等用户下一次主动消息再开启新检测窗。
   命中才入队，并在用户设定的最短—最长时间内落地；未命中则本批不回复、不显示正在输入。
   force（主动发送/手动让对方说话）不参与窗口判定，始终回复。
   排队仍按联系人 convId 隔离、互不打断，刷新/回前台后各自补发。
   kind: 'normal'=消息触发；'manual'=主动发送/手动。 */
function enqueueReply(conv,force,kind,delay){
  const item={id:uid(),at:Date.now()+delay,force:!!force,kind:kind||'normal'};
  if(!state.pendingReplies)state.pendingReplies={};
  (state.pendingReplies[conv.id]||(state.pendingReplies[conv.id]=[])).push(item);
  /* 立即写盘：等待期间被刷新/关闭/回收时，这位联系人的每条排队回复仍按各自时间补发 */
  flushSave();
  const timers=ui.replyTimers[conv.id]||(ui.replyTimers[conv.id]={});
  const timer=setTimeout(()=>{
    if(timers[item.id]===timer)delete timers[item.id];
    const q=state.pendingReplies&&state.pendingReplies[conv.id];
    if(!q)return;
    const idx=q.findIndex(x=>x.id===item.id);
    if(idx<0)return;
    q.splice(idx,1);if(!q.length)delete state.pendingReplies[conv.id];
    flushSave();
    finishReply(!!item.force,conv.id,item.kind);
  },delay);
  timers[item.id]=timer;
}
function replyDelay(){
  const c=state.config;
  const toSec=(v,u)=>Math.max(0,Number(v)||0)*((u==='m')?60:1);
  let lo=toSec(c.delayMin,c.delayMinUnit),hi=toSec(c.delayMax,c.delayMaxUnit);
  if(hi<lo){const t=lo;lo=hi;hi=t;}
  return (lo+Math.random()*(hi-lo))*1000;
}
/* v164：开启/加入该联系人的 8 秒检测窗。窗内只累计消息数，不做判定。
   没有窗口、或窗口已判定（收到用户下一条主动消息）→ 开新窗。
   v169：若上一轮回复的消息还没全部落地，本轮只累计条数并标记 waiting，
   等上一轮全部落地后再真正开始 8 秒窗口并计时判定。 */
function openReplyCheck(conv){
  if(!state.replyChecks)state.replyChecks={};
  ui.replyCheckTimers=ui.replyCheckTimers||{};
  const now=Date.now();
  let ck=state.replyChecks[conv.id];
  /* 上一轮仍在落地：不倒计时，只把用户消息累计进待开窗的计数 */
  if(replyRoundBusy(conv.id)){
    if(!ck||ck.decided){ck={start:0,end:0,count:0,decided:false,hit:false,waiting:true};state.replyChecks[conv.id]=ck;}
    ck.waiting=true;ck.count++;
    if(ui.replyCheckTimers[conv.id]){clearTimeout(ui.replyCheckTimers[conv.id]);delete ui.replyCheckTimers[conv.id];}
    flushSave();
    return;
  }
  if(!ck||ck.decided||ck.waiting){
    if(ui.replyCheckTimers[conv.id]){clearTimeout(ui.replyCheckTimers[conv.id]);delete ui.replyCheckTimers[conv.id];}
    ck={start:now,end:now+BURST_WINDOW_MS,count:0,decided:false,hit:false,waiting:false};
    state.replyChecks[conv.id]=ck;
  }
  ck.count++;
  /* 计数变化后立即写盘：窗口内连发条数必须准确持久化，刷新后判定才不会把连发误判为孤立 */
  flushSave();
  scheduleReplyCheckTimer(conv.id,Math.max(0,Number(ck.end)-Date.now()));
}
/* v169：上一轮全部落地后，把累计的 waiting 窗口正式启动（8 秒从这一刻开始算） */
function resumeDeferredReplyCheck(convId){
  const ck=state.replyChecks&&state.replyChecks[convId];
  if(!ck||!ck.waiting||ck.decided)return;
  if(replyRoundBusy(convId))return;
  const now=Date.now();
  ck.waiting=false;ck.start=now;ck.end=now+BURST_WINDOW_MS;ck.count=Math.max(1,Number(ck.count)||1);
  flushSave();
  scheduleReplyCheckTimer(convId,BURST_WINDOW_MS);
}
function scheduleReplyCheckTimer(convId,delay){
  ui.replyCheckTimers=ui.replyCheckTimers||{};
  clearTimeout(ui.replyCheckTimers[convId]);
  ui.replyCheckTimers[convId]=setTimeout(()=>decideReplyCheck(convId),delay);
}
/* 窗口结束：统一判定一次，并把窗口锁定为已判定，等用户下一条主动消息再开新窗。 */
function decideReplyCheck(convId){
  ui.replyCheckTimers=ui.replyCheckTimers||{};
  clearTimeout(ui.replyCheckTimers[convId]);delete ui.replyCheckTimers[convId];
  const ck=state.replyChecks&&state.replyChecks[convId];
  if(!ck||ck.decided||ck.waiting)return;
  ck.decided=true;
  const conv=convById(convId);
  if(!conv){flushSave();return;}
  /* v165：多条消息先逐条按 15% 判定；若整批都未命中，兜底至少判定一条回复 */
  const n=Number(ck.count)||0;
  let naturalHit=n<=1;
  for(let i=0;i<n&&!naturalHit;i++){if(Math.random()*100<BURST_REPLY_RATE)naturalHit=true;}
  ck.naturalHit=!!naturalHit;
  const hit=naturalHit||n>1;
  ck.hit=!!hit;
  flushSave();
  if(!hit)return;
  ui.typingText=state.config.typingText||'正在输入';
  if(ui.convId===convId){ui.typing=true;ui.typingConv=convId;updateTyping();}
  enqueueReply(conv,false,'normal',replyDelay());
}
function triggerReply(force,convId){
  const conv=convById(convId)||activeConv();if(!conv)return;
  if(force){
    /* 主动发送/手动让对方说话：不进入窗口判定，始终回复 */
    ui.typingText=state.config.typingText||'正在输入';
    if(ui.convId===conv.id){ui.typing=true;ui.typingConv=conv.id;updateTyping();}
    enqueueReply(conv,true,'manual',replyDelay());
    return;
  }
  /* 用户普通发言：先累计到 8 秒检测窗，窗口结束时统一判定一次 */
  openReplyCheck(conv);
}
/* v162 连句三档：off=仅 1 条；1-3 = 1条25%/2条45%/3条30%；2-4 = 2条25%/3条45%/4条30%。
   拼字只影响单条消息的来源，不参与条数。每条内容都是独立消息，不在一条消息内拼接多张字卡。 */
function replyCount(){
  const mode=state.config.joinMode;
  if(mode===JOIN_MODE_1_3){const r=Math.random()*100;return r<25?1:(r<70?2:3);}
  if(mode===JOIN_MODE_2_4){const r=Math.random()*100;return r<25?2:(r<70?3:4);}
  return 1;
}
/* 连句发送：每条独立消息之间间隔 1~10 秒（含端点）随机，第一条立即发出 */
const REPLY_GAP_MIN_MS=1000;
const REPLY_GAP_MAX_MS=10000;
function finishReply(force,convId,kind){
  const conv=convById(convId)||activeConv();if(!conv)return;
  /* v170：不要在回复开始时缓存"是否正在看这个会话"。一组连句可能持续几十秒，
     期间切到别的联系人或页面再回来，旧缓存会让后续消息落地时不重渲染，
     表现为对方回复看不到、退出重进才出现。每条消息落地时实时判断并补渲染。 */
  const renderIfActive=()=>{
    if(ui.convId===conv.id&&ui.screen==='chat')renderChat();
  };
  /* v159：不再整体清除这位联系人的待回复队列；每条排队回复由自己的定时器在落地前移除，
     其它仍在排队的回复不受影响。这里只兜底清掉已失效的空定时器表。 */
  const stopTyping=()=>{
    const pendingLeft=(state.pendingReplies&&state.pendingReplies[conv.id]||[]).length;
    const batchLeft=(ui.replyBatch[conv.id]||[]).length;
    if(ui.convId===conv.id&&!pendingLeft&&!batchLeft){ui.typing=false;ui.typingConv=null;}
    updateTyping();
    /* v170 兜底：整批落地后若可见消息数与状态不一致，强制重渲染，杜绝"退出重进才看到" */
    if(ui.convId===conv.id&&ui.screen==='chat'){
      const domCount=document.querySelectorAll('#chat-scroll .msg').length;
      const storeCount=convMessages(conv).length;
      if(domCount!==storeCount)renderChat();
    }
    /* v169：本轮最后一条消息已落地，下一轮 8 秒窗口此刻才允许启动 */
    resumeDeferredReplyCheck(conv.id);
  };
  /* v169：从回复开始落地到最后一条消息落地前，输入提示始终显示（每一条消息落地前都可见） */
  ui.typingText=state.config.typingText||'正在输入';
  if(ui.convId===conv.id){ui.typing=true;ui.typingConv=conv.id;updateTyping();}
  const c=state.config,msgs=convMessages(conv);
  msgs.forEach(m=>{if(m.role==='user'){m.received=true;m.read=true;}});
  if(!force&&c.ignoreEnabled&&Math.random()*100<IGNORE_RATE){
    msgs.push({id:uid(),role:'other',type:'ignored',text:'对方已读不回',ts:Date.now(),read:false,memberId:null,quote:null});
    saveState();bumpUnread(conv.id);stopTyping();renderIfActive();return;
  }
  /* v162 拍一拍(公共+专属)全局 8%：作为单独消息发送，不占文字条数、不参与来源权重 */
  const tpls=pokeTemplates();
  if(tpls.length&&Math.random()*100<POKE_RATE){
    const text=pokeText(tpls[Math.floor(Math.random()*tpls.length)],selfIdentity(conv).name);
    msgs.push({id:uid(),role:'other',type:'poke',text:text,ts:Date.now(),read:false,memberId:null,quote:null});
    saveState();bumpUnread(conv.id);renderIfActive();notify(text,null,conv);
  }
  /* v162 表情包(公共+专属)全局 20%：独立于来源权重与文字条数，命中即发 1 张单独消息 */
  const sticker=pickSticker(conv.id);
  if(sticker&&Math.random()*100<STICKER_REPLY_RATE){
    msgs.push({id:uid(),role:'other',text:sticker.text||'表情包',image:sticker.image,ts:Date.now(),read:false,memberId:null,quote:null});
    saveState();bumpUnread(conv.id);renderIfActive();notify(sticker.text||'[表情包]',null,conv);
  }
  const count=replyCount();
  const contents=pickReplyContents(count,false,conv.id);
  let quote=null,quoteId=null;
  if(c.quoteReply&&Math.random()*100<Number(c.quoteRate||0)){
    const users=msgs.filter(m=>m.role==='user').slice(-10);
    if(users.length){
      const picked=users[Math.floor(Math.random()*users.length)];
      const q=quoteTextOf(picked);
      quote=q.length>42?q.slice(0,42)+'…':q;
      quoteId=picked.id;
    }
  }
  const sender=conv.type==='group'?randomMember(conv):null;
  const sendOne=(item,i)=>{
    const text=item.text||'',image=item.image||null;
    /* v169：每条消息落地前都刷新一次输入提示，避免中间某条落地后提示提前消失 */
    if(ui.convId===conv.id){ui.typing=true;ui.typingConv=conv.id;}
    msgs.push({id:uid(),role:'other',text:text,image:image,ts:Date.now(),memberId:sender?sender.id:null,quote:i===0?quote:null,quoteId:i===0?quoteId:null,read:false});
    saveState();bumpUnread(conv.id);renderIfActive();notify(text||'[表情包]',sender,conv);
  };
  /* 每一条内容都是一条独立消息依次发出；句数概率即消息条数，不在一条消息里拼接多张字卡 */
  /* 第一条立即发出，其后每条与前一条间隔 1~10 秒（含端点）随机，逐条累加；同一批的随机间隔预先固定，避免重渲染导致间隔漂移 */
  /* v159：连句分批按联系人隔离且互不打断——不再清掉本联系人上一次回复尚未发完的分批，
     多条排队回复的连句各自并行落地，各自只从批次中移除自己的定时器。 */
  const batch=ui.replyBatch[conv.id]||(ui.replyBatch[conv.id]=[]);
  let at=0;
  contents.forEach((item,i)=>{
    if(i>0)at+=REPLY_GAP_MIN_MS+Math.floor(Math.random()*(REPLY_GAP_MAX_MS-REPLY_GAP_MIN_MS+1));
    const h=setTimeout(()=>{
      ui.replyBatch[conv.id]=(ui.replyBatch[conv.id]||[]).filter(x=>x!==h);
      sendOne(item,i);
      if(i===contents.length-1)stopTyping();
    },at);
    ui.replyBatch[conv.id].push(h);
  });
}
function fireProactive(){
  state.config.lastProactiveAt=Date.now();
  saveState();syncSWConfig();
  triggerReply(true);
}
/* ------------------------------------------------------------ 后台保活（前端持续调度）
   浏览器无法保证页面在系统后台真正常驻，但只要页面进程存活，就通过：
   ① 常驻心跳（后台被节流仍会周期性触发）自愈定时器、补发过期消息；
   ② Wake Lock 屏幕常亮（若浏览器支持）降低被系统休眠/回收的概率；
   ③ Service Worker periodicSync（已有）在页面完全关闭后兜底通知。
   三者配合使「开启保活后调度不中断」。默认关闭，仅用户手动开启后运行。 */
const KEEPALIVE_TICK_MS=1000,KEEPALIVE_TEST_MS=3000;
/* 后台保活测试开关：挂到真实保活心跳上，到点后由系统发送一条保活示例通知 */
function runKeepAliveExample(){
  if(!state.config.keepAlive){toast('请先开启后台保活');return;}
  ui.keepAliveExampleAt=Date.now();
  ui.keepAliveExampleDue=ui.keepAliveExampleAt+KEEPALIVE_TEST_MS;
  toast('保活测试已触发，稍后会收到示例通知');
}
function finishKeepAliveExample(now){
  if(!ui.keepAliveExampleDue||now<ui.keepAliveExampleDue)return;
  const start=Number(ui.keepAliveExampleAt)||now;
  ui.keepAliveExampleDue=0;ui.keepAliveExampleAt=0;
  const sec=((now-start)/1000).toFixed(1);
  notify('【保活测试】这条测试消息在 '+sec+' 秒后由后台心跳正常发出，说明切到后台后调度仍在运行',null,null);
  toast('后台保活测试示例已发送');
}
function requestWakeLock(){
  if(!state||!state.config||!state.config.keepAlive)return;
  if(ui.wakeLock)return;
  if(typeof navigator==='undefined'||!navigator.wakeLock||!navigator.wakeLock.request)return;
  const gen=(Number(ui.wakeLockGen)||0)+1;ui.wakeLockGen=gen;
  try{
    const p=navigator.wakeLock.request('screen');
    if(!p||!p.then)return;
    /* 申请是异步的：期间若已关闭保活或已释放，直接丢弃新锁，避免"复活"已停用的保活 */
    p.then(l=>{
      if(!state||!state.config||!state.config.keepAlive||ui.wakeLockGen!==gen){
        try{if(l&&l.release)l.release();}catch(e){}
        return;
      }
      ui.wakeLock=l;
      if(l&&l.addEventListener)l.addEventListener('release',()=>{if(ui.wakeLock===l)ui.wakeLock=null;});
    }).catch(()=>{});
  }catch(e){}
}
function releaseWakeLock(){
  ui.wakeLockGen=(Number(ui.wakeLockGen)||0)+1;
  const l=ui.wakeLock;ui.wakeLock=null;
  if(l&&l.release){try{const p=l.release();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
}
function keepAliveTick(){
  if(!state||!state.config||!state.config.keepAlive)return;
  const min=Number(state.config.proactiveMin)||0;
  const now=Date.now();
  finishKeepAliveExample(now);
  if(min>0){
    const due=(Number(state.config.lastProactiveAt)||0)+min*60000;
    /* 后台节流导致原定时器错过触发时刻时，心跳立即补发并重建周期，避免调度停滞 */
    if(now>=due){
      clearTimeout(ui.proTimer);ui.proTimer=null;ui.nextProactiveAt=0;
      fireProactive();
    }
    if(!ui.proTimer)scheduleProactive();
  }else if(ui.proTimer){
    clearTimeout(ui.proTimer);ui.proTimer=null;ui.nextProactiveAt=0;
  }
  requestWakeLock();
}
function startKeepAlive(){
  if(ui.keepAliveTimer)return;/* 心跳常驻，只创建一次，关闭前不会自行停止 */
  requestWakeLock();
  ui.keepAliveTimer=setInterval(keepAliveTick,KEEPALIVE_TICK_MS);
  scheduleProactive();/* 开启即建立主动发送调度，不必等第一次心跳 */
}
function stopKeepAlive(){
  clearInterval(ui.keepAliveTimer);ui.keepAliveTimer=null;
  releaseWakeLock();
  /* v157：不再清除主动发送定时器——周期发送独立于后台保活。
     整体清理由 clearRuntimeTimers() 负责（重置/导入/切换会话时）。 */
  ui.keepAliveExampleAt=0;ui.keepAliveExampleDue=0;
}
function scheduleProactive(){
  clearTimeout(ui.proTimer);ui.proTimer=null;
  const min=Number(state.config.proactiveMin)||0;
  /* v157：主动发送周期独立生效——只要设了周期就按周期发送，不再依赖「后台保活」。
     后台保活只负责切后台/关页后的存活增强（Wake Lock + 周期同步兜底）。 */
  if(min<=0){ui.nextProactiveAt=0;return;}
  const base=Number(state.config.lastProactiveAt)||Date.now();
  const wait=Math.max(1000,base+min*60000-Date.now());
  ui.nextProactiveAt=Date.now()+wait;
  ui.proTimer=setTimeout(()=>{
    ui.nextProactiveAt=0;
    fireProactive();
    scheduleProactive();
  },wait);
}
/* v159：刷新/回前台时逐条恢复队列里的每条回复定时器，各自独立落地、互不覆盖 */
function schedulePendingReply(convId,pending,now){
  const timers=ui.replyTimers[convId]||(ui.replyTimers[convId]={});
  if(timers[pending.id]){clearTimeout(timers[pending.id]);delete timers[pending.id];}
  const timer=setTimeout(()=>{
    if(timers[pending.id]===timer)delete timers[pending.id];
    const q=state.pendingReplies&&state.pendingReplies[convId];if(!q)return;
    const idx=q.findIndex(x=>x.id===pending.id);if(idx<0)return;
    q.splice(idx,1);if(!q.length)delete state.pendingReplies[convId];
    flushSave();
    finishReply(!!pending.force,convId,pending.kind);
  },Math.max(0,pending.at-now));
  timers[pending.id]=timer;
}
function reconcileBackground(){
  const now=Date.now();
  if(!state.pendingReplies)state.pendingReplies={};
  let cleaned=false;
  Object.keys(state.pendingReplies).forEach(cid=>{
    if(!convById(cid)&&delete state.pendingReplies[cid])cleaned=true;
  });
  if(cleaned)flushSave();
  Object.keys(state.pendingReplies).forEach(cid=>{
    const list=state.pendingReplies[cid];if(!Array.isArray(list))return;
    /* 逐条处理：到期的按各自顺序落地，未到期的各自重建定时器；同一联系人多条也不互相覆盖 */
    list.slice().forEach(pending=>{
      if(!pending||!(Number(pending.at)>0))return;
      const still=state.pendingReplies[cid];
      if(!still||!still.some(x=>x.id===pending.id))return;
      if(pending.at<=now){
        const idx=still.findIndex(x=>x.id===pending.id);if(idx<0)return;
        still.splice(idx,1);if(!still.length)delete state.pendingReplies[cid];
        flushSave();
        finishReply(!!pending.force,cid,pending.kind);
      }else{
        if(ui.convId===cid){ui.typing=true;ui.typingConv=cid;}
        schedulePendingReply(cid,pending,now);
      }
    });
  });
  /* v164：恢复未判定的 8 秒检测窗：到期的立即判定，未到期的按剩余时间重建定时器 */
  if(!state.replyChecks)state.replyChecks={};
  Object.keys(state.replyChecks).forEach(cid=>{
    const ck=state.replyChecks[cid];
    if(!ck||ck.decided||ck.waiting)return;
    if(!convById(cid)){delete state.replyChecks[cid];flushSave();return;}
    const remain=Number(ck.end)-now;
    if(remain<=0)decideReplyCheck(cid);
    else scheduleReplyCheckTimer(cid,remain);
  });
  /* v169：刷新后仍处于 waiting 的窗口，由上一轮回复的落地流程唤醒；若上一轮已全部落地则立即启动 */
  Object.keys(state.replyChecks).forEach(cid=>resumeDeferredReplyCheck(cid));
  updateTyping();
  /* v157：主动发送只由周期决定，页面一打开就按周期调度，与后台保活开关解耦。
     后台保活仅增强切后台/关页后的存活（心跳自愈 + Wake Lock + 周期同步兜底）。 */
  if(state.config.keepAlive)startKeepAlive();else stopKeepAlive();
  const min=Number(state.config.proactiveMin)||0;
  if(min>0){
    if(now>=(Number(state.config.lastProactiveAt)||0)+min*60000){
      clearTimeout(ui.proTimer);ui.nextProactiveAt=0;fireProactive();
    }
    scheduleProactive();
  }else{
    clearTimeout(ui.proTimer);ui.proTimer=null;ui.nextProactiveAt=0;
  }
  reconcileQuizzes();
  reconcileReactions();
  reconcileDiary();
  reconcileLetters();
}
/* --------------------------------------------------------------- 拼字字库 */
// 用户可添加、修改、删除，数量不限；系统拼字时从此处完全随机抽取，无概率权重
/* v227：搜索只过滤展示，不改变 state.spellWords；结果保留原数组下标供编辑/删除使用 */
function spellSearchResults(query){
  const arr=state.spellWords||[];
  const raw=String(query==null?ui.spellQuery:query);
  const q=raw.trim().toLowerCase();
  const out=[];
  arr.forEach((w,i)=>{
    const s=String(w==null?'':w);
    if(!q||s.toLowerCase().indexOf(q)>=0)out.push({word:s,index:i});
  });
  return out;
}
function spellWordHighlightHTML(word,query){
  const s=String(word==null?'':word);
  const needle=String(query==null?'':query).trim();
  if(!needle)return esc(s);
  const lower=s.toLowerCase(),target=needle.toLowerCase();
  let html='',from=0,pos;
  while((pos=lower.indexOf(target,from))>=0){
    html+=esc(s.slice(from,pos))+'<mark class="spell-hit">'+esc(s.slice(pos,pos+needle.length))+'</mark>';
    from=pos+needle.length;
  }
  return html+esc(s.slice(from));
}
function renderSpellLibrary(){
  const arr=state.spellWords||[];
  const card=$('.modal-card.spell-library');if(!card)return;
  const hint=card.querySelector('.spell-hint'),grid=card.querySelector('.spell-grid'),title=card.querySelector('.spell-group-title');
  const search=card.querySelector('[data-role=spell-search]');
  const raw=String(ui.spellQuery==null?'':ui.spellQuery);
  const q=raw.trim();
  const results=spellSearchResults(raw);
  if(search&&search.value!==raw)search.value=raw;
  if(title)title.textContent=q?('我的拼字库 · '+results.length+' / '+arr.length+' 个'):('我的拼字库 · '+arr.length+' 个');
  if(grid)grid.innerHTML=results.length?results.map(r=>'<span class="spell-word"><span class="spell-word-text">'+spellWordHighlightHTML(r.word,q)+'</span><span class="spell-word-tools"><button class="spell-word-tool" data-act="spell-word-edit" data-idx="'+r.index+'" aria-label="修改">'+ic('edit',12)+'</button><button class="spell-word-tool danger" data-act="spell-word-del" data-idx="'+r.index+'" aria-label="删除">'+ic('trash',12)+'</button></span></span>').join(''):(arr.length?'<div class="spell-empty">没有找到匹配「'+esc(q)+'」的词汇</div>':'<div class="spell-empty">字库为空，请在上方添加词汇</div>');
  if(hint)hint.textContent='支持批量输入，每行一条。建议只添加简短词汇（6个字以内），mj在拼字时可能有些笨，字数越少他们越容易理解。数量不限，可自由添加、修改和删除；开启拼字后系统会从字库内完全随机抽取，人为无法操控。';
}
/* resetQuery 仅用于从设置页全新打开；编辑取消/导入后复用同一搜索词，避免丢失定位 */
function openSpellLibrary(resetQuery){
  if(resetQuery===true)ui.spellQuery='';
  showModal('<div class="modal-card spell-library"><h3>拼字字库</h3>'+
    '<p class="modal-hint spell-hint"></p>'+
    '<div class="spell-search-bar"><div class="search-wrap">'+ic('search',16)+'<input class="search-input" data-role="spell-search" type="search" value="'+esc(String(ui.spellQuery==null?'':ui.spellQuery))+'" placeholder="搜索拼字字卡" autocomplete="off"></div><button class="mini-btn" data-act="spell-search-clear">清空</button></div>'+
    '<div class="spell-add"><textarea class="text-input" data-role="spell-new" placeholder="输入要添加的词汇，每行一条" rows="2"></textarea><button class="btn primary" data-act="spell-word-add">添加</button>'+
      '<button class="mini-btn" data-act="spell-import">'+ic('upload',14)+'批量导入</button></div>'+
    '<div class="spell-scroll"><div class="spell-group"><div class="spell-group-title"></div><div class="spell-grid"></div></div></div>'+
    '<div class="modal-actions"><button class="btn primary" data-act="modal-close">完成</button></div></div>');
  renderSpellLibrary();
}
/* v154：拼字字库批量导入只支持 TXT 词库，已去掉 JSON 格式识别（先说明再选文件） */
function parseSpellText(text){
  return String(text||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
}
function mergeSpellWords(list,label){
  const verb=label||'导入';
  const incoming=(list||[]).map(w=>String(w==null?'':w).trim().slice(0,50)).filter(Boolean);
  if(!incoming.length){toast('没有可导入的词汇');return;}
  const words=(state.spellWords||[]).slice();
  const seen=new Set(words);let added=0,dup=0;
  incoming.forEach(w=>{if(seen.has(w)){dup++;return;}seen.add(w);words.push(w);added++;});
  state.spellWords=words;
  saveState();flushSave();openSpellLibrary();
  toast(verb+' '+added+' 个'+(dup?' · 去重 '+dup+' 个':''));
}
function doImportSpellTXT(file){
  file.text().then(txt=>mergeSpellWords(parseSpellText(txt))).catch(()=>toast('读取失败'));
}
function openSpellWordEditor(idx){
  const word=(state.spellWords||[])[idx];if(word==null)return;
  showModal('<div class="modal-card small"><h3>修改词汇</h3>'+
    '<div class="field"><input class="text-input" data-role="spell-edit" value="'+esc(word)+'"></div>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="spell-library-reopen">取消</button><button class="btn primary" data-act="spell-word-save" data-idx="'+idx+'">保存</button></div></div>');
}
/* --------------------------------------------------------------- 灵感拾取 */
/* 用户每条消息独立 15% 概率被拾取；命中后沿用原拾取逻辑（完整段落、过滤无意义片段、随机抽 1 段、内容相同不重复） */
const INSPIRATION_RATE=15;
// 只拾取标点或空格分隔出的完整段落；过滤纯重复/无意义片段（如 哈哈哈、呵呵呵）
function isFillerSegment(text){
  const t=String(text||'').trim();
  if(!t)return true;
  if(/^(.)\1+$/u.test(t))return true;
  if(/^(..)\1+$/u.test(t))return true;
  const rest=t.replace(/[哈呵嘻嘿嗯哦噢喔额呃呜哇呀啦呐哒嘛滴吼咔嘣嘶嘘呸咳哎唉啧呣咦咝嗨]/g,'');
  return !rest;
}
function inspirationSegments(text){
  const raw=String(text||'').trim();
  if(!raw)return [];
  return raw.split(/[\s，。！？；、：,.!?;:~～\r\n]+/).map(s=>s.trim()).filter(s=>s&&!isFillerSegment(s));
}
// 每条消息 15% 概率判定；命中后完全随机抽一段，内容相同不重复收录
function captureInspiration(text,convId){
  /* v171：手动关闭灵感拾取后，用户说过的话不再被收录为字卡（专属拾取同步停止） */
  if(state.config.inspirationEnabled===false)return false;
  if(Math.random()*100>=INSPIRATION_RATE)return false;
  const segs=inspirationSegments(text);
  if(!segs.length)return false;
  const picked=segs[Math.floor(Math.random()*segs.length)];
  const list=state.inspiration||(state.inspiration=[]);
  if(list.some(c=>c.text===picked))return false;
  /* 专属联系人说的话只进他自己的灵感拾取分类；其余保持原有公共灵感库（owner 为空） */
  list.push({id:uid(),text:picked,createdAt:Date.now(),owner:inspirationOwnerId(convId)});
  saveState();
  return true;
}
/* v111：发送时只在消息流末尾增量追加一条消息，避免 renderChat() 全量重建整条列表
   造成输入卡顿与输入法组合被打断。仅在聊天页、当前会话且消息容器完整时走增量路径；
   其余情形（不在聊天页、容器缺失、会话切换中）一律回退 renderChat()。 */
function appendUserMessageDOM(msg,conv){
  const canvas=$('#chat-bg'),scroller=$('#chat-scroll');
  if(ui.screen!=='chat'||!conv||ui.convId!==conv.id||!canvas||!scroller)return false;
  const list=convMessages(conv);
  const prev=list.length>1?list[list.length-2]:null;
  const empty=canvas.querySelector('.empty-chat');
  if(empty)empty.remove();
  let html='';
  /* 与 chatListHTML() 保持一致的 ≥30 分钟时间分割线，只在渲染层插入 */
  if(prev&&(Number(msg.ts)||0)-(Number(prev.ts)||0)>=30*60000){
    const d=new Date(Number(msg.ts)||0);
    const label=(d.getMonth()+1)+'月'+d.getDate()+'日 '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
    html+='<div class="chat-divider" role="separator" aria-label="时间分割线"><span>'+label+'</span></div>';
  }
  html+=messageHTML(msg);
  canvas.insertAdjacentHTML('beforeend',html);
  /* 发送后清掉输入栏上方的待发送引用条，输入框节点本身保持不动 */
  const q=$('#screen-chat .quote-compose');if(q)q.remove();
  scrollBottom(null);
  return true;
}
function addUserMessage(text,convId){
  const conv=convById(convId)||activeConv();if(!conv)return;
  const quoteTarget=ui.quoteTarget&&ui.quoteTarget.convId===conv.id?ui.quoteTarget:null;
  const msg={id:uid(),role:'user',text:text,ts:Date.now(),received:true,read:false,memberId:null,quote:quoteTarget?quoteTarget.text:null,quoteId:quoteTarget&&quoteTarget.id||null};
  convMessages(conv).push(msg);
  captureInspiration(text,conv.id);
  maybeSystemReaction(msg.id,conv.id);
  ui.quoteTarget=null;ui.peek.clear();
  const old=$('#draft');if(old){old.value='';if(!ui.draftComposing)autoGrow(old);}
  ui.draft='';ui.draftConv=conv.id;saveState();
  if(!appendUserMessageDOM(msg,conv))renderChat();
  triggerReply(false,conv.id);
  const d=$('#draft');safeFocus(d);
}
/* ------------------------------------------------------------ questionnaire */
function replySec(v,u){return Math.max(0,Number(v)||0)*((u==='m')?60:1);}
function quizDelayMs(){
  const c=state.config;
  let lo=replySec(c.quizDelayMin,c.quizDelayMinUnit),hi=replySec(c.quizDelayMax,c.quizDelayMaxUnit);
  if(hi<lo){const t=lo;lo=hi;hi=t;}
  return (lo+Math.random()*(hi-lo))*1000;
}
function quizEditorHTML(){
  const d=ui.quizDraft;if(!d)return '';
  const editing=!!ui.quizEditingId;
  const types='<button class="rate-btn '+(d.type==='single'?'active':'')+'" data-act="quiz-type" data-val="single">单选</button><button class="rate-btn '+(d.type==='multiple'?'active':'')+'" data-act="quiz-type" data-val="multiple">多选</button>';
  const opts=(d.options||[]).map((o,i)=>'<div class="quiz-opt-edit"><span class="quiz-key">'+(i+1)+'</span><input class="text-input" data-role="quiz-opt" data-idx="'+i+'" value="'+esc(o)+'" placeholder="选项 '+(i+1)+'"><button class="icon-btn danger" data-act="quiz-opt-del" data-idx="'+i+'">'+ic('trash',15)+'</button></div>').join('');
  return '<div class="modal-card quiz-editor">'+
    '<div class="quiz-editor-head"><h3>'+(editing?'编辑问卷':'新建问卷')+'</h3>'+
      '<button class="icon-btn quiz-lib-entry" data-act="quiz-library" title="问卷库" aria-label="问卷库">'+ic('archive',19)+'</button></div>'+
    '<p class="modal-hint">创建问题与答案，发送后系统将在设定时间随机作答；可存入问卷库下次直接使用</p>'+
    '<div class="field"><label>问题</label><input class="text-input" data-role="quiz-title" value="'+esc(d.title)+'" placeholder="输入你的问题"></div>'+
    '<div class="field"><label>类型</label><div class="rate-toggle">'+types+'</div></div>'+
    '<div class="field"><label>答案选项</label><div class="quiz-opt-edit-list">'+opts+'</div><button class="mini-btn" data-act="quiz-opt-add">'+ic('plus',14)+'添加选项</button></div>'+
    '<div class="quiz-editor-save"><button class="btn primary" data-act="quiz-lib-save">'+ic('archive',15)+(editing?'保存修改':'保存当前问卷')+'</button></div>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="quiz-cancel">关闭</button><button class="btn primary" data-act="quiz-send-now">发送</button></div></div>';
}
function renderQuizEditor(){const html=quizEditorHTML();if(html)showModal(html);}
function openQuizEditor(){
  /* v180：保留上一次的问题与选项，关掉弹窗或发送后再次打开仍是上次内容 */
  if(!ui.quizDraft)ui.quizDraft={title:'',type:'single',options:['','']};
  renderQuizEditor();
}
/* v180：问卷库——只存用户自己保存的问卷，空库起步；所有内容随 state 持久化，刷新后仍在 */
function quizLibraryHTML(){
  const list=state.quizLibrary||[];
  const rows=list.length?list.map(item=>{
    const preview=item.options.slice(0,3).join('、')+(item.options.length>3?'…':'');
    return '<div class="quiz-lib-item">'+
      '<button class="quiz-lib-main" data-act="quiz-lib-use" data-id="'+esc(item.id)+'">'+
        '<span class="quiz-lib-title">'+esc(item.title)+'</span>'+
        '<span class="quiz-lib-sub">'+(item.type==='multiple'?'多选':'单选')+' · '+item.options.length+' 个选项 · '+esc(preview)+'</span>'+
      '</button>'+
      '<button class="icon-btn quiz-lib-edit" data-act="quiz-lib-edit" data-id="'+esc(item.id)+'" title="编辑" aria-label="编辑问卷">'+ic('edit',16)+'</button>'+
      '<button class="icon-btn danger quiz-lib-del" data-act="quiz-lib-del" data-id="'+esc(item.id)+'" title="删除" aria-label="删除问卷">'+ic('trash',16)+'</button>'+
    '</div>';
  }).join(''):'<div class="quiz-lib-empty">问卷库还是空的<br>在编辑器填好问卷后点「保存当前问卷」<br>这里不会预置任何问卷</div>';
  return '<div class="modal-card quiz-library">'+
    '<div class="quiz-editor-head"><h3>问卷库</h3>'+
      '<button class="icon-btn quiz-lib-entry" data-act="quiz-lib-back" title="返回编辑" aria-label="返回编辑">'+ic('back',19)+'</button></div>'+
    '<p class="modal-hint">已保存 '+list.length+' 份。点问卷载入、点铅笔编辑；内容一直保留在本机，刷新后仍在。</p>'+
    '<div class="quiz-lib-list">'+rows+'</div></div>';
}
function renderQuizLibrary(){showModal(quizLibraryHTML());}
function saveDraftToLibrary(){
  const q=buildQuizFromDraft();if(!q)return;
  if(!Array.isArray(state.quizLibrary))state.quizLibrary=[];
  const now=Date.now();
  /* v181：编辑模式下保存 → 更新原问卷，不新增重复条目；否则新增一份 */
  const editingId=ui.quizEditingId;
  if(editingId){
    const idx=state.quizLibrary.findIndex(x=>x.id===editingId);
    if(idx>=0){
      state.quizLibrary[idx]={id:editingId,title:q.title,type:q.type,options:q.options,createdAt:state.quizLibrary[idx].createdAt||now,updatedAt:now};
      ui.quizEditingId=null;saveState();renderQuizEditor();toast('已保存修改');return;
    }
    ui.quizEditingId=null;
  }
  if(state.quizLibrary.length>=100){toast('问卷库已满，最多保存 100 份');return;}
  state.quizLibrary.push({id:q.id,title:q.title,type:q.type,options:q.options,createdAt:now,updatedAt:now});
  saveState();renderQuizEditor();toast('已保存到问卷库');
}
function loadQuizFromLibrary(id,edit){
  const item=(state.quizLibrary||[]).find(x=>x.id===id);
  if(!item){toast('问卷不存在');return;}
  ui.quizDraft={title:item.title,type:item.type,options:item.options.slice()};
  ui.quizEditingId=edit?id:null;
  renderQuizEditor();toast(edit?'可修改后点「保存修改」':'已载入问卷');
}
function deleteQuizFromLibrary(id){
  confirmBox('删除问卷','确定从问卷库删除这份问卷吗？',()=>{
    const list=state.quizLibrary||[];
    const i=list.findIndex(x=>x.id===id);
    if(i>=0){list.splice(i,1);if(ui.quizEditingId===id)ui.quizEditingId=null;saveState();}
    renderQuizLibrary();toast('已删除');
  });
}
function plusPanelHTML(){
  return '<div class="plus-panel" id="plus-panel">'+
    '<div class="plus-grid">'+
      '<button class="plus-item" data-act="quiz-open"><span class="plus-item-icon">'+ic('cards',26)+'</span><span>问卷</span></button>'+
      '<button class="plus-item" data-act="chat-image"><span class="plus-item-icon">'+ic('image',26)+'</span><span>图片</span></button>'+
      '<button class="plus-item" data-act="call-voice"><span class="plus-item-icon">'+ic('phone',26)+'</span><span>语音通话</span></button>'+
      '<button class="plus-item" data-act="call-video"><span class="plus-item-icon">'+ic('video',26)+'</span><span>视频通话</span></button>'+
    '</div>'+
  '</div>';
}
function togglePlusMenu(){
  /* 展开/收起面板只改变底部占位，必须保持当前消息滚动位置，不能弹回顶部或跳到底部 */
  const scroller=$('#chat-scroll');const keepScroll=scroller?scroller.scrollTop:null;
  ui.plusOpen=!ui.plusOpen;
  const btn=$('.plus-btn[data-act="plus-menu"]');
  if(btn)btn.classList.toggle('open',ui.plusOpen);
  const composer=$('#screen-chat .composer');
  if(composer)composer.classList.toggle('with-plus',ui.plusOpen);
  let panel=$('#plus-panel');
  if(ui.plusOpen){
    if(!panel&&composer){
      composer.insertAdjacentHTML('afterend',plusPanelHTML());
      panel=$('#plus-panel');
    }
    if(panel)panel.hidden=false;
  }else if(panel){
    panel.hidden=true;
  }
  if(ui.screen==='chat'&&keepScroll!=null)scrollBottom(keepScroll);
}
function closePlusMenu(){
  if(!ui.plusOpen)return;
  ui.plusOpen=false;
  const btn=$('.plus-btn[data-act="plus-menu"]');
  if(btn)btn.classList.remove('open');
  const composer=$('#screen-chat .composer');
  if(composer)composer.classList.remove('with-plus');
  const panel=$('#plus-panel');if(panel)panel.hidden=true;
}
function isImageFile(f){
  return !!(f&&((f.type&&f.type.indexOf('image/')===0)||/\.(png|jpe?g|gif|webp|heic|heif|bmp)$/i.test(f.name||'')));
}
function openImageSourceMenu(){
  showModal('<div class="modal-card menu"><h3>选择图片来源</h3>'+
    '<button class="menu-item" data-act="chat-image-album">'+ic('image',18)+'<span>系统相册</span></button>'+
    '<button class="menu-item" data-act="chat-image-file">'+ic('folder',18)+'<span>文件选取</span></button>'+
    '<button class="menu-item cancel" data-act="modal-close">取消</button></div>');
}
function pickChatImage(accept,needCheck){
  const conv=activeConv();if(!conv)return;
  pickFile(accept,async f=>{
    if(needCheck&&!isImageFile(f)){toast('请选择图片文件');return;}
    try{
      const data=await readImage(f,1600);
      const msg={id:uid(),role:'user',type:'photo',text:'图片',image:data,ts:Date.now(),received:true,read:false,memberId:null,quote:null};
      convMessages(conv).push(msg);
      maybeSystemReaction(msg.id,conv.id);
      closeModal();saveState();renderChat(true);playSendSound();triggerReply(false,conv.id);
    }catch(e){toast('图片读取失败');}
  });
}
function buildQuizFromDraft(){
  const d=ui.quizDraft;if(!d)return null;
  const title=String(d.title||'').trim();
  const options=(d.options||[]).map(x=>String(x||'').trim()).filter(Boolean);
  if(!title){toast('请输入问题');return null;}
  if(options.length<2){toast('至少需要两个答案选项');return null;}
  return {id:uid(),title:title,type:d.type==='multiple'?'multiple':'single',options:options};
}
function sendQuiz(q){
  const conv=activeConv();if(!conv){toast('没有可发送的对话');return;}
  const snapshot={title:q.title,type:q.type,options:q.options.slice(),status:'waiting',answers:[],at:0,answeredAt:0};
  const msg={id:uid(),role:'user',type:'quiz',text:q.title,ts:Date.now(),received:true,read:false,memberId:null,quote:null,quizId:q.id,quiz:snapshot};
  convMessages(conv).push(msg);
  if(state.quizUnread)delete state.quizUnread[conv.id];
  maybeSystemReaction(msg.id,conv.id);
  saveState();closeModal();go('chat');renderChat();
  toast('问卷已发送');
  scheduleQuizAnswer(conv.id,msg.id);
}
function scheduleQuizAnswer(convId,msgId){
  clearTimeout(ui.quizTimers[msgId]);
  const conv=convById(convId);if(!conv)return;
  const msg=convMessages(conv).find(m=>m.id===msgId);
  if(!msg||!msg.quiz||msg.quiz.status==='answered')return;
  const delay=quizDelayMs();
  msg.quiz.at=Date.now()+delay;saveState();
  ui.quizTimers[msgId]=setTimeout(()=>answerQuiz(convId,msgId),delay);
}
function answerQuiz(convId,msgId){
  clearTimeout(ui.quizTimers[msgId]);delete ui.quizTimers[msgId];
  const conv=convById(convId);if(!conv)return;
  const msg=convMessages(conv).find(m=>m.id===msgId);
  if(!msg||!msg.quiz||msg.quiz.status==='answered')return;
  const q=msg.quiz,opts=q.options||[],n=opts.length;
  if(!n)return;
  let chosen;
  if(q.type==='multiple'){
    const pool=opts.map((_,i)=>i);
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=pool[i];pool[i]=pool[j];pool[j]=t;}
    const count=1+Math.floor(Math.random()*n);
    chosen=pool.slice(0,count).sort((a,b)=>a-b);
  }else chosen=[Math.floor(Math.random()*n)];
  q.answers=chosen;q.status='answered';q.at=0;q.answeredAt=Date.now();msg.read=true;
  const labels=chosen.map(i=>String.fromCharCode(65+i)+'. '+opts[i]);
  if(!state.quizUnread)state.quizUnread={};
  state.quizUnread[convId]=msg.id;
  saveState();
  /* 问卷回复属于系统落地消息：与其它系统回复一致，在对话列表累加未读计数红点
     （正在该会话聊天页查看时由 bumpUnread 内部判定不计），并刷新列表预览与角标 */
  bumpUnread(convId);
  if(ui.convId===convId&&ui.screen==='chat')renderChat();
  notify('问卷已回复：'+labels.join('、'),null,conv);
}
function clearQuizTimers(){
  Object.keys(ui.quizTimers||{}).forEach(k=>clearTimeout(ui.quizTimers[k]));
  ui.quizTimers={};
}
/* 重置/导入前统一清理所有运行时定时器，避免旧定时器对新 state 补发消息 */
function clearRuntimeTimers(){
  clearQuizTimers();clearReactionTimers();clearLetterTimers();
  stopKeepAlive();
  Object.keys(ui.replyTimers||{}).forEach(cid=>{
    const m=ui.replyTimers[cid];
    if(m&&typeof m==='object')Object.keys(m).forEach(id=>clearTimeout(m[id]));
    else clearTimeout(m);
    delete ui.replyTimers[cid];
  });
  Object.keys(ui.replyBatch||{}).forEach(cid=>{(ui.replyBatch[cid]||[]).forEach(k=>clearTimeout(k));delete ui.replyBatch[cid];});
  /* 8 秒回复判定窗同样属于运行时定时器，重置/导入时必须清掉，避免旧窗口对新 state 判定 */
  Object.keys(ui.replyCheckTimers||{}).forEach(cid=>clearTimeout(ui.replyCheckTimers[cid]));
  ui.replyCheckTimers={};state.replyChecks={};
  state.pendingReplies={};ui.userMsgTick={};
  clearTimeout(ui.proTimer);ui.proTimer=null;ui.nextProactiveAt=0;
  clearTimeout(ui.diaryTimer);ui.diaryTimer=null;ui.diaryNextAt=0;
  pauseIncomingCall();
  stopCallRuntime();
  if(ui.call){ui.call=null;renderCall();}
  clearTimeout(ui.locateTimer);ui.locateTimer=null;ui.locatedId=null;ui.peek.clear();
  clearTimeout(ui.toastTimer);ui.toastTimer=null;
  if(ui.recording){ui.recording.send=false;stopVoiceRecording(false);ui.recording=null;}
  if(ui.voiceAudio){try{ui.voiceAudio.pause();}catch(e){}ui.voiceAudio=null;ui.voicePlayingId=null;}
  ui.typing=false;ui.typingConv=null;ui.plusOpen=false;ui.quoteTarget=null;
}
function reconcileQuizzes(){
  (state.conversations||[]).forEach(conv=>{
    convMessages(conv).forEach(m=>{
      if(m.type!=='quiz'||!m.quiz||m.quiz.status==='answered')return;
      if(m.quiz.at&&Date.now()>=m.quiz.at)answerQuiz(conv.id,m.id);
      else if(!ui.quizTimers[m.id]||!m.quiz.at)scheduleQuizAnswer(conv.id,m.id);
    });
  });
}
/* ------------------------------------------------------------ 情绪反应 */
function clearReactionTimers(){
  Object.keys(ui.reactionTimers||{}).forEach(k=>clearTimeout(ui.reactionTimers[k]));
  ui.reactionTimers={};
}
function scheduleReaction(msgId,convId,at){
  clearTimeout(ui.reactionTimers[msgId]);
  ui.reactionTimers[msgId]=setTimeout(()=>applyReaction(msgId),Math.max(0,at-Date.now()));
}
function applyReaction(msgId){
  const p=(state.pendingReactions||{})[msgId];if(!p)return;
  clearTimeout(ui.reactionTimers[msgId]);delete ui.reactionTimers[msgId];
  delete state.pendingReactions[msgId];
  const conv=convById(p.convId);
  /* 落地时消息仍存在且反应未满才反馈（消息已被删除等情况则跳过） */
  const msg=conv&&convMessages(conv).find(m=>m.id===msgId&&m.role==='user');
  const emoji=p.emoji||REACTION_EMOJIS[Math.floor(Math.random()*REACTION_EMOJIS.length)];
  if(msg&&addReaction(msg,emoji,'system')){
    if(!state.reactionUnread)state.reactionUnread={};
    const ids=state.reactionUnread[p.convId]||(state.reactionUnread[p.convId]=[]);
    if(ids.indexOf(msgId)<0)ids.push(msgId);
  }
  saveState();
  if(ui.convId===p.convId&&ui.screen==='chat')renderChat();
}
/*
  用户发送的每条消息独立判定：10% 概率被 emoji 反馈，命中则该条消息在 1~5 分钟后获得一个随机 emoji。
  不设分组、不设批次上限、不互相阻塞；同一条消息仅判定一次（以消息 id 为键落地）。
*/
function maybeSystemReaction(msgId,convId){
  const conv=convById(convId);if(!conv)return;
  if(Math.random()*100>=REACTION_RATE)return;
  const msg=convMessages(conv).find(m=>m.id===msgId&&m.role==='user');
  if(!msg||reactionList(msg).length>=MAX_REACTIONS)return;
  const emoji=REACTION_EMOJIS[Math.floor(Math.random()*REACTION_EMOJIS.length)];
  const at=Date.now()+REACTION_DELAY_MIN_MS+Math.floor(Math.random()*(REACTION_DELAY_MAX_MS-REACTION_DELAY_MIN_MS+1));
  if(!state.pendingReactions)state.pendingReactions={};
  state.pendingReactions[msgId]={convId:convId,at:at,emoji:emoji};
  saveState();
  scheduleReaction(msgId,convId,at);
}
function reconcileReactions(){
  clearReactionTimers();
  const now=Date.now();
  Object.keys(state.pendingReactions||{}).forEach(mid=>{
    const p=state.pendingReactions[mid];if(!p)return;
    if(p.at<=now)applyReaction(mid);
    else scheduleReaction(mid,p.convId,p.at);
  });
}
/* 引用定位：优先用落地时记录的原文 ID；旧备份没有 ID 时，按引用文本从当前消息往前回溯匹配 */
function findQuoteSourceId(m,conv){
  if(!m||!m.quote||!conv)return null;
  const msgs=convMessages(conv);
  if(m.quoteId){
    const hit=msgs.find(x=>x.id===m.quoteId);
    if(hit)return hit.id;
  }
  const q=String(m.quote).replace(/…$/,'').trim();
  if(!q)return null;
  const idx=msgs.findIndex(x=>x.id===m.id);
  const start=idx>=0?idx-1:msgs.length-1;
  for(let i=start;i>=0;i--){
    const t=quoteTextOf(msgs[i]);
    if(t===q||t.slice(0,q.length)===q)return msgs[i].id;
  }
  for(let i=start;i>=0;i--){
    const t=quoteTextOf(msgs[i]);
    if(t.length>=2&&q.slice(0,t.length)===t)return msgs[i].id;
  }
  return null;
}
/* 定位高亮：单一定时器管理，避免连续定位时旧定时器提前清掉新高亮 */
function highlightLocatedMessage(msgId){
  clearTimeout(ui.locateTimer);
  /* v194：目标消息可能落在分页窗口之外（旧的问卷/表情回应/引用原文）。先把可见条数扩展到
     足以包含该消息，否则 renderChat 后 DOM 里根本没有它，定位会静默失败。 */
  const conv=activeConv();
  if(conv){
    const all=convMessages(conv),idx=all.findIndex(x=>x.id===msgId);
    if(idx>=0&&all.length-idx>chatVisibleCount(conv.id)){
      ui.chatVisible[conv.id]=all.length-idx+CHAT_PAGE_SIZE;
    }
  }
  ui.peek.clear();ui.peek.add(msgId);ui.locatedId=msgId;
  renderChat(true);
  const el=$$('[data-msg]').find(x=>x.dataset.msg===msgId);if(el)requestAnimationFrame(()=>el.scrollIntoView({block:'center',behavior:'smooth'}));
  ui.locateTimer=setTimeout(()=>{
    ui.locateTimer=null;ui.peek.delete(msgId);ui.locatedId=null;
    if(ui.screen==='chat')renderChat(true);
  },2600);
}
/* 聊天滚动定位：renderChat 会整体替换 #chat-scroll。旧实现只在 rAF 里异步写回 scrollTop，
   同一帧内连续重渲染时（长按消息后松手点击、peek 清除等），第二次读到的是刚重建、尚未恢复的 0，
   于是把视口写到顶部——表现为"忽然弹到很上面的消息"。改为同步恢复 + 同帧幂等兜底，
   并拒绝向已被替换的过期节点写入；图片撑高造成的截断也只在目标确实被 clamp 时补偿。 */
function scrollBottom(pos){
  const s=$('#chat-scroll');if(!s)return;
  const target=pos==null?null:pos;
  const current=()=>$('#chat-scroll')===s;
  const apply=()=>{
    if(!current())return;
    s.scrollTop=target==null?s.scrollHeight:target;
  };
  apply();                       /* 同步恢复：后续 renderChat 读到的是正确位置，消除 rAF 竞态 */
  requestAnimationFrame(apply);  /* 布局稳定后再兜底一次，同一目标、幂等 */
  const imgs=s.querySelectorAll('#chat-bg img');
  let pending=0;
  Array.prototype.forEach.call(imgs,img=>{if(!img.complete)pending++;});
  if(!pending)return;
  /* 目标位置大于当前可滚动高度时，说明图片尚未解码撑高；等图片落地后补回目标，
     避免保持位置模式被 clamp 到很上面的消息。贴底模式维持原有行为。 */
  const clamped=target!=null&&target>s.scrollHeight-s.clientHeight;
  const onLoad=()=>{if(current()&&(target==null||clamped))requestAnimationFrame(apply);};
  Array.prototype.forEach.call(imgs,img=>{
    if(img.complete)return;
    img.addEventListener('load',onLoad,{once:true});
    img.addEventListener('error',onLoad,{once:true});
  });
}
function autoGrow(t){
  if(!t)return;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,110)+'px';
}

/* --------------------------------------------------------------- renderers */
/* 数据模块已并入设置页；原数据 tab 位置改为「信件」（信封图标）。
   letters 未读由 state.letterUnread 计数，红点直接渲染在底栏 tab 上。 */
const TABS=[['conversations','对话','chat'],['cards','字卡','cards'],['calendar','日历','calendar'],['letters','信件','mail'],['settings','设置','sliders']];
const SCREENS=['conversations','chat','cards','owncards','inspiration','calendar','letters','settings'];
function tabbarHTML(){
  const tabIcon=t=>{
    if(t[0]==='letters')return '<span class="tab-icon-wrap">'+ic(t[2],20)+'<span class="tab-badge" id="letter-tab-badge"></span></span>';
    if(t[0]==='conversations')return '<span class="tab-icon-wrap">'+ic(t[2],20)+'<span class="tab-badge count" id="conv-tab-badge"></span></span>';
    return ic(t[2],20);
  };
  return '<nav class="tabbar" id="tabbar">'+TABS.map(t=>'<button class="tab" data-act="nav" data-screen="'+t[0]+'">'+tabIcon(t)+'<span>'+t[1]+'</span></button>').join('')+'</nav>';
}
function buildScreens(){
  $('#app').innerHTML=SCREENS.map(n=>'<section class="screen '+(n==='chat'?'chat-screen':'')+'" id="screen-'+n+'"></section>').join('');
  $('.device').insertAdjacentHTML('beforeend',tabbarHTML());
  updateLetterBadge();updateConvTabBadge();
}
/* 底栏自愈：Android 深浅模式切换会重建 WebAPK 的 Activity，个别机型重建后
   body 的 hide-tabs 状态或 #tabbar 节点可能与当前页面不同步，导致对话列表页底栏消失。
   每次渲染/回到前台都校正一次：缺节点则补建，hide-tabs 严格由 ui.screen 决定，选中态对齐当前页。 */
/* v206：按机型实测安全区并回写 CSS 变量。env() 在部分 WebView/独立 App 里返回 0，
   仅靠 CSS 会把底栏压进手势区；这里用一个临时探针读取真实值，失败时保持 0，底栏仍完整贴底。 */
function syncLayoutMetrics(){
  const root=document.documentElement;
  let safe=0;
  try{
    const probe=document.createElement('div');
    probe.style.cssText='position:fixed;left:-9999px;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none';
    document.body.appendChild(probe);
    const rect=probe.getBoundingClientRect?probe.getBoundingClientRect():null;
    if(rect&&rect.height>0&&rect.height<200)safe=rect.height;
    probe.remove();
  }catch(e){}
  if(root&&root.style&&root.style.setProperty)root.style.setProperty('--safe-bottom',Math.round(safe)+'px');
  ensureTabbar();
}
function ensureTabbar(){
  const dev=$('.device');if(!dev)return;
  /* v107：以实际激活的页面节点为准。真机重建后 ui.screen 可能与 DOM 不同步，
     若仍按 ui.screen 判断，会出现列表页正常显示但底栏被误隐藏。 */
  const active=document.querySelector('.screen.active');
  const screen=active?active.id.replace(/^screen-/,'') : ui.screen;
  const chat=screen==='chat';
  /* v206：底栏高度只锁 60px 内容区；安全区通过整条底栏上移处理，
     不再塞进内部 padding。这样任何机型下图标+文字都完整落在可视区内。 */
  let bar=$('#tabbar');
  if(!bar||!dev.contains(bar)){dev.insertAdjacentHTML('beforeend',tabbarHTML());bar=$('#tabbar');}
  document.body.classList.toggle('hide-tabs',chat);
  if(bar&&!chat){
    try{
      bar.style.bottom='var(--safe-bottom)';
      bar.style.minHeight='60px';bar.style.height='60px';bar.style.paddingBottom='0';
      $$('.tab',bar).forEach(t=>{t.style.height='60px';});
      const real=bar.getBoundingClientRect?bar.getBoundingClientRect().height:bar.offsetHeight;
      if(typeof real==='number'&&real<59){
        bar.remove();dev.insertAdjacentHTML('beforeend',tabbarHTML());
        bar=$('#tabbar');bar.style.bottom='var(--safe-bottom)';
        bar.style.minHeight='60px';bar.style.height='60px';bar.style.paddingBottom='0';
        $$('.tab',bar).forEach(t=>{t.style.height='60px';});
      }
    }catch(e){}
  }
  const tabName=chat?'conversations':((screen==='inspiration'||screen==='owncards')?'cards':screen);
  $$('.tab').forEach(t=>t.classList.toggle('active',t.dataset.screen===tabName));
  updateLetterBadge();updateConvTabBadge();
}
function topbar(title,extra,titleClass,leftExtra){
  return '<header class="topbar'+(leftExtra?' with-lead':'')+'"><button class="icon-btn" data-act="back">'+ic('back',22)+'</button>'+
    (leftExtra?'<div class="top-lead">'+leftExtra+'</div>':'')+
    '<div class="top-title'+(titleClass?' '+titleClass:'')+'"><span>'+esc(title)+'</span></div>'+
    '<div class="top-actions">'+(extra||'')+'</div></header>';
}
function avatarHTML(src,name,color,size,attr){
  const a=attr||'',img=safeImageSrc(src);
  if(img)return '<span class="avatar message-avatar" '+a+' style="width:'+size+'px;height:'+size+'px"><img src="'+esc(img)+'" alt=""></span>';
  return '<span class="avatar mono message-avatar" '+a+' style="--av:'+safeColor(color||'#9a9a9a')+';width:'+size+'px;height:'+size+'px">'+esc(String(name||'?').slice(0,1))+'</span>';
}
function renderConversations(){
  const rows=(state.conversations||[]).filter(conv=>conv.type!=='group').map(conv=>{
    const msgs=convMessages(conv),last=msgs[msgs.length-1];
    const preview=last?(last.role==='user'?esc(selfIdentity(conv).name)+'：':'')+esc(messagePreview(last)):'暂无消息';
    const time=last?fmtTime(last.ts):'';
    const members=conv.type==='group'?(conv.members||[]).length:0;
    const avatarSrc=conv.type==='group'&&conv.avatar?conv.avatar:(conv.type==='group'&&conv.members&&conv.members[0]&&conv.members[0].avatar)||conv.avatar;
    const avatarName=conv.type==='group'?'群':(conv.name||'对方');
    const unread=Number(conv.unread)||0;
    const badge=unread>0?'<span class="contact-badge">'+(unread>99?'99+':unread)+'</span>':'';
    return '<button class="contact-row" data-act="open-chat" data-id="'+esc(conv.id)+'">'+
      avatarHTML(avatarSrc,avatarName,conv.color,46)+
      '<span class="contact-main"><span class="contact-name">'+esc(conv.name||(conv.type==='group'?'群聊':'对方'))+'</span><span class="contact-preview">'+(members?members+' 位群员 · ':'')+preview+'</span></span>'+
      '<span class="contact-side"><span class="contact-time">'+time+'</span>'+badge+'</span>'+ic('chevron',16)+
    '</button>';
  }).join('');
  $('#screen-conversations').innerHTML=
    '<header class="topbar"><div class="top-title"><span>对话</span></div><div class="top-actions"><button class="icon-btn" data-act="contacts-manage" aria-label="联系人">'+ic('gear',20)+'</button></div></header>'+
    '<div class="scroll-area"><div class="contact-list">'+rows+'</div></div>';
}
function readStatusHTML(m,c){
  if(m.role!=='user'||!c.showRead||m.received===false)return '';
  if(c.readMode==='check')return '<span class="read tick'+(m.read?' done':'')+'">'+ic(m.read?'check-double':'check',11)+'</span>';
  if(m.read)return '<span class="read">已读</span>';
  return '';
}
function msgFloatHTML(id){
  return '<div class="msg-float">'+
    '<button class="float-btn" data-act="msg-quote" data-msg-id="'+esc(id)+'" aria-label="引用">'+ic('quote',15)+'</button>'+
    '<button class="float-btn" data-act="msg-react" data-msg-id="'+esc(id)+'" aria-label="表情">'+ic('sticker',15)+'</button>'+
    '<button class="float-btn" data-act="msg-del" data-msg-id="'+esc(id)+'" aria-label="删除">'+ic('trash',15)+'</button>'+
  '</div>';
}
function reactionsHTML(m){
  return reactionList(m).map(r=>'<span class="msg-reaction" title="'+(r.by==='self'?'我的表达':'系统反应')+'">'+esc(r.emoji)+'</span>').join('');
}
function bubbleWrapHTML(inner,m,skipReactions,isolatedPoke){
  const reactions=reactionList(m);
  /* 无引用时反应作为气泡 wrap 的第一个子项，纵向 flex 布局下紧贴气泡上方；有引用时由 messageHTML 放到引用块上方并传入 skipReactions 避免重复 */
  const html=(reactions.length&&!skipReactions)?'<div class="msg-reactions">'+reactionsHTML(m)+'</div>':'';
  /* 画廊气泡样式普遍使用 .message / .message-sent / .message-received 这套类名，
     这里给真实气泡补上别名，用户代码原样保存即可命中；布局仍由本站 class 负责。
     拍一拍属于系统提示，不挂 msg-in/msg-out 或画廊别名，避免被气泡左右对齐规则带偏。 */
  const mineBubble=!!(m&&m.role==='user');
  const side=isolatedPoke?'poke-wrap':(mineBubble?'msg-out':'msg-in');
  const bubbleAliases=['message',
    mineBubble?'message-sent sent mine user':'message-received received char',
    'bubble-msg',
    (m&&(m.image||m.type==='photo'||m.type==='sticker'))?'msg-image message-image':'message-image-bubble-none'
  ].join(' ');
  inner=String(inner==null?'':inner).replace(/class="([^"]*)"/g,(all,cls)=>
    /(^|\s)(?:bubble|msg-bubble|photo-bubble|sticker-bubble|voice-bubble)(\s|$)/.test(cls)?'class="'+cls+' '+bubbleAliases+'"':all);
  const wrapAliases=isolatedPoke?'':'message-wrapper '+(mineBubble?'outgoing sent':'incoming received');
  return '<div class="bubble-wrap '+side+(wrapAliases?' '+wrapAliases:'')+(reactions.length?' has-reactions':'')+'">'+html+inner+msgFloatHTML(m.id)+'</div>';
}
function messageHTML(m){
  const c=state.config,conv=activeConv(),mine=m.role==='user';
  let name,avatar,color;
  if(mine){const me=selfIdentity(conv);name=me.name;avatar=me.avatar;color='#9a9a9a';}
  else if(conv&&conv.type==='group'){
    const mem=(conv.members||[]).find(x=>x.id===m.memberId)||(conv.members||[])[0];
    name=mem&&mem.name||'群员';avatar=mem&&mem.avatar;color=mem&&mem.color||'#8c8c8c';
  }else{name=conv&&conv.name||c.otherName;avatar=conv&&conv.avatar||c.otherAvatar;color=conv&&conv.color||'#8c8c8c';}
  const peek=ui.peek.has(m.id);
  if(m.type==='call-end'){
    return '<div class="msg call-end" data-msg="'+esc(m.id)+'"><span>'+esc(m.text)+'</span><span class="ts">'+fmtTime(m.ts)+'</span></div>';
  }
  if(m.type==='ignored'){
    return '<div class="msg poke ignored'+(peek?' peek':'')+(c.showTimestamp?' show-ts':'')+'" data-msg="'+esc(m.id)+'">'+
      bubbleWrapHTML('<div class="poke-body">'+ic('block',13)+'<span>'+esc(m.text)+'</span></div>',m,false,true)+
      '<div class="meta"><span class="ts">'+fmtTime(m.ts)+'</span></div>'+
    '</div>';
  }
  if(m.type==='poke'){
    return '<div class="msg poke'+(peek?' peek':'')+(c.showTimestamp?' show-ts':'')+'" data-msg="'+esc(m.id)+'">'+
      bubbleWrapHTML('<div class="poke-body">'+ic('sparkle',14)+'<span>'+esc(m.text)+'</span></div>',m,false,true)+
      '<div class="meta"><span class="ts">'+fmtTime(m.ts)+'</span></div>'+
    '</div>';
  }
  if(m.type==='quiz'&&m.quiz){
    const q=m.quiz,answered=q.status==='answered',chosen=q.answers||[];
    const opts=(q.options||[]).map((o,i)=>'<div class="quiz-opt'+(chosen.indexOf(i)>=0?' chosen':'')+'"><span class="quiz-mark">'+(chosen.indexOf(i)>=0?ic('check',13):(q.type==='multiple'?'□':'○'))+'</span><span>'+esc(o)+'</span></div>').join('');
    return '<div class="msg message mine quiz-msg'+(peek?' peek':'')+'" data-msg="'+esc(m.id)+'">'+
      (c.showAvatar?'<div class="avatar-col">'+avatarHTML(avatar,name,color,32)+'<span class="ts">'+fmtTime(m.ts)+'</span></div>':'')+
      '<div class="msg-body">'+
        (c.showName?'<div class="msg-name">'+esc(name)+'</div>':'')+
        bubbleWrapHTML('<div class="quiz-card"><div class="quiz-head">'+ic('cards',14)+'<span>问卷 · '+(q.type==='multiple'?'多选':'单选')+'</span></div>'+
          '<div class="quiz-title">'+esc(q.title||m.text)+'</div>'+
          '<div class="quiz-opts">'+opts+'</div>'+
          '<div class="quiz-status"><span>'+(answered?'系统已随机作答，答案不可修改':'等待系统作答…')+'</span>'+
            (answered&&q.answeredAt?'<span class="quiz-time">'+fmtTime(q.answeredAt)+'</span>':'')+'</div>'+
        '</div>',m)+
        '<div class="meta">'+readStatusHTML(m,c)+(c.showAvatar?'':'<span class="ts">'+fmtTime(m.ts)+'</span>')+'</div>'+
      '</div></div>';
  }
  /* 有引用时反应排在引用块上方（正常流），气泡内不再重复渲染；无引用时仍由 bubbleWrapHTML 紧贴气泡上方 */
  const quoteReactions=(m.quote&&reactionList(m).length)?'<div class="msg-reactions">'+reactionsHTML(m)+'</div>':'';
  const quoteSrc=m.quote?quoteSourceMessage(m,conv):null;
  const quoteBody=quoteSrc&&quoteSrc.image?quoteThumbHTML(quoteSrc):'<span class="quote-text">'+esc(m.quote)+'</span>';
  const rowAliases='msg-row message-container '+(mine?'sent outgoing':'received incoming');
  const bodyAliases='message-wrapper '+(mine?'sent outgoing':'received incoming');
  /* v178：头像与时间戳合成一个纵向列，时间戳居中落在头像正下方；
     关闭头像时没有头像可依附，时间戳回退到气泡下方的 meta 中原位。 */
  const avatarCell=c.showAvatar
    ?'<div class="avatar-col">'+avatarHTML(avatar,name,color,32,mine?'':'data-act="poke-avatar"')+'<span class="ts">'+fmtTime(m.ts)+'</span></div>'
    :'';
  const metaTS=c.showAvatar?'':'<span class="ts">'+fmtTime(m.ts)+'</span>';
  return '<div class="msg '+rowAliases+' '+(mine?'mine':'theirs')+(peek?' peek':'')+(ui.locatedId===m.id?' located':'')+(c.showTimestamp?' show-ts':'')+'" data-msg="'+esc(m.id)+'">'+
    avatarCell+
    '<div class="msg-body '+bodyAliases+'">'+
      (c.showName?'<div class="msg-name nickname">'+esc(name)+'</div>':'')+
      quoteReactions+
      (m.quote?'<div class="quote" data-act="quote-locate" role="button" tabindex="0" title="点击定位原文">'+ic('quote',12)+quoteBody+'<span class="quote-jump">'+ic('at',12)+'</span></div>':'')+
      bubbleWrapHTML(m.image?'<div class="'+(m.type==='photo'?'photo-bubble':'sticker-bubble')+' msg-bubble"><img src="'+esc(m.image)+'" alt="'+(m.type==='photo'?'图片':'表情包')+'"></div>':m.audio?voiceBubbleHTML(m):'<div class="bubble msg-bubble">'+esc(m.text).replace(/\n/g,'<br>')+'</div>',m,!!quoteReactions)+
      '<div class="meta timestamp message-time">'+readStatusHTML(m,c)+metaTS+'</div>'+
    '</div></div>';
}
/* 输入栏与消息流分开渲染：输入框在输入期间必须保持同一个 DOM 节点，
   否则系统消息落地、回到前台、主题切换等任意重渲染都会中断输入法组合，
   表现为候选词上不了屏、输入框失焦、拼音首字母残留在消息开头。 */
function composerFooterHTML(){
  /* 全屏通话只保留通话界面、不提供文字输入栏；缩略窗通话仍可正常输入。通话状态本身不拦截系统回复，已排队的回复会照常落地 */
  return (ui.call&&!ui.call.mini?'<footer class="composer calling-composer">'+ic(ui.call.mode==='video'?'video':'phone',18)+'<span>通话中，无法发送消息</span>'+
      '<button class="plus-btn" data-act="call-restore" aria-label="返回通话">'+ic('expand',20)+'</button></footer>':
    ui.recording?recordingHTML():
    '<footer class="composer">'+
      '<div class="input-wrap">'+
        '<button class="mic-btn" data-act="voice-start" aria-label="语音">'+ic('speak',18)+'</button>'+
        '<button class="sticker-btn inline" data-act="sticker-picker" aria-label="表情包">'+ic('sticker',20)+'</button>'+
        '<textarea id="draft" rows="1" aria-label="消息"></textarea>'+
      '</div>'+
      '<button class="plus-btn'+(ui.plusOpen?' open':'')+'" data-act="plus-menu" aria-label="添加">'+ic('plus',22)+'</button>'+
      '<button class="speak-btn" data-act="speak" aria-label="对方说话">'+ic('chat',20)+'</button>'+
    '</footer>');
}
function chatStreamHTML(list,quoteHTML){
  return '<div class="chat-scroll" id="chat-scroll"><div class="chat-canvas" id="chat-bg">'+
      (list||'<div class="empty-chat">'+ic('chat',56)+'<p>等待对话</p></div>')+
    '</div></div>'+quoteHTML;
}
/* v106：时间分割线——相邻消息间隔 ≥30 分钟时在渲染层插入一行时间标签，
   不改动消息数组、计数、引用、导出与通知 */
function chatListHTML(list){
  const arr=Array.isArray(list)?list:[];
  const gap=30*60000;
  let out='',prev=null;
  arr.forEach(m=>{
    if(prev&&(Number(m.ts)||0)-(Number(prev.ts)||0)>=gap){
      const d=new Date(Number(m.ts)||0);
      const label=(d.getMonth()+1)+'月'+d.getDate()+'日 '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
      out+='<div class="chat-divider" role="separator" aria-label="时间分割线"><span>'+label+'</span></div>';
    }
    out+=messageHTML(m);
    prev=m;
  });
  return out;
}
function renderChat(keepScroll){
  const scroller=$('#chat-scroll');const pos=keepScroll&&scroller?scroller.scrollTop:null;
  const oldDraft=$('#draft');
  /* 草稿绑定会话：切换联系人时清空，避免把上一位的输入误发给下一位；同一会话返回聊天页仍保留草稿 */
  if(ui.draftConv!==ui.convId){
    ui.draft='';ui.draftConv=ui.convId;ui.draftComposing=false;
    if(oldDraft)oldDraft.value='';
  }else if(oldDraft)ui.draft=oldDraft.value;
  if(ui.quoteTarget&&ui.quoteTarget.convId!==ui.convId)ui.quoteTarget=null;
  const c=state.config,conv=activeConv();
  /* 有写盘待回复时，回到该会话就恢复“正在输入”，直到回复真正落地再隐藏 */
  if(conv&&((state.pendingReplies&&state.pendingReplies[conv.id]||[]).length)){ui.typing=true;ui.typingConv=conv.id;}
  const title=conv?(conv.type==='group'?(conv.name||'群聊')+' · '+((conv.members||[]).length||0):(conv.name||'对话')):'对话';
  /* v194：只渲染当前会话最近 N 条；有更早消息时在顶部放一个"加载更早"入口 */
  const list=(hasEarlierMessages(conv)?'<button class="chat-load-earlier" data-act="chat-load-earlier">'+ic('at',13)+'<span>查看更早的消息</span></button>':'')+chatListHTML(visibleChatMessages(conv));
  let typingAvatar=null,typingName='对方',typingColor='#8c8c8c';
  if(conv){
    if(conv.type==='group'){
      const mem=(conv.members||[])[0];
      typingAvatar=(mem&&mem.avatar)||conv.avatar;typingName=(mem&&mem.name)||'群员';typingColor=(mem&&mem.color)||conv.color||'#8c8c8c';
    }else{
      typingAvatar=conv.avatar||c.otherAvatar;typingName=conv.name||c.otherName||'对方';typingColor=conv.color||'#8c8c8c';
    }
  }
  const unreadId=conv&&state.quizUnread&&state.quizUnread[conv.id];
  const showLocate=!!(unreadId&&convMessages(conv).some(m=>m.id===unreadId&&m.quiz&&m.quiz.status==='answered'));
  const reactionIds=conv&&state.reactionUnread&&Array.isArray(state.reactionUnread[conv.id])?state.reactionUnread[conv.id].filter(id=>convMessages(conv).some(m=>m.id===id&&hasSystemReaction(m))):[];
  const lastReaction=reactionIds.length&&convMessages(conv).find(m=>m.id===reactionIds[reactionIds.length-1]);
  const lastReactionEmoji=lastReaction?(reactionList(lastReaction).filter(r=>r.by==='system').pop()||{}).emoji:'';
  const reactionChip=reactionIds.length?'<button class="quiz-locate reaction-locate" data-act="reaction-locate">'+(lastReactionEmoji?'<span class="locate-emoji">'+esc(lastReactionEmoji)+'</span>':'')+'<span>表情回应'+(reactionIds.length>1?' ×'+reactionIds.length:'')+'</span></button>':'';
  /* 问卷回复提醒放在返回键右侧（标题左边），情绪反馈提醒留在标题右边的操作区 */
  const quizChip=showLocate?'<button class="quiz-locate" data-act="quiz-locate">'+ic('at',15)+'<span>问卷已回复</span></button>':'';
  const topExtra=reactionChip+'<button class="icon-btn" data-act="chat-menu">'+ic('more',20)+'</button>';
  const topHTML=topbar(title,topExtra,null,quizChip);
  /* v127：正在输入提示改为透明浮层，挂在输入栏上方、脱离文档流，不占高度、不拦截触摸 */
  const typingBar='<div class="typing" id="typing-bar" '+(ui.typing?'':'hidden')+'>'+
      avatarHTML(typingAvatar,typingName,typingColor,22)+
      '<span class="typing-text">'+esc(ui.typingText||'正在输入')+'</span>'+
      '<span class="dots"><i></i><i></i><i></i></span>'+
    '</div>';
  const quoteTargetMsg=ui.quoteTarget&&ui.quoteTarget.id&&conv?convMessages(conv).find(x=>x.id===ui.quoteTarget.id):null;
  const quoteComposeBody=quoteTargetMsg&&quoteTargetMsg.image?quoteThumbHTML(quoteTargetMsg):'<span class="quote-compose-text">'+esc(ui.quoteTarget&&ui.quoteTarget.text)+'</span>';
  const quoteHTML=(ui.quoteTarget&&ui.quoteTarget.convId===(conv&&conv.id)?
      '<div class="quote-compose">'+ic('quote',14)+quoteComposeBody+
        '<button class="icon-btn" data-act="quote-cancel" aria-label="取消引用">'+ic('close',16)+'</button></div>':'');
  const stream=chatStreamHTML(list,quoteHTML);
  const host=$('#screen-chat');
  const normalComposer=!(ui.call&&!ui.call.mini)&&!ui.recording;
  const keepDraft=!!oldDraft&&normalComposer;
  if(keepDraft){
    /* 保留原 textarea 节点：只替换消息区与顶栏，输入栏节点、焦点、选区与输入法组合状态全部沿用 */
    const composer=oldDraft.closest('.composer');
    const wasFocused=document.activeElement===oldDraft;
    const ss=oldDraft.selectionStart,se=oldDraft.selectionEnd;
    const oldTop=host.querySelector('.topbar');
    if(oldTop)oldTop.outerHTML=topHTML;
    ['#chat-scroll','.quote-compose','#typing-bar'].forEach(sel=>{
      const el=host.querySelector(sel);if(el)el.remove();
    });
    if(composer)composer.insertAdjacentHTML('beforebegin',stream);
    else host.insertAdjacentHTML('afterbegin',stream);
    /* 组合中不回写 value、不改高度，避免候选词被清除、首字母残留 */
    if(oldDraft.value!==(ui.draft||''))oldDraft.value=ui.draft||'';
    /* 每次重渲染都按当前内容重算高度：发送后草稿清空时必须缩回单行，避免输入框残留多行高度变得很宽/很高 */
    if(!ui.draftComposing)autoGrow(oldDraft);
    if(wasFocused){safeFocus(oldDraft);try{oldDraft.setSelectionRange(ss,se);}catch(e){}}
  }else{
    host.innerHTML=topHTML+stream+composerFooterHTML()+plusPanelHTML();
    const d=$('#draft');if(d){d.value=ui.draft||'';autoGrow(d);}
  }
  /* v127：提示作为输入栏的绝对定位子元素，浮在聊天区上方且透明；有引用条时自动上移避让 */
  const typeHost=$('#screen-chat .composer');
  if(typeHost&&!typeHost.querySelector('#typing-bar'))typeHost.insertAdjacentHTML('afterbegin',typingBar);
  const typeBar=$('#typing-bar');
  if(typeBar){
    const quoteEl=$('#screen-chat .quote-compose');
    typeBar.style.bottom=quoteEl?('calc(100% + '+(quoteEl.offsetHeight+12)+'px)'):'calc(100% + 4px)';
  }
  const pp=$('#plus-panel');if(pp)pp.hidden=!ui.plusOpen;
  const curComposer=$('#screen-chat .composer');
  if(curComposer){
    curComposer.classList.toggle('with-plus',ui.plusOpen);
    const plusBtn=curComposer.querySelector('.plus-btn');if(plusBtn)plusBtn.classList.toggle('open',ui.plusOpen);
  }
  applyAppearance();updateTyping();scrollBottom(pos);
}
/* 字卡列表过滤：顶层按模块（文字类字卡 / 表情包 / emoji / 拍一拍文案）切换，
   文字类字卡模块内再按分组下拉筛选；不再提供排序方式，统一按最近添加排序 */
function filteredCards(){
  /* v110：独立专属字卡库只列当前联系人的卡，完全不受公用字卡库的模块/分组筛选影响
     v114：在专属库内部再按模块分类（cat）筛选，分类只影响展示，不改变归属与回复池。 */
  if(isOwnScreen()){
    const c=ownConv();if(!c)return [];
    let own=state.cards.filter(x=>x.owner===c.id&&ownCardCat(x)===ui.ownFilter&&
      (ui.ownGroup==='全部'||ownCardGroup(x)===ui.ownGroup));
    if(ui.query){const q=ui.query.toLowerCase();own=own.filter(x=>String(x.text||'').toLowerCase().indexOf(q)>=0);}
    return own.sort((a,b)=>b.createdAt-a.createdAt);
  }
  let list=state.cards.slice();
  if(ui.filter===TEXT_MODULE){
    /* 文字类字卡：排除三个特殊模块分组与全部联系人专属分组，剩下默认与自定义分组 */
    list=list.filter(c=>!isSpecialGroup(c.group)&&!isContactGroup(c.group));
    if(ui.cardGroup&&ui.cardGroup!=='全部')list=list.filter(c=>c.group===ui.cardGroup);
  }else if(isCardModule(ui.filter)){
    list=list.filter(c=>c.group===ui.filter);
  }
  if(ui.query){const q=ui.query.toLowerCase();list=list.filter(c=>c.text.toLowerCase().indexOf(q)>=0);}
  return list.sort((a,b)=>b.createdAt-a.createdAt);
}
function cardListHTML(list,own){
  return list.length?list.map(c=>
    '<div class="card-row '+(ui.selected.has(c.id)?'sel':'')+'" data-act="card-select" data-id="'+esc(c.id)+'">'+
      '<span class="check">'+(ui.selected.has(c.id)?ic('check',13):'')+'</span>'+
      '<span class="card-text '+(c.blocked?'blocked':'')+'">'+(c.image?'<img class="card-thumb" src="'+esc(c.image)+'" alt="">':'')+esc(c.text)+'</span>'+
      '<span class="card-tools">'+
        '<button class="icon-btn" data-act="card-edit" data-id="'+esc(c.id)+'">'+ic('edit',15)+'</button>'+
        '<button class="icon-btn" data-act="card-block" data-id="'+esc(c.id)+'">'+ic('block',15)+'</button>'+
        /* 专属字卡只有一个归属分组，不提供移动，避免跨联系人/跨公用库搬运 */
        (own?'':'<button class="icon-btn" data-act="card-move" data-id="'+esc(c.id)+'">'+ic('move',15)+'</button>')+
        '<button class="icon-btn danger" data-act="card-del" data-id="'+esc(c.id)+'">'+ic('trash',15)+'</button>'+
      '</span></div>').join(''):'<div class="empty-list">暂无字卡</div>';
}
function renderCardList(){
  const list=filteredCards(),html=cardListHTML(list,isOwnScreen());
  [['#card-list','#bulk-bar'],['#owncard-list','#own-bulk-bar']].forEach(pair=>{
    const root=$(pair[0]);if(!root)return;
    root.innerHTML=html;
    const bar=$(pair[1]);if(bar)bar.hidden=ui.selected.size===0;
  });
}
function renderCards(){
  /* v110：顶层只有 4 个固定模块；专属字卡不再出现在公用字卡库 */
  if(isContactGroup(ui.filter))ui.filter=TEXT_MODULE;
  const chips=allCardModules();
  const showGroup=ui.filter===TEXT_MODULE;
  /* 分组下拉：全部 + 文字类分组（默认与自定义，排除三个特殊模块与全部专属分组） */
  const textGroups=state.groups.filter(g=>!isSpecialGroup(g.name)&&!isContactGroup(g.name));
  const groupOpts='<option value="全部" '+(ui.cardGroup==='全部'?'selected':'')+'>全部分组</option>'+
    textGroups.map(g=>'<option value="'+esc(g.name)+'" '+(ui.cardGroup===g.name?'selected':'')+'>'+esc(g.name)+'</option>').join('');
  const inspCount=(state.inspiration||[]).length;
  $('#screen-cards').innerHTML=
    topbar('字卡库','<button class="icon-btn spell-btn" data-act="spell-open" aria-label="拼字字库">'+ic('lock',20)+'</button><button class="icon-btn bulb-btn" data-act="inspiration-open" aria-label="灵感拾取">'+ic('bulb',20)+(inspCount?'<span class="bulb-badge">'+(inspCount>99?'99+':inspCount)+'</span>':'')+'</button><button class="icon-btn" data-act="card-group-manage" aria-label="分组管理">'+ic('layers',20)+'</button><button class="icon-btn" data-act="card-add">'+ic('plus',21)+'</button><button class="icon-btn" data-act="card-menu">'+ic('folder',20)+'</button>','left')+
    '<div class="subbar"><div class="search-wrap">'+ic('search',16)+'<input class="search-input" data-role="card-search" value="'+esc(ui.query)+'"></div>'+
      '<div class="chip-row">'+chips.map(g=>'<button class="chip '+(ui.filter===g?'active':'')+'" data-act="card-filter" data-name="'+esc(g)+'">'+esc(g)+'</button>').join('')+'</div>'+
      (ui.filter===POKE_GROUP?'<div class="poke-hint">如文案内「对方」对应系统或用户的角色名，文案角色会在使用时自动替换；建议格式以系统默认为主</div>':'')+
      (showGroup?'<div class="sort-line"><select class="select" data-role="card-group-sel">'+groupOpts+'</select></div>':'')+
    '</div>'+
    '<div class="card-list" id="card-list"></div>'+
    '<div class="bulkbar" id="bulk-bar" hidden>'+
      '<button class="bulk-btn" data-act="card-bulk-del">'+ic('trash',18)+'删除</button>'+
      '<button class="bulk-btn" data-act="card-bulk-move">'+ic('move',18)+'移动</button>'+
      '<button class="bulk-btn" data-act="card-bulk-block">'+ic('block',18)+'屏蔽</button>'+
      '<button class="bulk-btn" data-act="card-bulk-clear">'+ic('close',18)+'取消</button>'+
    '</div>';
  renderCardList();
}
/* v110：从聊天页「…」进入的专属字卡库——独立页面，只列当前联系人的专属字卡。 */
function renderOwnCards(){
  const c=ownConv();
  if(!c){ui.ownConvId=null;go('chat');return;}
  /* v207：默认分组被删掉后，旧筛选值不再指向不存在的分组，统一回到「全部」 */
  if(ui.ownGroup===OWN_DEFAULT_GROUP&&ownDefaultWasRemoved(c.id))ui.ownGroup='全部';
  if(ui.ownGroup!=='全部'&&!ownGroupsOf(c.id).some(g=>g.name===ui.ownGroup))ui.ownGroup='全部';
  const name=c.name||'对方';
  $('#screen-owncards').innerHTML=
    topbar('专属字卡 · '+name,
      '<button class="icon-btn" data-act="owncard-group-manage" aria-label="分组管理">'+ic('layers',20)+'</button>'+
      '<button class="icon-btn" data-act="card-add" aria-label="添加专属字卡">'+ic('plus',21)+'</button>'+
      '<button class="icon-btn" data-act="owncard-menu" aria-label="更多">'+ic('folder',20)+'</button>')+
    '<div class="subbar"><div class="search-wrap">'+ic('search',16)+'<input class="search-input" data-role="card-search" value="'+esc(ui.query)+'"></div>'+
      '<div class="chip-row">'+OWN_CATS.map(g=>'<button class="chip '+(ui.ownFilter===g?'active':'')+'" data-act="owncard-filter" data-name="'+esc(g)+'">'+esc(g)+'</button>').join('')+'</div>'+
      '<div class="sort-line"><select class="select" data-role="own-group-sel">'+ownGroupOptions(c.id)+'</select></div>'+
      (ui.ownFilter===POKE_GROUP?'<div class="poke-hint">如文案内「对方」对应系统或用户的角色名，文案角色会在使用时自动替换；建议格式以系统默认为主</div>':'')+
      '<div class="poke-hint own-hint">这里只保存「'+esc(name)+'」的专属字卡，与其他联系人及公用字卡库互不相通。与「'+esc(name)+'」对话时，系统回复会使用公用字卡和这里的专属字卡，不会用到其他联系人的字卡；这里的专属表情包也只在这位联系人的聊天里出现。</div></div>'+
    '<div class="card-list" id="owncard-list"></div>'+
    '<div class="bulkbar" id="own-bulk-bar" hidden>'+
      '<button class="bulk-btn" data-act="card-bulk-del">'+ic('trash',18)+'删除</button>'+
      '<button class="bulk-btn" data-act="card-bulk-block">'+ic('block',18)+'屏蔽</button>'+
      '<button class="bulk-btn" data-act="card-bulk-clear">'+ic('close',18)+'取消</button>'+
    '</div>';
  renderCardList();
}
function renderInspiration(){
  /* v123：未新增联系人时完全保持旧界面；新增后顶部才出现公共与每位联系人的专属灵感拾取分类 */
  const convs=ownInspirationConvs();
  if(ui.inspFilter!=='global'&&!convs.some(c=>c.id===ui.inspFilter))ui.inspFilter='global';
  const scoped=ui.inspFilter==='global'?null:convById(ui.inspFilter);
  const scopedName=scoped?(scoped.name||'对方'):'';
  const list=inspirationPool(ui.inspFilter).slice().sort((a,b)=>b.createdAt-a.createdAt);
  const chips=convs.length?'<div class="subbar"><div class="chip-row">'+
    '<button class="chip '+(ui.inspFilter==='global'?'active':'')+'" data-act="insp-filter" data-id="global">公共灵感拾取</button>'+
    convs.map(c=>'<button class="chip '+(ui.inspFilter===c.id?'active':'')+'" data-act="insp-filter" data-id="'+esc(c.id)+'">【'+esc(c.name||'对方')+'的专属灵感拾取】</button>').join('')+
    '</div></div>':'';
  const hint=scoped?('这里只保存「'+esc(scopedName)+'」的专属灵感拾取；与「'+esc(scopedName)+'」对话时系统只会使用这里的灵感拾取，不会使用公共或其他联系人的内容'):'系统从你发送的消息里随机拾取的完整语句，会自动用于回复';
  /* v171：关闭后页面仍可管理已拾取条目，但明确提示不再拾取、不再抽取（含专属） */
  const offHint=state.config.inspirationEnabled===false
    ? '<div class="insp-hint">'+ic('bulb',15)+'<span>灵感拾取已关闭：系统不再拾取你说过的话，也不会从公共或专属灵感中抽取；以下条目仅保留供查看与删除，可在设置中重新开启。</span></div>':'';
  $('#screen-inspiration').innerHTML=
    topbar('灵感拾取')+chips+
    '<div class="insp-hint">'+ic('bulb',15)+'<span>'+hint+'</span></div>'+offHint+
    '<div class="card-list insp-list">'+(list.length?list.map(c=>
      '<div class="card-row">'+
        '<span class="insp-icon">'+ic('bulb',15)+'</span>'+
        '<span class="card-text">'+esc(c.text)+'</span>'+
        '<span class="card-tools">'+
          '<button class="icon-btn" data-act="inspiration-edit" data-id="'+esc(c.id)+'" aria-label="编辑">'+ic('edit',15)+'</button>'+
          '<button class="icon-btn danger" data-act="inspiration-del" data-id="'+esc(c.id)+'" aria-label="删除">'+ic('trash',15)+'</button>'+
        '</span></div>').join(''):'<div class="empty-list">还没有拾取的语句，去聊几句吧</div>')+'</div>';
}
function openInspirationEditor(id){
  const c=(state.inspiration||[]).find(x=>x.id===id);
  if(!c)return;
  showModal('<div class="modal-card"><h3>编辑灵感</h3>'+
    '<textarea class="text-area" data-role="insp-input" rows="3">'+esc(c.text)+'</textarea>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button><button class="btn primary" data-act="inspiration-save" data-id="'+esc(c.id)+'">保存</button></div></div>');
}
/* ----------------------------------------------------------- calendar view */
function renderCalendar(){
  const now=new Date();
  if(!ui.calYear){ui.calYear=now.getFullYear();ui.calMonth=now.getMonth()+1;}
  const y=ui.calYear,m=ui.calMonth;
  const tk=todayKey();
  if(!ui.calDay||!state.diary||!state.diary[ui.calDay])ui.calDay=tk;
  const sel=ui.calDay;
  const cells=monthCells(y,m);
  const week=['一','二','三','四','五','六','日'].map(w=>'<span class="cal-week">'+w+'</span>').join('');
  const grid=cells.map(c=>{
    if(!c.day)return '<span class="cal-cell empty"></span>';
    const day=state.diary&&state.diary[c.key];
    /* v214：移除日期格子上的心情贴纸emoji展示模块；日记条目内的心情emoji照常显示 */
    const isToday=c.key===tk,isSel=c.key===sel;
    const label=dayLabel(y,m,c.day);
    return '<button class="cal-cell'+(isToday?' today':'')+(isSel?' sel':'')+'" data-act="cal-day" data-key="'+c.key+'">'+
      '<span class="cal-num">'+c.day+'</span>'+
      '<span class="cal-lunar">'+esc(label)+'</span>'+
    '</button>';
  }).join('');
  const selDate=parseKey(sel);
  const day=diaryDay(sel);
  const selfEntries=day.entries.filter(e=>e.who==='self').slice().sort((a,b)=>b.ts-a.ts);
  /* v109：对方小记按联系人分组，并列显示；旧数据无 convId 的归入第一个联系人 */
  const convs=diaryConvIds().map(id=>convById(id)).filter(Boolean);
  const otherOf=id=>day.entries.filter(e=>e.who==='other'&&(e.convId||convs[0]&&convs[0].id)===id).slice().sort((a,b)=>b.ts-a.ts);
  const selfName=selfIdentity(activeConv()).name;
  const entryHTML=(e,who)=>'<div class="diary-entry '+(who==='self'?'mine':'theirs')+'">'+
    '<div class="diary-entry-top"><span class="diary-emoji">'+esc(e.emoji)+'</span><span class="diary-status">'+esc(e.status||'心情')+'</span><span class="diary-time">'+fmtTime(e.ts)+'</span></div>'+
    (e.text?'<div class="diary-text">'+esc(e.text).replace(/\n/g,'<br>')+'</div>':'')+
  '</div>';
  const selfLeft=Math.max(0,DIARY_SELF_LIMIT-selfEntries.length);
  $('#screen-calendar').innerHTML=
    '<header class="topbar"><button class="icon-btn" data-act="cal-prev-month" aria-label="上个月">'+ic('back',20)+'</button>'+
      '<div class="top-title"><span>'+y+'年'+m+'月</span></div>'+
      '<div class="top-actions"><button class="icon-btn" data-act="cal-today" aria-label="回到今天">'+ic('reset',18)+'</button><button class="icon-btn" data-act="cal-next-month" aria-label="下个月">'+ic('chevron',20)+'</button></div>'+
    '</header>'+
    '<div class="cal-scroll">'+
      '<div class="cal-board">'+
        '<div class="cal-week-row">'+week+'</div>'+
        '<div class="cal-grid">'+grid+'</div>'+
      '</div>'+
      '<div class="diary-panel">'+
        '<div class="diary-head"><div class="diary-date">'+selDate.m+'月'+selDate.d+'日 · '+weekDay(selDate)+'</div>'+
          '<button class="mini-btn primary" data-act="cal-write" data-key="'+sel+'">'+ic('edit',14)+'记录心情</button></div>'+
        '<div class="diary-zone">'+
          '<div class="diary-zone-head"><span class="diary-zone-title self">'+esc(selfName)+'的小记</span><span class="diary-left">今日 '+selfEntries.length+'/'+DIARY_SELF_LIMIT+' 次'+(selfLeft?' · 还可更换 '+selfLeft+' 次':'')+'</span></div>'+
          (selfEntries.length?selfEntries.map(e=>entryHTML(e,'self')).join(''):'<div class="diary-empty">还没有记录，点「记录心情」写下今天</div>')+
        '</div>'+
        convs.map(c=>{
          const entries=otherOf(c.id);
          return '<div class="diary-zone">'+
            '<div class="diary-zone-head"><span class="diary-zone-title other">'+esc(c.name||'对方')+'的小记</span><span class="diary-left">今日 '+entries.length+'/'+DIARY_CHANGE_MAX+' 次</span></div>'+
            (entries.length?entries.map(e=>entryHTML(e,'other')).join(''):'<div class="diary-empty">'+esc(c.name||'对方')+'还未写下今天的心情</div>')+
          '</div>';
        }).join('')+
      '</div>'+
    '</div>';
}
function weekDay(d){
  const day=new Date(d.y,d.m-1,d.d).getDay();
  return '星期'+['日','一','二','三','四','五','六'][day];
}
function captureDiaryText(){
  const box=$('.diary-modal'),ta=box&&$('[data-role=diary-text]',box);
  if(ta)ui.diaryText=String(ta.value||'');
}
/* 当日心情弹窗：8 个固定贴纸 + 12 种（可增）状态 + 空白书写区；每次保存都新增一条记录 */
function openDiaryModal(key){
  key=key||ui.calDay||todayKey();
  ui.calDay=key;
  const day=diaryDay(key),used=selfDiaryCount(key),left=Math.max(0,DIARY_SELF_LIMIT-used);
  const d=parseKey(key);
  const emojis=DIARY_MOOD_EMOJIS.map(e=>'<button class="mood-emoji'+(ui.diaryEmoji===e?' sel':'')+'" data-act="diary-emoji" data-emoji="'+esc(e)+'">'+esc(e)+'</button>').join('');
  const statuses=(state.diaryStatuses||[]).map(s=>'<button class="mood-status'+(ui.diaryStatus===s?' sel':'')+'" data-act="diary-status" data-status="'+esc(s)+'">'+esc(s)+'</button>').join('');
  showModal('<div class="modal-card diary-modal"><h3>'+d.m+'月'+d.d+'日 · 记录心情</h3>'+
    '<p class="modal-hint">'+esc(selfIdentity(activeConv()).name)+'的小记 · 今日最多可更换 '+DIARY_SELF_LIMIT+' 次'+(left?'，还剩 '+left+' 次':'，次数已用完')+'（每次记录都会保留）</p>'+
    (left>0?
      '<div class="mood-field"><label>心情贴纸（固定 8 种）</label><div class="mood-emoji-row">'+emojis+'</div></div>'+
      '<div class="mood-field"><label>心情状态（可自行添加，添加后双方共用）</label><div class="mood-status-row">'+statuses+'</div>'+
        '<div class="mood-add"><input class="text-input" data-role="diary-new-status" placeholder="添加新状态" maxlength="12"><button class="mini-btn" data-act="diary-status-add">'+ic('plus',13)+'添加</button></div></div>'+
      '<div class="mood-field"><label>写点什么</label><textarea class="text-area" data-role="diary-text" rows="3" placeholder="今天想记下的一句话…">'+esc(ui.diaryText||'')+'</textarea></div>'+
      '<div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button><button class="btn primary" data-act="diary-save" data-key="'+esc(key)+'">保存记录</button></div>'
      :
      '<div class="diary-limit">今日 '+DIARY_SELF_LIMIT+' 次更换机会已用完，明天再来记录吧</div>'+
      '<div class="modal-actions"><button class="btn primary" data-act="modal-close">知道了</button></div>')+
  '</div>');
}
function groupManagerHTML(){
  const selected=groupSelection('public');
  const rows=state.groups.map(g=>{
    const n=state.cards.filter(c=>c.group===g.name).length;
    /* v109：专属分组名由联系人决定，与固定模块一样不可重命名/删除 */
    const locked=!isPublicGroupDeletable(g.name);
    return '<div class="group-manage-row'+(selected.has(g.name)?' selected':'')+'">'+
      '<input class="gm-checkbox" type="checkbox" data-role="group-check" data-name="'+esc(g.name)+'"'+(selected.has(g.name)?' checked':'')+(locked?' disabled':'')+' aria-label="选择分组">'+
      '<span class="gm-name">'+esc(g.name)+(g.blocked?'<span class="gm-tag">已屏蔽</span>':'')+'</span>'+
      '<span class="gm-count">'+n+' 张</span>'+
      (locked?'':'<button class="icon-btn" data-act="group-rename" data-name="'+esc(g.name)+'" aria-label="重命名">'+ic('edit',16)+'</button>')+
      '<button class="icon-btn" data-act="group-block" data-name="'+esc(g.name)+'" aria-label="屏蔽">'+ic('block',16)+'</button>'+
      (locked?'':'<button class="icon-btn danger" data-act="group-del" data-name="'+esc(g.name)+'" aria-label="删除">'+ic('trash',16)+'</button>')+
    '</div>';
  }).join('');
  return '<div class="modal-card"><h3>分组管理</h3>'+
    '<div class="group-manage">'+rows+'</div>'+
    groupBatchHTML('public')+
    '<div class="field"><label>新建分组</label><div class="gm-new"><input class="text-input" data-role="new-group" placeholder="输入分组名称"><button class="mini-btn primary" data-act="group-add">'+ic('plus',14)+'新建</button></div></div>'+
    '<div class="join-hint">勾选分组左侧方框可批量删除，固定模块与专属分组不可选；自己新建的分组和其中的字卡都会保存，刷新后仍在原分组中。</div>'+
    '<div class="modal-actions"><button class="btn primary" data-act="modal-close">完成</button></div></div>';
}
function toggleRow(label,path){
  return '<div class="row"><span>'+label+'</span><span class="switch"><input type="checkbox" data-bind="'+path+'" '+(getPath(state,path)?'checked':'')+'><i></i></span></div>';
}
/* 测试入口：方框内显示「测试」，点击触发一次测试；不写入 state、不持久化 */
function testToggleRow(label,act){
  return '<div class="row"><span>'+label+'</span><button class="test-box" data-act="'+act+'">测试</button></div>';
}
function sliderRow(label,path,min,max,step,unit,dim,lockedAct){
  const v=getPath(state,path)||0;
  const cls='slider-row'+(dim?' dim':'')+(lockedAct?' locked':'');
  const attr=lockedAct?' data-act="'+lockedAct+'"':'';
  const dis=lockedAct?' disabled':'';
  return '<div class="'+cls+'"'+attr+'><div class="slider-head"><span>'+label+'</span><span class="slider-val" data-val-for="'+path+'">'+v+unit+'</span></div><input type="range" data-bind="'+path+'" data-unit="'+unit+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"'+dis+'></div>';
}
function quoteRateRow(){
  /* v138：概率选择始终可见；引用回复关闭时只是不生效，不再隐藏按钮或清空已选概率 */
  const rates=[20,40,60,80,100];
  const btns=rates.map(r=>'<button class="rate-btn'+(Number(state.config.quoteRate)===r?' active':'')+'" data-act="quote-rate" data-val="'+r+'">'+r+'%</button>').join('');
  return '<div class="row rate-row"><span>引用回复概率</span><span class="rate-toggle">'+btns+'</span></div>';
}
function spellCountRow(){
  if(!state.config.spellEnabled)return '<div class="row rate-row dim locked" data-act="spell-count-locked"><span>拼字数量</span><span class="rate-off">关闭</span></div>';
  const opts=[['1-2','1-2 段'],['2-3','2-3 段'],['3-4','3-4 段']];
  const btns=opts.map(x=>'<button class="rate-btn'+(state.config.spellCount===x[0]?' active':'')+'" data-act="spell-count" data-val="'+x[0]+'">'+x[1]+'</button>').join('');
  return '<div class="row rate-row"><span>拼字数量</span><span class="rate-toggle">'+btns+'</span></div>';
}
/* v162 连句三档切换：off=仅 1 句；1-3 = 1条25%/2条45%/3条30%；2-4 = 2条25%/3条45%/4条30% */
function joinModeRow(){
  const opts=[[JOIN_MODE_OFF,'关闭'],[JOIN_MODE_1_3,'1-3 句'],[JOIN_MODE_2_4,'2-4 句']];
  const btns=opts.map(x=>'<button class="rate-btn'+(state.config.joinMode===x[0]?' active':'')+'" data-act="join-mode" data-val="'+x[0]+'">'+x[1]+'</button>').join('');
  return '<div class="row rate-row"><span>连句发送</span><span class="rate-toggle">'+btns+'</span></div>';
}
function delayRangeRow(label,valPath,unitPath){
  const v=getPath(state,valPath)||0,unit=getPath(state,unitPath);
  const units=[['s','秒'],['m','分']].map(u=>'<button class="unit-btn '+(unit===u[0]?'active':'')+'" data-act="delay-unit" data-val="'+u[0]+'" data-path="'+unitPath+'">'+u[1]+'</button>').join('');
  return '<div class="row delay-range-row"><span>'+label+'</span><span class="delay-ctrl"><input type="number" min="0" class="delay-num" data-bind="'+valPath+'" value="'+v+'"><span class="unit-toggle">'+units+'</span></span></div>';
}
function readModeRow(){
  const locked=!state.config.showRead;
  if(locked)return '<div class="row rate-row dim locked" data-act="read-mode-locked"><span>已读样式</span><span class="rate-off">关闭</span></div>';
  const modes=[['text','文字'],['check','对号']];
  const btns=modes.map(x=>'<button class="rate-btn '+(state.config.readMode===x[0]?'active':'')+'" data-act="read-mode" data-val="'+x[0]+'">'+x[1]+'</button>').join('');
  return '<div class="row rate-row"><span>已读样式</span><span class="rate-toggle">'+btns+'</span></div>';
}
/* 气泡样式实时预览：直接用真实聊天的消息节点与站点样式表渲染，草稿 CSS 经同一编译函数
   注入到 #bubble-preview 作用域内，因此预览效果与应用后的聊天效果一致，且不会影响真实聊天。 */
function renderBubblePreview(){
  const host=$('#bubble-preview');if(!host)return;
  const draft=ui.cssDraft!=null?ui.cssDraft:(state.config.bubbleCSS||'');
  const previewRow=(mine,text,time,who)=>{
    const sent=mine?'message-sent sent mine user':'message-received received char';
    const wrapSide=mine?'msg-out outgoing sent':'msg-in incoming received';
    return '<div class="msg msg-row message-container '+(mine?'sent outgoing mine':'received incoming theirs')+'">'+
      '<div class="avatar-col"><span class="avatar mono message-avatar">'+esc(who)+'</span>'+
        '<span class="ts">'+esc(time)+'</span></div>'+
      '<div class="msg-body message-wrapper '+wrapSide+'">'+
        '<div class="bubble-wrap '+wrapSide+' message-wrapper">'+
          '<div class="bubble msg-bubble message bubble-msg message-image-bubble-none '+sent+'">'+esc(text)+'</div>'+
        '</div>'+
        '<div class="meta timestamp message-time"></div>'+
      '</div>'+
    '</div>';
  };
  host.className='preview-stage'+(String(draft).trim()?' custom-bubble':'');
  /* 预览背景跟随真实聊天（含用户上传的背景图），半透明玻璃气泡才有同样的观感 */
  const chatScroll=$('#chat-scroll');
  host.style.backgroundImage=chatScroll?(chatScroll.style.backgroundImage||''):'';
  host.innerHTML='<div class="pv-chat">'+
    previewRow(false,'这是对方的消息气泡，用来预览样式效果','12:00','对')+
    previewRow(true,'这是我的消息气泡，点击应用后会在聊天中生效','12:01','我')+
  '</div>';
  let st=$('#bubble-preview-style');
  if(!st){st=document.createElement('style');st.id='bubble-preview-style';document.head.appendChild(st);}
  st.textContent=compileBubbleCSS(draft,'#bubble-preview');
}
function renderSettings(){
  const c=state.config;
  /* v108：安卓独立应用内不提供「跟随系统」，主题只能用浅色/深色手动切换 */
  const themeOpts=[['auto','跟随系统'],['light','浅色'],['dark','深色']].filter(v=>!(androidStandalone()&&v[0]==='auto'));
  const seg=themeOpts.map(v=>'<button class="seg-item '+(c.theme===v[0]?'active':'')+'" data-act="theme-set" data-val="'+v[0]+'">'+v[1]+'</button>').join('');
  /* v173：默认 + 参考图 8 种莫兰迪配色，色条直接显示四阶色值 */
  const palOpts=[{id:DEFAULT_PALETTE,name:'默认',colors:['#8c8c8c','#d6d6d1','#e9e9e6','#ffffff']}].concat(PALETTES);
  const paletteHTML=palOpts.map(p=>'<button class="palette-item '+((c.palette||DEFAULT_PALETTE)===p.id?'active':'')+'" data-act="palette-set" data-val="'+p.id+'"><span class="palette-strip">'+p.colors.map(v=>'<i style="background:'+v+'"></i>').join('')+'</span><span class="palette-name">'+p.name.replace('莫兰迪','')+'</span></button>').join('');
  $('#screen-settings').innerHTML=topbar('设置')+'<div class="scroll-area">'+
    '<div class="section"><h2 class="section-title">回 复</h2><div class="panel">'+
      delayRangeRow('回复等待最短时间','config.delayMin','config.delayMinUnit')+
      delayRangeRow('回复等待最长时间','config.delayMax','config.delayMaxUnit')+
      delayRangeRow('问卷回复最短时间','config.quizDelayMin','config.quizDelayMinUnit')+
      delayRangeRow('问卷回复最长时间','config.quizDelayMax','config.quizDelayMaxUnit')+
      toggleRow('已读不回','config.ignoreEnabled')+
      '<div class="join-hint">开启后，对方已读不回的概率固定为 15%，不可调整</div>'+
      toggleRow('引用回复','config.quoteReply')+
      quoteRateRow()+
      joinModeRow()+
      '<div class="join-hint">关闭：仅发 1 条；1-3 句：1 条 25% / 2 条 45% / 3 条 30%；2-4 句：2 条 25% / 3 条 45% / 4 条 30%。拍一拍（公共+专属）全局 8%、表情包（公共+专属）全局 20%，均作为单独消息发送，不占文字条数、不受来源概率影响</div>'+
      '<div class="join-hint">回复判定：孤立消息（8 秒内仅此一条）100% 回复；8 秒内连续发送多条时，每条按 15% 概率判定，如果都未命中则至少判定一条回复，判定后在最短—最长等待时间内落地</div>'+
      toggleRow('拼字发送','config.spellEnabled')+
      toggleRow('灵感拾取','config.inspirationEnabled')+
      '<div class="join-hint">关闭灵感拾取后，系统不再拾取你发送的话，公共灵感与每位联系人的专属灵感都不再参与回复/信件/系统日记抽取；这两项原本的抽取权重会平均分配给其余来源。已拾取的条目仍保留，可继续查看或删除，重新开启后恢复生效。</div>'+
      '<div class="join-hint">聊天来源概率：单联系人——拼字开为公共字卡 30%/公共灵感 20%/拼字 20%/完全随机 30%，拼字关为公共字卡 30%/公共灵感 30%/完全随机 40%；多联系人有专属字卡——拼字开为公共 15%/专属字卡 30%/专属灵感 15%/拼字 10%/完全随机 30%，拼字关为公共 20%/专属字卡 30%/专属灵感 20%/完全随机 30%；多联系人无专属字卡——拼字开为公共 30%/专属灵感 20%/拼字 20%/完全随机 30%，拼字关为公共 45%/专属灵感 35%/完全随机 20%。多联系人时公共灵感不抽取。某来源为空时其权重按比例分摊给其余来源</div>'+
      spellCountRow()+
    '</div></div>'+
    '<div class="section"><h2 class="section-title">主 动</h2><div class="panel">'+
      '<div class="row delay-range-row"><span>主动发送周期</span><span class="delay-ctrl"><input type="number" min="0" class="delay-num" data-bind="config.proactiveMin" value="'+(Number(state.config.proactiveMin)||0)+'"><span class="unit-static">分钟</span></span></div>'+
      '<div class="join-hint">设置为大于 0 的分钟后即按周期主动发送，无需开启后台保活；填 0 表示关闭。后台保活只增强切后台/关页后的存活能力</div>'+
    '</div></div>'+
    '<div class="section"><h2 class="section-title">通 知 与 音 效</h2><div class="panel">'+
      toggleRow('系统通知','config.notify')+
      notifyPermissionRow()+
      testToggleRow('测试系统通知','notify-test')+
      toggleRow('后台保活','config.keepAlive')+
      '<div class="join-hint">默认关闭，需手动开启。开启后持续在前端调度：切到后台也不停止，定时器被系统节流会自动补发；支持屏幕常亮的设备会更难被系统休眠。关闭可减少耗电</div>'+
      testToggleRow('测试后台保活','keepalive-test')+
      toggleRow('允许系统自动挂断','config.autoHangup')+
      '<div class="join-hint">默认关闭；关闭时通话只能由用户挂断，后台仍会计时。开启后系统会在通话中纯随机挂断，挂断原因也从日常原因中随机抽取</div>'+
      toggleRow('发送音效','config.soundEnabled')+
      toggleRow('消息提醒音','config.notifySoundEnabled')+
      '<div class="join-hint">与系统通知开关独立：开启时收到新消息就会响两声提示音，不依赖通知权限。系统通知栏的提示音由浏览器/安卓系统设置控制，网页无法修改；安卓通知会同时振动一下</div>'+
    '</div></div>'+
    '<div class="section"><h2 class="section-title">外 观</h2>'+
      '<div class="panel"><div class="field"><div class="seg">'+seg+'</div></div>'+
        (androidStandalone()?'<div class="join-hint">安卓应用内固定手动切换，不跟随系统深浅；iOS 与网页版不受影响</div>':'')+
      '</div>'+
      '<div class="panel" style="margin-top:10px">'+
        '<div class="field"><label>整体配色（莫兰迪）</label><div class="palette-grid">'+paletteHTML+'</div></div>'+
        '<div class="join-hint">所选颜色会同时作用于顶栏、底栏、页面背景与消息气泡；深色模式保持原样不受影响。「默认」恢复原始黑白配色。</div>'+
      '</div>'+
      '<div class="panel" style="margin-top:10px">'+
        toggleRow('显示名称','config.showName')+toggleRow('显示头像','config.showAvatar')+toggleRow('始终显示时间戳','config.showTimestamp')+toggleRow('显示已读','config.showRead')+
        readModeRow()+
        (c.readMode==='text'
          ? '<div class="join-hint">文字形式固定显示「已读」，不可修改</div>'
          : '<div class="join-hint">系统收到消息后显示单对号 ✓，系统看到后显示双对号 ✓✓</div>')+
        '<div class="field"><label>输入中文案</label><input class="text-input" data-bind="config.typingText" value="'+esc(c.typingText)+'"></div>'+
      '</div>'+
      '<div class="panel" style="margin-top:10px">'+
        '<div class="row"><span>气泡样式</span><span class="bg-actions"><button class="mini-btn" data-act="bubble-css-clear">清空</button></span></div>'+
        '<div class="field"><textarea class="text-area bubble-css" id="bubble-css-input" data-role="bubble-css" rows="8" spellcheck="false" placeholder="在此粘贴自定义气泡 CSS 或整段 HTML，例如：&#10;.message .bubble { ... }">'+esc(ui.cssDraft!=null?ui.cssDraft:(c.bubbleCSS||''))+'</textarea></div>'+
        '<div class="css-action-row">'+
          '<div class="css-action-hint">可直接粘贴 CSS 或整段 HTML（自动提取 style，代码原样保存）；支持 .msg-bubble / .msg-in .msg-bubble / .msg-out .msg-bubble / .message .bubble 等写法；只作用于聊天区，不改变站点背景；点击「应用」后才会替换气泡</div>'+
          '<button class="mini-btn primary" data-act="bubble-css-apply">应用</button>'+
        '</div>'+
        '<div class="preview-wrap"><div class="preview-title">实时预览</div><div class="preview-stage" id="bubble-preview"></div></div>'+
      '</div>'+
    '</div>'+
    dataSectionsHTML()+
  '</div>';
  renderBubblePreview();
}
const DATA_LIMIT=500*1024*1024;
function dataSizeBytes(){
  try{
    const json=JSON.stringify(state);
    if(typeof Blob!=='undefined')return new Blob([json]).size;
    if(typeof TextEncoder!=='undefined')return new TextEncoder().encode(json).length;
    return json.length;
  }catch(e){return 0;}
}
function fmtBytes(n){
  const f=(v,d)=>Number(v.toFixed(d));
  if(n<1024)return n+' B';
  if(n<1024*1024)return f(n/1024,1)+' KB';
  if(n<1024*1024*1024)return f(n/1024/1024,2)+' MB';
  return f(n/1024/1024/1024,2)+' GB';
}
function buildChatBackup(){
  const cfg=state.config;
  return {
    app:'duihua-chat',v:1,exportedAt:new Date().toISOString(),
    state:{
      conversations:clone(state.conversations),
      config:{
        selfName:cfg.selfName,otherName:cfg.otherName,
        selfAvatar:cfg.selfAvatar,otherAvatar:cfg.otherAvatar,
        members:clone(cfg.members||[])
      }
    }
  };
}
function parseBackupText(txt,expected){
  let data;
  try{data=JSON.parse(txt);}catch(e){return null;}
  if(!data||data.app!==expected||!data.state||typeof data.state!=='object')return null;
  return data;
}
/* 原「数据」页面整体并入设置页：作为若干 section 拼进设置页的滚动区，动作 id 全部保留，功能不变 */
/* ------------------------------------------------- v163 统计：词汇频率 / 通话记录 */
/* 中文停用词：统计「词汇」时剔除，避免的/了/我/你等虚词霸占前十；不影响原消息内容。 */
const WORD_STOP=new Set(('的 了 是 在 我 你 他 她 它 我们 你们 他们 这 那 这个 那个 有 和 就 不 也 都 而 及 与 或 一个 一种 没有 不是 可以 可以吗 吗 呢 吧 啊 呀 哦 嗯 哈 呢 嘛 呗 啦 咯 么 什 怎么 什么 为什么 但是 因为 所以 如果 虽然 然后 还有 还是 或者 已经 曾经 正在 将要 现在 今天 明天 昨天 时候 知道 觉得 感觉 这个 那个 一下 一点 一些 这样 那样 这些 那些 自己 大家 我们 咱们 一个 一样 一直 一般 特别 真的 非常 好像 可能 应该 也许 大概 一定 必须 需要 想要 希望 喜欢 谢谢 好的 好吧 好的呀 嗯嗯 呵呵 哈哈 嘿嘿 呜呜 爱你 宝贝 老婆 老公 哥哥 妹妹 弟弟 姐姐 爸爸 妈妈').split(/\s+/).filter(Boolean));
/* 中文分词：优先用浏览器原生 Intl.Segmenter（Chrome/Edge/Safari 新版本支持），
   不支持时回退为「连续汉字按 2 字滑窗 + 连续英文数字整词」。返回词数组（已小写、去停用词）。 */
function segmentWords(text){
  const raw=String(text||'');
  const tokens=[];
  const addToken=w=>{
    w=String(w||'').toLowerCase().trim();
    if(!w)return;
    if(/^[\u4e00-\u9fff]{1}$/.test(w))return; /* 单个汉字不计 */
    if(/^[0-9]+$/.test(w))return;             /* 纯数字不计 */
    if(/^[\s\p{P}\p{S}]+$/u.test(w))return;   /* 纯标点/符号不计 */
    if(WORD_STOP.has(w))return;
    tokens.push(w);
  };
  if(typeof Intl!=='undefined'&&typeof Intl.Segmenter==='function'){
    try{
      const seg=new Intl.Segmenter('zh',{granularity:'word'});
      for(const part of seg.segment(raw)){if(part.isWordLike)addToken(part.segment);}
      if(tokens.length)return tokens;
    }catch(e){/* 回退 */}
  }
  /* 回退分词：英文/数字连续串整词，汉字串按 2 字滑窗 */
  const chunks=raw.match(/[a-zA-Z0-9]+|[\u4e00-\u9fff]+/g)||[];
  chunks.forEach(ch=>{
    if(/^[a-zA-Z0-9]+$/.test(ch))addToken(ch);
    else if(ch.length===2)addToken(ch);
    else for(let i=0;i+2<=ch.length;i++)addToken(ch.slice(i,i+2));
  });
  return tokens;
}
/* v208：剔除文本中的 emoji 字符（含变体选择符、零宽连接、肤色、旗帜、keycap），
   使表情符号不参与词汇频率统计；普通中英文文字不受影响。 */
const EMOJI_RE=/[\p{Extended_Pictographic}\uFE0F\u200D\u{1F3FB}-\u{1F3FF}\u{1F1E6}-\u{1F1FF}\u20E3]/gu;
function stripEmoji(text){return String(text||'').replace(EMOJI_RE,'');}
/* 从会话消息里按自然月统计双方各自的高频词（Top10）。
   role='user' 归为「我方」，role='other' 归为「对方」；只统计纯文字消息，
   排除 call-end/quiz/poke/ignored 等系统提示类，以及表情包/图片/语音消息。
   v208：convId 非空时只统计该联系人；空串表示全部联系人。 */
function wordStatsByMonth(convId){
  const months={};
  const bump=(role,word,ym)=>{
    const side=role==='user'?'me':'other';
    const m=months[ym]||(months[ym]={me:{},other:{},meTotal:0,otherTotal:0});
    m[side][word]=(m[side][word]||0)+1;
    if(side==='me')m.meTotal++;else m.otherTotal++;
  };
  (state.conversations||[]).forEach(conv=>{
    if(convId&&conv.id!==convId)return;   /* v208：按所选联系人过滤，空串统计全部 */
    convMessages(conv).forEach(msg=>{
      if(msg.type&&msg.type!=='quiz')return;   /* 系统提示/拍一拍/图片/语音不计；问卷文案计入 */
      if(msg.image||msg.audio)return;           /* v208：表情包与图片/语音消息不计入统计 */
      const text=stripEmoji(msg.text);          /* v208：剔除 emoji 后再分词 */
      if(!text.trim())return;
      const d=new Date(Number(msg.ts)||0);
      if(isNaN(d.getTime()))return;
      const ym=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
      const words=segmentWords(text);
      if(!words.length)return;
      words.forEach(w=>bump(msg.role,w,ym));
    });
  });
  const top=(map,total)=>Object.keys(map).map(w=>({word:w,count:map[w]})).sort((a,b)=>b.count-a.count||a.word.localeCompare(b.word)).slice(0,10).map(x=>Object.assign(x,{pct:total?+(x.count/total*100).toFixed(1):0}));
  const out={};
  Object.keys(months).forEach(ym=>{
    const m=months[ym];
    out[ym]={me:top(m.me,m.meTotal),other:top(m.other,m.otherTotal),meTotal:m.meTotal,otherTotal:m.otherTotal};
  });
  return out;
}
function fmtCallDuration(sec){
  const s=Math.max(0,Math.round(Number(sec)||0));
  if(s<60)return s+' 秒';
  const m=Math.floor(s/60),r=s%60;
  if(m<60)return m+' 分'+(r?' '+r+' 秒':'');
  return Math.floor(m/60)+' 小时'+(m%60?' '+(m%60)+' 分':'');
}
function fmtCallDate(ts){
  const d=new Date(Number(ts)||0);if(isNaN(d.getTime()))return '';
  return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0')+' '+fmtTime(ts);
}
/* 通话记录弹窗：按时间倒序，只展示已接通的通话；分页每页 30 条。 */
function showCallLogModal(){
  const logs=(state.callLogs||[]).slice().sort((a,b)=>b.at-a.at);
  const per=30,pages=Math.max(1,Math.ceil(logs.length/per));
  const page=Math.max(0,Math.min(Number(ui.callLogPage)||0,pages-1));
  ui.callLogPage=page;
  const slice=logs.slice(page*per,page*per+per);
  const rows=slice.map(r=>{
    const conv=convById(r.convId);
    const name=conv?String(conv.name||'对方'):'已删除的联系人';
    const dir=r.role==='incoming'?'来电':'拨出';
    const type=r.mode==='video'?'视频':'语音';
    return '<div class="stat-log-row"><div class="stat-log-main"><span class="stat-log-name">'+esc(name)+'</span><span class="stat-log-tag">'+type+' · '+dir+'</span></div>'+
      '<div class="stat-log-sub"><span>'+esc(fmtCallDate(r.at))+'</span><span class="stat-log-dur">通话 '+esc(fmtCallDuration(r.duration))+'</span></div></div>';
  }).join('');
  const pager=pages>1?'<div class="stat-pager"><button class="mini-btn" data-act="calllog-page" data-val="'+(page-1)+'"'+(page<=0?' disabled':'')+'>上一页</button>'+
    '<span>'+(page+1)+' / '+pages+'</span><button class="mini-btn" data-act="calllog-page" data-val="'+(page+1)+'"'+(page>=pages-1?' disabled':'')+'>下一页</button></div>':'';
  const body=logs.length?rows+pager:'<div class="stat-empty">暂无通话记录，接通的通话会显示在这里</div>';
  showModal('<div class="modal-card stat-modal"><h3>通话记录</h3>'+
    '<div class="stat-subtitle">共 '+logs.length+' 次已接通通话</div>'+
    '<div class="stat-list">'+body+'</div>'+
    '<div class="modal-actions"><button class="btn primary" data-act="modal-close">关闭</button></div></div>');
}
/* 词汇频率统计弹窗：联系人切换 + 自然月切换，分别展示我方/对方各自 Top10。 */
function wordStatConvOptions(){
  const cur=ui.wordStatConv||'';
  const opts=['<option value=""'+(cur?'':' selected')+'>全部联系人</option>'];
  (state.conversations||[]).forEach(c=>{
    opts.push('<option value="'+esc(c.id)+'"'+(cur===c.id?' selected':'')+'>'+esc(c.name||'对方')+'</option>');
  });
  return opts.join('');
}
function showWordStatModal(){
  /* v208：所选联系人若已删除，回退到全部 */
  if(ui.wordStatConv&&!(state.conversations||[]).some(c=>c.id===ui.wordStatConv))ui.wordStatConv='';
  const pick='<div class="stat-contact-pick"><label for="wordstat-conv">统计对象</label>'+
    '<select id="wordstat-conv" class="select" data-role="wordstat-conv">'+wordStatConvOptions()+'</select></div>';
  const stats=wordStatsByMonth(ui.wordStatConv||'');
  const months=Object.keys(stats).sort().reverse();
  if(!months.length){
    showModal('<div class="modal-card stat-modal"><h3>词汇频率统计</h3>'+pick+
      '<div class="stat-empty">该联系人暂无文字消息，统计将在有聊天内容后生成</div>'+
      '<div class="modal-actions"><button class="btn primary" data-act="modal-close">关闭</button></div></div>');
    return;
  }
  if(months.indexOf(ui.wordStatMonth)<0)ui.wordStatMonth=months[0];
  const month=ui.wordStatMonth,data=stats[month];
  const [y,m]=month.split('-');
  const label=y+' 年 '+Number(m)+' 月';
  const idx=months.indexOf(month);
  const nav='<div class="stat-month-nav"><button class="mini-btn" data-act="wordstat-month" data-val="'+months[Math.min(idx+1,months.length-1)]+'"'+(idx>=months.length-1?' disabled':'')+'>更早</button>'+
    '<span>'+label+'</span><button class="mini-btn" data-act="wordstat-month" data-val="'+months[Math.max(idx-1,0)]+'"'+(idx<=0?' disabled':'')+'>更新</button></div>';
  const side=(title,total,list)=>{
    const max=list.length?list[0].count:1;
    const bars=list.map((x,i)=>'<div class="stat-word-row"><span class="stat-word-rank">'+(i+1)+'</span><span class="stat-word">'+esc(x.word)+'</span>'+
      '<span class="stat-word-bar"><i style="width:'+Math.max(3,x.count/max*100).toFixed(1)+'%"></i></span><span class="stat-word-count">'+x.count+'</span></div>').join('');
    return '<div class="stat-side"><h4>'+title+' <small>'+total+' 词</small></h4>'+(bars||'<div class="stat-empty">本月无文字消息</div>')+'</div>';
  };
  showModal('<div class="modal-card stat-modal stat-word-modal"><h3>词汇频率统计</h3>'+
    pick+nav+'<div class="stat-hint">按自然月统计所选联系人双方文字消息中出现频率最高的前 10 个词汇，表情包与 emoji 不计入</div>'+
    '<div class="stat-sides">'+side('我方',data.meTotal,data.me)+side('对方',data.otherTotal,data.other)+'</div>'+
    '<div class="modal-actions"><button class="btn primary" data-act="modal-close">关闭</button></div></div>');
}

function dataSectionsHTML(){
  const used=dataSizeBytes(),pct=Math.min(100,used/DATA_LIMIT*100);
  return '<div class="section"><h2 class="section-title">数 据 · 统 计</h2>'+
    '<div class="count-grid"><div class="count"><b>'+(state.conversations||[]).reduce((n,c)=>n+convMessages(c).length,0)+'</b><span>消息</span></div><div class="count"><b>'+(state.conversations||[]).length+'</b><span>联系人</span></div><div class="count"><b>'+state.cards.length+'</b><span>字卡</span></div></div>'+
    '<button class="big-btn" data-act="stats-calllog">'+ic('phone',17)+'<span>通话记录</span>'+ic('chevron',16)+'</button>'+
    '<button class="big-btn" data-act="stats-wordfreq">'+ic('cards',17)+'<span>词汇频率统计</span>'+ic('chevron',16)+'</button>'+
  '</div>'+
  '<div class="section"><h2 class="section-title">数 据 · 全 量</h2>'+
    '<button class="big-btn" data-act="export-all">导出全部数据'+ic('download',17)+'</button>'+
    '<button class="big-btn" data-act="export-chat">只导出聊天记录'+ic('download',17)+'</button>'+
    '<button class="big-btn" data-act="import-all">导入全部数据'+ic('upload',17)+'</button>'+
    '<button class="big-btn" data-act="import-chat">导入聊天记录'+ic('upload',17)+'</button>'+
  '</div>'+
  '<div class="section"><h2 class="section-title">数 据 · 存 储 空 间</h2>'+
    '<div class="storage-panel">'+
      '<div class="storage-head"><span class="storage-used">'+fmtBytes(used)+'</span><span class="storage-limit">上限 '+fmtBytes(DATA_LIMIT)+'</span></div>'+
      '<div class="storage-track"><div class="storage-fill" style="width:'+pct.toFixed(3)+'%"></div></div>'+
      '<div class="storage-foot"><span>已占用 '+pct.toFixed(3)+'%</span><span>剩余 '+fmtBytes(Math.max(0,DATA_LIMIT-used))+'</span></div>'+
    '</div>'+
  '</div>'+
  '<div class="section"><h2 class="section-title">数 据 · 重 置</h2>'+
    '<button class="big-btn danger" data-act="reset-all">重置所有数据'+ic('reset',17)+'</button>'+
  '</div>'+
  '<div class="section"><h2 class="section-title">数 据 · 导 入 导 出 说 明</h2>'+
    '<p class="data-note">导出格式均为 JSON 文件（.json）。「导出全部数据」包含字卡、聊天记录与全部设置；「只导出聊天记录」包含全部联系人与消息，不含字卡与设置。导入仅接受本站导出的 JSON 文件，其他来源文件不会被添加。导入全部数据会覆盖当前所有数据；导入聊天记录只替换对话，字卡与设置保持不变。</p>'+
  '</div>';
}
/* --------------------------------------------------------------- letters */
function letterReplyDelayMs(){return LETTER_REPLY_MIN_MS+Math.floor(Math.random()*(LETTER_REPLY_MAX_MS-LETTER_REPLY_MIN_MS+1));}
function updateLetterBadge(){
  const b=$('#letter-tab-badge');if(!b)return;
  const n=Math.max(0,Number(state.letterUnread)||0);
  b.textContent='';b.hidden=n<=0;
}
/* 底栏「对话」角标：所有单聊未读数之和，与对话列表每条的角标使用同一份 conv.unread。
   显示数字计数（>99 显示 99+），无未读时隐藏；任意页面收到消息都即时刷新。 */
function convUnreadTotal(){
  return (state.conversations||[]).reduce((n,c)=>n+(c.type==='group'?0:Math.max(0,Number(c&&c.unread)||0)),0);
}
function updateConvTabBadge(){
  const b=$('#conv-tab-badge');if(!b)return;
  const n=convUnreadTotal();
  b.textContent=n>99?'99+':(n>0?String(n):'');
  b.hidden=n<=0;
}
/* v216 线程公共读取：列表只遍历线程，详情遍历 turns；所有旧 role 记录均由 normalize 迁移，不再在运行时判断。 */
function letterThreads(){return Array.isArray(state.letters)?state.letters:[];}
function letterThreadById(id){return letterThreads().find(t=>t&&t.id===id)||null;}
function letterThreadByTurnId(id){return letterThreads().find(t=>t&&Array.isArray(t.turns)&&t.turns.some(x=>x.id===id))||null;}
function letterThreadUnread(t){return !!(t&&Array.isArray(t.turns)&&t.turns.some(x=>x.from==='system'&&!x.read));}
function letterRefreshThread(t){
  if(!t||!Array.isArray(t.turns))return;
  const last=t.turns[t.turns.length-1];
  t.updatedAt=last?last.ts:Number(t.createdAt)||Date.now();
  t.pendingReplyAt=t.archived?0:Number(t.pendingReplyAt)||0;
}
function letterThreadStatus(t){
  if(!t)return '';
  if(t.archived)return '已存档';
  if(t.pendingReplyAt)return '等待回信';
  if(t.origin==='system'){
    const sys=t.turns.filter(x=>x.from==='system');
    return sys.length&&sys.every(x=>x.read)?'已查看':'未查看';
  }
  return t.turns.some(x=>x.from==='system')?'已回信':'已寄出';
}
function recountLetterUnread(){
  state.letterUnread=letterThreads().reduce((n,t)=>n+t.turns.filter(x=>x.from==='system'&&!x.read).length,0);
  updateLetterBadge();
}
/* 回信条数：10-20 条之间纯随机（含两端），不做任何权重 */
function letterReplyCount(){return LETTER_REPLY_MIN_COUNT+Math.floor(Math.random()*(LETTER_REPLY_MAX_COUNT-LETTER_REPLY_MIN_COUNT+1));}
/* v162 信件回信文本：按「单/多联系人 × 是否有专属字卡 × 拼字开关」六档权重抽取，共 10-20 条纯文字。
   ① 单联系人：拼字关 公共字卡30/公共灵感30/完全随机40；拼字开 公共字卡30/公共灵感30/拼字20/完全随机20。
   ② 多+无专属字卡：拼字关 公共字卡30/专属灵感30/完全随机40；拼字开 公共字卡30/专属灵感30/拼字20/完全随机20。
   ③ 多+有专属字卡：拼字关 公共字卡不抽/专属灵感30/专属字卡30/完全随机40；拼字开 公共字卡不抽/专属灵感30/专属字卡30/拼字20/完全随机20。
   完全随机 = 所有可见字卡(公共+专属) + 该会话可见灵感 + 拼字结果 按条目等概率抽。空池权重按比例分摊。 */
function letterReplySourceWeights(convId){
  const single=singleConversation();
  const ownId=replyOwnerId(convId);
  const hasOwn=(state.cards||[]).some(c=>c&&!c.blocked&&!c.image&&c.text&&c.group!==POKE_GROUP&&c.group!==STICKER_GROUP&&c.group!==EMOJI_GROUP&&c.owner===ownId);
  const spell=!!state.config.spellEnabled;
  let w;
  if(single)w=spell?{pub:30,inspPublic:30,spell:20,random:20}:{pub:30,inspPublic:30,random:40};
  else if(hasOwn)w=spell?{own:30,insp:30,spell:20,random:20}:{own:30,insp:30,random:40};
  else w=spell?{pub:30,insp:30,spell:20,random:20}:{pub:30,insp:30,random:40};
  return {weights:inspirationWeightsOff(w),ownId:ownId,hasOwn:hasOwn,spell:spell,single:single};
}
function letterReplyTexts(convId){
  const n=letterReplyCount();
  const info=letterReplySourceWeights(convId);
  const weights=info.weights,ownId=info.ownId,spell=info.spell;
  const blocked=new Set(state.groups.filter(g=>g.blocked).map(g=>g.name));
  const baseCards=(state.cards||[]).filter(c=>c&&!c.blocked&&!c.image&&c.text&&c.group!==POKE_GROUP&&c.group!==STICKER_GROUP&&c.group!==EMOJI_GROUP&&!blocked.has(c.group));
  const pubCards=baseCards.filter(c=>!c.owner).map(c=>String(c.text).trim()).filter(Boolean);
  const ownCards=baseCards.filter(c=>c.owner===ownId).map(c=>String(c.text).trim()).filter(Boolean);
  /* 专属灵感仅 inspOwn 联系人 owner===convId 条目；公共灵感为 owner 为空条目 */
  /* v171：灵感拾取关闭时，信件回信也不再抽取公共与联系人专属灵感 */
  const inspOn=state.config.inspirationEnabled!==false;
  const ownInsp=(inspOn&&inspirationOwnerId(convId)?(state.inspiration||[]):[]).filter(c=>c&&String(c.text||'').trim()&&c.owner===ownId).map(c=>String(c.text).trim());
  const pubInsp=(inspOn?(state.inspiration||[]):[]).filter(c=>c&&!c.owner&&String(c.text||'').trim()).map(c=>String(c.text).trim());
  const words=(state.spellWords&&state.spellWords.length?state.spellWords:DEFAULT_SPELL_WORDS).map(w=>String(w||'').trim()).filter(Boolean);
  /* 完全随机池：所有可见字卡(公共+专属) + 该会话可见灵感 +（拼字开时）一条拼字结果 */
  const randomItems=pubCards.concat(ownCards).concat(ownInsp).concat(pubInsp);
  const pools={pub:pubCards,own:ownCards,insp:ownInsp,inspPublic:pubInsp};
  const avail={};let taken=0;
  const put=(key,ok)=>{if(ok&&weights[key]>0){avail[key]=weights[key];taken+=weights[key];}else avail[key]=0;};
  put('pub',pubCards.length>0);
  put('own',ownCards.length>0);
  put('insp',ownInsp.length>0);
  put('inspPublic',pubInsp.length>0);
  put('spell',spell&&words.length>0);
  put('random',randomItems.length>0||(spell&&words.length>0));
  const free=100-taken;
  const keys=Object.keys(avail).filter(k=>avail[k]>0);
  keys.forEach(k=>{avail[k]+=free*(avail[k]/taken||0);});
  const total=keys.reduce((a,k)=>a+avail[k],0)||100;
  const used={pub:new Set(),own:new Set(),insp:new Set(),inspPublic:new Set(),random:new Set()};
  const takeFrom=(list,key)=>{
    let left=[];for(let i=0;i<list.length;i++)if(!used[key].has(i))left.push(i);
    if(!left.length)left=list.map((_,i)=>i);
    const idx=left[Math.floor(Math.random()*left.length)];used[key].add(idx);
    return list[idx];
  };
  const takeSpell=()=>(state.spellWords&&state.spellWords.length?state.spellWords:DEFAULT_SPELL_WORDS)[Math.floor(Math.random()*((state.spellWords&&state.spellWords.length)?state.spellWords.length:DEFAULT_SPELL_WORDS.length))];
  const pickByWeight=()=>{let r=Math.random()*total;for(const k of keys){r-=avail[k];if(r<0)return k;}return keys[keys.length-1];};
  /*  pools 全空时仍保持 10–20 条，避免来信/回信少于约定条数 */
  if(!keys.length)return Array.from({length:n},()=>'…');
  const out=[];
  for(let i=0;i<n;i++){
    const src=pickByWeight();
    if(window.__letterPickTrace)window.__letterPickTrace.push(src);
    if(src==='spell')out.push(String(takeSpell()||'').trim()||'…');
    else if(src==='random'){
      /* 完全随机：可见字卡/灵感条目按条目等概率；拼字开时额外把一条拼字结果计入等概率池 */
      const extra=spell&&words.length>0?1:0;
      let left=[];for(let j=0;j<randomItems.length;j++)if(!used.random.has(j))left.push(j);
      if(!left.length)left=randomItems.map((_,j)=>j);
      const totalItems=left.length+extra;
      if(!totalItems){out.push('…');continue;}
      const k=Math.floor(Math.random()*totalItems);
      if(k<left.length){const j=left[k];used.random.add(j);out.push(String(randomItems[j]||'').trim()||'…');}
      else out.push(String(takeSpell()||'').trim()||'…');
    }
    else out.push(takeFrom(pools[src],src));
  }
  return out;
}
/* v183 系统主动寄信：每个联系人独立 3 天周期，周期内随机一个时刻寄一封纯文字信。
   内容与「回用户信」完全共用 letterReplyTexts，抽取条数/来源权重一致；未查看期间不叠加新信，
   用户查看任意一封来信后隔 3 天开启下一轮周期。 */
function proactiveDelayMs(){return Math.floor(Math.random()*(LETTER_PROACTIVE_CYCLE_MS+1));}
function letterProactiveState(cid){
  if(!state.letterProactive)state.letterProactive={};
  let p=state.letterProactive[cid];
  if(!p||typeof p!=='object'){
    const now=Date.now();
    p={cycleStartAt:now,nextAt:now+proactiveDelayMs(),lastLetterId:null,seenAt:0,pending:false};
    state.letterProactive[cid]=p;
    saveState();
  }
  return p;
}
function clearProactiveTimer(cid){
  const key='pro:'+cid;
  clearTimeout(ui.letterTimers[key]);delete ui.letterTimers[key];
}
function scheduleProactiveLetter(cid,at){
  clearProactiveTimer(cid);
  const wait=Math.max(0,Number(at)-Date.now());
  ui.letterTimers['pro:'+cid]=setTimeout(()=>{
    delete ui.letterTimers['pro:'+cid];
    sendProactiveLetter(cid);
  },wait);
}
function sendProactiveLetter(cid){
  if(!convById(cid))return null;
  const p=letterProactiveState(cid);
  const unread=letterThreads().some(t=>t.toConvId===cid&&!t.archived&&t.turns.some(x=>x.from==='system'&&x.kind==='proactive'&&!x.read));
  if(unread){p.nextAt=0;p.pending=true;return null;}
  const texts=letterReplyTexts(cid);
  const now=Date.now();
  const turn={id:uid(),from:'system',kind:'proactive',text:texts.join('\n'),count:texts.length,ts:now,read:false};
  const thread={id:turn.id,toConvId:cid,origin:'system',createdAt:now,updatedAt:now,archived:false,pendingReplyAt:0,turns:[turn]};
  state.letters.push(thread);
  p.lastLetterId=thread.id;p.nextAt=0;p.pending=true;
  recountLetterUnread();saveState();
  if(ui.screen==='letters'&&!ui.letterComposeOpen)renderLetters();else updateLetterBadge();
  notify('你有一封新的来信',null,null);
  return thread;
}
function startNextProactiveCycle(cid,viewedAt){
  if(!convById(cid))return;
  const p=letterProactiveState(cid);
  const at=Number(viewedAt)||Date.now();
  p.seenAt=at;
  p.cycleStartAt=at+LETTER_PROACTIVE_CYCLE_MS;
  p.nextAt=p.cycleStartAt+proactiveDelayMs();
  p.pending=false;
  clearProactiveTimer(cid);
  scheduleProactiveLetter(cid,p.nextAt);
  saveState();
}
function reconcileProactiveLetters(){
  const now=Date.now();
  diaryConvIds().forEach(cid=>{
    const p=letterProactiveState(cid);
    const unread=letterThreads().some(t=>t.toConvId===cid&&!t.archived&&t.turns.some(x=>x.from==='system'&&x.kind==='proactive'&&!x.read));
    if(unread){p.nextAt=0;p.pending=true;clearProactiveTimer(cid);return;}
    if(!p.cycleStartAt)p.cycleStartAt=now;
    if(!p.nextAt&&!p.pending)p.nextAt=now+proactiveDelayMs();
    if(p.pending&&!p.nextAt){
      /* 已寄出但那封主动来信已读/已存档（如用户直接存档）：不再等待查看，立即开启下一周期，
         避免存档后该联系人再也不来信。真正的未读来信已在上面 unread 分支返回。 */
      startNextProactiveCycle(cid,Date.now());
      return;
    }
    if(now>=p.nextAt)sendProactiveLetter(cid);
    else if(!ui.letterTimers['pro:'+cid])scheduleProactiveLetter(cid,p.nextAt);
  });
}
function scheduleLetterReply(t){
  if(!t||t.archived||!t.pendingReplyAt)return;
  clearTimeout(ui.letterTimers[t.id]);
  const wait=Math.max(0,t.pendingReplyAt-Date.now());
  ui.letterTimers[t.id]=setTimeout(()=>answerLetter(t.id),wait);
}
/* v216：回信只往所属线程的 turns 里追加一轮，不新增顶层信件，因此不会出现在写信/收信列表。 */
function answerLetter(threadId){
  clearTimeout(ui.letterTimers[threadId]);delete ui.letterTimers[threadId];
  const t=letterThreadById(threadId);
  if(!t||t.archived||!t.pendingReplyAt)return;
  const texts=letterReplyTexts(t.toConvId);
  t.pendingReplyAt=0;
  const turn={id:uid(),from:'system',kind:'reply',text:texts.join('\n'),count:texts.length,ts:Date.now(),read:false};
  t.turns.push(turn);
  if(ui.screen==='letters'&&(ui.letterView==='thread'||ui.letterView==='incoming')&&ui.letterActiveId===t.id)turn.read=true;
  letterRefreshThread(t);
  recountLetterUnread();saveState();
  /* 写信表单正在编辑时不整页重建，避免回信到达打断输入；未读角标已由 recountLetterUnread 更新 */
  if(ui.screen==='letters'&&!ui.letterComposeOpen)renderLetters();else updateLetterBadge();
  notify('你有一封新的回信',null,null);
}
function reconcileLetters(){
  letterThreads().forEach(t=>{
    if(!t||t.archived||!t.pendingReplyAt)return;
    if(Date.now()>=t.pendingReplyAt)answerLetter(t.id);
    else if(!ui.letterTimers[t.id])scheduleLetterReply(t);
  });
  reconcileProactiveLetters();
}
function clearLetterTimers(){Object.keys(ui.letterTimers||{}).forEach(k=>clearTimeout(ui.letterTimers[k]));ui.letterTimers={};}
function markLetterRead(id){
  const byTurn=letterThreadByTurnId(id),t=byTurn||letterThreadById(id);
  if(!t||!Array.isArray(t.turns))return;
  let changed=false,proactive=false;
  t.turns.forEach(x=>{
    if(x.from!=='system'||x.read)return;
    if(byTurn?x.id===id:true){x.read=true;changed=true;if(x.kind==='proactive')proactive=true;}
  });
  if(!changed)return;
  /* v189：只有「系统主动来信」才刷新主动寄信周期；回信不触碰周期 */
  if(proactive&&t.toConvId)startNextProactiveCycle(t.toConvId,Date.now());
  recountLetterUnread();saveState();
}
function letterPlain(item){
  if(!item)return '';
  if(Array.isArray(item.turns))return letterPlain(item.turns[0]);
  if(item.from==='system')return String(item.text||'');
  return (item.blocks||[]).filter(b=>b.t==='text').map(b=>String(b.v||'').trim()).filter(Boolean).join(' ')||String(item.text||'');
}
/* v160：草稿箱列表预览，纯文字拼接；图片另以角标提示 */
function letterDraftsHTML(){
  const drafts=state.letterDrafts||{};
  const ids=Object.keys(drafts);
  if(!ids.length)return '';
  const cards=ids.map(cid=>{
    const d=drafts[cid];if(!d||!Array.isArray(d.blocks)||!d.blocks.length)return '';
    const conv=convById(cid);
    const name=(conv&&conv.name)||'对方';
    const text=d.blocks.filter(b=>b.t==='text').map(b=>String(b.v||'').trim()).filter(Boolean).join(' ');
    const hasImg=d.blocks.some(b=>b.t==='image'&&b.v);
    const preview=text||(hasImg?'（图片）':'');
    const dt=new Date(Number(d.ts)||Date.now());
    const time=String(dt.getMonth()+1).padStart(2,'0')+'.'+String(dt.getDate()).padStart(2,'0')+' '+fmtTime(d.ts);
    const imgTag=hasImg?'<span class="letter-draft-img">'+ic('image',12)+'</span>':'';
    return '<div class="letter-draft-card" data-act="letter-draft-open" data-id="'+esc(cid)+'">'+
      '<span class="letter-draft-flag">草稿</span>'+
      '<span class="letter-draft-body"><span class="letter-draft-head"><span class="letter-draft-name">致 '+esc(name)+'</span><span class="letter-draft-time">'+time+'</span></span>'+
      '<span class="letter-draft-preview">'+esc(preview.slice(0,72))+'</span></span>'+imgTag+
      '<button class="letter-draft-trash icon-btn danger" data-act="letter-draft-del" data-id="'+esc(cid)+'" aria-label="删除草稿">'+ic('trash',15)+'</button>'+
    '</div>';
  }).filter(Boolean).join('');
  if(!cards)return '';
  return '<div class="letter-draftbox"><div class="letter-draftbox-title">'+ic('archive',14)+'<span>草稿箱</span></div><div class="letter-draft-list">'+cards+'</div></div>';
}
/* 回信引用：按内容权重把来信切成前 50% / 后 50%（文字与图片都保留）。
   前半始终可见，后半默认折叠，用户可点按钮手动展开，便于分辨回的是哪封信。 */
function letterSplitHTML(letter){
  const blocks=(letter&&letter.blocks)||[];
  const total=blocks.reduce((n,b)=>n+(b.t==='text'?String(b.v||'').length:1),0);
  const target=Math.ceil(total/2);let acc=0;const first=[],rest=[];
  blocks.forEach(b=>{
    if(b.t==='text'){
      const s=String(b.v||''),w=s.length;
      const take=Math.max(0,Math.min(w,target-acc));
      if(take>0)first.push('<p class="letter-half-text">'+esc(s.slice(0,take))+(acc+take<total?'…':'')+'</p>');
      if(take<w)rest.push('<p class="letter-half-text">'+esc(s.slice(take))+'</p>');
      acc+=w;
    }else{
      if(acc<target)first.push('<div class="letter-half-img"><img src="'+esc(b.v)+'" alt="来信图片"></div>');
      else rest.push('<div class="letter-half-img"><img src="'+esc(b.v)+'" alt="来信图片"></div>');
      acc+=1;
    }
  });
  return {first:first.join(''),rest:rest.join('')};
}
function letterQuoteHTML(letter){
  const parts=letterSplitHTML(letter);
  if(!parts.first&&!parts.rest)return '';
  const exp=!!ui.letterQuoteExpanded;
  return '<div class="letter-quote"><div class="letter-quote-head">回信引用 · 你的来信前半部分</div>'+parts.first+
    (parts.rest?'<div class="letter-quote-rest"'+(exp?'':' hidden')+'>'+parts.rest+'</div>'+
      '<button class="letter-quote-toggle" data-act="letter-quote-toggle">'+ic(exp?'chevron-up':'chevron-down',13)+'<span>'+(exp?'收起后半部分':'展开后半部分 · 确认是哪封信')+'</span></button>':'')+
  '</div>';
}
function captureLetterDraft(){
  if(!ui.letterDraft)return;
  $$('[data-role=letter-text]').forEach(t=>{
    const i=Number(t.dataset.idx);
    if(ui.letterDraft[i]&&ui.letterDraft[i].t==='text')ui.letterDraft[i].v=t.value;
  });
}
/* v160 信件暂存：把当前正在编辑、尚未寄出的信件实时落到 state.letterDrafts，
   按收件联系人隔离。只有「寄出」或「用户彻底清空内容」时才删除草稿。 */
function letterDraftHasContent(){
  return !!(ui.letterDraft&&ui.letterDraft.some(b=>b.t==='image'?!!b.v:String(b.v||'').trim()));
}
function letterDraftRecipient(){
  return convById(ui.letterTo)?ui.letterTo:(diaryConvIds()[0]||null);
}
function saveLetterDraft(){
  if(ui.screen!=='letters'||!ui.letterComposeOpen||!ui.letterDraft){return;}
  const cid=letterDraftRecipient();if(!cid)return;
  captureLetterDraft();
  if(!state.letterDrafts)state.letterDrafts={};
  if(letterDraftHasContent()){
    state.letterDrafts[cid]={blocks:clone(ui.letterDraft),ts:Date.now()};
  }else{
    delete state.letterDrafts[cid];
  }
  saveState();
}
function discardLetterDraft(cid){
  const id=cid||letterDraftRecipient();
  if(id&&state.letterDrafts){delete state.letterDrafts[id];saveState();}
}
function loadLetterDraft(cid){
  const d=state.letterDrafts&&state.letterDrafts[cid];
  return d&&Array.isArray(d.blocks)&&d.blocks.length?clone(d.blocks):[{t:'text',v:''}];
}
/* 离开写信界面的统一守卫：返回键、切 tab、浏览器后退都走这里。
   无未发送内容或已清空 → 直接放行；有内容 → 弹窗询问暂存/丢弃/继续编辑。
   blockFn 用于 hashchange 场景先把地址栏停在写信页，避免界面先被切走。
   返回 true 表示已拦截（调用方不要再执行自己的离开逻辑）。 */
function guardComposeExit(onExit,blockFn){
  if(ui.screen!=='letters'||!ui.letterComposeOpen){if(onExit)onExit();return false;}
  captureLetterDraft();
  if(!letterDraftHasContent()){
    discardLetterDraft();ui.letterDraft=null;
    if(onExit)onExit();
    return false;
  }
  saveLetterDraft();
  if(typeof blockFn==='function')blockFn();
  ui.letterDraftExit=typeof onExit==='function'?onExit:null;
  showModal('<div class="modal-card small letter-draft-exit"><h3>信件尚未寄出</h3>'+
    '<p>当前信件还未寄出，是否暂存在草稿箱？暂存后可随时继续编辑。</p>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="letter-draft-discard">不保存</button>'+
    '<button class="btn ghost" data-act="letter-draft-continue">继续编辑</button>'+
    '<button class="btn primary" data-act="letter-draft-keep">暂存草稿</button></div></div>');
  return true;
}
function finishLetterDraftExit(keep){
  const fn=ui.letterDraftExit;ui.letterDraftExit=null;
  closeModal();
  if(!keep&&keep!==true)discardLetterDraft(); /* 不保存：清掉刚写入的暂存 */
  ui.letterDraft=null;ui.letterComposeOpen=false;ui.letterReplyTo=null;
  if(fn)fn();
}
function letterAddImage(idx){
  captureLetterDraft();
  pickFile('image/*',f=>{
    if(!isImageFile(f)){toast('请选择图片文件');return;}
    readImage(f,LETTER_IMG_MAX).then(data=>{
      captureLetterDraft();
      if(!ui.letterDraft)ui.letterDraft=[{t:'text',v:''}];
      const at=Math.max(0,Math.min(Number(idx)||0,ui.letterDraft.length-1));
      ui.letterDraft.splice(at+1,0,{t:'image',v:data},{t:'text',v:''});
      renderLetterCompose();
    }).catch(()=>toast('图片读取失败'));
  });
}
function saveLetter(){
  captureLetterDraft();
  const blocks=(ui.letterDraft||[]).filter(b=>b.t==='image'||String(b.v||'').trim());
  if(!blocks.length){toast('写点内容或添加一张图片吧');return;}
  const text=blocks.filter(b=>b.t==='text').map(b=>String(b.v).trim()).filter(Boolean).join('\n');
  /* v109：信件归属收件联系人，默认第一个；v216：回信沿用原线程联系人 */
  const target=ui.letterReplyTo?letterThreadById(ui.letterReplyTo):null;
  const toConvId=target?target.toConvId:(convById(ui.letterTo)?ui.letterTo:(diaryConvIds()[0]||null));
  const now=Date.now();
  const turn={id:uid(),from:'user',kind:'letter',blocks:blocks,text:text,ts:now,replyAt:now+letterReplyDelayMs()};
  let thread;
  if(target&&!target.archived){
    /* 回信只追加到原线程，不再生成一条顶层 user 记录 */
    thread=target;
    thread.turns.push(turn);
    thread.pendingReplyAt=turn.replyAt;
  }else{
    thread={id:uid(),toConvId:toConvId,origin:'user',createdAt:now,updatedAt:now,archived:false,pendingReplyAt:turn.replyAt,turns:[turn]};
    state.letters.push(thread);
  }
  letterRefreshThread(thread);
  discardLetterDraft(toConvId); /* v160：寄出后清空该联系人的未发送草稿 */
  ui.letterDraft=null;ui.letterComposeOpen=false;ui.letterReplyTo=null;ui.letterQuoteExpanded=false;
  ui.letterView=thread.origin==='system'?'incoming':'thread';ui.letterActiveId=thread.id;
  saveState();reconcileLetters();renderLetters();
  toast('信已寄出，对方会在 12–24 小时内回信');
}
/* v183：左栏写信。信件页常驻两栏，这里的渲染只替换左栏内容，不重建右栏收信区。 */
function letterComposeInnerHTML(){
  const blocks=ui.letterDraft||[{t:'text',v:''}];
  const body=blocks.map((b,i)=>{
    if(b.t==='text')return '<div class="letter-para"><textarea class="letter-textarea" data-role="letter-text" data-idx="'+i+'" rows="3" placeholder="'+(i===0?'写下你想说的话…':'继续写…')+'">'+esc(b.v||'')+'</textarea>'+
      '<button class="letter-addimg" data-act="letter-img-add" data-idx="'+i+'">'+ic('image',14)+'在此处插入图片</button></div>';
    return '<div class="letter-block-img"><img src="'+esc(b.v)+'" alt="信件图片"><button class="icon-btn danger" data-act="letter-img-del" data-idx="'+i+'" aria-label="移除图片">'+ic('trash',15)+'</button></div>';
  }).join('');
  const convs=diaryConvIds().map(id=>convById(id)).filter(Boolean);
  if(!convById(ui.letterTo))ui.letterTo=convs[0]&&convs[0].id;
  const toChips=convs.map(c=>'<button class="chip '+(ui.letterTo===c.id?'active':'')+'" data-act="letter-to" data-id="'+esc(c.id)+'">'+esc(c.name||'对方')+'</button>').join('');
  const toName=(convById(ui.letterTo)||{}).name||'对方';
  const target=ui.letterReplyTo?letterThreadById(ui.letterReplyTo):null;
  const head=target
    ?'<div class="letter-compose-head"><div class="letter-compose-title">回信 · '+esc(toName)+'</div><p class="letter-compose-hint">正在回复你收到的一封信；寄出后对方仍会在 12–24 小时内随机回信</p></div>'
    :'<div class="letter-compose-head"><div class="letter-compose-title">致 '+esc(toName)+'</div><p class="letter-compose-hint">选择收件人；文字与图片可穿插在任意段落，寄出后对方会在 12–24 小时内随机摘录 10–20 条字卡回信</p></div>';
  /* v216：草稿只从写信入口恢复，不再混进写信往来列表 */
  return letterDraftsHTML()+head+'<div class="chip-row letter-to-row">'+toChips+'</div>'+
    '<div class="letter-compose">'+body+'</div>'+
    '<div class="letter-compose-foot"><button class="btn ghost" data-act="letter-cancel">取消</button><button class="btn primary" data-act="letter-save">寄出信件</button></div>';
}
/* v216：书信首页上下双板块计数改为「线程数」——一封信只算一封，回复只在信内显示 */
function letterHomeHTML(){
  const mine=letterThreads().filter(t=>t.origin==='user').length;
  const incoming=letterThreads().filter(t=>t.origin==='system').length;
  const unread=Math.max(0,Number(state.letterUnread)||0);
  const drafts=Object.keys(state.letterDrafts||{}).length;
  const tile=(act,title,desc,count,extra)=>
    '<button class="letter-tile" data-act="'+act+'">'+
      '<span class="letter-tile-title">'+title+'</span>'+
      '<span class="letter-tile-desc">'+desc+'</span>'+
      '<span class="letter-tile-foot">'+count+(extra||'')+'</span>'+
      '<span class="letter-tile-arrow">'+ic('back',18)+'</span>'+
    '</button>';
  return '<div class="letter-home">'+
    tile('letter-sent-list','写 信','点右上角铅笔写信；对方会在 12–24 小时内随机摘录 10–20 条字卡回信。',mine+' 封往来',drafts?' · '+drafts+' 份草稿':'')+
    tile('letter-inbox-list','收 信','系统会在 3 天周期内随机寄信；来信右上角标注查看状态。看完后隔 3 天开启新一轮寄信周期，来信可回复或存档。',incoming+' 封来信',unread?'<span class="letter-tile-badge">'+unread+'</span>':'')+
    '</div>';
}
/* 写信列表：只列 origin=user 的整封信，用户回信作为原线程 turn 不单独出现；草稿只在写信入口恢复 */
function letterSentListHTML(){
  const mine=letterThreads().filter(t=>t.origin==='user');
  return '<div class="letter-intro"><div class="letter-intro-title">写 信</div><p>这里只保存你主动寄出的整封信；点右上角铅笔写新信，草稿请从写信入口恢复。</p></div>'+
    letterThreadListHTML(mine);
}
function renderLetterCompose(){
  const pane=$('#screen-letters .letter-body');
  if(!pane){renderLetters();return;}
  pane.innerHTML=letterComposeInnerHTML();
}
/* v216：统一百字折叠——按 Unicode 码点计数，emoji 算一个；展开/收起态只在 ui，不进存档 */
function letterTextHTML(text,key){
  const chars=[...String(text||'')];
  if(chars.length<=LETTER_FOLD_LIMIT)return '<p class="letter-turn-text">'+esc(chars.join(''))+'</p>';
  const open=!!(ui.letterFoldOpen&&ui.letterFoldOpen.has(String(key)));
  return '<p class="letter-turn-text">'+esc(open?chars.join(''):chars.slice(0,LETTER_FOLD_LIMIT).join('')+'…')+'</p>'+
    '<button class="letter-quote-toggle letter-fold-toggle" data-act="letter-fold-toggle" data-id="'+esc(key)+'">'+
      ic(open?'chevron-up':'chevron-down',13)+'<span>'+(open?'收起全文':'展开全文')+'</span></button>';
}
function letterBlocksHTML(turn,key){
  return (turn&&turn.blocks||[]).map((b,i)=>b.t==='text'
    ?letterTextHTML(b.v,String(key)+':text:'+i)
    :'<div class="letter-block-img"><img src="'+esc(b.v)+'" alt="信件图片"></div>').join('');
}
function letterDateStr(ts){
  const d=new Date(ts);
  return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0')+' '+fmtTime(ts);
}
/* v216：统一详情——完整遍历线程内每一轮往来（原信 + 每次回信），百字以上自动折叠 */
function letterThreadDetailHTML(t){
  if(!t)return '';
  const conv=convById(t.toConvId),name=(conv&&conv.name)||'对方';
  const isMine=t.origin==='user';
  let body='<div class="letter-thread-head"><span class="letter-thread-title">'+esc(name)+' · '+(isMine?'我的信':'来信')+'</span>'+
    '<span class="letter-thread-status">'+letterThreadStatus(t)+'</span></div>';
  (t.turns||[]).forEach((turn,i)=>{
    if(i)body+='<div class="letter-thread-sep">· · · '+(turn.from==='user'?'我 · 回 信':'对 方 · 回 信')+' · · ·</div>';
    body+='<div class="letter-reply-card">';
    if(turn.from==='system'){
      body+='<div class="letter-seal">'+ic('mail',22)+'</div>'+
        (turn.count?'<div class="letter-reply-count">随机摘录 '+Number(turn.count)+' 条 · 纯文字</div>':'')+
        letterTextHTML(turn.text,turn.id);
    }else{
      body+=letterBlocksHTML(turn,turn.id);
    }
    body+='</div>';
  });
  if(t.pendingReplyAt&&!t.archived)body+='<div class="letter-wait">'+ic('minute',14)+'<span>等待回信 · 对方会在 12–24 小时内随机回复</span></div>';
  body+=t.archived
    ?'<div class="letter-archived">'+ic('archive',15)+'<span>已存档 · 这封信不再有往来</span></div>'
    :'<div class="letter-archive-wrap">'+
      '<button class="btn ghost" data-act="letter-incoming-reply" data-id="'+esc(t.id)+'">'+ic('edit',15)+'<span>回信</span></button>'+
      '<button class="btn ghost" data-act="letter-archive">'+ic('archive',16)+'<span>标记为已存档</span></button></div>';
  return '<div class="letter-reply-meta">'+letterDateStr(t.createdAt)+' · 共 '+((t.turns||[]).length)+' 次往来 · '+(isMine?'我的信':'收到的信')+'</div>'+body;
}
function letterThreadInnerHTML(t){return letterThreadDetailHTML(t);}
function letterIncomingThreadHTML(t){return letterThreadDetailHTML(t);}
function renderLetterThread(t){
  const pane=$('#screen-letters .letter-body');
  if(!pane){renderLetters();return;}
  pane.innerHTML=letterThreadDetailHTML(t);
}
/* v216：列表只遍历线程；回信只作为线程内一轮，不再单独成为列表项 */
function letterThreadListHTML(list){
  const convs=diaryConvIds().map(id=>convById(id)).filter(Boolean);
  const item=t=>{
    const d=new Date(t.createdAt),unread=letterThreadUnread(t);
    const time='<span class="letter-item-time">'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0')+' '+fmtTime(t.createdAt)+'</span>';
    const hasImg=(t.turns||[]).some(x=>(x.blocks||[]).some(b=>b.t==='image'));
    return '<button class="letter-item'+(unread?' unread':'')+(t.archived?' archived':'')+'" data-act="letter-open" data-id="'+esc(t.id)+'">'+
      '<span class="letter-item-head"><span>'+(t.origin==='user'?'我 · 来信':'对方 · 来信')+'<span class="letter-item-tag">'+letterThreadStatus(t)+'</span></span>'+time+'</span>'+
      '<span class="letter-item-preview">'+esc(letterPlain(t).slice(0,72))+'</span>'+
      '<span class="letter-item-quote">共 '+((t.turns||[]).length)+' 次往来 · 最近 '+letterDateStr(t.updatedAt)+'</span>'+
      (hasImg?'<span class="letter-item-img">'+ic('image',13)+' 含图片</span>':'')+
      (unread?'<span class="letter-item-dot"></span>':'')+
    '</button>';
  };
  const byConv={};
  (list||[]).forEach(t=>{const k=t.toConvId||'_none';(byConv[k]||(byConv[k]=[])).push(t);});
  return convs.map(c=>{
    const items=(byConv[c.id]||[]).slice().sort((a,b)=>a.createdAt-b.createdAt);
    if(!items.length)return '';
    return '<div class="letter-group"><div class="letter-group-title">'+esc(c.name||'对方')+'</div><div class="letter-list">'+items.map(item).join('')+'</div></div>';
  }).join('');
}
/* 收信首页：一个联系人一个分类入口 */
function letterContactListHTML(){
  const convs=diaryConvIds().map(id=>convById(id)).filter(Boolean);
  const cards=convs.map(c=>{
    const list=letterThreads().filter(t=>t.origin==='system'&&t.toConvId===c.id);
    if(!list.length)return '';
    const unread=list.reduce((n,t)=>n+t.turns.filter(x=>x.from==='system'&&!x.read).length,0);
    const last=list.slice().sort((a,b)=>b.updatedAt-a.updatedAt)[0];
    return '<button class="letter-item letter-contact-item'+(unread?' unread':'')+'" data-act="letter-contact-open" data-id="'+esc(c.id)+'">'+
      '<span class="letter-item-head"><span>'+esc(c.name||'对方')+'<span class="letter-item-tag">'+list.length+' 封</span></span>'+
      '<span class="letter-item-time">'+letterDateStr(last.updatedAt)+'</span></span>'+
      '<span class="letter-item-preview">'+esc(letterPlain(last).slice(0,72))+'</span>'+
      (unread?'<span class="letter-item-quote">'+unread+' 条未读回信</span>':'')+
      (unread?'<span class="letter-item-dot"></span>':'')+
    '</button>';
  }).filter(Boolean).join('');
  return cards?'<div class="letter-list">'+cards+'</div>':'';
}
function letterContactThreadsHTML(cid){
  const c=convById(cid);
  const list=letterThreads().filter(t=>t.origin==='system'&&t.toConvId===cid);
  return '<div class="letter-intro"><div class="letter-intro-title">'+esc((c&&c.name)||'对方')+'</div><p>这里是与该联系人的往来信件；每封信的点滴回信都收在同一封信里。</p></div>'+
    letterThreadListHTML(list);
}
function letterInboxListHTML(){
  return '<div class="letter-intro"><div class="letter-intro-title">收 信</div><p>按联系人分类查看系统寄来的信；一个联系人一个分类，点进去查看每封信和后续回信的完整往来。</p></div>'+
    letterContactListHTML();
}
/* v216：四级返回——写信表单→来源列表；往来详情→来源列表；联系人线程→收信分类页；列表→首页 */
function letterBackOneLevel(){
  if(ui.letterComposeOpen){guardComposeExit(()=>{ui.letterComposeOpen=false;ui.letterDraft=null;ui.letterReplyTo=null;renderLetters();});return;}
  if(ui.letterView==='thread'||ui.letterView==='incoming'){
    const from=ui.letterListFrom==='contactthreads'?'contactthreads':(ui.letterListFrom==='inboxlist'?'inboxlist':'sentlist');
    ui.letterView=from;ui.letterActiveId=null;ui.letterQuoteExpanded=false;renderLetters();return;
  }
  if(ui.letterView==='contactthreads'){
    ui.letterView='inboxlist';ui.letterContactId=null;ui.letterActiveId=null;ui.letterQuoteExpanded=false;renderLetters();return;
  }
  ui.letterView='home';ui.letterActiveId=null;ui.letterContactId=null;ui.letterQuoteExpanded=false;renderLetters();
}
/* v216 导航：home / sentlist / inboxlist / contactthreads / thread / incoming */
function letterBackTarget(){
  if(ui.letterView==='thread'||ui.letterView==='incoming'){
    return ui.letterListFrom==='contactthreads'?'contactthreads':(ui.letterListFrom==='inboxlist'?'inboxlist':'sentlist');
  }
  return ui.letterView==='contactthreads'?'inboxlist':'sentlist';
}
function archiveLetterThread(t){
  if(!t||t.archived)return false;
  const proactive=t.turns.some(x=>x.kind==='proactive');
  t.archived=true;t.pendingReplyAt=0;
  clearTimeout(ui.letterTimers[t.id]);delete ui.letterTimers[t.id];
  t.turns.forEach(x=>{if(x.from==='system')x.read=true;});
  /* v189：主动来信是联系人级周期，不受单封存档影响；未查看就存档也立即刷新下一周期 */
  if(proactive&&t.toConvId&&convById(t.toConvId))startNextProactiveCycle(t.toConvId,Date.now());
  recountLetterUnread();saveState();
  return true;
}
function renderLetters(){
  updateLetterBadge();
  const active=letterThreadById(ui.letterActiveId);
  /* 兼容旧 view 值 */
  if(ui.letterView==='reply'||ui.letterView==='sent'||ui.letterView==='compose')ui.letterView=active&&active.origin==='user'?'thread':'sentlist';
  if(ui.letterView==='thread'||ui.letterView==='incoming'){
    if(!active||(ui.letterView==='thread'&&active.origin!=='user')){
      ui.letterView=letterBackTarget();ui.letterActiveId=null;
    }
  }else if(ui.letterView==='contactthreads'){
    if(!convById(ui.letterContactId)){ui.letterView='inboxlist';ui.letterContactId=null;}
  }else if(ui.letterView!=='home'&&ui.letterView!=='sentlist'&&ui.letterView!=='inboxlist')ui.letterView='home';
  const title=ui.letterComposeOpen?'写 信'
    :ui.letterView==='incoming'?'收 信 · 往来'
    :ui.letterView==='thread'?'写 信 · 往来'
    :ui.letterView==='contactthreads'?((convById(ui.letterContactId)||{}).name||'对方')
    :ui.letterView==='sentlist'?'写 信':ui.letterView==='inboxlist'?'收 信':'书 信';
  let body;
  if(ui.letterComposeOpen)body=letterComposeInnerHTML();
  else if((ui.letterView==='incoming'||ui.letterView==='thread')&&active)body=letterThreadDetailHTML(active);
  else if(ui.letterView==='contactthreads')body=letterContactThreadsHTML(ui.letterContactId);
  else if(ui.letterView==='sentlist')body=letterSentListHTML();
  else if(ui.letterView==='inboxlist')body=letterInboxListHTML();
  else body=letterHomeHTML();
  /* 非首页正文区顶部加返回条，回到来源列表 */
  const backBar=(ui.letterComposeOpen||ui.letterView==='thread'||ui.letterView==='incoming'||ui.letterView==='sentlist'||ui.letterView==='inboxlist'||ui.letterView==='contactthreads')
    ?'<div class="letter-subbar"><button class="letter-subbar-back" data-act="letter-back">'+ic('back',17)+'<span>返回书信</span></button></div>':'';
  $('#screen-letters').innerHTML=topbar(title,'<button class="icon-btn" data-act="letter-compose" aria-label="写信">'+ic('edit',21)+'</button>')+
    backBar+'<div class="letter-scroll letter-body">'+body+'</div>';
  /* 供回归测试读取当前返回目标 */
  $('#screen-letters').dataset.backView=letterBackTarget();
}
function renderScreen(name){
  updateLetterBadge();updateConvTabBadge();
  /* 离开专属字卡库时清掉归属与筛选，避免污染公用字卡库 */
  if(name!=='owncards'&&ui.screen==='owncards'){ui.ownConvId=null;ui.query='';ui.selected.clear();ui.ownGroupSelected.clear();ui.ownFilter=TEXT_MODULE;ui.ownGroup='默认';}
  if(name!=='cards'&&ui.screen==='cards')ui.groupSelected.clear();
  if(name!=='chat'&&ui.recording){
    const r=ui.recording;r.send=false;stopVoiceRecording();
    ui.recording=null;renderChat(true);
  }
  if(name!=='chat'&&ui.plusOpen)ui.plusOpen=false;
  if(name==='chat'){
    clearUnread(ui.convId);
  }
  ui.screen=name;
  $$('.screen').forEach(s=>s.classList.toggle('active',s.id==='screen-'+name));
  ensureTabbar();
  const map={conversations:renderConversations,chat:renderChat,cards:renderCards,owncards:renderOwnCards,inspiration:renderInspiration,calendar:renderCalendar,letters:renderLetters,settings:renderSettings};
  (map[name]||renderConversations)();
  saveNav({screen:name});
}
/* 通用输入保护：聊天输入栏已由 renderChat 的节点保留机制处理，其余页面只要有输入框
   处于聚焦或输入法组合状态，就推迟整页重渲染到输入结束，避免系统回信、回到前台、
   主题切换等后台事件重建输入框导致丢字、失焦、输入法中断。 */
let deferredRerenderScreen=null;
function renderCurrent(){
  const a=document.activeElement;
  const busy=!!(a&&a.matches&&a.matches('input,textarea,select')&&a.id!=='draft'&&!a.disabled);
  if(busy){deferredRerenderScreen=ui.screen;return;}
  flushDeferredRerender();
  doRenderCurrent();
}
function flushDeferredRerender(){
  const s=deferredRerenderScreen;deferredRerenderScreen=null;
  if(s&&ui.screen===s)doRenderCurrent();
}
function doRenderCurrent(){
  /* 重渲染会整体替换滚动容器：会话/设置为 .scroll-area，字卡/灵感为 .card-list，日历为 .cal-scroll。
     先记录实际容器的滚动位置，重建后恢复，避免编辑/删除后弹回顶部。 */
  /* v183：书信页左右两栏各自滚动，分别记录/恢复，避免重渲染后其中一栏跳回顶部 */
  const sels=ui.screen==='letters'
    ?['#screen-letters .letter-body']
    :['#screen-'+ui.screen+' .scroll-area, #screen-'+ui.screen+' .card-list, #screen-'+ui.screen+' .cal-scroll'];
  const positions=sels.map(s=>{const el=$(s);return el?el.scrollTop:0;});
  renderScreen(ui.screen);
  sels.forEach((s,i)=>{const el=$(s);if(el)el.scrollTop=positions[i];});
}
function go(name){
  if((location.hash.slice(1)||'conversations')===name)renderScreen(name);
  else location.hash=name;
  window.scrollTo(0,0);
}

/* ----------------------------------------------------------------- actions */
function openProfileEditor(who,convId){
  const isSelf=who==='self';
  const conv=convById(convId)||activeConv();
  ui.profileTarget=(conv&&conv.id)||null;
  const me=isSelf?selfIdentity(conv):null;
  const name=(isSelf?me.name:(conv&&conv.name))||'',src=isSelf?me.avatar:(conv&&conv.avatar);
  showModal('<div class="modal-card"><h3>'+(isSelf?'我的资料':'对方资料')+'</h3>'+
    '<div class="profile-edit">'+
      '<button class="profile-avatar" data-act="profile-avatar-pick" data-who="'+who+'">'+(src?'<img src="'+esc(src)+'" alt="">':'<span>'+esc(String(name||'?').slice(0,1))+'</span>')+'</button>'+
      '<div class="profile-edit-fields">'+
        '<div class="field"><label>昵称</label><input class="text-input" data-role="profile-name" value="'+esc(name)+'"></div>'+
        '<button class="mini-btn" data-act="profile-avatar-clear" data-who="'+who+'">清除头像</button>'+
      '</div>'+
    '</div>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button><button class="btn primary" data-act="profile-save" data-who="'+who+'">保存</button></div></div>');
}
function setProfileAvatarPreview(btn,src,name){
  btn.innerHTML=src?'<img src="'+esc(src)+'" alt="">':'<span>'+esc(String(name||'?').slice(0,1))+'</span>';
}
function openContactsPanel(){
  const list=(state.conversations||[]).filter(c=>c.type!=='group');
  const full=list.length>=3;
  const rows=list.map(c=>{
    return '<div class="contact-manage-row">'+
      avatarHTML(c.avatar,c.name,c.color,34)+
      '<span class="contact-manage-name">'+esc(c.name||'联系人')+'</span>'+
      '<button class="icon-btn" data-act="contact-edit" data-id="'+esc(c.id)+'" aria-label="编辑">'+ic('edit',16)+'</button>'+
      '<button class="icon-btn danger" data-act="contact-del" data-id="'+esc(c.id)+'" aria-label="删除">'+ic('trash',16)+'</button>'+
    '</div>';
  }).join('');
  showModal('<div class="modal-card"><h3>联系人</h3><p class="modal-hint">最多 3 位联系人（当前 '+list.length+' 位）。字卡库公用；专属字卡请到对应对话页右上角「…」中打开。</p><div class="contact-manage">'+rows+'</div>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="modal-close">完成</button>'+(full?'<button class="btn primary" disabled>已达 3 位上限</button>':'<button class="btn primary" data-act="contact-new">'+ic('plus',16)+'添加联系人</button>')+'</div></div>');
}
function contactProfileBlock(who,label,name,src,avatarAct){
  return '<div class="profile-edit"><button class="profile-avatar" data-act="'+avatarAct+'" data-who="'+who+'">'+
    (src?'<img src="'+esc(src)+'" alt="">':'<span>'+esc(String(name||'?').slice(0,1))+'</span>')+'</button>'+
    '<div class="profile-edit-fields"><div class="field"><label>'+label+'</label><input class="text-input" data-role="'+who+'-name" value="'+esc(name)+'"></div>'+
    '<button class="mini-btn" data-act="contact-avatar-clear" data-who="'+who+'">清除头像</button></div></div>';
}
function openContactEditor(conv){
  const editing=!!conv;
  ui.editingContactId=editing?conv.id:null;
  /* v156：新增联系人时我的昵称/头像留全局默认，不继承当前会话，保证每位联系人独立设立 */
  const me=editing?selfIdentity(conv):{name:state.config.selfName||'我',avatar:state.config.selfAvatar||null};
  ui.contactDraft={type:'single',selfAvatar:me.avatar,otherAvatar:editing?conv.avatar:null,selfName:me.name,otherName:editing?conv.name:'对方'};
  showModal('<div class="modal-card"><h3>'+(editing?'编辑联系人':'新增联系人')+'</h3>'+
    '<div class="contact-editor">'+contactProfileBlock('self','我的昵称',ui.contactDraft.selfName,ui.contactDraft.selfAvatar,'contact-avatar-pick')+
      contactProfileBlock('other','对方昵称',ui.contactDraft.otherName,ui.contactDraft.otherAvatar,'contact-avatar-pick')+'</div>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button><button class="btn primary" data-act="contact-save">'+(editing?'保存':'添加并进入')+'</button></div></div>');
}
function cardImagesPrevHTML(){
  return (ui.cardImages||[]).map(img=>'<img src="'+esc(img)+'" alt="表情包">').join('');
}
function openCardEditor(text,id){
  const card=id?state.cards.find(c=>c.id===id):null;
  /* v110：独立专属字卡库里新增/编辑时，归属固定为当前联系人，不显示分组下拉 */
  const own=isOwnScreen()?ownConv():null;
  const ownName=own?(own.name||'对方'):'';
  /* v213：公用字卡库手动新增时，分组下拉自动带入当前选中的具体分组；
     「全部分组」或已删除/特殊的分组没有对应目标，仍回退「默认」。 */
  const publicGroup=(ui.cardGroup&&ui.cardGroup!=='全部'&&
    state.groups.some(g=>g.name===ui.cardGroup&&!isSpecialGroup(g.name)&&!isContactGroup(g.name)))
    ?ui.cardGroup:'默认';
  const cur=own?contactGroupName(own):(card?card.group:publicGroup);
  /* 编辑已有字卡仍是单张替换；新增时可一次选择多张，全部自动归入表情包分组 */
  ui.cardImages=card&&card.image?[card.image]:[];
  const prev=cardImagesPrevHTML();
  const hint=own?(id?'单张编辑，内容保存在「'+esc(ownName)+'」的专属字卡库；图片为单张替换':'一行一条文字字卡；图片可多选，每张独立保存到「'+esc(ownName)+'」的专属字卡库'):
    (id?'单张编辑，可直接修改内容；图片为单张替换':'一行一条文字字卡；表情包可一次选择多张图片，每张独立加入「'+esc(STICKER_GROUP)+'」分组');
  const label=own?(id?'表情包图片（替换当前图片）':'表情包图片（可多选，保存后归入专属字卡库）'):
    (id?'表情包图片（替换当前图片）':'表情包图片（可多选，选择后自动归入「'+esc(STICKER_GROUP)+'」分组）');
  /* v114：专属库也做模块分类，写入 cat 字段；图片保存时强制归表情包，不受下拉影响 */
  const curCat=own?(card?ownCardCat(card):ui.ownFilter):TEXT_MODULE;
  const groupField=own?
    '<div class="field" style="margin-top:10px"><label>归属</label><div class="poke-hint">保存到「'+esc(ownName)+'」的专属字卡库，不进入公用字卡库</div></div>'+
    '<div class="field" style="margin-top:10px"><label>分类</label><select class="select" data-role="card-cat">'+
      OWN_CATS.map(g=>'<option '+(g===curCat?'selected':'')+' value="'+esc(g)+'">'+esc(g)+'</option>').join('')+
    '</select><div class="poke-hint">选择图片保存时自动归入「'+esc(STICKER_GROUP)+'」分类</div></div>'+
    '<div class="field" style="margin-top:10px"><label>专属分组</label><select class="select" data-role="card-subgroup">'+
      ownGroupsOf(own.id).map(g=>'<option '+(g.name===(card?ownCardGroup(card):(ui.ownGroup==='全部'?ownFallbackGroup(own.id):ui.ownGroup))?'selected':'')+' value="'+esc(g.name)+'">'+esc(g.name)+'</option>').join('')+
    '</select></div>':
    '<div class="field" style="margin-top:10px"><label>分组（表情包请用下方「选择图片」添加，会自动归入表情包分组）</label><select class="select" data-role="card-group">'+
      state.groups.filter(g=>g.name!==STICKER_GROUP&&!isContactGroup(g.name)).map(g=>'<option '+(g.name===cur?'selected':'')+' value="'+esc(g.name)+'">'+esc(g.name)+'</option>').join('')+
    '</select></div>';
  showModal('<div class="modal-card"><h3>'+(id?'编辑字卡':(own?'加入专属字卡':'加入字卡库'))+'</h3>'+
    '<p class="modal-hint">'+hint+'</p>'+
    '<textarea class="text-area" data-role="card-input" rows="5">'+esc(card?card.text:(text||''))+'</textarea>'+
    groupField+
    '<div class="field"><label>'+label+'</label>'+
      '<div class="gm-new"><button class="mini-btn" data-act="sticker-pick" data-edit="'+(id?'1':'0')+'">'+ic('image',14)+(id?'选择图片':'选择图片（可多选）')+'</button><button class="mini-btn ghost" data-act="sticker-clear">清除</button></div>'+
      '<div class="sticker-preview" id="sticker-preview">'+prev+'</div>'+
    '</div>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button><button class="btn primary" data-act="card-save" data-id="'+esc(id||'')+'">保存</button></div></div>');
}
function openMoveModal(ids){
  ui.moveTargets=ids.slice();
  showModal('<div class="modal-card"><h3>移动到分组</h3><div class="field"><label>目标分组</label><select class="select" data-role="move-group">'+
    state.groups.map(g=>'<option value="'+esc(g.name)+'">'+esc(g.name)+'</option>').join('')+'</select></div>'+
    '<div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button><button class="btn primary" data-act="move-save">移动</button></div></div>');
}
/* 新版字卡 JSON：按文件字段与分组结构分类导入 */
function parseImportJSON(data){
  if(!data||typeof data!=='object')return null;
  if(data.app==='duihua-cards'&&Array.isArray(data.cards)){
    return data.cards.map(c=>typeof c==='string'?{text:c,group:'默认',groupExplicit:false}:{text:c.text,group:c.group||'默认',image:c.image||null,groupExplicit:!!c.group});
  }
  const out=[];
  /* 只接受字卡、拍一拍文案与 emoji；状态/签名/自我介绍等一律不导入 */
  const ignored=new Set(['状态','个性签名','自我介绍','签名']);
  /* 序字卡导出的 JSON：groups[] 内每组 cards 是字符串数组，图片卡是 data:image/ 开头的
     内联图片。按文件自带组名逐组导入；off/disabled 的分组视为已关闭，跳过；同名分组
     由 addCards 自动合并。图片卡交给 addCards 按站内规则归入表情包。 */
  if(data.app==='xuzika-cards'&&Array.isArray(data.groups)){
    data.groups.forEach(g=>{
      if(!g||g.off===true||g.disabled===true||g.private===true)return;
      const name=String(g.name==null?'':g.name).trim().slice(0,40)||'默认';
      if(ignored.has(name))return;
      const arr=Array.isArray(g.cards)?g.cards:(Array.isArray(g.items)?g.items:[]);
      arr.forEach(v=>{
        const s=String(v==null?'':v).trim();
        if(!s)return;
        const image=/^data:image\//i.test(s)?s:null;
        out.push(image?{text:'',group:name,image:image,groupExplicit:true}:{text:s,group:name,groupExplicit:true});
      });
    });
    return out;
  }
  const push=(arr,group)=>{
    if(!Array.isArray(arr))return;
    arr.forEach(t=>{const s=String(t==null?'':t).trim();if(s)out.push({text:s,group:group,groupExplicit:true});});
  };
  /* 分组版 JSON：customReplies 是所有字卡的平铺列表，真实分组只在 customReplyGroups 里。
     先按组名建立「字卡文字 → 分组」索引，让平铺列表里的每张卡落到文件自带的分组；
     只出现在平铺列表、不属于任何有效分组的卡才进「默认」。
     已按分组识别出来的卡不再从分组里重复补一遍，避免同一批卡被识别两次。 */
  const textOf=v=>{
    if(v==null)return '';
    if(typeof v==='object')return String(v.text||'').trim();
    return String(v).trim();
  };
  const groupItems=g=>Array.isArray(g.items)?g.items:(Array.isArray(g.cards)?g.cards:[]);
  const groupByText=new Map();
  if(Array.isArray(data.customReplyGroups)){
    data.customReplyGroups.forEach(g=>{
      if(!g||!g.name||g.disabled)return;
      const name=String(g.name).trim()||'默认';
      if(ignored.has(name))return;
      groupItems(g).forEach(t=>{
        const s=textOf(t);
        if(s&&!groupByText.has(s))groupByText.set(s,name);
      });
    });
  }
  const collected=new Set();
  if(Array.isArray(data.customReplies)){
    data.customReplies.forEach(t=>{
      const s=textOf(t);
      if(s){out.push({text:s,group:groupByText.get(s)||'默认',groupExplicit:groupByText.has(s)});collected.add(s);}
    });
  }
  /* 只补充平铺列表未收录、且确实属于文件分组的卡；不再把分组内容重复识别成默认分组 */
  if(Array.isArray(data.customReplyGroups)){
    data.customReplyGroups.forEach(g=>{
      if(!g||!g.name||g.disabled)return;
      const name=String(g.name).trim()||'默认';
      if(ignored.has(name))return;
      groupItems(g).forEach(t=>{
        const s=textOf(t);
        if(s&&!collected.has(s)){out.push({text:s,group:name,groupExplicit:true});collected.add(s);}
      });
    });
  }
  push(data.customPokes,POKE_GROUP);
  push(data.customEmojis,EMOJI_GROUP);
  if(!out.length&&Array.isArray(data.cards)){
    data.cards.forEach(c=>out.push(typeof c==='string'?{text:c,group:'默认',groupExplicit:false}:{text:c.text,group:c.group||'默认',image:c.image||null,groupExplicit:!!c.group}));
  }
  if(Array.isArray(data))data.forEach(c=>out.push(typeof c==='string'?{text:c,group:'默认',groupExplicit:false}:{text:c.text,group:c.group||'默认',image:c.image||null,groupExplicit:!!c.group}));
  return out.filter(c=>!ignored.has(String(c.group||'').trim()));
}
/* v110：在专属字卡库里导入时，文件自带分组不再写进公用 state.groups，只落到当前联系人的专属归属。
   v114：图片自动归表情包分类，其余文字归当前选中的分类。
   v205：TXT/JSON 的【分组名】改为映射成该联系人的专属子分组并自动建组；
   无显式分组的卡仍沿用当前选中的子分组，保持旧行为。 */
function ownScopedCards(list){
  if(!isOwnScreen())return list;
  const c=ownConv();if(!c)return list;
  const g=contactGroupName(c);
  const groups=ownGroupsOf(c.id);
  if(!groups.length)groups.push({name:OWN_FALLBACK_GROUP,blocked:false});
  const fallback=groups[0].name;
  let current=ui.ownGroup==='全部'?fallback:ui.ownGroup;
  if(current===OWN_DEFAULT_GROUP&&ownDefaultWasRemoved(c.id))current=fallback;
  const ensureSubgroup=name=>{
    const n=String(name||'').trim().slice(0,40);
    if(!n||n==='全部')return fallback;
    /* v207：文件里显式写着【默认】也不把用户主动删掉的默认分组带回来 */
    if(n===OWN_DEFAULT_GROUP&&ownDefaultWasRemoved(c.id))return fallback;
    if(!groups.some(x=>x.name===n))groups.push({name:n,blocked:false});
    return n;
  };
  return list.map(x=>{
    const fileGroup=String((x&&x.group)||'').trim();
    const subgroup=x&&x.groupExplicit===true?ensureSubgroup(fileGroup):current;
    return {text:x.text,group:g,image:x.image||null,owner:c.id,cat:x.image?STICKER_GROUP:ui.ownFilter,subgroup:subgroup};
  });
}
function doImportCardsTXT(file){
  file.text().then(txt=>{
    const list=ownScopedCards(parseCardText(txt));
    if(!list.length){toast('没有可导入的字卡');return;}
    const r=addCards(list);
    renderCurrent();toast('TXT 导入 '+r.added+' 张'+(r.dup?' · 去重 '+r.dup+' 张':''));
  }).catch(()=>toast('读取失败'));
}
function doImportCardsJSON(file){
  file.text().then(txt=>{
    let data;
    try{data=JSON.parse(txt);}catch(e){toast('JSON 格式无效');return;}
    const list=ownScopedCards(parseImportJSON(data));
    if(!list||!list.length){toast('没有可导入的字卡');return;}
    const before=new Set(state.groups.map(g=>g.name));
    const r=addCards(list);
    const newGroups=state.groups.filter(g=>!before.has(g.name)).length;
    renderCurrent();toast('JSON 导入 '+r.added+' 张'+(r.dup?' · 去重 '+r.dup+' 张':'')+(newGroups?' · 新增 '+newGroups+' 个分组':''));
  }).catch(()=>toast('读取失败'));
}
/* v207：批量删除分组的共用落地逻辑。删分组时连同组内字卡一起删除，
   固定模块/联系人专属分组不参与；「默认」删除后写入持久化标记，刷新与重启都不再补回。 */
function deletePublicGroups(names){
  const list=Array.from(new Set(names.map(n=>String(n||'').trim())))
    .filter(n=>isPublicGroupDeletable(n)&&state.groups.some(g=>g.name===n));
  if(!list.length)return 0;
  state.groups=state.groups.filter(g=>list.indexOf(g.name)<0);
  state.cards=state.cards.filter(c=>list.indexOf(c.group)<0);
  if(list.indexOf('默认')>=0)state.defaultGroupRemoved=true;
  if(list.indexOf(ui.cardGroup)>=0)ui.cardGroup='全部';
  ui.selected.clear();
  return list.length;
}
function deleteOwnGroups(names){
  const c=ownConv();if(!c)return 0;
  const list=Array.from(new Set(names.map(n=>String(n||'').trim())))
    .filter(n=>ownGroupsOf(c.id).some(g=>g.name===n));
  if(!list.length)return 0;
  if(list.indexOf(OWN_DEFAULT_GROUP)>=0){
    state.ownDefaultRemoved=state.ownDefaultRemoved||{};
    state.ownDefaultRemoved[c.id]=true;
  }
  if(state.ownGroups&&state.ownGroups[c.id])state.ownGroups[c.id]=state.ownGroups[c.id].filter(g=>list.indexOf(g.name)<0);
  state.cards=state.cards.filter(x=>!(x.owner===c.id&&list.indexOf(ownCardGroup(x))>=0));
  if(list.indexOf(ui.ownGroup)>=0)ui.ownGroup='全部';
  if(ui.ownGroup===OWN_DEFAULT_GROUP&&ownDefaultWasRemoved(c.id))ui.ownGroup='全部';
  ui.selected.clear();
  return list.length;
}
const ACTIONS={
  'install-app':()=>{installApp();},
  'notify-test':()=>{testNotification();},
  'notify-permission':()=>{requestNotifyPermissionFlow();},
  'notify-permission-request':()=>{requestNotifyPermissionFlow();},
  'keepalive-test':()=>{runKeepAliveExample();},
  'back':()=>{
    if(ui.screen==='letters'&&ui.letterComposeOpen){guardComposeExit(()=>{ui.letterComposeOpen=false;ui.letterDraft=null;ui.letterReplyTo=null;renderLetters();});return;}
    if(ui.screen==='letters'&&ui.letterView!=='home'){letterBackOneLevel();return;}
    if(ui.screen==='owncards'){ui.ownConvId=null;ui.query='';ui.selected.clear();ui.ownFilter=TEXT_MODULE;ui.ownGroup='默认';go('chat');return;}
    go(ui.screen==='chat'?(ui.chatFrom||'conversations'):(ui.screen==='inspiration'?'cards':'conversations'));
  },
  /* v216：逐级返回——详情→来源列表；联系人线程→收信分类页；列表→首页 */
  'letter-back':()=>letterBackOneLevel(),
  'letter-sent-list':()=>{ui.letterView='sentlist';ui.letterActiveId=null;ui.letterContactId=null;ui.letterListFrom='sentlist';ui.letterQuoteExpanded=false;renderLetters();},
  'letter-inbox-list':()=>{ui.letterView='inboxlist';ui.letterActiveId=null;ui.letterContactId=null;ui.letterListFrom='inboxlist';ui.letterQuoteExpanded=false;renderLetters();},
  'letter-contact-open':t=>{
    const cid=t.dataset.id;if(!convById(cid))return;
    ui.letterContactId=cid;ui.letterView='contactthreads';ui.letterActiveId=null;
    ui.letterListFrom='contactthreads';ui.letterQuoteExpanded=false;renderLetters();
  },
  'letter-compose':()=>{
    const keep=letterBackTarget();
    ui.letterTo=(diaryConvIds()[0]||null);ui.letterDraft=loadLetterDraft(ui.letterTo);
    ui.letterComposeOpen=true;ui.letterReplyTo=null;ui.letterListFrom=keep;ui.letterQuoteExpanded=false;renderLetters();
  },
  'letter-draft-open':t=>{
    const cid=t.dataset.id;if(!convById(cid))return;
    const open=()=>{ui.letterTo=cid;ui.letterDraft=loadLetterDraft(cid);ui.letterComposeOpen=true;ui.letterReplyTo=null;ui.letterListFrom='sentlist';ui.letterQuoteExpanded=false;renderLetters();};
    if(ui.letterComposeOpen&&letterDraftHasContent())guardComposeExit(open);else open();
  },
  'letter-draft-del':t=>{
    const cid=t.dataset.id;if(!cid||!state.letterDrafts||!state.letterDrafts[cid])return;
    confirmBox('删除草稿','确定删除致「'+esc((convById(cid)||{}).name||'对方')+'」的暂存草稿吗？删除后无法恢复。',()=>{
      discardLetterDraft(cid);renderLetters();toast('草稿已删除');
    });
  },
  'letter-to':t=>{captureLetterDraft();const prev=letterDraftRecipient();if(prev&&prev!==t.dataset.id){if(letterDraftHasContent()){state.letterDrafts=state.letterDrafts||{};state.letterDrafts[prev]={blocks:clone(ui.letterDraft),ts:Date.now()};saveState();}else if(state.letterDrafts){delete state.letterDrafts[prev];saveState();}}ui.letterTo=t.dataset.id;ui.letterDraft=loadLetterDraft(ui.letterTo);renderLetterCompose();},
  'letter-cancel':()=>guardComposeExit(()=>{ui.letterComposeOpen=false;ui.letterDraft=null;ui.letterReplyTo=null;renderLetters();}),
  'letter-save':()=>saveLetter(),
  'letter-img-add':t=>letterAddImage(t.dataset.idx),
  'letter-img-del':t=>{captureLetterDraft();if(ui.letterDraft){ui.letterDraft.splice(Number(t.dataset.idx),1);if(!ui.letterDraft.length)ui.letterDraft=[{t:'text',v:''}];}saveLetterDraft();renderLetterCompose();},
  'letter-open':t=>{
    const id=t.dataset.id,thread=letterThreadById(id);if(!thread)return;
    ui.letterQuoteExpanded=false;
    ui.letterListFrom=ui.letterView==='contactthreads'?'contactthreads':(thread.origin==='system'||ui.letterView==='inboxlist'?'inboxlist':'sentlist');
    ui.letterActiveId=thread.id;ui.letterView=thread.origin==='system'?'incoming':'thread';
    thread.turns.forEach(x=>{if(x.from==='system')x.read=true;});
    recountLetterUnread();saveState();renderLetters();
  },
  'letter-incoming-reply':t=>{
    const id=t.dataset.id||ui.letterActiveId;
    const thread=letterThreadById(id);
    if(!thread||thread.archived)return;
    thread.turns.forEach(x=>{if(x.from==='system')x.read=true;});
    recountLetterUnread();
    ui.letterReplyTo=thread.id;
    ui.letterListFrom=ui.letterView==='contactthreads'?'contactthreads':(thread.origin==='system'?'inboxlist':'sentlist');
    ui.letterTo=convById(thread.toConvId)?thread.toConvId:(diaryConvIds()[0]||null);
    ui.letterDraft=loadLetterDraft(ui.letterTo);
    ui.letterComposeOpen=true;ui.letterQuoteExpanded=false;
    saveState();renderLetters();
    const ta=$('#screen-letters .letter-body textarea');safeFocus(ta);
  },
  'letter-incoming-archive':()=>{
    const t=letterThreadById(ui.letterActiveId);
    if(!t||!archiveLetterThread(t))return;
    ui.letterView=ui.letterListFrom==='contactthreads'?'contactthreads':'inboxlist';
    ui.letterActiveId=null;renderLetters();toast('已存档，这封信不再有往来');
  },
  'letter-quote-toggle':()=>{
    const sc=$('#screen-letters .letter-body');const top=sc?sc.scrollTop:0;
    ui.letterQuoteExpanded=!ui.letterQuoteExpanded;renderLetters();
    const sc2=$('#screen-letters .letter-body');if(sc2)sc2.scrollTop=top;
  },
  'letter-fold-toggle':t=>{
    const sc=$('#screen-letters .letter-body');const top=sc?sc.scrollTop:0;
    const key=String(t.dataset.id||'');
    if(!ui.letterFoldOpen)ui.letterFoldOpen=new Set();
    ui.letterFoldOpen.has(key)?ui.letterFoldOpen.delete(key):ui.letterFoldOpen.add(key);
    renderLetters();
    const sc2=$('#screen-letters .letter-body');if(sc2)sc2.scrollTop=top;
  },
  'letter-archive':()=>{
    const t=letterThreadById(ui.letterActiveId);
    if(!t||!archiveLetterThread(t))return;
    ui.letterView=ui.letterListFrom==='contactthreads'?'contactthreads':(t.origin==='system'?'inboxlist':'sentlist');
    ui.letterActiveId=null;renderLetters();toast('已存档，这封信不会再有回信');
  },
  'cal-prev-month':()=>{
    let m=ui.calMonth-1,y=ui.calYear;if(m<1){m=12;y--;}
    ui.calYear=y;ui.calMonth=m;ui.calDay=dateKey(y,m,1);renderCalendar();
  },
  'cal-next-month':()=>{
    let m=ui.calMonth+1,y=ui.calYear;if(m>12){m=1;y++;}
    ui.calYear=y;ui.calMonth=m;ui.calDay=dateKey(y,m,1);renderCalendar();
  },
  'cal-today':()=>{
    const n=new Date();ui.calYear=n.getFullYear();ui.calMonth=n.getMonth()+1;ui.calDay=todayKey();renderCalendar();
  },
  /* 点击日期只切换选中的日期并刷新下方小记，不再弹出记录心情弹窗；记录入口保留在「记录心情」按钮 */
  'cal-day':t=>{ui.calDay=t.dataset.key;ui.diaryEmoji=null;ui.diaryStatus=null;ui.diaryText='';renderCalendar();},
  'cal-write':t=>{if(t.dataset.key!==ui.calDay){ui.diaryEmoji=null;ui.diaryStatus=null;ui.diaryText='';ui.calDay=t.dataset.key;}openDiaryModal(ui.calDay);},
  'diary-emoji':t=>{captureDiaryText();ui.diaryEmoji=t.dataset.emoji;openDiaryModal(ui.calDay);},
  'diary-status':t=>{captureDiaryText();ui.diaryStatus=(ui.diaryStatus===t.dataset.status?null:t.dataset.status);openDiaryModal(ui.calDay);},
  'diary-status-add':()=>{
    const box=$('.diary-modal'),inp=box&&$('[data-role=diary-new-status]',box);
    captureDiaryText();
    const v=inp?String(inp.value||'').trim().slice(0,24):'';
    if(!v){toast('请输入状态名称');return;}
    if(!state.diaryStatuses)state.diaryStatuses=clone(DEFAULT_DIARY_STATUSES);
    if(state.diaryStatuses.indexOf(v)>=0){toast('状态已存在');return;}
    if(state.diaryStatuses.length>=60){toast('状态数量已达上限');return;}
    state.diaryStatuses.push(v);ui.diaryStatus=v;saveState();openDiaryModal(ui.calDay);toast('已添加「'+v+'」，系统下次也会使用');
  },
  'diary-save':t=>{
    const key=t.dataset.key||ui.calDay||todayKey();
    captureDiaryText();
    const text=String(ui.diaryText||'').trim();
    const day=diaryDay(key);
    if(selfDiaryCount(key)>=DIARY_SELF_LIMIT){toast('今日更换次数已用完');closeModal();renderCalendar();return;}
    if(!ui.diaryEmoji&&!ui.diaryStatus&&!text){toast('请选择心情或写点内容');return;}
    day.entries.push({
      id:uid(),who:'self',
      emoji:ui.diaryEmoji||DIARY_MOOD_EMOJIS[0],
      status:ui.diaryStatus||'心情',
      text:text,ts:Date.now()
    });
    ui.diaryEmoji=null;ui.diaryStatus=null;ui.diaryText='';
    saveState();closeModal();renderCalendar();toast('已记入日历小记');
  },
  'open-chat':t=>{
    let conv=convById(t.dataset.id);
    if(!conv)conv=(state.conversations||[]).find(c=>c.type===(t.dataset.mode==='group'?'group':'single'));
    if(!conv)return;
    ui.convId=conv.id;ui.chatFrom=ui.screen==='chat'?ui.chatFrom:ui.screen;syncConfigToConv(conv);
    saveState();go('chat');
  },
  'contacts-manage':()=>openContactsPanel(),
  'contact-new':()=>openContactEditor(null),
  'contact-edit':t=>{const conv=convById(t.dataset.id);if(conv)openContactEditor(conv);},
  'contact-avatar-pick':t=>pickFile('image/*',async f=>{
    try{
      const who=t.dataset.who,src=await readImage(f,256);
      const box=t.closest('.profile-edit'),btn=box.querySelector('.profile-avatar');
      const input=box.querySelector('[data-role="'+who+'-name"]');
      ui.contactDraft[who==='self'?'selfAvatar':'otherAvatar']=src;
      setProfileAvatarPreview(btn,src,input?input.value:'');
    }catch(e){toast('读取失败');}
  }),
  'contact-avatar-clear':t=>{
    const who=t.dataset.who,box=t.closest('.profile-edit'),btn=box.querySelector('.profile-avatar');
    const input=box.querySelector('[data-role="'+who+'-name"]');
    ui.contactDraft[who==='self'?'selfAvatar':'otherAvatar']=null;
    setProfileAvatarPreview(btn,null,input?input.value:'');
  },
  'contact-save':t=>{
    const box=t.closest('.modal-card');
    const selfNameEl=box.querySelector('[data-role=self-name]'),otherNameEl=box.querySelector('[data-role=other-name]');
    const selfName=(selfNameEl&&selfNameEl.value.trim().slice(0,24))||'我',otherName=(otherNameEl&&otherNameEl.value.trim().slice(0,24))||'对方';
    const d=ui.contactDraft;
    let conv=ui.editingContactId?convById(ui.editingContactId):null;
    if(conv){
      const oldName=conv.name;
      conv.type='single';conv.name=otherName;conv.avatar=d.otherAvatar;conv.members=[];
      /* 改名后同步专属字卡分组名 */
      if(oldName!==otherName){
        const oldG=CONTACT_GROUP_PREFIX+oldName,newG=CONTACT_GROUP_PREFIX+otherName;
        state.cards.forEach(c=>{if(c.owner===conv.id&&c.group===oldG)c.group=newG;});
        state.groups.forEach(g=>{if(g.name===oldG)g.name=newG;});
        if(ui.filter===oldG)ui.filter=newG;
      }
    }else{
      if((state.conversations||[]).filter(c=>c.type!=='group').length>=3){toast('最多添加 3 位联系人');return;}
      conv=normalizeConversation({id:uid(),type:'single',name:otherName,avatar:d.otherAvatar,color:ACCENTS[(state.conversations||[]).length%ACCENTS.length],members:[],messages:[],inspOwn:true});
      (state.conversations||(state.conversations=[])).push(conv);
    }
    /* v156：我的昵称/头像写入该联系人自己的会话，不影响其他联系人 */
    conv.selfName=selfName;conv.selfAvatar=d.selfAvatar;
    ui.convId=conv.id;syncConfigToConv(conv);
    /* v189：每位联系人各自独立计算主动寄信判定；新增联系人立即初始化自己的周期与定时器 */
    if(!ui.editingContactId)reconcileLetters();
    saveState();closeModal();renderConversations();go('chat');toast(ui.editingContactId?'资料已更新':'已添加联系人');
  },
  'contact-del':t=>{
    const id=t.dataset.id;
    if(!convById(id))return;
    if((state.conversations||[]).filter(c=>c.type!=='group').length<=1){toast('至少保留一个联系人');return;}
    confirmBox('删除联系人','该联系人的对话记录、信件与主动寄信周期、日记、草稿、专属字卡、专属灵感拾取及相关记录将全部清除，确定继续？',()=>{
      if(!purgeConversation(id))return;
      openContactsPanel();renderConversations();toast('已删除联系人');
    });
  },
  'nav':t=>go(t.dataset.screen),
  'modal-close':()=>closeModal(),
  'stats-calllog':()=>{ui.callLogPage=0;showCallLogModal();},
  'calllog-page':t=>{ui.callLogPage=Math.max(0,Number(t.dataset.val)||0);showCallLogModal();},
  'stats-wordfreq':()=>{ui.wordStatMonth='';ui.wordStatConv='';showWordStatModal();},
  'wordstat-month':t=>{ui.wordStatMonth=t.dataset.val||'';showWordStatModal();},
  'announcement-ack':()=>{gateDone.announcement=true;persistGateDone();announcementShown=true;closeModal();},
  'site-password-submit':t=>submitSitePassword(t&&t.closest?t.closest('.modal-card'):null),
  'confirm-yes':()=>{const f=ui.pendingConfirm;ui.pendingConfirm=null;closeModal();if(f)f();},
  'letter-draft-keep':()=>finishLetterDraftExit(true),
  'letter-draft-discard':()=>finishLetterDraftExit(false),
  'letter-draft-continue':()=>{ui.letterDraftExit=null;closeModal();},
  'quote-rate':t=>{state.config.quoteRate=Number(t.dataset.val)||100;saveState();renderCurrent();},
  'quote-rate-locked':()=>alertBox('引用回复功能未打开','请先打开「引用回复」开关，再调整概率。'),
  'spell-count':t=>{state.config.spellCount=['1-2','2-3','3-4'].indexOf(t.dataset.val)>=0?t.dataset.val:'2-3';saveState();renderCurrent();},
  'join-mode':t=>{state.config.joinMode=[JOIN_MODE_OFF,JOIN_MODE_1_3,JOIN_MODE_2_4].indexOf(t.dataset.val)>=0?t.dataset.val:JOIN_MODE_OFF;saveState();renderCurrent();},
  'spell-count-locked':()=>alertBox('拼字发送未打开','请先打开「拼字发送」开关，再选择拼字数量。'),
  'read-mode':t=>{state.config.readMode=t.dataset.val==='check'?'check':'text';saveState();renderCurrent();},
  'read-mode-locked':()=>alertBox('显示已读未打开','请先打开「显示已读」开关，再选择已读样式。'),
  'poke-send':t=>{
    const conv=activeConv();if(!conv)return;
    const name=conv.name||state.config.otherName||'对方';
    pushPoke('user',pokeText(t.dataset.text,name));
    triggerReply(false,conv.id); /* 用户拍一拍也视为一次发言，系统按原有延迟与字卡逻辑接话 */
    closeModal();renderChat(true);toast('已拍一拍');
  },
  'chat-menu':()=>{
    const items=[];
    items.push({icon:'users',label:'更换对方头像昵称',act:'edit-other-profile'});
    items.push(
      {icon:'edit',label:'更换我的头像昵称',act:'edit-self-profile'},
      {icon:'image',label:'设置聊天背景',act:'bg-upload'},
      {icon:'layers',label:'专属字卡',act:'owncards-open'},
      {icon:'download',label:'导出聊天记录',act:'chat-export'},
      {icon:'trash',label:'清空所有消息',act:'chat-clear',danger:true}
    );
    const conv=activeConv();
    if(conv&&conv.background)items.push({icon:'close',label:'清除聊天背景',act:'bg-clear'});
    openMenu(items);
  },
  /* v110：专属字卡入口只从当前会话的「…」进入，保存到该联系人的独立字卡库 */
  'owncards-open':()=>{
    const conv=activeConv();
    if(!conv||conv.type==='group'){toast('仅单聊联系人支持专属字卡');return;}
    ui.ownConvId=conv.id;ui.query='';ui.selected.clear();ui.ownFilter=TEXT_MODULE;ui.ownGroup='默认';
    const g=contactGroupName(conv);
    if(!state.groups.some(x=>x.name===g)){state.groups.push({name:g,blocked:false});saveState();}
    closeModal();go('owncards');
  },
  'owncard-menu':()=>openMenu([
    {icon:'plus',label:'批量添加',act:'card-batch-add'},
    {icon:'reset',label:'自动去重',act:'card-dedupe'},
    {icon:'download',label:'导出专属 TXT',act:'card-export-txt'},
    {icon:'download',label:'导出专属 JSON',act:'card-export-json'},
    {icon:'upload',label:'导入 TXT 字卡',act:'card-import-txt'},
    {icon:'upload',label:'导入 JSON 字卡',act:'card-import-json'}
  ]),
  'edit-other-profile':()=>openProfileEditor('other',activeConv()&&activeConv().id),
  'edit-self-profile':()=>openProfileEditor('self'),
  'profile-avatar-pick':t=>pickFile('image/*',async f=>{
    try{
      const who=t.dataset.who,src=await readImage(f,256);
      const box=t.closest('.profile-edit'),btn=box.querySelector('.profile-avatar');
      const input=box.querySelector('[data-role=profile-name]');
      const conv=convById(ui.profileTarget)||activeConv();
      if(who==='self'){if(conv)conv.selfAvatar=src;else state.config.selfAvatar=src;}else{
        if(conv){conv.avatar=src;syncConfigToConv(conv);}
      }
      saveState();setProfileAvatarPreview(btn,src,input?input.value:'');
    }catch(e){toast('读取失败');}
  }),
  'profile-avatar-clear':t=>{
    const who=t.dataset.who,box=t.closest('.profile-edit'),btn=box.querySelector('.profile-avatar');
    const input=box.querySelector('[data-role=profile-name]');
    const conv=convById(ui.profileTarget)||activeConv();
    if(who==='self'){if(conv)conv.selfAvatar=null;else state.config.selfAvatar=null;}else{
      if(conv){conv.avatar=null;syncConfigToConv(conv);}
    }
    saveState();setProfileAvatarPreview(btn,null,input?input.value:'');
  },
  'profile-save':t=>{
    const box=t.closest('.modal-card'),who=t.dataset.who;
    const input=box.querySelector('[data-role=profile-name]');
    const name=input?input.value.trim().slice(0,24):'';
    if(!name){toast('昵称不能为空');return;}
    const conv=convById(ui.profileTarget)||activeConv();
    if(who==='self'){if(conv)conv.selfName=name;else state.config.selfName=name;}else{
      if(conv){
        const oldName=conv.name;
        conv.name=name;syncConfigToConv(conv);
        if(oldName!==name){
          const oldG=CONTACT_GROUP_PREFIX+oldName,newG=CONTACT_GROUP_PREFIX+name;
          state.cards.forEach(c=>{if(c.owner===conv.id&&c.group===oldG)c.group=newG;});
          state.groups.forEach(g=>{if(g.name===oldG)g.name=newG;});
          if(ui.filter===oldG)ui.filter=newG;
        }
      }
    }
    saveState();closeModal();renderChat(true);renderConversations();toast('资料已更新');
  },
  'chat-clear':()=>confirmBox('清空消息','当前对话记录将被删除，确定继续？',()=>{
    const conv=activeConv();if(!conv)return;
    const ids=new Set(convMessages(conv).map(m=>m.id));
    conv.messages=[];
    if(state.quizUnread)delete state.quizUnread[conv.id];
    if(state.reactionUnread)delete state.reactionUnread[conv.id];
    Object.keys(state.pendingReactions||{}).forEach(mid=>{
      const p=state.pendingReactions[mid];
      if(ids.has(mid)||(p&&p.convId===conv.id)){clearTimeout(ui.reactionTimers[mid]);delete ui.reactionTimers[mid];delete state.pendingReactions[mid];}
    });
    ids.forEach(mid=>{clearTimeout(ui.quizTimers[mid]);delete ui.quizTimers[mid];});
    if(ui.locatedId&&ids.has(ui.locatedId)){clearTimeout(ui.locateTimer);ui.locateTimer=null;ui.locatedId=null;}
    if(ui.quoteTarget&&ui.quoteTarget.convId===conv.id)ui.quoteTarget=null;
    ui.peek.clear();saveState();renderChat();toast('已清空');
  }),
  'chat-export':()=>{
    closeModal();
    const conv=activeConv();if(!conv)return;
    const lines=convMessages(conv).map(m=>{
      let who=conv.name;
      if(m.role==='user')who=selfIdentity(conv).name;
      else if(conv.type==='group'){
        const mem=(conv.members||[]).find(x=>x.id===m.memberId)||(conv.members||[])[0];
        who=mem&&mem.name||'群员';
      }
      const body=m.audio?'[语音 '+fmtDur(m.duration)+']':m.text;
      return '['+new Date(m.ts).toLocaleString()+'] '+who+'：'+body;
    });
    download('F·Y-对话记录-'+stamp()+'.txt',lines.join('\n'),'text/plain;charset=utf-8');
  },
  'send':()=>{
    const d=$('#draft');const v=d?d.value.trim():'';
    if(!v)return;
    addUserMessage(v);playSendSound();
  },
  'speak':()=>{
    const d=$('#draft');if(d)ui.draft=d.value;
    triggerReply(false);
  },
  'voice-start':()=>startVoice(),
  'voice-cancel':()=>{
    const r=ui.recording;if(!r)return;
    r.send=false;stopVoiceRecording();
    ui.recording=null;renderChat(true);toast('已取消');
  },
  'voice-send':()=>stopVoiceRecording(true),
  'voice-play':t=>{
    const m=convMessages().find(x=>x.id===t.dataset.msgId);
    playVoice(m,t.closest('.voice-bubble'));
  },
  'msg-del':t=>{
    const id=t.dataset.msgId,conv=activeConv();
    if(conv)conv.messages=convMessages(conv).filter(m=>m.id!==id);
    if(state.pendingReactions&&state.pendingReactions[id]){delete state.pendingReactions[id];clearTimeout(ui.reactionTimers[id]);delete ui.reactionTimers[id];}
    if(state.reactionUnread)Object.keys(state.reactionUnread).forEach(cid=>{state.reactionUnread[cid]=state.reactionUnread[cid].filter(x=>x!==id);});
    /* 删除问卷消息时同步清理其答题定时器与未读标记，避免脏数据残留 */
    clearTimeout(ui.quizTimers[id]);delete ui.quizTimers[id];
    if(state.quizUnread)Object.keys(state.quizUnread).forEach(cid=>{if(state.quizUnread[cid]===id)delete state.quizUnread[cid];});
    ui.peek.delete(id);saveState();renderChat(true);
  },
  'msg-react':t=>{ui.peek.clear();openReactionPicker(t.dataset.msgId);},
  'reaction-pick':t=>{
    const id=t.dataset.id,emoji=t.dataset.emoji;
    const found=findMessageById(id),msg=found&&found.msg;
    if(!msg)return;
    const list=reactionList(msg);
    if(list.length>=MAX_REACTIONS){closeModal();toast('一条消息最多反馈 '+MAX_REACTIONS+' 个 emoji');return;}
    if(list.some(r=>r.emoji===emoji)){toast('已添加过这个 emoji');return;}
    if(!addReaction(msg,emoji,'self'))return;
    saveState();closeModal();ui.peek.clear();
    if(ui.convId===found.conv.id&&ui.screen==='chat')renderChat();
    toast('已表达');
  },
  'msg-quote':t=>{
    const id=t.dataset.msgId,conv=activeConv();if(!conv)return;
    const m=convMessages(conv).find(x=>x.id===id);if(!m)return;
    ui.quoteTarget={convId:conv.id,text:quoteTextOf(m),id:m.id};
    ui.peek.clear();renderChat(true);
    const d=$('#draft');safeFocus(d);
  },
  'quote-cancel':()=>{ui.quoteTarget=null;renderChat(true);},
  'chat-load-earlier':()=>loadEarlierMessages(),
  'quote-locate':t=>{
    const host=t.closest('.msg[data-msg]');if(!host)return;
    const conv=activeConv();if(!conv)return;
    const m=convMessages(conv).find(x=>x.id===host.dataset.msg);
    if(!m||!m.quote)return;
    const srcId=findQuoteSourceId(m,conv);
    if(!srcId){toast('原文已删除或不在当前对话');return;}
    highlightLocatedMessage(srcId);
  },
  'card-add':()=>openCardEditor(''),
  'spell-open':()=>openSpellLibrary(true),
  'spell-library-reopen':()=>openSpellLibrary(),
  'spell-search-clear':()=>{
    ui.spellQuery='';
    const card=$('.modal-card.spell-library'),inp=card&&card.querySelector('[data-role=spell-search]');
    if(inp)inp.value='';
    renderSpellLibrary();
  },
  'spell-import':()=>alertBox('导入 TXT 词库','仅支持 .txt 文件。每行一个词汇，空行自动忽略；导入时自动去重，已有词汇不会被覆盖。',()=>pickFile('.txt,text/plain',doImportSpellTXT)),
  'spell-import-txt':()=>alertBox('导入 TXT 词库','仅支持 .txt 文件。每行一个词汇，空行自动忽略；导入时自动去重，已有词汇不会被覆盖。',()=>pickFile('.txt,text/plain',doImportSpellTXT)),
  'spell-word-add':()=>{
    const card=$('.modal-card.spell-library'),inp=card&&$('[data-role=spell-new]',card);
    mergeSpellWords(parseSpellText(inp?inp.value:''),'添加');
  },
  'spell-word-edit':t=>openSpellWordEditor(Number(t.dataset.idx)),
  'spell-word-save':t=>{
    const card=$('.modal-card'),inp=card&&$('[data-role=spell-edit]',card);
    const w=inp?String(inp.value||'').trim().slice(0,50):'';
    if(!w){toast('词汇不能为空');return;}
    const idx=Number(t.dataset.idx),list=state.spellWords||[];
    if(list.some((x,i)=>x===w&&i!==idx)){toast('该词汇已存在');return;}
    if(idx>=0&&idx<list.length){list[idx]=w;saveState();openSpellLibrary();toast('已保存');}
  },
  'spell-word-del':t=>{
    const idx=Number(t.dataset.idx);
    if(idx<0||idx>=(state.spellWords||[]).length)return;
    state.spellWords=state.spellWords.filter((_,i)=>i!==idx);
    saveState();renderSpellLibrary();toast('已删除');
  },
  'inspiration-open':()=>go('inspiration'),
  'insp-filter':t=>{ui.inspFilter=t.dataset.id||'global';renderCurrent();},
  'inspiration-edit':t=>openInspirationEditor(t.dataset.id),
  'inspiration-save':t=>{
    const box=t.closest('.modal-card'),ta=box&&$('[data-role=insp-input]',box);
    const text=ta?ta.value.trim():'';
    if(!text){toast('内容不能为空');return;}
    const c=(state.inspiration||[]).find(x=>x.id===t.dataset.id);
    if(c){c.text=text;saveState();closeModal();renderCurrent();toast('已保存');}
  },
  'inspiration-del':t=>confirmBox('删除灵感','确定删除这条拾取的语句？',()=>{
    state.inspiration=(state.inspiration||[]).filter(x=>x.id!==t.dataset.id);
    saveState();renderCurrent();toast('已删除');
  }),
  'sticker-pick':t=>pickFiles('image/*',async files=>{
    try{
      /* 编辑单张字卡时只取第一张替换；新增时一次读多张并追加，可多次选择累加 */
      const list=t.dataset.edit==='1'?files.slice(0,1):files;
      const imgs=await Promise.all(list.map(f=>readImage(f,512)));
      ui.cardImages=(t.dataset.edit==='1'?[]:(ui.cardImages||[])).concat(imgs);
      const p=$('#sticker-preview');if(p)p.innerHTML=cardImagesPrevHTML();
      if(imgs.length>1)toast('已选择 '+imgs.length+' 张图片');
    }catch(e){toast('读取失败');}
  }),
  'sticker-clear':()=>{ui.cardImages=[];const p=$('#sticker-preview');if(p)p.innerHTML='';},
  'sticker-picker':()=>openStickerPicker(),
  'plus-menu':()=>togglePlusMenu(),
  'call-voice':()=>{closePlusMenu();beginCall('voice','outgoing');},
  'call-video':()=>{closePlusMenu();beginCall('video','outgoing');},
  'call-answer':()=>{if(ui.call&&ui.call.role==='incoming'){closeModal();connectCall();}},
  'call-decline':()=>{closeModal();hangupCall();},
  'call-hangup':()=>hangupCall(),
  'call-minimize':()=>{
    if(!ui.call)return;
    ui.call.mini=true;renderCall();
    if(ui.screen!=='chat')go('chat');
    else renderChat(true);
  },
  'call-restore':()=>{
    if(!ui.call)return;
    ui.call.mini=false;renderCall();
    if(ui.screen!=='chat')go('chat');
  },
  'call-switch-mini':()=>{
    if(!ui.call)return;
    ui.call.miniStyle=ui.call.miniStyle==='vertical'?'wide':'vertical';
    renderCall();
  },
  'quiz-open':()=>{closePlusMenu();ui.quizEditingId=null;openQuizEditor();},
  'chat-image':()=>{closePlusMenu();openImageSourceMenu();},
  'chat-image-album':()=>pickChatImage('image/*',false),
  'chat-image-file':()=>pickChatImage('*/*',true),
  /* v180：关闭/发送都保留草稿，下次打开仍是上一次的问题与选项 */
  'quiz-cancel':()=>{closeModal();},
  'quiz-type':t=>{if(ui.quizDraft){ui.quizDraft.type=t.dataset.val;renderQuizEditor();}},
  'quiz-opt-add':()=>{if(ui.quizDraft){ui.quizDraft.options.push('');renderQuizEditor();}},
  'quiz-opt-del':t=>{if(ui.quizDraft){ui.quizDraft.options.splice(Number(t.dataset.idx),1);renderQuizEditor();}},
  'quiz-send-now':()=>{const q=buildQuizFromDraft();if(q)sendQuiz(q);},
  'quiz-library':()=>{renderQuizLibrary();},
  'quiz-lib-back':()=>{renderQuizEditor();},
  'quiz-lib-close':()=>{closeModal();},
  'quiz-lib-save':()=>{saveDraftToLibrary();},
  'quiz-lib-use':t=>{loadQuizFromLibrary(t.dataset.id);},
  'quiz-lib-edit':t=>{loadQuizFromLibrary(t.dataset.id,true);},
  'quiz-lib-del':t=>{deleteQuizFromLibrary(t.dataset.id);},
  'quiz-locate':()=>{
    const conv=activeConv();if(!conv||!state.quizUnread)return;
    const msgId=state.quizUnread[conv.id];if(!msgId)return;
    delete state.quizUnread[conv.id];saveState();
    highlightLocatedMessage(msgId);
  },
  'reaction-locate':()=>{
    const conv=activeConv();if(!conv||!state.reactionUnread)return;
    const ids=(state.reactionUnread[conv.id]||[]).filter(id=>convMessages(conv).some(m=>m.id===id&&hasSystemReaction(m)));
    if(!ids.length)return;
    const msgId=ids[ids.length-1];
    delete state.reactionUnread[conv.id];saveState();
    highlightLocatedMessage(msgId);
  },
  'sticker-send':t=>{
    const conv=activeConv();if(!conv)return;
    const c=state.cards.find(x=>x.id===t.dataset.id&&x.image);
    if(!c)return;
    /* v112：手动发送同样遵守归属，杜绝旧缓存/伪造 id 发出他人专属表情包 */
    if(c.owner&&c.owner!==conv.id){toast('这是其他联系人的专属表情包');return;}
    const msg={id:uid(),role:'user',text:'表情包',image:c.image,ts:Date.now(),received:true,read:false,memberId:null,quote:null};
    convMessages(conv).push(msg);
    maybeSystemReaction(msg.id,conv.id);
    /* 发送后滚到底部让新表情顶上来：renderChat() 无参→scrollBottom(null) 贴底；用 true 会保持旧位置导致消息不顶上去 */
    closeModal();saveState();renderChat();playSendSound();triggerReply(false,conv.id);
  },
  /* 批量添加：移入右上角菜单保留 */
  'card-batch-add':()=>showModal('<div class="modal-card"><h3>批量添加</h3><p class="modal-hint">一行一条；'+(isOwnScreen()?'全部保存到当前联系人的专属字卡库':'用【分组名】单独占一行即可为后续字卡切换分组')+'</p><textarea class="text-area" data-role="batch-input" rows="8"></textarea><div class="modal-actions"><button class="btn ghost" data-act="modal-close">取消</button><button class="btn primary" data-act="card-batch-save">添加</button></div></div>'),
  'card-batch-save':t=>{
    const box=t.closest('.modal-card');const v=$('[data-role=batch-input]',box).value;
    const r=addCards(ownScopedCards(parseCardText(v)));closeModal();renderCurrent();toast('添加 '+r.added+' 张'+(r.dup?' · 去重 '+r.dup+' 张':''));
  },
  'card-save':t=>{
    const box=t.closest('.modal-card');
    const raw=$('[data-role=card-input]',box).value;
    const images=(ui.cardImages||[]).slice();
    const image=images[0]||null;
    /* v110：独立专属页固定归属当前联系人；兼容旧数据里仍停留在字卡库专属模块的路径 */
    const inOwn=isOwnScreen()||(ui.screen==='cards'&&isContactGroup(ui.filter));
    const oc=isOwnScreen()?ownConv():(inOwn?(state.conversations||[]).find(c=>contactGroupName(c)===ui.filter):null);
    if(inOwn&&!oc){toast('专属联系人已不存在');closeModal();return;}
    const groupSel=$('[data-role=card-group]',box);
    const group=inOwn?contactGroupName(oc):(image?STICKER_GROUP:(groupSel&&groupSel.value||'默认'));
    /* v114：专属卡分类由下拉决定，图片一律归表情包；非专属卡不写 cat */
    const catSel=$('[data-role=card-cat]',box);
    const cat=inOwn?(image?STICKER_GROUP:(catSel&&OWN_CATS.indexOf(catSel.value)>=0?catSel.value:ui.ownFilter)):null;
    const subSel=$('[data-role=card-subgroup]',box);
    /* v212：非专属场景没有 oc，不能在三元兜底分支里无条件读取 oc.id；
       否则从字卡库手动新增文字/图片时 card-save 直接抛错，表现为点击保存无效。 */
    let subgroup=OWN_DEFAULT_GROUP;
    if(inOwn){
      subgroup=(subSel&&ownGroupsOf(oc.id).some(g=>g.name===subSel.value))?subSel.value:ownFallbackGroup(oc.id);
      if(subgroup===OWN_DEFAULT_GROUP&&ownDefaultWasRemoved(oc.id))subgroup=ownFallbackGroup(oc.id);
    }
    const id=t.dataset.id;
    if(id){
      const text=raw.trim();
      if(!text&&!image){toast('内容不能为空');return;}
      const c=state.cards.find(x=>x.id===id);
      if(c){
        /* v109：归属锁定——公用卡不能被移入专属分组，专属卡不能被移出到公用分组 */
        const target=(!inOwn&&isContactGroup(group)&&!c.owner)?c.group:(inOwn&&!isContactGroup(group)?c.group:group);
        c.text=text||'表情包';c.image=image;c.group=target;if(inOwn){c.owner=oc.id;c.cat=cat;c.subgroup=subgroup;}ensureGroups([target]);
      }
      saveState();
    }else{
      const lines=raw.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
      if(images.length){
        /* 每张图片独立成一张表情包字卡，文本框内容作为它们的文字（可留空） */
        const r=addCards(images.map(img=>({text:lines[0]||'表情包',group:group,image:img,owner:inOwn?oc.id:null,cat:cat,subgroup:inOwn?subgroup:OWN_DEFAULT_GROUP})));
        toast(r.added?'已加入 '+r.added+' 张'+(r.dup?' · 去重 '+r.dup+' 张':''):'表情包已存在');
      }else{
        if(!lines.length){toast('内容不能为空');return;}
        const r=addCards(lines.map(text=>({text:text,group:group,owner:inOwn?oc.id:null,cat:cat,subgroup:inOwn?subgroup:OWN_DEFAULT_GROUP})));
        toast('添加 '+r.added+' 张'+(r.dup?' · 去重 '+r.dup+' 张':''));
      }
    }
    ui.cardImages=[];closeModal();
    if(ui.screen==='cards'){
      /* 编辑已有字卡只刷新列表，不重建整页：否则滚动容器被替换，界面会跳回原位 */
      if(id){renderCardList();}
      else{
        const scroller=$('#screen-cards .scroll-area');const pos=scroller?scroller.scrollTop:0;
        renderCards();
        const next=$('#screen-cards .scroll-area');if(next)next.scrollTop=pos;
      }
    }else if(isOwnScreen()){
      if(id){renderCardList();}
      else{
        const scroller=$('#screen-owncards .card-list');const pos=scroller?scroller.scrollTop:0;
        renderOwnCards();
        const next=$('#screen-owncards .card-list');if(next)next.scrollTop=pos;
      }
    }
  },
  'card-select':t=>{
    const id=t.dataset.id;
    if(ui.selected.has(id))ui.selected.delete(id);else ui.selected.add(id);
    renderCardList();
  },
  'card-edit':t=>{const c=state.cards.find(x=>x.id===t.dataset.id);if(c)openCardEditor(c.text,c.id);},
  'card-block':t=>{const c=state.cards.find(x=>x.id===t.dataset.id);if(c){c.blocked=!c.blocked;saveState();renderCardList();}},
  'card-del':t=>{const target=state.cards.find(c=>c.id===t.dataset.id);markDeletedBuiltinCards(target?[target]:[]);state.cards=state.cards.filter(c=>c.id!==t.dataset.id);ui.selected.delete(t.dataset.id);saveState();renderCardList();toast('已删除');},
  'card-move':t=>openMoveModal([t.dataset.id]),
  'move-save':t=>{
    if(isOwnScreen()){closeModal();toast('专属字卡无需移动');return;}
    const box=t.closest('.modal-card'),g=$('[data-role=move-group]',box).value;
    state.cards.forEach(c=>{if(ui.moveTargets.indexOf(c.id)>=0)c.group=g;});
    const n=ui.moveTargets.length;ui.moveTargets=[];ui.selected.clear();
    saveState();closeModal();renderCurrent();toast('已移动 '+n+' 张');
  },
  'card-bulk-del':()=>confirmBox('删除字卡','选中的字卡将被删除，确定继续？',()=>{const n=ui.selected.size;markDeletedBuiltinCards(state.cards.filter(c=>ui.selected.has(c.id)));state.cards=state.cards.filter(c=>!ui.selected.has(c.id));ui.selected.clear();saveState();renderCurrent();toast('已删除 '+n+' 张');}),
  'card-bulk-move':()=>{if(isOwnScreen()){toast('专属字卡无需移动');return;}if(ui.selected.size)openMoveModal(Array.from(ui.selected));},
  'card-bulk-block':()=>{
    const n=ui.selected.size;state.cards.forEach(c=>{if(ui.selected.has(c.id))c.blocked=true;});
    ui.selected.clear();saveState();renderCurrent();toast('已屏蔽 '+n+' 张');
  },
  'card-bulk-clear':()=>{ui.selected.clear();renderCardList();},
  'card-filter':t=>{ui.filter=t.dataset.name;renderCards();},
  'owncard-filter':t=>{ui.ownFilter=t.dataset.name;ui.selected.clear();renderOwnCards();},
  'owncard-group-manage':()=>{if(!ownConv()){toast('请先进入某位联系人的专属字卡');return;}ui.ownGroupSelected.clear();showModal(ownGroupManagerHTML());},
  'own-group-add':()=>{
    const c=ownConv();if(!c)return;
    const v=readInputValue('new-own-group').trim().slice(0,40);
    if(!v){toast('请输入名称');return;}
    if(v===OWN_DEFAULT_GROUP){
      if(!ownDefaultWasRemoved(c.id)){toast('分组已存在');return;}
      state.ownDefaultRemoved[c.id]=false;ownGroupsOf(c.id);  /* 用户主动重建，恢复正常补回机制 */
    }else{
      if(ownGroupsOf(c.id).some(g=>g.name===v)){toast('分组已存在');return;}
      ownGroupsOf(c.id).push({name:v,blocked:false});
    }
    ui.ownGroupSelected.clear();
    saveState();flushSave();renderCurrent();showModal(ownGroupManagerHTML());toast(v===OWN_DEFAULT_GROUP?'默认分组已恢复':'分组已创建');
  },
  'own-group-rename':t=>{
    const c=ownConv();if(!c)return;
    const old=t.dataset.name;
    if(old===OWN_DEFAULT_GROUP){toast('默认分组不可重命名');return;}
    showModal('<div class="modal-card small"><h3>重命名分组</h3>'+
      '<div class="field"><label>分组名称</label><input class="text-input" data-role="rename-own-group" value="'+esc(old)+'"></div>'+
      '<div class="modal-actions"><button class="btn ghost" data-act="owncard-group-manage">取消</button><button class="btn primary" data-act="own-group-rename-save" data-old="'+esc(old)+'">保存</button></div></div>');
  },
  'own-group-rename-save':t=>{
    const c=ownConv();if(!c)return;
    const old=t.dataset.old,v=readInputValue('rename-own-group').trim().slice(0,40);
    if(!v){toast('请输入名称');return;}
    if(v===old){showModal(ownGroupManagerHTML());return;}
    if((v===OWN_DEFAULT_GROUP&&!ownDefaultWasRemoved(c.id))||(v!==OWN_DEFAULT_GROUP&&ownGroupsOf(c.id).some(g=>g.name===v))){toast('分组已存在或为内置分组');return;}
    const g=ownGroupsOf(c.id).find(x=>x.name===old);if(!g)return;
    g.name=v;
    if(v===OWN_DEFAULT_GROUP)state.ownDefaultRemoved[c.id]=false;
    if(old===OWN_DEFAULT_GROUP&&v!==OWN_DEFAULT_GROUP)state.ownDefaultRemoved[c.id]=true;
    state.cards.forEach(x=>{if(x.owner===c.id&&ownCardGroup(x)===old)x.subgroup=v;});
    if(ui.ownGroup===old)ui.ownGroup=v;
    ui.ownGroupSelected.clear();
    saveState();renderCurrent();showModal(ownGroupManagerHTML());toast('已重命名');
  },
  'own-group-del':t=>{
    const c=ownConv();if(!c)return;
    const name=t.dataset.name;
    const extra=name===OWN_DEFAULT_GROUP?'（默认分组删除后不会再自动恢复）':'';
    confirmBox('删除分组','「'+name+'」里的专属字卡会一并删除'+extra+'，确定继续？',()=>{
      deleteOwnGroups([name]);
      ui.ownGroupSelected.clear();
      saveState();flushSave();renderCurrent();showModal(ownGroupManagerHTML());toast('已删除分组');
    });
  },
  'own-group-select-all':()=>{
    const c=ownConv();if(!c)return;
    const names=ownGroupsOf(c.id).map(g=>g.name),set=groupSelection('own');
    const all=names.length>0&&names.every(n=>set.has(n));
    set.clear();if(!all)names.forEach(n=>set.add(n));
    showModal(ownGroupManagerHTML());
  },
  'own-group-bulk-del':()=>{
    const c=ownConv();if(!c)return;
    const names=Array.from(groupSelection('own'));
    if(!names.length){toast('请先勾选分组');return;}
    const label=names.map(n=>'「'+n+'」').join('、');
    const extra=names.indexOf(OWN_DEFAULT_GROUP)>=0?'（含默认分组，删除后不会再自动恢复）':'';
    confirmBox('批量删除分组',label+extra+'及其专属字卡会一并删除，确定继续？',()=>{
      const n=deleteOwnGroups(names);
      ui.ownGroupSelected.clear();
      saveState();flushSave();renderCurrent();showModal(ownGroupManagerHTML());toast('已删除 '+n+' 个分组');
    });
  },
  'card-menu':()=>openMenu([
    {icon:'plus',label:'批量添加',act:'card-batch-add'},
    {icon:'reset',label:'自动去重',act:'card-dedupe'},
    {icon:'download',label:'导出 TXT',act:'card-export-txt'},
    {icon:'download',label:'导出 JSON',act:'card-export-json'},
    {icon:'upload',label:'导入 TXT 字卡',act:'card-import-txt'},
    {icon:'upload',label:'导入 JSON 字卡',act:'card-import-json'}
  ]),
  'card-dedupe':()=>{
    /* 按内容去重（不按分组），跨分组重复也能查出；重复时优先保留自定义分组的原卡，
       把之前误落进「默认」的重复清掉，实现归位。 */
    closeModal();
    /* v110：专属页去重只作用于当前联系人的卡，绝不触碰公用字卡库或其他联系人 */
    const own=isOwnScreen(),cid=ui.ownConvId;
    const scope=own?state.cards.filter(c=>c.owner===cid):state.cards.slice();
    const seen=new Map(),out=[];let n=0;
    scope.forEach(c=>{
      const k=cardDedupKey(c);
      if(!k){out.push(c);return;}
      const prev=seen.get(k);
      if(!prev){seen.set(k,c);out.push(c);return;}
      n++;
      if(prev.group==='默认'&&c.group!=='默认'){const idx=out.indexOf(prev);if(idx>=0)out[idx]=c;seen.set(k,c);}
    });
    if(own){
      const removed=new Set(scope.filter(c=>out.indexOf(c)<0).map(c=>c.id));
      state.cards=state.cards.filter(c=>{
        if(c.owner===cid)return !removed.has(c.id);
        return true;
      });
    }else state.cards=out;
    saveState();renderCurrent();toast(n?'已去除 '+n+' 张重复':'没有重复字卡');
  },
  'card-export-txt':()=>{
    closeModal();
    const own=isOwnScreen();
    const scope=own?state.cards.filter(c=>c.owner===ui.ownConvId):state.cards;
    const label=own?'专属字卡':'字卡库';
    const doExport=()=>download('F·Y-'+label+'-'+stamp()+'.txt',cardsTXT(scope),'text/plain;charset=utf-8');
    const stickers=scope.filter(c=>c.image).length;
    if(stickers)alertBox('TXT 不含表情包图片','TXT 只能保存文字，当前 '+stickers+' 张表情包图片不会被写入文件。需要完整备份表情包请使用「导出 JSON」或设置里的「导出全部数据」。',doExport);
    else doExport();
  },
  'card-export-json':()=>{
    closeModal();
    const own=isOwnScreen();
    const cards=own?state.cards.filter(c=>c.owner===ui.ownConvId):state.cards;
    const groups=own?state.groups.filter(g=>cards.some(c=>c.group===g.name)):state.groups;
    download('F·Y-'+(own?'专属字卡':'字卡库')+'-'+stamp()+'.json',JSON.stringify({app:'duihua-cards',v:1,groups:groups,cards:cards},null,2),'application/json;charset=utf-8');
  },
  'card-import-txt':()=>{
    closeModal();
    alertBox('导入 TXT 字卡','仅支持 .txt 文件。每行一张字卡；用【分组名】单独占一行即可为后续字卡切换分组。',()=>pickFile('.txt,text/plain',doImportCardsTXT));
  },
  'card-import-json':()=>{
    closeModal();
    alertBox('导入 JSON 字卡',(isOwnScreen()?'当前在专属字卡库，导入内容会全部归入当前联系人，不采用文件自带分组。':'')+'兼容本应用导出的字卡 JSON、序字卡（xuzika-cards）分组 JSON（groups 内的分组名与字卡/表情包全部保留），以及含 customReplies / customPokes / customEmojis 的存档：属于 customReplyGroups 的字卡按文件自带组名分组，只有不属于任何分组的卡才进默认分组，同一张卡不会重复识别；拍一拍与 emoji 分别归入对应分组；状态、签名、自我介绍及其他文案不导入。',()=>pickFile('.json,application/json',doImportCardsJSON));
  },
  'group-add':()=>{
    const v=readInputValue('new-group').trim().slice(0,40);
    if(!v){toast('请输入名称');return;}
    if(isSpecialGroup(v)){toast('该名称为系统保留分组');return;}
    if(isContactGroup(v)){toast('名称不能以「'+CONTACT_GROUP_PREFIX+'」开头');return;}
    if(state.groups.some(g=>g.name===v)){toast('分组已存在');return;}
    state.groups.push({name:v,blocked:false});
    if(v==='默认')state.defaultGroupRemoved=false;  /* 用户主动重建默认分组，恢复正常补回机制 */
    ui.groupSelected.clear();
    saveState();flushSave();renderCurrent();  /* v139：立即写盘，避免 iOS 切后台丢分组 */
    showModal(groupManagerHTML());toast('分组已创建');
  },
  'group-rename':t=>{
    const old=t.dataset.name;
    if(isSpecialGroup(old)||isContactGroup(old)){toast('该分组不可重命名');return;}
    showModal('<div class="modal-card small"><h3>重命名分组</h3>'+
      '<div class="field"><label>分组名称</label><input class="text-input" data-role="rename-group" value="'+esc(old)+'"></div>'+
      '<div class="modal-actions"><button class="btn ghost" data-act="card-group-manage">取消</button><button class="btn primary" data-act="group-rename-save" data-old="'+esc(old)+'">保存</button></div></div>');
  },
  'group-rename-save':t=>{
    const old=t.dataset.old,v=readInputValue('rename-group').trim().slice(0,40);
    if(!v){toast('请输入名称');return;}
    if(isSpecialGroup(v)){toast('该名称为系统保留分组');return;}
    if(isContactGroup(v)){toast('名称不能以「'+CONTACT_GROUP_PREFIX+'」开头');return;}
    if(v===old){showModal(groupManagerHTML());return;}
    if(state.groups.some(g=>g.name===v)){toast('分组已存在');return;}
    const g=state.groups.find(x=>x.name===old);if(g)g.name=v;
    state.cards.forEach(c=>{if(c.group===old)c.group=v;});
    if(v==='默认')state.defaultGroupRemoved=false;  /* 重命名回默认分组，恢复正常补回机制 */
    if(ui.cardGroup===old)ui.cardGroup=v;
    ui.groupSelected.clear();
    saveState();renderCurrent();showModal(groupManagerHTML());toast('已重命名');
  },
  'group-block':t=>{
    const g=state.groups.find(x=>x.name===t.dataset.name);if(g){g.blocked=!g.blocked;saveState();renderCurrent();showModal(groupManagerHTML());}
  },
  'group-del':t=>{
    const name=t.dataset.name;
    if(!isPublicGroupDeletable(name)){toast('该分组不可删除');return;}
    confirmBox('删除分组','「'+name+'」及其字卡将被删除，确定继续？',()=>{
      deletePublicGroups([name]);
      ui.groupSelected.clear();
      saveState();renderCurrent();toast('已删除分组');
    });
  },
  'group-select-all':()=>{
    const names=state.groups.filter(g=>isPublicGroupDeletable(g.name)).map(g=>g.name),set=groupSelection('public');
    const all=names.length>0&&names.every(n=>set.has(n));
    set.clear();if(!all)names.forEach(n=>set.add(n));
    showModal(groupManagerHTML());
  },
  'group-bulk-del':()=>{
    const names=Array.from(groupSelection('public'));
    if(!names.length){toast('请先勾选分组');return;}
    const label=names.map(n=>'「'+n+'」').join('、');
    confirmBox('批量删除分组',label+'及其字卡将被删除，确定继续？',()=>{
      const n=deletePublicGroups(names);
      ui.groupSelected.clear();
      saveState();renderCurrent();showModal(groupManagerHTML());toast('已删除 '+n+' 个分组');
    });
  },
  'card-group-manage':()=>{ui.groupSelected.clear();showModal(groupManagerHTML());},
  'theme-set':t=>{const v=t.dataset.val;if(androidStandalone()&&v==='auto')return;state.config.theme=v;saveState();applyAppearance();renderCurrent();},
  /* v173：整体配色即时生效。暗黑模式下变量不会写入，切回浅色后自动恢复所选配色 */
  'palette-set':t=>{const v=t.dataset.val;if(v!==DEFAULT_PALETTE&&!paletteById(v))return;state.config.palette=v;saveState();applyAppearance();renderCurrent();toast('配色已切换');},
  'delay-unit':t=>{setPath(state,t.dataset.path,t.dataset.val);saveState();renderCurrent();},
  /* v140：聊天背景按会话独立。从聊天「…」菜单进入，只作用于当前联系人/群聊 */
  'bg-upload':()=>{
    const conv=activeConv();if(!conv){toast('请先打开对话');return;}
    closeModal();
    pickFile('image/*',async f=>{
      try{
        conv.background=await readImage(f,1600);
        saveState();flushSave();renderChat();toast('聊天背景已更新');
      }catch(e){toast('读取失败');}
    });
  },
  'bg-clear':()=>{
    const conv=activeConv();if(!conv)return;
    closeModal();
    conv.background=null;saveState();flushSave();renderChat();toast('聊天背景已清除');
  },
  'bubble-css-apply':()=>{
    const ta=$('#bubble-css-input');const raw=String(ta?ta.value:(ui.cssDraft||''));
    /* 代码原样保存、原样留在输入框；编译只发生在注入样式表时，且不回写输入框 */
    ui.cssDraft=raw;state.config.bubbleCSS=raw;saveState();applyAppearance();
    renderBubblePreview();
    toast('气泡样式已应用');
  },
  'bubble-css-clear':()=>{
    ui.cssDraft='';state.config.bubbleCSS='';saveState();applyAppearance();
    const ta=$('#bubble-css-input');if(ta)ta.value='';
    renderBubblePreview();toast('气泡样式已恢复默认');
  },
  'export-all':()=>download('F·Y-全量备份-'+stamp()+'.json',JSON.stringify({app:'duihua',v:1,exportedAt:new Date().toISOString(),state:persistableState()},null,2),'application/json;charset=utf-8'),
  'export-chat':()=>download('F·Y-聊天记录-'+stamp()+'.json',JSON.stringify(buildChatBackup(),null,2),'application/json;charset=utf-8'),
  'import-all':()=>pickFile('.json,application/json',f=>f.text().then(txt=>{
    const data=parseBackupText(txt,'duihua');
    if(!data||!Array.isArray(data.state.cards)||!data.state.config){toast('不是本站导出的备份文件');return;}
    confirmBox('导入全部数据','当前所有数据将被备份内容覆盖，确定继续？',()=>{
      clearRuntimeTimers();state=normalize(data.state);ui.convId=state.conversations[0]&&state.conversations[0].id;ui.draft='';ui.draftConv=null;ui.draftComposing=false;ui.peek.clear();ui.selected.clear();ui.cssDraft=null;flushSave();applyAppearance();reconcileBackground();refreshIncomingCall();syncSWConfig();go('conversations');toast('导入完成');
    });
  }).catch(()=>toast('读取失败'))),
  'import-chat':()=>pickFile('.json,application/json',f=>f.text().then(txt=>{
    const data=parseBackupText(txt,'duihua-chat');
    if(!data||!Array.isArray(data.state.conversations)){toast('不是本站导出的聊天记录文件');return;}
    confirmBox('导入聊天记录','当前全部对话将被备份中的聊天记录替换，字卡与设置保持不变，确定继续？',()=>{
      clearRuntimeTimers();
      const cfg=data.state.config&&typeof data.state.config==='object'?data.state.config:{};
      ['selfName','otherName','selfAvatar','otherAvatar'].forEach(k=>{if(typeof cfg[k]==='string')state.config[k]=cfg[k];});
      if(Array.isArray(cfg.members))state.config.members=normalizeMembers(cfg.members);
      state.conversations=normalize({conversations:data.state.conversations,config:state.config}).conversations;
      if(!state.conversations.some(c=>c.id===ui.convId))ui.convId=state.conversations[0]&&state.conversations[0].id;
      const msgIds=new Set(),convIds=new Set(state.conversations.map(c=>c.id));
      state.conversations.forEach(c=>c.messages.forEach(m=>msgIds.add(m.id)));
      if(state.quizUnread)Object.keys(state.quizUnread).forEach(cid=>{if(!convIds.has(cid)||!msgIds.has(state.quizUnread[cid]))delete state.quizUnread[cid];});
      if(state.reactionUnread)Object.keys(state.reactionUnread).forEach(cid=>{state.reactionUnread[cid]=(state.reactionUnread[cid]||[]).filter(id=>msgIds.has(id));});
      if(state.pendingReactions)Object.keys(state.pendingReactions).forEach(mid=>{const p=state.pendingReactions[mid];if(!msgIds.has(mid)||!p||!convIds.has(p.convId))delete state.pendingReactions[mid];});
      ui.peek.clear();ui.selected.clear();ui.quoteTarget=null;ui.draft='';ui.draftConv=null;ui.draftComposing=false;
      flushSave();reconcileBackground();refreshIncomingCall();go('conversations');toast('聊天记录导入完成');
    });
  }).catch(()=>toast('读取失败'))),
  'reset-all':()=>confirmBox('重置所有数据','字卡、消息与全部设置将恢复初始状态，确定继续？',()=>{
    clearRuntimeTimers();state=makeDefaults();if(androidStandalone())state.config.theme=systemPrefersDark()?'dark':'light';ui.convId=state.conversations[0]&&state.conversations[0].id;ui.draft='';ui.draftConv=null;ui.draftComposing=false;ui.peek.clear();ui.selected.clear();ui.filter=TEXT_MODULE;ui.cardGroup='全部';ui.query='';ui.cssDraft=null;
    flushSave();applyAppearance();reconcileBackground();refreshIncomingCall();syncSWConfig();go('conversations');toast('已重置');
  })
};

/* ------------------------------------------------------------------ events */
function onConfigChange(path,val){
  const c=state.config;
  if(path==='config.theme'||path==='config.background')applyAppearance();
  if(path==='config.proactiveMin'){
    state.config.lastProactiveAt=Date.now();
    scheduleProactive();
    if(state.config.keepAlive&&state.config.notify&&val>0)syncPeriodic();else unregisterPeriodic();
    syncSWConfig();
  }
  if(path==='config.notify'){
    syncSWConfig();
    if(val){
      requestNotifyPermissionFlow().then(ok=>{
        if(ok){registerSW();if(state.config.keepAlive)syncPeriodic();}
        if(ui.screen==='settings')renderCurrent();
      });
    }else unregisterPeriodic();
  }
  if(path==='config.keepAlive'){
    /* 手动开启：立刻启动常驻前端调度；手动关闭：停止心跳、释放 Wake Lock、注销后台周期 */
    if(val)startKeepAlive();else stopKeepAlive();
    syncSWConfig();
    if(val)syncPeriodic();else unregisterPeriodic();
  }
  if(path==='config.notify'||path==='config.keepAlive')renderCurrent();
  if(path==='config.autoHangup'){
    if(val&&ui.call&&ui.call.status==='connected')scheduleCallAutoHangup();
    else clearCallAutoHangup();
  }
  if(path==='config.otherName'){
    const conv=activeConv();
    if(conv){
      const oldName=conv.name;
      conv.name=val||conv.name;syncConfigToConv(conv);
      /* v109：同步该联系人的专属字卡分组名 */
      if(oldName!==conv.name){
        const oldG=CONTACT_GROUP_PREFIX+oldName,newG=CONTACT_GROUP_PREFIX+conv.name;
        state.cards.forEach(c=>{if(c.owner===conv.id&&c.group===oldG)c.group=newG;});
        const gi=(state.groups||[]).findIndex(g=>g.name===oldG);if(gi>=0)state.groups[gi].name=newG;
        if(ui.filter===oldG)ui.filter=newG;
      }
    }
  }
  if(['config.showName','config.showAvatar','config.showTimestamp','config.showRead','config.readMode','config.typingText','config.selfName','config.otherName'].indexOf(path)>=0&&ui.screen==='chat')renderChat(true);
  if(['config.theme','config.showRead','config.readMode','config.selfName','config.otherName','config.ignoreEnabled','config.quoteReply','config.spellEnabled'].indexOf(path)>=0)renderCurrent();
}
/* 删除联系人时统一清理：消息、专属字卡/子分组、日记与信件归属、未读与待反馈、通话/录音/定时器 */
function purgeConversation(id){
  const conv=convById(id);if(!conv)return false;
  const singles=(state.conversations||[]).filter(c=>c.type!=='group');
  if(conv.type!=='group'&&singles.length<=1){toast('至少保留一个联系人');return false;}
  const fallback=(singles.find(c=>c.id!==id)||{}).id||null;
  const name=conv.name||'';
  const msgs=convMessages(conv).slice();
  const msgIds=new Set(msgs.map(m=>m.id));
  const cardIds=new Set(state.cards.filter(c=>c.owner===id).map(c=>c.id));
  const oldGroup=contactGroupName(conv);
  state.conversations=(state.conversations||[]).filter(c=>c.id!==id);
  state.cards=state.cards.filter(c=>c.owner!==id);
  const validContactGroups=new Set(state.cards.filter(c=>c.owner).map(c=>c.group));
  state.groups=(state.groups||[]).filter(g=>g.name!==oldGroup&&(!isContactGroup(g.name)||validContactGroups.has(g.name)));
  if(state.ownGroups)delete state.ownGroups[id];
  if(state.ownDefaultRemoved)delete state.ownDefaultRemoved[id];
  /* v123：删除联系人时同步移除其专属灵感拾取，公共灵感与其他联系人的分类不受影响 */
  state.inspiration=(state.inspiration||[]).filter(c=>c.owner!==id);
  if(ui.inspFilter===id)ui.inspFilter='global';
  if(ui.wordStatConv===id)ui.wordStatConv='';  /* v208：统计对象被删除时回退到全部联系人 */
  if(state.quizUnread)delete state.quizUnread[id];
  if(state.reactionUnread)delete state.reactionUnread[id];
  Object.keys(state.pendingReactions||{}).forEach(mid=>{
    const p=state.pendingReactions[mid];
    if(msgIds.has(mid)||!p||p.convId===id){clearTimeout(ui.reactionTimers[mid]);delete ui.reactionTimers[mid];delete state.pendingReactions[mid];}
  });
  msgIds.forEach(mid=>{clearTimeout(ui.quizTimers[mid]);delete ui.quizTimers[mid];});
  /* v189：删除联系人后该联系人的任何数据都要清除，不再转移到其他联系人。
     日记按 convId 过滤，信件整条线程删除；主动寄信周期/草稿/定时器同样移除。 */
  Object.keys(state.diary||{}).forEach(k=>{
    const day=state.diary[k];
    if(day&&Array.isArray(day.entries))day.entries=day.entries.filter(e=>e&&e.convId!==id);
  });
  const goneLetterIds=new Set((state.letters||[]).filter(l=>l.toConvId===id).map(l=>l.id));
  state.letters=(state.letters||[]).filter(l=>l.toConvId!==id);
  goneLetterIds.forEach(lid=>{clearTimeout(ui.letterTimers[lid]);delete ui.letterTimers[lid];});
  if(goneLetterIds.has(ui.letterActiveId)){ui.letterActiveId=null;ui.letterView='home';}
  if(goneLetterIds.has(ui.letterReplyTo))ui.letterReplyTo=null;
  clearProactiveTimer(id);
  if(state.letterProactive)delete state.letterProactive[id];
  if(state.letterDrafts)delete state.letterDrafts[id];
  recountLetterUnread();
  cardIds.forEach(cid=>ui.selected.delete(cid));
  msgIds.forEach(mid=>ui.peek.delete(mid));
  /* v163：删除联系人时同步清理其通话记录 */
  state.callLogs=(state.callLogs||[]).filter(r=>r.convId!==id);
  if(ui.locatedId&&msgIds.has(ui.locatedId)){clearTimeout(ui.locateTimer);ui.locateTimer=null;ui.locatedId=null;}
  if(ui.quoteTarget&&ui.quoteTarget.convId===id)ui.quoteTarget=null;
  if(ui.replyTimers[id]){
    const m=ui.replyTimers[id];
    if(m&&typeof m==='object')Object.keys(m).forEach(k=>clearTimeout(m[k]));else clearTimeout(m);
    delete ui.replyTimers[id];
  }
  if(ui.replyBatch[id]){(ui.replyBatch[id]||[]).forEach(k=>clearTimeout(k));delete ui.replyBatch[id];}
  if(ui.replyCheckTimers&&ui.replyCheckTimers[id]){clearTimeout(ui.replyCheckTimers[id]);delete ui.replyCheckTimers[id];}
  if(state.replyChecks)delete state.replyChecks[id];
  if(state.pendingReplies&&state.pendingReplies[id])delete state.pendingReplies[id];
  if(ui.userMsgTick)delete ui.userMsgTick[id];
  if(ui.typingConv===id){ui.typing=false;ui.typingConv=null;}
  if(ui.draftConv===id){ui.draft='';ui.draftConv=null;ui.draftComposing=false;}
  if(ui.ownConvId===id)ui.ownConvId=null;
  if(ui.filter===oldGroup)ui.filter=TEXT_MODULE;
  if(ui.letterTo===id)ui.letterTo=fallback;
  if(ui.editingContactId===id)ui.editingContactId=null;
  if(ui.profileTarget===id)ui.profileTarget=null;
  if(ui.recording&&ui.recording.convId===id){ui.recording.send=false;stopVoiceRecording(false);ui.recording=null;}
  let endedCall=false;
  if(ui.call&&ui.call.convId===id){stopCallRuntime();ui.call=null;renderCall();endedCall=true;}
  if(ui.convId===id){ui.convId=fallback;ui.draft='';ui.draftConv=null;ui.draftComposing=false;}
  syncConfigToConv(activeConv());
  saveState();updateConvTabBadge();updateLetterBadge();
  if(endedCall)refreshIncomingCall();
  return true;
}
function deleteConversation(id){
  const conv=convById(id);if(!conv)return;
  confirmBox('删除对话','「'+String(conv.name||'对话')+'」的全部消息与资料将被删除，确定继续？',()=>{
    if(!purgeConversation(id))return;
    renderConversations();toast('对话已删除');
  });
}
function onClick(e){
  if(Date.now()-ui.longPressAt<450){e.preventDefault();return;}
  if(e.target.closest('[data-act="poke-avatar"]')){
    const now=Date.now();
    if(now-(ui.lastPokeTap||0)<420){ui.lastPokeTap=0;openPokeModal();}
    else ui.lastPokeTap=now;
    e.preventDefault();return;
  }
  const a=e.target.closest('[data-act]');
  if(a){
    const fn=ACTIONS[a.dataset.act];
    if(fn){e.preventDefault();fn(a,e);return;}
  }
  if(ui.peek.size){
    ui.peek.clear();
    renderChat(true);
  }
}
function onChange(e){
  const t=e.target;
  if(t.dataset&&t.dataset.role==='group-check'){
    const set=groupSelection('public');
    if(t.checked)set.add(t.dataset.name);else set.delete(t.dataset.name);
    const row=t.closest&&t.closest('.group-manage-row');if(row)row.classList.toggle('selected',t.checked);
    syncGroupBatchBar('public');return;
  }
  if(t.dataset&&t.dataset.role==='own-group-check'){
    const set=groupSelection('own');
    if(t.checked)set.add(t.dataset.name);else set.delete(t.dataset.name);
    const row=t.closest&&t.closest('.group-manage-row');if(row)row.classList.toggle('selected',t.checked);
    syncGroupBatchBar('own');return;
  }
  if(t.matches('[data-bind]')){
    let v=t.value;
    if(t.type==='checkbox')v=t.checked;
    else if(t.type==='range'||t.type==='number')v=Number(v);
    if(t.dataset.bind==='config.quoteReply'&&v&&[20,40,60,80,100].indexOf(Number(state.config.quoteRate))<0)state.config.quoteRate=20;
    if(t.dataset.bind==='config.proactiveMin'){v=Math.max(0,Number(v)||0);t.value=v;}
    setPath(state,t.dataset.bind,v);saveState();onConfigChange(t.dataset.bind,v);
    return;
  }
  if(t.dataset.role==='card-group-sel'){ui.cardGroup=t.value;renderCardList();return;}
  if(t.dataset.role==='own-group-sel'){ui.ownGroup=t.value;ui.selected.clear();renderCardList();return;}
  if(t.dataset.role==='wordstat-conv'){ui.wordStatConv=t.value||'';ui.wordStatMonth='';showWordStatModal();return;}
}
function onInput(e){
  const t=e.target;
  cacheInputValue(t);
  if(t.matches('[data-bind][type=range]')){
    const b=$('[data-val-for="'+t.dataset.bind+'"]');if(b)b.textContent=t.value+(t.dataset.unit||'');
  }
  if(t.dataset.role==='card-search'){ui.query=t.value;renderCardList();}
  if(t.dataset.role==='spell-search'){ui.spellQuery=t.value;renderSpellLibrary();}
  if(t.dataset.role==='bubble-css'){ui.cssDraft=t.value;renderBubblePreview();}
  if(t.dataset.role==='quiz-title'&&ui.quizDraft)ui.quizDraft.title=t.value;
  if(t.dataset.role==='quiz-opt'&&ui.quizDraft)ui.quizDraft.options[Number(t.dataset.idx)]=t.value;
  if(t.dataset.role==='letter-text'&&ui.letterDraft){const i=Number(t.dataset.idx);if(ui.letterDraft[i]&&ui.letterDraft[i].t==='text')ui.letterDraft[i].v=t.value;saveLetterDraft();}
  if(t.id==='draft'){ui.draft=t.value;ui.draftConv=ui.convId;if(!ui.draftComposing)autoGrow(t);}
}
function bindLongPress(){
  let timer=null,row=null,sx=0,sy=0;
  const clear=()=>{clearTimeout(timer);timer=null;if(row)row.classList.remove('pressing');row=null;};
  const start=(t,el)=>{
    row=el;sx=t.clientX;sy=t.clientY;
    el.classList.add('pressing');
    timer=setTimeout(()=>{
      const id=el.dataset.id;clear();ui.longPressAt=Date.now();deleteConversation(id);
    },650);
  };
  const move=t=>{
    if(!timer)return;
    if(Math.abs(t.clientX-sx)>10||Math.abs(t.clientY-sy)>10)clear();
  };
  const bubbleRow=el=>{
    if(!el||!el.closest)return null;
    if(el.closest('.msg-float'))return null;
    const wrap=el.closest('.bubble-wrap');
    if(!wrap)return null;
    const body=el.closest('.bubble,.photo-bubble,.sticker-bubble,.voice-bubble,.quiz-card,.poke-body');
    if(!body||body.closest('.bubble-wrap')!==wrap)return null;
    return wrap.closest('.msg[data-msg]');
  };
  document.addEventListener('touchstart',e=>{
    const el=e.target.closest&&e.target.closest('.contact-row[data-id]');
    if(el&&e.touches[0]){start(e.touches[0],el);return;}
    const msgEl=bubbleRow(e.target);
    if(msgEl&&e.touches[0]){
      sx=e.touches[0].clientX;sy=e.touches[0].clientY;row=null;
      timer=setTimeout(()=>{
        clear();ui.longPressAt=Date.now();ui.peek.clear();ui.peek.add(msgEl.dataset.msg);
        renderChat(true);
      },450);
    }
  },{passive:true});
  document.addEventListener('touchmove',e=>{if(e.touches[0])move(e.touches[0]);},{passive:true});
  document.addEventListener('touchend',clear);
  document.addEventListener('touchcancel',clear);
  document.addEventListener('mousedown',e=>{
    const el=e.target.closest&&e.target.closest('.contact-row[data-id]');
    if(el&&e.button===0){start(e,el);return;}
    const msgEl=bubbleRow(e.target);
    if(msgEl&&e.button===0){
      sx=e.clientX;sy=e.clientY;row=null;
      timer=setTimeout(()=>{
        clear();ui.longPressAt=Date.now();ui.peek.clear();ui.peek.add(msgEl.dataset.msg);
        renderChat(true);
      },450);
    }
  });
  document.addEventListener('mousemove',e=>{if(timer)move(e);});
  document.addEventListener('mouseup',clear);
}
/* 两种通话缩略窗都可拖动，但始终限制在手机容器内 */
function bindCallMiniDrag(){
  const grab=t=>t.target.closest&&t.target.closest('.call-mini');
  const start=(t)=>{
    const el=grab(t);if(!el||!ui.call||!ui.call.mini)return;
    const p=t.touches?t.touches[0]:t;
    const rect=el.getBoundingClientRect();
    const box=(el.closest('#call-root')||el.parentNode).getBoundingClientRect();
    ui.callMiniDrag={id:el,box:box,dx:p.clientX-rect.left,dy:p.clientY-rect.top,moved:false};
  };
  const move=(t)=>{
    const d=ui.callMiniDrag;if(!d||!ui.call||!ui.call.mini)return;
    const p=t.touches?t.touches[0]:t;
    const w=d.id.offsetWidth||80,h=d.id.offsetHeight||56;
    const x=Math.max(0,Math.min(d.box.width-w,p.clientX-d.box.left-d.dx));
    const y=Math.max(0,Math.min(d.box.height-h,p.clientY-d.box.top-d.dy));
    d.moved=true;
    d.id.style.left=x+'px';d.id.style.top=y+'px';
    ui.call.miniX=x;ui.call.miniY=y;
  };
  const end=()=>{
    const d=ui.callMiniDrag;if(!d)return;
    if(d.moved)ui.longPressAt=Date.now();
    ui.callMiniDrag=null;
  };
  document.addEventListener('touchstart',t=>{if(grab(t))start(t);},{passive:true});
  document.addEventListener('touchmove',t=>{if(ui.callMiniDrag&&t.touches[0])move(t);},{passive:true});
  document.addEventListener('touchend',end);
  document.addEventListener('touchcancel',end);
  document.addEventListener('mousedown',t=>{if(t.button===0)start(t);});
  document.addEventListener('mousemove',t=>{if(ui.callMiniDrag)move(t);});
  document.addEventListener('mouseup',end);
}
function bindEvents(){
  bindLongPress();
  bindCallMiniDrag();
  /* 全站关闭系统原生复制/长按菜单：输入框与文本域除外（保留编辑、光标定位与粘贴） */
  const isEditable=t=>!!(t&&t.closest&&t.closest('input,textarea'));
  document.addEventListener('contextmenu',e=>{if(!isEditable(e.target))e.preventDefault();});
  document.addEventListener('selectstart',e=>{if(!isEditable(e.target))e.preventDefault();});
  document.addEventListener('copy',e=>{if(!isEditable(e.target))e.preventDefault();});
  document.addEventListener('cut',e=>{if(!isEditable(e.target))e.preventDefault();});
  document.addEventListener('click',onClick);
  /* 聊天滚动时节流记录滚动位置，用于主题重建后原位恢复（scroll 不在 document 上冒泡，用捕获阶段） */
  document.addEventListener('scroll',e=>{
    const t=e&&e.target;
    if(!t||!t.id||t.id!=='chat-scroll')return;
    clearTimeout(navScrollTimer);
    navScrollTimer=setTimeout(()=>saveNav({scroll:t.scrollTop}),120);
    /* v194：上滑触顶自动加载更早消息；loadEarlierMessages 内部用 ui.chatLoadingMore 防重复 */
    if(ui.screen==='chat'&&t.scrollTop<=8)loadEarlierMessages();
  },true);
  document.addEventListener('change',onChange);
  document.addEventListener('input',onInput);
  /* v189：门禁期间的 Tab 焦点陷阱，必须在其他 keydown 处理之前拦截（捕获阶段） */
  document.addEventListener('keydown',gateFocusTrap,true);
  document.addEventListener('keydown',e=>{
    /* 中文输入法组合期间 Enter 用于选词，绝不能当作发送；draftComposing 由 compositionstart/end 维护 */
    if(e.target&&e.target.id==='draft'&&e.key==='Enter'&&!e.shiftKey&&!ui.draftComposing&&!e.isComposing&&e.keyCode!==229){
      e.preventDefault();
      const v=e.target.value.trim();
      if(v){addUserMessage(v);playSendSound();}
    }
  });
  /* 输入法组合状态：组合期间跳过 autoGrow 的强制布局、跳过 Enter 发送，
     组合结束时再同步草稿与高度，避免候选词上屏被打断。捕获阶段确保先于业务监听。 */
  document.addEventListener('compositionstart',e=>{
    if(e.target&&e.target.id==='draft')ui.draftComposing=true;
  },true);
  document.addEventListener('compositionend',e=>{
    cacheInputValue(e.target);
    if(!e.target||e.target.id!=='draft')return;
    ui.draftComposing=false;ui.draft=e.target.value;ui.draftConv=ui.convId;autoGrow(e.target);
  },true);
  /* iOS 触摸按钮时 focusout 先于 click，且输入法组合未上屏的文本会被清空。
     在 pointerdown 捕获阶段先把当前聚焦输入框的值缓存下来，供按钮读取时兜底。 */
  document.addEventListener('pointerdown',e=>{
    const t=e.target;
    if(t&&t.dataset&&t.dataset.act)cacheInputValue(document.activeElement);
  },true);
  /* 输入框失焦且焦点未转移到另一个输入控件时，补做被推迟的整页重渲染 */
  document.addEventListener('focusout',()=>{
    if(!deferredRerenderScreen)return;
    setTimeout(()=>{
      const a=document.activeElement;
      if(a&&a.matches&&a.matches('input,textarea,select'))return;
      flushDeferredRerender();
    },0);
  },true);
  window.addEventListener('hashchange',()=>{
    const h=location.hash.slice(1);
    const target=SCREENS.indexOf(h)>=0?h:'conversations';
    /* v160：从写信界面离开（切 tab / 浏览器后退前进）时，若有未寄出内容则先询问暂存。
       把地址栏先还原到 letters 并停在写信页，用户选择暂存/丢弃后再真正跳转。 */
    if(ui.screen==='letters'&&ui.letterComposeOpen&&target!=='letters'){
      history.replaceState(null,'','#letters');
      guardComposeExit(()=>{ui.letterComposeOpen=false;ui.letterDraft=null;ui.letterReplyTo=null;go(target);});
      return;
    }
    renderScreen(target);
  });
  /* 屏幕旋转或窗口尺寸变化后，把通话缩略窗重新限制回手机容器内 */
  window.addEventListener('resize',()=>{syncLayoutMetrics();if(ui.call&&ui.call.mini)renderCall();});
  window.addEventListener('orientationchange',()=>{syncLayoutMetrics();if(ui.call&&ui.call.mini)renderCall();});
  window.addEventListener('beforeunload',()=>{saveLetterDraft();flushSave();});
  const syncSystemTheme=()=>{if(state.config.theme==='auto')applyAppearance();ensureTabbar();setTimeout(ensureTabbar,0);};
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){saveLetterDraft();flushSave();syncSWConfig();return;}
    /* 回到前台：Wake Lock 在页面隐藏时会被系统自动释放，需重新申请；心跳在后台仍持续运行 */
    if(state.config.keepAlive)requestWakeLock();
    syncSWConfig();syncSystemTheme();syncLayoutMetrics();reconcileBackground();reconcileAutoHangup();renderCurrent();
    maybeReloadForSystemTheme(); /* v226：iOS 主屏 App 后台切了系统深浅色，回前台时重载跟随 */
  });
  window.addEventListener('pageshow',()=>{syncSystemTheme();syncLayoutMetrics();});
  if('serviceWorker' in navigator){
    navigator.serviceWorker.addEventListener('message',e=>{
      if(e.data&&e.data.type==='proactive-tick')reconcileBackground();
    });
  }
  const mq=window.matchMedia('(prefers-color-scheme: dark)');
  /* 系统深浅切换时先打标记再同步主题：WebAPK 可能紧接着重建 Activity，
     标记用于在重建后的新页面里跳过开屏并恢复现场。 */
  const onSystemThemeChange=()=>{markThemeSwitch();syncSystemTheme();maybeReloadForSystemTheme();};
  if(mq.addEventListener)mq.addEventListener('change',onSystemThemeChange);
  else if(mq.addListener)mq.addListener(onSystemThemeChange);
}
function startSplash(onDone){
  const cb=typeof onDone==='function'?onDone:null;
  const sp=$('#splash');
  if(!sp){if(cb)cb();return;}
  let done=false;
  /* 开场动画淡出移除后重算页面外观；系统状态栏始终交给系统原生，不在这里改动 */
  const end=()=>{if(done)return;done=true;sp.classList.add('hide');setTimeout(()=>{sp.remove();applyAppearance();if(cb)cb();},760);};
  sp.addEventListener('click',end);
  setTimeout(end,2500);
}

/* -------------------------------------------------------------------- init */
async function init(){
  buildScreens();
  bindEvents();
  /* 判定 Android 主题切换引起的重建：优先用 theme change 事件打的短时标记，
     并以快照 sysDark 差异作为兜底（事件未触发时仍可识别）。 */
  const nav=readNav();
  const themeFlag=consumeThemeSwitch();
  const rebuild=!!(themeFlag||document.documentElement.classList.contains('restore-mode')||
    (nav&&typeof nav.sysDark==='boolean'&&nav.sysDark!==systemPrefersDark()));
  state=await loadState();
  stateLoaded=true;
  try{bootSysDark=systemPrefersDark();}catch(e){} /* v226：重载后的新页面重建系统偏好快照，避免循环重载 */
  await loadGateDone();
  /* v108：首次安装（无存档，makeDefaults 未经 normalize）在安卓独立应用里同样要锁定手动主题 */
  if(state.config.theme==='auto'&&androidStandalone()){state.config.theme=systemPrefersDark()?'dark':'light';flushSave();}
  const restoredConv=rebuild&&convById(nav.convId)?nav.convId:null;
  ui.convId=restoredConv||(state.conversations[0]&&state.conversations[0].id);
  /* v194：重建时恢复该会话的分页展开条数，使上面记录的 scrollTop 落在同一批消息上 */
  if(restoredConv&&typeof nav.chatVisible==='number'&&nav.chatVisible>CHAT_PAGE_SIZE){
    ui.chatVisible[restoredConv]=nav.chatVisible;
  }
  const nd=new Date();ui.calYear=nd.getFullYear();ui.calMonth=nd.getMonth()+1;ui.calDay=todayKey();
  setStatusBarBySystem(); /* v225：启动时按系统深浅色设定状态栏，与网站主题无关；仅限此处调用一次 */
  applyAppearance();
  registerSW();
  const h=location.hash.slice(1);
  let screen=SCREENS.indexOf(h)>=0?h:'conversations';
  if(rebuild&&SCREENS.indexOf(nav.screen)>=0)screen=nav.screen;
  /* v110：独立专属页必须带有效联系人归属，否则回到聊天页 */
  if(screen==='owncards'){
    const c=convById(ui.convId);
    if(!c||c.type==='group')screen='chat';
    else ui.ownConvId=c.id;
  }
  if(h!==screen)location.hash=screen;
  renderScreen(screen);
  const restoreScroll=rebuild&&screen==='chat'&&typeof nav.scroll==='number'?nav.scroll:null;
  if(restoreScroll!=null){
    const sc=$('#chat-scroll');
    if(sc){sc.scrollTop=restoreScroll;requestAnimationFrame(()=>{if($('#chat-scroll')===sc)sc.scrollTop=restoreScroll;});}
  }
  reconcileBackground();
  syncSWConfig();
  renderCall();
  scheduleIncomingCall();
  /* v187：密码弹窗等开屏动画结束后再出现；公告仍要等密码通过，由 submitSitePassword 触发 */
  const afterSplash=()=>{showPasswordGate();showAnnouncement();};
  /* 主题切换重建时跳过开屏动画，避免"重新启动"的观感；正常冷启动仍播开场 */
  if(rebuild){
    const sp=$('#splash');if(sp)sp.remove();
    document.documentElement.classList.remove('restore-mode');
    applyAppearance();
    afterSplash();
  }else startSplash(afterSplash);
  /* v107/v206：主题切换重建后布局在下一帧才稳定，补几次自愈确保底栏节点、显隐与安全区正确 */
  syncLayoutMetrics();
  if(window.requestAnimationFrame)requestAnimationFrame(syncLayoutMetrics);
  setTimeout(syncLayoutMetrics,300);
  /* 刷新快照为当前状态与系统主题，保证下次冷启动不会误判为主题重建。
     聊天页重建恢复时必须显式写回原滚动位置，否则会被 renderScreen 的贴底值覆盖。 */
  saveNav(restoreScroll!=null?{screen:screen,convId:ui.convId,scroll:restoreScroll}:{screen:screen,convId:ui.convId});
}
/* 规则探针：默认只暴露无副作用方法，供自动化回归检查常量与概率分布，产品逻辑完全不依赖它。
   会改写本地存档的方法（capture/setScene/normalizeCheck）仅在 ?test=1 时挂载，
   避免控制台误调用污染用户数据。 */
window.__rulesProbe={
  consts:()=>({BURST_WINDOW_MS,BURST_REPLY_RATE,POKE_RATE,STICKER_REPLY_RATE}),
  inspOn:()=>state.config.inspirationEnabled!==false,
  inspCount:()=>(state.inspiration||[]).length,
  replyWeights:(convId)=>replySourceWeights(convId||activeConv()&&activeConv().id).weights,
  inspPoolSize:(convId)=>cardPoolParts(convId||activeConv()&&activeConv().id).insp.length,
  roundBusy:(convId)=>replyRoundBusy(convId||activeConv()&&activeConv().id),
  check:(convId)=>{const c=state.replyChecks&&state.replyChecks[convId||activeConv()&&activeConv().id];return c?{start:c.start,end:c.end,count:c.count,decided:!!c.decided,hit:!!c.hit,waiting:!!c.waiting}:null;},
  typingFor:(convId)=>typingVisibleFor(convId||activeConv()&&activeConv().id),
  msgCount:(convId)=>{const c=convById(convId||activeConv()&&activeConv().id);return c?convMessages(c).length:0;},
  pick:(n,convId)=>pickCards(n,true,convId||activeConv()&&activeConv().id),
  join:()=>replyCount(),
  letterWeights:(convId)=>letterReplySourceWeights(convId||activeConv()&&activeConv().id).weights,
  letterTexts:(convId)=>letterReplyTexts(convId||activeConv()&&activeConv().id),
  shouldReloadForSystemTheme:(standalone,bootDark,nowDark)=>shouldReloadForSystemTheme(standalone,bootDark,nowDark),
  bootSysDark:()=>bootSysDark
};
if(/[?&]test=1(?:&|$|#)/.test(location.search)){
  window.__rulesProbe.capture=(text,convId)=>captureInspiration(text,convId||activeConv()&&activeConv().id);
  window.__rulesProbe.setScene=o=>{
    const conv=id=>({id:id,type:'single',name:id==='ruleC1'?'甲':'乙',avatar:null,color:'#888',messages:[],background:null,inspOwn:true,memberProfiles:{}});
    state.conversations=o.multi?[conv('ruleC1'),conv('ruleC2')]:[conv('ruleC1')];
    state.cards=[{id:'pub1',text:'PUB_TAG',image:null,group:'默认',createdAt:1,blocked:false}];
    if(o.own)state.cards.push({id:'own1',text:'OWN_TAG',image:null,group:'默认',owner:'ruleC1',createdAt:2,blocked:false});
    state.inspiration=[{id:'ip1',text:'PUBINSP_TAG',owner:null},{id:'io1',text:'OWNINSP_TAG',owner:'ruleC1'}];
    state.spellWords=['SPELL_TAG'];
    state.config.spellEnabled=!!o.spell;
    state.config.joinMode=o.joinMode||'off';
    state.groups=[{name:'默认',blocked:false},{name:'表情包',blocked:false},{name:'emoji',blocked:false},{name:'拍一拍文案',blocked:false}];
    return 1;
  };
  window.__rulesProbe.normalizeCheck=()=>{
    state.replyChecks['ghost']={start:Date.now(),end:Date.now()+8000,count:1,decided:false,hit:false};
    state.letterDrafts['ghost']={blocks:[{t:'text',v:'x'}],ts:Date.now()};
    state.callLogs=[{id:'bad',convId:'ghost',at:Date.now(),duration:0},{id:'ok',convId:'ruleC1',at:Date.now(),duration:30}];
    state=normalize(state);
    return {checks:Object.keys(state.replyChecks||{}),drafts:Object.keys(state.letterDrafts||{}),logs:(state.callLogs||[]).map(x=>x.id)};
  };
}
init();
})();
