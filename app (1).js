// ══════════════ STATE ══════════════
let currentUser = null;
const REPLIES = ['أهلاً! كيف حالك؟','تمام شكراً','إن شاء الله','أوافقك الرأي 💯','ههه صح كلامك!','👍🏽','اتصل بي لاحقاً','ما شاء الله!'];

// ══════════════ AUTH ══════════════
function showTab(t){
  document.querySelectorAll('.auth-tab').forEach((b,i)=>b.classList.toggle('active',i===(t==='login'?0:1)));
  document.getElementById('tab-login').style.display=t==='login'?'block':'none';
  document.getElementById('tab-register').style.display=t==='register'?'block':'none';
  document.getElementById('login-error').classList.remove('show');
  document.getElementById('reg-error').classList.remove('show');
}

function doLogin(){
  const email=document.getElementById('l-email').value.trim();
  const pass=document.getElementById('l-pass').value;
  if(!email||!pass){document.getElementById('login-error').classList.add('show');return;}
  const nameFromEmail=email.split('@')[0];
  const parts=nameFromEmail.split(/[._-]/);
  const first=parts[0]?parts[0].charAt(0).toUpperCase()+parts[0].slice(1):'مستخدم';
  const last=parts[1]?parts[1].charAt(0).toUpperCase()+parts[1].slice(1):'';
  currentUser={first,last,email,pass,bio:'مرحباً بالجميع في عالم OSA 🌍'};
  enterApp();
}

function doRegister(){
  const fn=document.getElementById('r-fname').value.trim();
  const ln=document.getElementById('r-lname').value.trim();
  const em=document.getElementById('r-email').value.trim();
  const pw=document.getElementById('r-pass').value;
  if(!fn||!em||!pw){document.getElementById('reg-error').classList.add('show');return;}
  currentUser={first:fn,last:ln||'',email:em,pass:pw,bio:'مرحباً بالجميع في عالم OSA 🌍'};
  enterApp();
}

function enterApp(){
  document.getElementById('authScreen').style.display='none';
  document.getElementById('app').classList.add('visible');
  updateUserUI();
  toast('👋 أهلاً ' + currentUser.first + '!');
}

function doLogout(){
  currentUser=null;
  document.getElementById('app').classList.remove('visible');
  document.getElementById('authScreen').style.display='flex';
  document.getElementById('l-email').value='';
  document.getElementById('l-pass').value='';
}

function updateUserUI(){
  const initials=(currentUser.first[0]||(currentUser.last||'')[0]||'م').toUpperCase();
  const fullName=currentUser.first+(currentUser.last?' '+currentUser.last:'');
  // Navbar avatar
  const navAv=document.getElementById('navAv');
  navAv.textContent=initials;
  navAv.style.background='linear-gradient(135deg,#cc1a1a,#8b1010)';
  navAv.style.color='white';
  // Sidebar user card
  document.getElementById('userCardSlot').innerHTML=`
    <div class="user-card" onclick="go('profile')">
      <div class="uc-avatar" style="background:linear-gradient(135deg,#cc1a1a,#8b1010)">${initials}</div>
      <div class="uc-info"><div class="uc-name">${fullName}</div><div class="uc-sub">عرض ملفك الشخصي</div></div>
    </div>`;
  // Profile section
  document.getElementById('profAvBig').textContent=initials;
  document.getElementById('profAvBig').style.background='linear-gradient(135deg,#cc1a1a,#8b1010)';
  document.getElementById('profAvBig').style.color='white';
  document.getElementById('profName').textContent=fullName;
  // Create post avatar
  const cpAv=document.getElementById('cpAv');
  cpAv.textContent=initials;cpAv.style.background='linear-gradient(135deg,#cc1a1a,#8b1010)';cpAv.style.color='white';
  // Comment avatars
  ['comAv1','comAv2','comAv3'].forEach(id=>{
    const el=document.getElementById(id);
    if(el){el.textContent=initials;el.style.background='linear-gradient(135deg,#cc1a1a,#8b1010)';el.style.color='white';}
  });
  // Modal
  const mAv=document.getElementById('modalAv');
  if(mAv){mAv.textContent=initials;mAv.style.background='linear-gradient(135deg,#cc1a1a,#8b1010)';mAv.style.color='white';}
  document.getElementById('modalName').textContent=fullName;
  // Settings
  const fn=currentUser.first.split(' ');
  document.getElementById('sFirstName').value=fn[0]||'';
  document.getElementById('sLastName').value=currentUser.last||'';
  document.getElementById('sEmail').value=currentUser.email||'';
  document.getElementById('sBio').value=currentUser.bio||'';
}

// ══════════════ NAVIGATION ══════════════
function go(sec){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.ntab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.slink').forEach(s=>s.classList.remove('active'));
  const s=document.getElementById('sec-'+sec);
  if(s)s.classList.add('active');
  const nt=document.getElementById('nt-'+sec);
  if(nt)nt.classList.add('active');
  const sl=document.getElementById('sl-'+sec);
  if(sl)sl.classList.add('active');
  document.getElementById('notifPanel').classList.remove('open');
  window.scrollTo(0,0);
}

// ══════════════ LIKE & REACT ══════════════
function toggleLike(btn){
  btn.classList.toggle('liked');
}
function react(e,btn,emoji){
  e.stopPropagation();
  const act=btn.closest('.pact');
  act.classList.add('liked');
  act.querySelector('svg').style.display='none';
  const existing=act.querySelector('.react-emoji');
  if(existing)existing.remove();
  const sp=document.createElement('span');
  sp.className='react-emoji';sp.textContent=emoji;
  act.insertBefore(sp,act.firstChild);
  toast(emoji+' تفاعلت مع المنشور');
}

// ══════════════ COMMENTS ══════════════
function toggleCom(el){
  const post=el.closest('.post');
  const coms=post.querySelector('.coms');
  coms.style.display=coms.style.display==='block'?'none':'block';
  if(coms.style.display==='block')post.querySelector('.cinput').focus();
}
function addCom(e,input){
  if(e.key!=='Enter'||!input.value.trim())return;
  const initials=currentUser?(currentUser.first[0]).toUpperCase():'أ';
  const list=input.closest('.coms').querySelector('.clist');
  const d=document.createElement('div');d.className='citem';
  d.innerHTML=`<div class="cav" style="background:linear-gradient(135deg,#cc1a1a,#8b1010);color:white;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center">${initials}</div><div class="cbubble"><div class="cauthor">${currentUser?currentUser.first+' '+currentUser.last:''}</div><div class="ctext">${input.value}</div><div class="cacts"><span class="cact">إعجاب</span><span class="cact">رد</span><span style="color:var(--gray2)">للتو</span></div></div>`;
  list.appendChild(d);input.value='';list.scrollTop=list.scrollHeight;
}

// ══════════════ POST MODAL ══════════════
function openModal(){
  document.getElementById('postOverlay').classList.add('open');
  setTimeout(()=>document.getElementById('mtext').focus(),150);
}
function closeModal(){
  document.getElementById('postOverlay').classList.remove('open');
}
function publishPost(){
  const txt=document.getElementById('mtext').value.trim();
  if(!txt)return;
  const initials=currentUser?(currentUser.first[0]).toUpperCase():'أ';
  const fullName=currentUser?currentUser.first+' '+currentUser.last:'';
  const d=document.createElement('div');d.className='post';
  d.style.animation='fadeUp 0.35s ease';
  d.innerHTML=`
    <div class="ph">
      <div class="pav" style="background:linear-gradient(135deg,#cc1a1a,#8b1010);color:white;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center">${initials}</div>
      <div style="flex:1"><div class="pname">${fullName}</div><div class="pmeta">للتو <span>·</span> 🌍</div></div>
      <button class="pmenu">···</button>
    </div>
    <div class="ptxt">${txt}</div>
    <div class="pstats"><div class="pstats-l">0 إعجاب</div><div class="pstats-r" onclick="toggleCom(this)">0 تعليق</div></div>
    <div class="pacts">
      <button class="pact" onclick="toggleLike(this)">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        إعجاب
        <div class="rpick">
          <button class="rbtn" onclick="react(event,this,'❤️')">❤️</button>
          <button class="rbtn" onclick="react(event,this,'😍')">😍</button>
          <button class="rbtn" onclick="react(event,this,'😂')">😂</button>
          <button class="rbtn" onclick="react(event,this,'😮')">😮</button>
          <button class="rbtn" onclick="react(event,this,'🔥')">🔥</button>
          <button class="rbtn" onclick="react(event,this,'👏')">👏</button>
        </div>
      </button>
      <button class="pact" onclick="toggleCom(this)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>تعليق</button>
      <button class="pact" onclick="toast('↗️ تم المشاركة')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>مشاركة</button>
    </div>
    <div class="coms" style="display:none">
      <div class="cinput-row"><div class="cav" style="background:linear-gradient(135deg,#cc1a1a,#8b1010);color:white;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700">${initials}</div><input class="cinput" placeholder="اكتب تعليقاً..." onkeydown="addCom(event,this)"></div>
      <div class="clist"></div>
    </div>`;
  document.getElementById('posts').insertBefore(d,document.getElementById('posts').firstChild);
  document.getElementById('mtext').value='';
  document.getElementById('mpub').disabled=true;
  closeModal();
  toast('✅ تم نشر منشورك');
}

// ══════════════ STORIES ══════════════
const STORIES=[
  {img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=380&h=660&fit=crop&crop=face',name:'أحمد السالم',av:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face'},
  {img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=380&h=660&fit=crop&crop=face',name:'ليلى العمري',av:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face'},
  {img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=380&h=660&fit=crop&crop=face',name:'فهد الحربي',av:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face'},
  {img:'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=380&h=660&fit=crop&crop=face',name:'ياسر المطيري',av:'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop&crop=face'},
  {img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=380&h=660&fit=crop&crop=face',name:'منى الشهري',av:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face'},
];
let curStory=0,stTimer=null;
function openStory(i){
  curStory=i;renderStory();
  document.getElementById('storyViewer').classList.add('open');
  startProg();
}
function renderStory(){
  const s=STORIES[curStory];
  document.getElementById('svImg').src=s.img;
  document.getElementById('svName').textContent=s.name;
  const av=document.getElementById('svAv');
  av.innerHTML=`<img src="${s.av}" alt="" style="width:100%;height:100%;object-fit:cover">`;
  const prog=document.getElementById('svProg');
  prog.innerHTML=STORIES.map((_,i)=>`<div class="sv-bar"><div class="sv-fill" id="svf${i}" style="width:${i<curStory?'100%':'0%'}"></div></div>`).join('');
}
function startProg(){
  if(stTimer)clearTimeout(stTimer);
  setTimeout(()=>{const f=document.getElementById('svf'+curStory);if(f)f.style.width='100%';},50);
  stTimer=setTimeout(nextStory,5000);
}
function nextStory(){if(curStory<STORIES.length-1){curStory++;renderStory();startProg();}else closeStory();}
function prevStory(){if(curStory>0){curStory--;renderStory();startProg();}}
function closeStory(){document.getElementById('storyViewer').classList.remove('open');if(stTimer)clearTimeout(stTimer);}

// ══════════════ MESSAGES ══════════════
let chatImg='';
function openChat(name,imgUrl){
  document.getElementById('mhdrName').textContent=name;
  const av=document.getElementById('mhdrAv');
  av.innerHTML=imgUrl?`<img src="${imgUrl}" alt="" style="width:100%;height:100%;object-fit:cover">`:(name[0]||'م');
  if(!imgUrl)av.style.background='linear-gradient(135deg,#cc1a1a,#8b1010)';
  document.getElementById('mbody').innerHTML=`<div class="mbub recv">السلام عليكم 👋</div>`;
  document.getElementById('msgPanel').classList.add('open');
  document.getElementById('notifPanel').classList.remove('open');
  document.getElementById('minput').focus();
  document.getElementById('mbadge').style.display='none';
}
function toggleMsg(){
  const p=document.getElementById('msgPanel');
  if(p.classList.contains('open'))p.classList.remove('open');
  else openChat('أحمد السالم','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face');
}
function sendMsg(){
  const inp=document.getElementById('minput');
  const txt=inp.value.trim();if(!txt)return;
  const body=document.getElementById('mbody');
  const d=document.createElement('div');d.className='mbub sent';d.textContent=txt;
  body.appendChild(d);inp.value='';body.scrollTop=body.scrollHeight;
  setTimeout(()=>{
    const r=document.createElement('div');r.className='mbub recv';
    r.textContent=REPLIES[Math.floor(Math.random()*REPLIES.length)];
    body.appendChild(r);body.scrollTop=body.scrollHeight;
  },1100);
}

// ══════════════ NOTIFICATIONS ══════════════
function toggleNotif(){
  const p=document.getElementById('notifPanel');
  p.classList.toggle('open');
  document.getElementById('msgPanel').classList.remove('open');
}
function markAllRead(){
  document.querySelectorAll('.nitem.unread').forEach(n=>n.classList.remove('unread'));
  document.querySelectorAll('.nudot').forEach(d=>d.remove());
  document.getElementById('nbadge').style.display='none';
  document.getElementById('notifPanel').classList.remove('open');
  toast('✅ تم تحديد جميع الإشعارات كمقروءة');
}
function acceptReq(id){const el=document.getElementById(id);el.style.opacity='0.5';el.style.pointerEvents='none';toast('✅ تم قبول طلب الصداقة');}
function declineReq(id){const el=document.getElementById(id);el.style.opacity='0.5';el.style.pointerEvents='none';toast('❌ تم رفض الطلب');}

// ══════════════ FRIENDS ══════════════
function acceptFr(id){
  const el=document.getElementById(id);
  el.style.transition='all 0.3s';el.style.opacity='0';el.style.transform='scale(0.9)';
  setTimeout(()=>el.remove(),300);toast('✅ تم قبول طلب الصداقة');
}
function declineFr(id){
  const el=document.getElementById(id);
  el.style.transition='all 0.3s';el.style.opacity='0';el.style.transform='scale(0.9)';
  setTimeout(()=>el.remove(),300);toast('❌ تم رفض الطلب');
}
function addFr(btn){
  if(btn.classList.contains('sent'))return;
  btn.classList.add('sent');btn.textContent='✓ تم الإرسال';
  toast('✅ تم إرسال طلب الصداقة');
}

// ══════════════ SETTINGS ══════════════
function setSTab(btn,panel){
  document.querySelectorAll('.stab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.spanel').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(panel).classList.add('active');
}
function saveAccount(){
  if(currentUser){
    currentUser.first=document.getElementById('sFirstName').value||currentUser.first;
    currentUser.last=document.getElementById('sLastName').value||'';
    currentUser.bio=document.getElementById('sBio').value;
    document.getElementById('profBio').textContent=currentUser.bio;
    updateUserUI();
  }
  toast('✅ تم حفظ التغييرات');
}
function confirmDelete(){
  if(confirm('هل أنت متأكد من حذف حسابك؟ لا يمكن التراجع.')){
    toast('🗑️ تم إرسال طلب الحذف');
    setTimeout(doLogout,2000);
  }
}

// ══════════════ TOAST ══════════════
let toastTmr;
function toast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTmr);
  toastTmr=setTimeout(()=>t.classList.remove('show'),2700);
}

// ══════════════ KEYBOARD ══════════════
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    closeModal();closeStory();
    document.getElementById('msgPanel').classList.remove('open');
    document.getElementById('notifPanel').classList.remove('open');
  }
});
document.addEventListener('click',e=>{
  const np=document.getElementById('notifPanel');
  if(np.classList.contains('open')&&!np.contains(e.target)&&!e.target.closest('.nav-icon-btn'))
    np.classList.remove('open');
});