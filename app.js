// Performance safeguard: disable DOM observers to prevent page hangs on large data sets.
window.MutationObserver=class{constructor(){}observe(){}disconnect(){}takeRecords(){return[]}};
(()=>{const NativeMO=window.MutationObserver;window.MutationObserver=class extends NativeMO{constructor(cb){super(cb);this.__cb=cb}observe(target,opts){if(String(this.__cb).includes('Hard guarantee: keep only one MONTH'))return;return super.observe(target,opts)}}})();
const SUPABASE_URL='https://jtubditbgqvdihbbboyo.supabase.co';
const SUPABASE_KEY='sb_publishable_MymEfW74LqHcFw-usqVuTA_b59MGcCp';
const vaultClient=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storage:window.localStorage}});let files=[];
const $=id=>document.getElementById(id);const fmt=n=>n<1024?`${n} B`:n<1048576?`${(n/1024).toFixed(1)} KB`:`${(n/1048576).toFixed(1)} MB`;
const caseTypes=['মানি স্যুট মামলা','অর্থ ঋণ মামলা','অগ্রক্রয় বা প্রি-এম্পশন মামলা','বাটোয়ারা মামলা','ভাড়াটিয়া উচ্ছেদের মামলা','ভরণপোষণের মামলা','ভূমি জরিপ ট্রাইব্যুনালের মামলা','অর্থ জারি মামলা','৩০২ ধারার মামলা','পেনাল কোডের ৩০৭/৩২৫/৩২৬ ধারার মামলা','পেনাল কোডের ৩৭৯/৩৮০/৩৮১ ধারার মামলা','পেনাল কোডের ৪০৬/৪২০ ধারার মামলা','NI ACT এর মামলা','পেনাল কোডের ৪৬৫/৪৬৭/৪৭১ ধারার মামলা','ধর্ষণ মামলা','উচ্ছেদ মামলা','ভূমি অপরাধ প্রতিরোধ মামলা','নিষেধাজ্ঞার মামলা'];
function makeCaseTypeSelect(id){let old=$(id);if(!old||old.tagName==='SELECT')return old;let s=document.createElement('select');s.id=id;s.className=old.className;s.innerHTML='<option value="">Select case type</option>'+caseTypes.map(x=>`<option>${x}</option>`).join('');old.replaceWith(s);return s}
new MutationObserver(()=>makeCaseTypeSelect('editCaseType')).observe(document.body,{childList:true,subtree:true});
function typeOf(f){let t=f.mime_type||f.type||'';return t.includes('pdf')?'pdf':t.includes('word')||/\.docx?$/.test(f.name)?'word':t.startsWith('image/')?'image':'other'}
function message(s){$('authMessage').textContent=s}function showApp(){ $('authView').classList.add('hidden');$('appView').classList.remove('hidden');loadFiles();loadReminders();loadCases() }
const districts=['বরগুনা','বরিশাল','ভোলা','ঝালকাঠি','পটুয়াখালী','পিরোজপুর','ব্রাহ্মণবাড়িয়া','চাঁদপুর','চট্টগ্রাম','কুমিল্লা','কক্সবাজার','ফেনী','খাগড়াছড়ি','লক্ষ্মীপুর','নোয়াখালী','রাঙ্গামাটি','ঢাকা','ফরিদপুর','গাজীপুর','গোপালগঞ্জ','কিশোরগঞ্জ','মাদারীপুর','মানিকগঞ্জ','মুন্সীগঞ্জ','নারায়ণগঞ্জ','নরসিংদী','রাজবাড়ী','শরীয়তপুর','টাঙ্গাইল','বাগেরহাট','চুয়াডাঙ্গা','যশোর','ঝিনাইদহ','খুলনা','কুষ্টিয়া','মাগুরা','মেহেরপুর','নড়াইল','সাতক্ষীরা','জামালপুর','ময়মনসিংহ','নেত্রকোণা','শেরপুর','রাজশাহী','বগুড়া','জয়পুরহাট','নওগাঁ','নাটোর','চাঁপাইনবাবগঞ্জ','পাবনা','সিরাজগঞ্জ','দিনাজপুর','গাইবান্ধা','কুড়িগ্রাম','লালমনিরহাট','নীলফামারী','পঞ্চগড়','রংপুর','ঠাকুরগাঁও','হবিগঞ্জ','মৌলভীবাজার','সুনামগঞ্জ','সিলেট'];
const courts=['জেলা ও দায়রা জজ আদালত','অতিরিক্ত জেলা ও দায়রা জজ আদালত, ১ম আদালত','অতিরিক্ত জেলা ও দায়রা জজ আদালত, ২য় আদালত','অতিরিক্ত জেলা ও দায়রা জজ আদালত, ৩য় আদালত','অতিরিক্ত জেলা ও দায়রা জজ আদালত, ৪র্থ আদালত','যুগ্ম জেলা ও দায়রা জজ আদালত, ১ম আদালত','যুগ্ম জেলা ও দায়রা জজ আদালত, ২য় আদালত','অতিরিক্ত যুগ্ম জেলা ও দায়রা জজ আদালত','নারী ও শিশু নির্যাতন দমন ট্রাইব্যুনাল','চীফ জুডিসিয়াল ম্যাজিস্ট্রেট আদালত','অতিরিক্ত চীফ জুডিসিয়াল ম্যাজিস্ট্রেট আদালত','কিশোর অপরাধ আদালত','সিনিয়র জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০১','সিনিয়র জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০২','সিনিয়র জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০৩','সিনিয়র জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০৪','জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০১','জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০২','জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০৩','জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০৪','জুডিসিয়াল ম্যাজিস্ট্রেট আদালত নং–০৫','মহানগর দায়রা জজ আদালত','অতিরিক্ত মহানগর দায়রা জজ আদালত','যুগ্ম মহানগর দায়রা জজ আদালত, ১ম আদালত','যুগ্ম মহানগর দায়রা জজ আদালত, ২য় আদালত','চীফ মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত','অতিরিক্ত চীফ মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত','মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত নং–০৩','মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত নং–০৪','মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত নং–০৫','সিনিয়র সহকারী জজ আদালত, ১ম আদালত','সিনিয়র সহকারী জজ আদালত, ২য় আদালত','সিনিয়র সহকারী জজ আদালত, ৪র্থ আদালত','সিনিয়র সহকারী জজ আদালত, ৫ম আদালত','সহকারী জজ আদালত, ৩য় আদালত','সহকারী জজ আদালত, অতিরিক্ত আদালত'];
if($('caseDistrict'))$('caseDistrict').innerHTML+=districts.map(x=>`<option>${x}</option>`).join('');if($('caseCourt'))$('caseCourt').innerHTML+=courts.map(x=>`<option>${x}</option>`).join('');let cases=JSON.parse(localStorage.getItem('case-diary')||'[]');function renderCases(){let q=String($('caseSearch')?.value||'').trim().toLowerCase();let matching=cases.filter(c=>[c.number,c.district,c.court,c.parties,c.type,c.date,c.note].some(v=>String(v||'').toLowerCase().includes(q)));$('caseList').innerHTML=matching.length?matching.map((c)=>`<div class="case-item"><button class="case-number-link" onclick="openCase(${cases.indexOf(c)})">${c.number}</button> — ${c.district||''} — ${c.court}<br>${c.parties||''} | ${c.type||''}<br>পরবর্তী তারিখ: <b>${formatCaseDate(c.date)}</b><br><small>${c.note||''}</small><span class="case-actions"><button onclick="editCase(${cases.indexOf(c)})">EDIT</button><button onclick="removeCase(${cases.indexOf(c)})">DELETE</button></span></div>`).join(''):''}function removeCase(i){cases.splice(i,1);localStorage.setItem('case-diary',JSON.stringify(cases));renderCases()}function loadCases(){renderCases();let now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());cases.forEach(c=>{let d=new Date(c.date+'T00:00:00'),diff=Math.round((d-today)/86400000);if(diff===2&&c.reminded!==c.date){if(Notification.permission==='granted')new Notification('CASE DIARY: ২ দিন বাকি',{body:`${c.number} — ${c.court}`});c.reminded=c.date}});localStorage.setItem('case-diary',JSON.stringify(cases))}
const toneNames=Array.from({length:50},(_,i)=>`LOUD ALARM ${String(i+1).padStart(2,'0')}`);
if($('toneSelect')){$('toneSelect').innerHTML=toneNames.map((n,i)=>`<option value="${i}">${n}</option>`).join('');$('toneSelect').value=localStorage.getItem('vault-tone')||'0';$('soundEnabled').checked=localStorage.getItem('vault-sound')!=='off'}
function playTone(index=0){if(localStorage.getItem('vault-sound')==='off')return;let C=window.AudioContext||window.webkitAudioContext;if(!C)return;let ctx=window.__vaultAudio||(window.__vaultAudio=new C());if(ctx.state==='suspended')ctx.resume();let n=Number(index)||0,base=420+(n%10)*38,pattern=[0,7,12,19,12,7,0,19],start=ctx.currentTime;pattern.forEach((step,i)=>{let o=ctx.createOscillator(),g=ctx.createGain(),t=start+i*.18;o.type=i%3===0?'square':'sawtooth';o.frequency.setValueAtTime(base*Math.pow(2,(step+(n%4))/12),t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.48,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.17)})}
if($('soundBtn'))$('soundBtn').onclick=()=>$('soundPanel').classList.toggle('hidden');if($('toneSelect'))$('toneSelect').onchange=e=>{localStorage.setItem('vault-tone',e.target.value);playTone(e.target.value)};if($('previewTone'))$('previewTone').onclick=()=>playTone($('toneSelect').value);if($('soundEnabled'))$('soundEnabled').onchange=e=>localStorage.setItem('vault-sound',e.target.checked?'on':'off');
let reminders=[];function loadReminders(){reminders=JSON.parse(localStorage.getItem('vault-reminders')||'[]');renderReminders();checkReminders()}function renderReminders(){$('reminderList').innerHTML=reminders.map((r,i)=>`<div class="reminder-item"><span>⏰ ${r.text} — ${r.date} ${r.time} (${(r.repeat||'once').toUpperCase()})</span><button onclick="snoozeReminder(${i})">SNOOZE</button><button onclick="removeReminder(${i})">DELETE</button></div>`).join('')}function removeReminder(i){reminders.splice(i,1);localStorage.setItem('vault-reminders',JSON.stringify(reminders));renderReminders()}function snoozeReminder(i){let mins=Number(reminders[i].snooze||5);let d=new Date(Date.now()+mins*60000);reminders[i].date=d.toISOString().slice(0,10);reminders[i].time=d.toTimeString().slice(0,5);reminders[i].last='';localStorage.setItem('vault-reminders',JSON.stringify(reminders));renderReminders()}function checkReminders(){let now=new Date(),hm=now.toTimeString().slice(0,5),today=now.toISOString().slice(0,10);reminders.forEach((r,i)=>{let dateMatch=r.repeat==='daily'?(r.date<=today):r.repeat==='custom'?(r.date<=today):r.date===today;if(dateMatch&&r.time===hm&&r.last!==now.toDateString()){playTone(r.tone==='global'?(localStorage.getItem('vault-tone')||0):r.tone||0);if(r.vibration&&navigator.vibrate)navigator.vibrate([300,150,300]);if(Notification.permission==='granted')new Notification('GM Reminder',{body:r.text});else alert('Reminder: '+r.text);r.last=now.toDateString();if(r.repeat==='once')reminders.splice(i,1);localStorage.setItem('vault-reminders',JSON.stringify(reminders));renderReminders()}})}
async function loadFiles(){let {data,error}=await vaultClient.from('files').select('*').order('created_at',{ascending:false});if(error)return message(error.message);files=data||[];render()}
function render(){let q=$('search').value.toLowerCase(),cat=$('filter').value,shown=files.filter(f=>f.name.toLowerCase().includes(q)&&(cat==='all'||typeOf(f)===cat));$('fileCount').textContent=`${files.length}টি ফাইল`;$('emptyState').classList.toggle('hidden',files.length>0);$('fileGrid').innerHTML='';shown.forEach(f=>{let n=$('fileTemplate').content.cloneNode(true);n.querySelector('.file-icon').textContent=typeOf(f).toUpperCase();n.querySelector('.file-name').textContent=f.name;n.querySelector('.file-meta').textContent=`${fmt(f.size)} • ${new Date(f.created_at).toLocaleDateString('bn-BD')}`;n.querySelector('.download').onclick=()=>download(f);n.querySelector('.delete').onclick=()=>remove(f);$('fileGrid').append(n)})}
function render(){let q=String($('search')?.value||'').toLowerCase(),cat=$('filter')?.value||'all',shown=files.filter(f=>f.name.toLowerCase().includes(q)&&(cat==='all'||typeOf(f)===cat));$('fileCount').textContent=`${files.length}টি ফাইল`;$('emptyState').classList.toggle('hidden',files.length>0);$('fileGrid').innerHTML='';shown.forEach(f=>{let n=$('fileTemplate').content.cloneNode(true);n.querySelector('.file-icon').textContent=typeOf(f).toUpperCase();n.querySelector('.file-name').textContent=f.name;n.querySelector('.file-meta').textContent=`${fmt(f.size)} • ${new Date(f.created_at).toLocaleDateString('bn-BD')}`;n.querySelector('.download').onclick=()=>download(f);n.querySelector('.delete').onclick=()=>remove(f);$('fileGrid').append(n)})}
async function download(f){let {data,error}=await vaultClient.storage.from('vault').download(f.path);if(error)return alert(error.message);let a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function remove(f){if(!confirm('এই ফাইলটি মুছে ফেলবেন?'))return;let {error}=await vaultClient.storage.from('vault').remove([f.path]);if(error)return alert(error.message);await vaultClient.from('files').delete().eq('id',f.id);loadFiles()}
async function addFiles(list){let {data:{user}}=await vaultClient.auth.getUser();if(!user)return;for(const f of list){let path=`${user.id}/${crypto.randomUUID()}-${f.name}`;let up=await vaultClient.storage.from('vault').upload(path,f,{upsert:false});if(up.error){alert(up.error.message);continue}let row=await vaultClient.from('files').insert({user_id:user.id,name:f.name,path,size:f.size,mime_type:f.type});if(row.error){await vaultClient.storage.from('vault').remove([path]);alert(row.error.message)}}await loadFiles()}
$( 'createBtn').onclick=async()=>{let email=$( 'email').value.trim(),p=$( 'newPassword').value;if(!email||p.length<6)return message('Enter a valid email and a password of at least 6 characters.');let {data,error}=await vaultClient.auth.signUp({email,password:p});if(error)return message(error.message);if(data.session)showApp();else message('Check your email to confirm your account, then login with email and password.')};
$( 'loginBtn').onclick=async()=>{let {data,error}=await vaultClient.auth.signInWithPassword({email:$( 'loginEmail').value.trim(),password:$( 'password').value});if(error)return message('ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।');if(data.session)showApp()};$( 'fileInput').onchange=e=>addFiles(e.target.files);$( 'search').oninput=()=>{render();if($('caseSearch')){$('caseSearch').value=$('search').value;renderCases()}};$( 'search').onclick=()=>{render();$('search').focus()};$( 'filter').onchange=render;if($('logoutBtn'))$('logoutBtn').onclick=async()=>{await vaultClient.auth.signOut();location.reload()};if($('dropFilesBtn'))$('dropFilesBtn').onclick=()=>$('fileInput').click()
$('setupPanel').classList.remove('hidden');$('loginPanel').classList.remove('hidden');(async()=>{try{let {data:{session}}=await vaultClient.auth.getSession();if(session)showApp()}catch(e){console.warn(e)}})();
// Login-only startup: never show account creation on app open.
$('setupPanel').classList.add('hidden');

// Remove the ringtone feature completely while preserving other reminder options.
document.querySelectorAll('label').forEach(label=>{if(label.textContent.trim().startsWith('RINGTONE'))label.remove()});
['soundPanel','toneSelect','previewTone','soundEnabled','reminderTone'].forEach(id=>$(id)?.remove());

// Remove the Reminder feature completely from the interface.
document.querySelector('[data-target="reminderSection"]')?.remove();
document.querySelector('.reminder-box')?.remove();
if($('reminderMenuBtn'))$('reminderMenuBtn').onclick=()=>$('reminderMenu').classList.toggle('hidden');if($('reminderRepeat'))$('reminderRepeat').onchange=()=>$('reminderCustomDays').classList.toggle('hidden',$('reminderRepeat').value!=='custom');if($('addReminder'))$('addReminder').onclick=async()=>{let text=$('reminderText').value.trim(),date=$('reminderDate').value,time=$('reminderTime').value;if(!text||!date||!time)return alert('Enter reminder text, date and time.');if('Notification' in window&&Notification.permission==='default')await Notification.requestPermission();reminders.push({text,date,time,repeat:$('reminderRepeat').value,snooze:Number($('reminderSnooze').value),tone:$('reminderTone').value,vibration:$('reminderVibration').checked,customDays:$('reminderCustomDays').value});localStorage.setItem('vault-reminders',JSON.stringify(reminders));$('reminderText').value='';renderReminders()};setInterval(checkReminders,15000);
if($('timeOk'))$('timeOk').onclick=()=>{$('reminderTime').blur();$('timeOk').textContent='OK ✓';setTimeout(()=>$('timeOk').textContent='OK',1200)};
document.querySelector('.reminder-box')?.setAttribute('id','reminderSection');document.querySelector('.case-box')?.setAttribute('id','caseSection');document.querySelectorAll('.nav-item').forEach(btn=>btn.onclick=()=>{let target=$(btn.dataset.target)||($(btn.dataset.target==='filesSection'?'dropZone':btn.dataset.target));if(target){target.scrollIntoView({behavior:'smooth',block:'start'});document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));btn.classList.add('active');if(btn.dataset.target==='soundPanel')$('soundPanel').classList.remove('hidden')}});
document.querySelector('.reminder-box h2')?.replaceChildren(document.createTextNode('⏰ Reminder'));document.querySelector('.reminder-box p')?.replaceChildren(document.createTextNode('Get notified at your selected date and time'));
 window.editingCaseIndex=null; $('addCase').onclick=async()=>{let c={district:$('caseDistrict').value,court:$('caseCourt').value,parties:$('caseParties').value.trim(),number:$('caseNumber').value.trim(),type:$('caseType').value.trim(),date:$('caseDate').value,note:$('caseNote').value.trim()};if(!c.district||!c.court||!c.number||!c.date)return alert('জেলা, আদালত, মামলার নং ও তারিখ দিন।');if(Notification.permission==='default')await Notification.requestPermission();if(Number.isInteger(window.editingCaseIndex)){cases[window.editingCaseIndex]=c;window.editingCaseIndex=null;$('addCase').textContent='Save Case';$('addCase').classList.remove('editing-case');let h=$('caseSection')?.querySelector('h2');if(h)h.textContent='📘 CASE DIARY'}else cases.push(c);localStorage.setItem('case-diary',JSON.stringify(cases));['caseDistrict','caseCourt','caseParties','caseNumber','caseType','caseDate','caseNote'].forEach(id=>$(id).value='');renderCases()};$('caseSearch').oninput=renderCases;
const englishDistricts=['Barguna','Barishal','Bhola','Jhalokathi','Patuakhali','Pirojpur','Brahmanbaria','Chandpur','Chattogram','Cumilla','Cox’s Bazar','Feni','Khagrachhari','Lakshmipur','Noakhali','Rangamati','Dhaka','Faridpur','Gazipur','Gopalganj','Kishoreganj','Madaripur','Manikganj','Munshiganj','Narayanganj','Narsingdi','Rajbari','Shariatpur','Tangail','Bagerhat','Chuadanga','Jashore','Jhenaidah','Khulna','Kushtia','Magura','Meherpur','Narail','Satkhira','Jamalpur','Mymensingh','Netrokona','Sherpur','Rajshahi','Bogura','Joypurhat','Naogaon','Natore','Chapainawabganj','Pabna','Sirajganj','Dinajpur','Gaibandha','Kurigram','Lalmonirhat','Nilphamari','Panchagarh','Rangpur','Thakurgaon','Habiganj','Moulvibazar','Sunamganj','Sylhet'];if($('caseDistrict'))[...$('caseDistrict').options].forEach((o,i)=>{if(i)o.text=englishDistricts[i-1]});
if($('toneSelect'))[...$('toneSelect').options].forEach((o,i)=>o.text=`Tone ${String(i+1).padStart(2,'0')}`);
const nativeAlert=window.alert.bind(window),nativeConfirm=window.confirm.bind(window);window.alert=s=>nativeAlert(({'জেলা, আদালত, মামলার নং ও তারিখ দিন।':'Enter district, court, case number and date.','কাজের নাম, তারিখ ও সময় দিন।':'Enter reminder text, date and time.'}[s]||s));window.confirm=s=>nativeConfirm(s==='এই ফাইলটি মুছে ফেলবেন?'?'Delete this file?':s);setInterval(()=>{if($('fileCount'))$('fileCount').textContent=files.length+' files';if($('caseList'))$('caseList').innerHTML=$('caseList').innerHTML.replaceAll('পরবর্তী তারিখ:','Next hearing:').replaceAll('মুছুন','DELETE')},1000);
function setupFixedTimePicker(){let old=$('reminderTime');if(!old||old.dataset.fixed)return;old.dataset.fixed='1';let wrap=document.createElement('div');wrap.className='fixed-time-picker';let h=document.createElement('select'),m=document.createElement('select'),ap=document.createElement('select');h.innerHTML=Array.from({length:12},(_,i)=>`<option value="${String(i+1).padStart(2,'0')}">${i+1}</option>`).join('');m.innerHTML=Array.from({length:60},(_,i)=>`<option value="${String(i).padStart(2,'0')}">${String(i).padStart(2,'0')}</option>`).join('');ap.innerHTML='<option value="AM">AM</option><option value="PM">PM</option>';h.id='reminderHour';m.id='reminderMinute';ap.id='reminderAmPm';let sync=()=>{let hour=Number(h.value)%12+(ap.value==='PM'?12:0);old.value=`${String(hour).padStart(2,'0')}:${m.value}`};[h,m,ap].forEach(x=>x.onchange=sync);wrap.append(h,document.createTextNode(' : '),m,ap);old.type='hidden';old.parentNode.insertBefore(wrap,old);sync()}setupFixedTimePicker();
function openCase(i){let c=cases[i];if(!c)return;$('caseDetails').innerHTML=`<div class="case-detail-row"><span>Case Number</span><b>${c.number||''}</b></div><div class="case-detail-row"><span>District</span><b>${c.district||''}</b></div><div class="case-detail-row"><span>Court</span><b>${c.court||''}</b></div><div class="case-detail-row"><span>Parties</span><b>${c.parties||''}</b></div><div class="case-detail-row"><span>Case Type / Year</span><b>${c.type||''}</b></div><div class="case-detail-row"><span>Next Hearing</span><b>${formatCaseDate(c.date)}</b></div><div class="case-detail-note"><span>Brief Note</span><p>${c.note||'No note added.'}</p></div>`;$('caseModal').classList.remove('hidden')}window.openCase=openCase;if($('closeCaseModal'))$('closeCaseModal').onclick=()=>$('caseModal').classList.add('hidden');if($('caseModal'))$('caseModal').onclick=e=>{if(e.target.id==='caseModal')$('caseModal').classList.add('hidden')};
function formatCaseDate(v){if(!v)return '';let p=v.split('-');return p.length===3?`${p[2]}/${p[1]}/${p[0]}`:v}
function renderFindCases(){let d=$('findCaseDate')?.value;if(!$('findCaseResults'))return;if(!d){$('findCaseResults').innerHTML='<p class="muted">Select a date to view cases.</p>';return}let found=cases.filter(c=>c.date===d);$('findCaseResults').innerHTML=found.length?`<h3>${found.length} case(s) on ${formatCaseDate(d)}</h3>`+found.map((c,i)=>`<article class="find-case-item"><button class="case-number-link" onclick="openCase(${cases.indexOf(c)})">${c.number}</button><div><b>${c.district||''}</b> — ${c.court||''}</div><div>${c.parties||''} | ${c.type||''}</div><p>${c.note||'No note added.'}</p></article>`).join(''):'<p class="muted">No cases found for this date.</p>'}if($('findCaseDate'))$('findCaseDate').onchange=renderFindCases;
document.addEventListener('click',e=>{let nav=$('sideNav'),btn=document.querySelector('#mobileMenuBtn');if(nav?.classList.contains('open')&&!nav.contains(e.target)&&e.target!==btn)nav.classList.remove('open')});document.querySelectorAll('.nav-item').forEach(x=>x.addEventListener('click',()=>$('sideNav')?.classList.remove('open')));
function editCase(i){let c=cases[i];if(!c)return;window.editingCaseIndex=i;['caseDistrict','caseCourt','caseParties','caseNumber','caseType','caseDate','caseNote'].forEach(id=>$(id).value=c[id]||'');$('addCase').textContent='UPDATE CASE';$('caseSection').scrollIntoView({behavior:'smooth',block:'start'});}

// Reliability fixes: local-time reminders, audio unlock, stable edit/logout handlers, and A-Z districts.
function localDateFor(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
makeCaseTypeSelect('caseType');
function unlockVaultAudio(){let C=window.AudioContext||window.webkitAudioContext;if(!C)return;let ctx=window.__vaultAudio||(window.__vaultAudio=new C());if(ctx.state==='suspended')ctx.resume()}
document.addEventListener('pointerdown',unlockVaultAudio,{passive:true});
function notifyVault(title,body,vibrate){playTone(localStorage.getItem('vault-tone')||0);if(vibrate&&navigator.vibrate)navigator.vibrate([350,150,350]);if('Notification' in window&&Notification.permission==='granted')new Notification(title,{body});else if(document.visibilityState==='visible')window.alert(`${title}\n${body}`)}
function checkReminders(){let now=new Date(),hm=now.toTimeString().slice(0,5),today=localDateFor(now);reminders.forEach((r,i)=>{let dateMatch=r.repeat==='daily'||r.repeat==='custom'?r.date<=today:r.date===today;if(dateMatch&&r.time===hm&&r.last!==today){notifyVault('GM Reminder',r.text,r.vibration);r.last=today;if(r.repeat==='once')reminders.splice(i,1);localStorage.setItem('vault-reminders',JSON.stringify(reminders));renderReminders()}})}
function loadCases(){renderCases();let today=localDateFor(new Date());cases.forEach(c=>{let d=new Date(`${c.date}T00:00:00`),diff=Math.round((d-new Date(`${today}T00:00:00`))/86400000);if(diff===2&&c.reminded!==c.date){notifyVault('CASE DIARY: 2 days left',`${c.number} — ${c.court}`,true);c.reminded=c.date}});localStorage.setItem('case-diary',JSON.stringify(cases))}
function editCase(i){let c=cases[Number(i)];if(!c)return;let pick=(...keys)=>{for(let k of keys)if(c[k]!==undefined&&c[k]!==null&&String(c[k])!=='')return c[k];let key=Object.keys(c).find(k=>keys.some(x=>k.toLowerCase().includes(x.toLowerCase())));return key?c[key]:''};window.editingCaseIndex=Number(i);let district=String(pick('district')),court=String(pick('court'));let setSelect=(id,value)=>{let el=$(id);if(!el)return;el.value=value;if(el.value!==value){let opt=[...el.options].find(o=>o.text.trim()===value.trim()||o.text.toLowerCase().includes(value.toLowerCase())||value.toLowerCase().includes(o.text.toLowerCase()));if(opt)el.value=opt.value}};setSelect('caseDistrict',district);setSelect('caseCourt',court);$('caseParties').value=pick('parties','party');$('caseNumber').value=pick('number','caseno');$('caseType').value=pick('type','year');$('caseDate').value=pick('date','hearing');$('caseNote').value=pick('note','brief');$('addCase').textContent='UPDATE CASE';$('addCase').classList.add('editing-case');let h=$('caseSection')?.querySelector('h2');if(h)h.textContent='✏️ EDIT CASE';let section=$('caseSection');if(section){section.classList.remove('hidden');section.style.display='block';window.scrollTo({top:section.getBoundingClientRect().top+window.scrollY-16,behavior:'smooth'});}let first=$('caseParties');if(first){setTimeout(()=>first.focus(),450)}window.history.replaceState(null,'','#edit-case');}
window.editCase=editCase;

function renderCases(){let q=String($('caseSearch')?.value||'').trim().toLowerCase();let matching=cases.map((c,i)=>({c,i})).filter(({c})=>[c.number,c.district,c.court,c.parties,c.type,c.date,c.note].some(v=>String(v||'').toLowerCase().includes(q)));$('caseList').innerHTML=matching.length?matching.map(({c,i})=>`<div class="case-item"><button type="button" class="case-number-link" data-open-case="${i}">${c.number}</button> — ${c.district||''} — ${c.court}<br>${c.parties||''} | ${c.type||''}<br>Next hearing: <b>${formatCaseDate(c.date)}</b><br><small>${c.note||''}</small><span class="case-actions"><button type="button" data-edit-case="${i}">EDIT</button><button type="button" data-delete-case="${i}">DELETE</button></span></div>`).join(''):''}
if($('caseList'))$('caseList').addEventListener('click',e=>{let edit=e.target.closest('[data-edit-case]'),del=e.target.closest('[data-delete-case]'),open=e.target.closest('[data-open-case]');if(edit){e.preventDefault();e.stopPropagation();window.editCase(Number(edit.dataset.editCase))}else if(del){e.preventDefault();e.stopPropagation();removeCase(Number(del.dataset.deleteCase))}else if(open){e.preventDefault();openCase(Number(open.dataset.openCase))}});document.addEventListener('click',e=>{let edit=e.target.closest?.('[data-edit-case]');if(edit&&!e.defaultPrevented){e.preventDefault();window.editCase(Number(edit.dataset.editCase))}});
if($('logoutBtn'))$('logoutBtn').onclick=async()=>{let result=await vaultClient.auth.signOut();if(result.error)return message(result.error.message);location.reload()};
if($('caseDistrict')){let opts=[...$('caseDistrict').options].slice(1);opts.sort((a,b)=>a.text.localeCompare(b.text));$('caseDistrict').innerHTML='<option value="">Select district</option>'+opts.map(o=>`<option value="${o.value}">${o.text}</option>`).join('')}

function openCaseEditModal(index){let c=cases[Number(index)];if(!c)return;let pick=(...keys)=>{for(let k of keys)if(c[k]!==undefined&&c[k]!==null&&String(c[k])!=='')return c[k];let key=Object.keys(c).find(k=>keys.some(x=>k.toLowerCase().includes(x.toLowerCase())));return key?c[key]:''};let modal=$('caseEditModal');if(!modal){modal=document.createElement('div');modal.id='caseEditModal';modal.className='case-modal';modal.innerHTML='<div class="case-modal-card edit-modal-card"><button type="button" class="case-modal-close" id="closeEditModal">×</button><h2>✏️ EDIT CASE</h2><div class="case-form"><select id="editCaseDistrict"></select><select id="editCaseCourt"></select><input id="editCaseParties" placeholder="Parties\' names"><input id="editCaseNumber" placeholder="Case number"><input id="editCaseType" placeholder="Case type / year"><label class="edit-date-label">Next Hearing Date<input id="editCaseDate" type="date" lang="en-US"></label><textarea id="editCaseNote" placeholder="Brief case note"></textarea><button type="button" id="saveEditedCase" class="primary">UPDATE CASE</button><button type="button" id="cancelEditedCase" class="ghost">CANCEL</button></div></div>';document.body.append(modal);$('closeEditModal').onclick=()=>modal.remove();$('cancelEditedCase').onclick=()=>modal.remove()}
let copyOptions=(from,to)=>$(to).innerHTML=$(from).innerHTML;copyOptions('caseDistrict','editCaseDistrict');copyOptions('caseCourt','editCaseCourt');let selectValue=(id,value)=>{let el=$(id),v=String(value||'');el.value=v;if(el.value!==v){let o=[...el.options].find(x=>x.text.trim()===v.trim()||x.text.toLowerCase()===v.toLowerCase());if(o)el.value=o.value}};selectValue('editCaseDistrict',pick('district'));selectValue('editCaseCourt',pick('court'));$('editCaseParties').value=pick('parties','party');$('editCaseNumber').value=pick('number','caseno');$('editCaseType').value=pick('type','year');$('editCaseDate').value=pick('date','hearing');$('editCaseNote').value=pick('note','brief');modal.classList.remove('hidden');$('saveEditedCase').onclick=()=>{let updated={district:$('editCaseDistrict').value,court:$('editCaseCourt').value,parties:$('editCaseParties').value.trim(),number:$('editCaseNumber').value.trim(),type:$('editCaseType').value.trim(),date:$('editCaseDate').value,note:$('editCaseNote').value.trim()};if(!updated.district||!updated.court||!updated.number||!updated.date)return alert('Enter district, court, case number and hearing date.');cases[Number(index)]=updated;localStorage.setItem('case-diary',JSON.stringify(cases));modal.remove();renderCases()}}
window.editCase=openCaseEditModal;

// Date search, missed-hearing correction notice, and app update shortcut.
function renderCorrection(){
  const today=localDateFor(new Date());
  const box=$('correctionResults'); if(!box)return;
  const found=cases.filter(c=>c.date&&c.date<today);
  box.innerHTML=found.length?'<h3>অতিবাহিত তারিখের মামলা</h3>'+found.map(c=>`<article class="find-case-item"><button class="case-number-link" onclick="openCase(${cases.indexOf(c)})">${c.number}</button><div><b>জেলা:</b> ${c.district||''}</div><div><b>আদালত:</b> ${c.court||''}</div><div><b>পক্ষ:</b> ${c.parties||''}</div><div><b>মামলার ধরন:</b> ${c.type||''}</div><div><b>ধার্য তারিখ:</b> ${formatCaseDate(c.date)}</div><p><b>নোট:</b> ${c.note||'কোনো নোট নেই।'}</p><button type="button" onclick="editCase(${cases.indexOf(c)})">EDIT DATE</button></article>`).join(''):'<p class="muted">কোনো অতিবাহিত তারিখের মামলা নেই।</p>';
}
if($('updateAppBtn'))$('updateAppBtn').onclick=()=>location.reload(true);
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{let t=$(btn.dataset.target);if(t)t.classList.remove('hidden');if(btn.dataset.target==='correctionSection'){t?.scrollIntoView({behavior:'smooth',block:'center'});renderCorrection();}}));

// Latest options and safer case deletion confirmation.
caseTypes.push('১৪৫ ধারার মামলা','রিভিশন মামলা','আপীল মামলা');
courts.unshift('ADM COURT','মহানগর দায়রা জজ আদালত','সিভিল জজ আদালত');
if($('caseType')) $('caseType').innerHTML='<option value="">Select case type</option>'+caseTypes.map(x=>`<option>${x}</option>`).join('');
if($('caseCourt')) $('caseCourt').innerHTML='<option value="">আদালত নির্বাচন করুন</option>'+courts.map(x=>`<option>${x}</option>`).join('');
function removeCase(i){
  const old=$('deleteCaseConfirm'); if(old)old.remove();
  const modal=document.createElement('div'); modal.id='deleteCaseConfirm';
  modal.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.72);padding:20px';
  modal.innerHTML='<div style="width:min(420px,100%);background:#151515;color:#fff;border:1px solid #444;border-radius:18px;padding:26px;box-shadow:0 18px 60px #000"><p style="font-size:20px;margin:0 0 24px">Do you want to delete this case?</p><div style="display:flex;gap:12px;justify-content:flex-end"><button type="button" id="cancelDeleteCase" style="background:#333;color:#fff;border:0;border-radius:10px;padding:12px 18px">CANCEL</button><button type="button" id="confirmDeleteCase" style="background:#dc3545;color:#fff;border:0;border-radius:10px;padding:12px 18px">DELETE</button></div></div>';
  document.body.append(modal);
  $('cancelDeleteCase').onclick=()=>modal.remove();
  $('confirmDeleteCase').onclick=()=>{cases.splice(Number(i),1);localStorage.setItem('case-diary',JSON.stringify(cases));modal.remove();renderCases()};
}

// Keep only the file-search control in the toolbar.
document.querySelector('.toolbar .upload')?.remove();
document.querySelector('.toolbar #filter')?.remove();
if($('searchBtn'))$('searchBtn').onclick=()=>{const q=String($('search')?.value||'').trim();render();if($('caseSearch')){$('caseSearch').value=q;renderCases()}if(q&&$('caseSection'))$('caseSection').scrollIntoView({behavior:'smooth',block:'start'})};

// Calendar menu: open the date picker immediately and list cases for the selected date.
if($('sideNav')&&!$('calendarMenuBtn')){let b=document.createElement('button');b.id='calendarMenuBtn';b.className='nav-item';b.innerHTML='📅 <span>CALENDAR</span>';let ref=document.querySelector('[data-target="correctionSection"]');ref?.before(b);let s=document.createElement('section');s.id='calendarSection';s.className='case-box find-case-box hidden';s.innerHTML='<h2>📅 CALENDAR</h2><p>তারিখ নির্বাচন করে ঐ তারিখের মামলাগুলো দেখুন।</p><div class="find-date-row"><label for="calendarDate">Select date</label><input id="calendarDate" type="date" /></div><div id="calendarResults"><p class="muted">Select a date to view cases.</p></div>';document.querySelector('.app-content')?.append(s);b.onclick=()=>{s.classList.remove('hidden');s.scrollIntoView({behavior:'smooth',block:'center'});let d=$('calendarDate');d.value=localDateFor(new Date());d.focus();try{d.showPicker?.()}catch(e){};let found=cases.filter(c=>c.date===d.value);$('calendarResults').innerHTML=found.length?found.map(c=>`<article class="find-case-item"><button class="case-number-link" onclick="openCase(${cases.indexOf(c)})">${c.number}</button><div><b>${c.district||''}</b> — ${c.court||''}</div><div>${c.parties||''} | ${c.type||''}</div><p>${c.note||'No note added.'}</p></article>`).join(''):'<p class="muted">No cases found for this date.</p>'};}

// WARNING: notify with ringtone and browser notification two days before a hearing at 10:10.
if($('sideNav')&&!$('warningMenuBtn')){
  const warningBtn=document.createElement('button'); warningBtn.id='warningMenuBtn'; warningBtn.className='nav-item'; warningBtn.innerHTML='⚠ <span>WARNING</span>';
  const correctionBtn=document.querySelector('[data-target="correctionSection"]'); correctionBtn?.before(warningBtn);
  const warningSection=document.createElement('section'); warningSection.id='warningSection'; warningSection.className='case-box hidden';
  warningSection.innerHTML='<h2>⚠ WARNING</h2><p>ধার্য তারিখের ২ দিন আগে সকাল ১০:১০-এ রিংটন ও নোটিফিকেশনের মাধ্যমে জানানো হবে।</p><div id="warningResults"><p class="muted">কোনো মামলা দুই দিন পর ধার্য নেই।</p></div>';
  document.querySelector('.app-content')?.append(warningSection);
  const renderWarnings=()=>{const today=new Date();today.setHours(0,0,0,0);const found=cases.filter(c=>{if(!c.date)return false;const d=new Date(c.date+'T00:00:00');return Math.round((d-today)/86400000)===2});const box=$('warningResults');if(box)box.innerHTML=found.length?found.map(c=>`<article class="find-case-item"><b>${c.number||''}</b><div><b>জেলা:</b> ${c.district||''}</div><div><b>আদালত:</b> ${c.court||''}</div><div><b>পক্ষ:</b> ${c.parties||''}</div><div><b>মামলার ধরন:</b> ${c.type||''}</div><div><b>ধার্য তারিখ:</b> ${formatCaseDate(c.date)}</div><p><b>নোট:</b> ${c.note||'কোনো নোট নেই।'}</p></article>`).join(''):'<p class="muted">কোনো মামলা দুই দিন পর ধার্য নেই।</p>'};
  warningBtn.onclick=async()=>{warningSection.classList.remove('hidden');warningSection.scrollIntoView({behavior:'smooth',block:'center'});renderWarnings();if('Notification' in window&&Notification.permission==='default')await Notification.requestPermission();};
  setInterval(()=>{const now=new Date();if(now.getHours()!==10||now.getMinutes()!==10)return;const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());cases.forEach(c=>{if(!c.date)return;const d=new Date(c.date+'T00:00:00');if(Math.round((d-today)/86400000)!==2)return;const key=`warning-${c.number}-${c.date}`;if(localStorage.getItem(key))return;notifyVault('CASE DIARY WARNING',`${c.number||''} — ${c.court||''} — ধার্য তারিখ ${formatCaseDate(c.date)}`,true);localStorage.setItem(key,'1');});},15000);
}
// Re-render calendar results whenever the user selects a different date.
if($('calendarDate')) $('calendarDate').onchange=()=>{const value=$('calendarDate').value;const found=cases.filter(c=>c.date===value);$('calendarResults').innerHTML=found.length?found.map(c=>`<article class="find-case-item"><button class="case-number-link" onclick="openCase(${cases.indexOf(c)})">${c.number}</button><div><b>${c.district||''}</b> — ${c.court||''}</div><div>${c.parties||''} | ${c.type||''}</div><p>${c.note||'No note added.'}</p></article>`).join(''):'<p class="muted">No cases found for this date.</p>'};

// Put one clearly clickable calendar icon on every date field.
function addDatePickerIcons(){document.querySelectorAll('input[type="date"]').forEach(input=>{if(input.dataset.calendarIcon)return;let host=document.createElement('span');host.className='date-picker-host';input.parentNode.insertBefore(host,input);host.append(input);let icon=document.createElement('button');icon.type='button';icon.className='date-picker-icon';icon.textContent='📅';icon.title='Open date picker';icon.setAttribute('aria-label','Open date picker');icon.onclick=e=>{e.preventDefault();e.stopPropagation();input.focus();try{input.showPicker?.()}catch(_){input.click()}};host.append(icon);input.dataset.calendarIcon='1'});}
addDatePickerIcons();new MutationObserver(addDatePickerIcons).observe(document.body,{childList:true,subtree:true});
document.querySelector('[data-target="findCaseSection"]')?.remove();$('findCaseSection')?.remove();

// MONTH menu: show every case scheduled in the selected month.
if($('monthMenuBtn')&&$('monthButtons')){
  const monthNames=['january','february','march','april','may','june','july','august','september','october','november','december'];
  const monthResults=$('monthResults');
  $('monthButtons').innerHTML=monthNames.map((name,index)=>`<button type="button" class="month-button" data-month-index="${index}">${name}</button>`).join('');
  const renderMonthCases=monthIndex=>{
    const found=cases.filter(c=>{if(!c.date)return false;const d=new Date(c.date+'T00:00:00');return !Number.isNaN(d.getTime())&&d.getMonth()===monthIndex});
    monthResults.innerHTML=found.length
      ? `<h3>${monthNames[monthIndex]} মাসের মামলা (${found.length})</h3>`+found.map(c=>`<article class="find-case-item"><button class="case-number-link" onclick="openCase(${cases.indexOf(c)})">${c.number||'নম্বর নেই'}</button><div><b>জেলা:</b> ${c.district||''}</div><div><b>আদালত:</b> ${c.court||''}</div><div><b>পক্ষ:</b> ${c.parties||''}</div><div><b>মামলার ধরন:</b> ${c.type||''}</div><div><b>ধার্য তারিখ:</b> ${formatCaseDate(c.date)}</div><p><b>নোট:</b> ${c.note||'কোনো নোট নেই।'}</p></article>`).join('')
      : `<p class="muted">${monthNames[monthIndex]} মাসে কোনো মামলা পাওয়া যায়নি।</p>`;
  };
  $('monthButtons').querySelectorAll('.month-button').forEach(button=>button.onclick=()=>renderMonthCases(Number(button.dataset.monthIndex)));
  $('monthMenuBtn').onclick=()=>{$('monthSection').classList.remove('hidden');$('monthSection').scrollIntoView({behavior:'smooth',block:'center'});};
}


// GM DIARY branding and red case dates
(()=>{document.title='GM DIARY';document.querySelectorAll('.brand h1,.side-title').forEach(el=>el.textContent='GM DIARY');const style=document.createElement('style');style.textContent='.case-item b,.find-case-item div:nth-of-type(5),.case-detail-row:last-of-type b{color:#ef4444!important}';document.head.append(style);})();


// MONTH menu colors
(()=>{const style=document.createElement('style');style.textContent='#monthSection{background:#000!important;color:#fff!important}#monthSection h2,#monthSection h3,#monthSection p,#monthSection label,#monthResults{color:#fff!important}#monthButtons .month-button{background:#fff!important;color:#000!important}';document.head.append(style);})();


// Ensure month names are white on black buttons
(()=>{const style=document.createElement('style');style.textContent='#monthButtons .month-button{background:#000!important;color:#fff!important;border:1px solid #fff!important}';document.head.append(style);})();


// CONTACT menu
(()=>{
  if(document.getElementById('contactMenuBtn'))return;
  const nav=document.getElementById('sideNav');
  if(!nav)return;
  const btn=document.createElement('button');
  btn.id='contactMenuBtn';btn.className='nav-item';btn.type='button';btn.innerHTML='☎ <span>CONTACT</span>';
  const ref=nav.querySelector('[data-target="correctionSection"]')||nav.lastElementChild;
  ref?.before(btn);
  const section=document.createElement('section');
  section.id='contactSection';section.className='case-box hidden';
  section.innerHTML='<h2>☎ CONTACT</h2><div class="contact-card"><h3>GM IBRAHIM HOSSAIN</h3><p>ADVOCATE</p><p>JUDGE COURT, GAZIPUR.</p><p>PH- <a href="tel:01711278257">01711278257</a></p></div>';
  document.querySelector('.app-content')?.append(section);
  btn.onclick=()=>{section.classList.remove('hidden');section.scrollIntoView({behavior:'smooth',block:'center'});nav.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));btn.classList.add('active');};
  const style=document.createElement('style');
  style.textContent='#contactSection{background:#000!important;color:#fff!important}#contactSection h2,#contactSection p{color:#fff!important}.contact-card{background:#000!important;color:#fff!important;text-align:center;padding:24px;border-radius:14px}.contact-card h3{color:#00f!important;margin:0 0 14px}.contact-card p{color:#fff!important;margin:8px 0}.contact-card a{color:#f00!important;font-weight:700;text-decoration:none}';
  document.head.append(style);
})();


// ADD FILES menu: open the existing secure uploader for documents, images and videos.
(()=>{
  const input=$('fileInput'),nav=$('sideNav');
  if(!input||!nav||$('addFilesMenuBtn'))return;
  input.setAttribute('accept','.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif,.webp,.svg,.mp4,.mov,.avi,.mkv,.webm,video/*,image/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  const btn=document.createElement('button');
  btn.id='addFilesMenuBtn';btn.className='nav-item';btn.type='button';btn.innerHTML='＋ <span>ADD FILES</span>';
  const ref=nav.querySelector('[data-target="filesSection"]')||nav.querySelector('.side-caption');
  ref?.after(btn);
  btn.onclick=()=>{input.value='';input.click()};
  input.onchange=e=>{if(e.target.files?.length)addFiles(e.target.files)};
})();


// Ensure ADD FILES works even when the original toolbar input is hidden or removed.
(()=>{
  let input=$('fileInput');
  if(!input){input=document.createElement('input');input.id='fileInput';input.type='file';input.multiple=true;document.body.append(input)}
  input.style.display='none';
  input.accept='.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif,.webp,.svg,.mp4,.mov,.avi,.mkv,.webm,video/*,image/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const nav=$('sideNav'),btn=$('addFilesMenuBtn');
  if(nav&&!btn){const b=document.createElement('button');b.id='addFilesMenuBtn';b.className='nav-item';b.type='button';b.innerHTML='＋ <span>ADD FILES</span>';const ref=nav.querySelector('[data-target="filesSection"]')||nav.querySelector('.side-caption');ref?.after(b);b.onclick=()=>{input.value='';input.click()}}
  input.onchange=e=>{if(e.target.files?.length)addFiles(e.target.files)};
})();

// Privacy Policy, Terms of Use and Activity History
(() => {
  const nav = document.getElementById('sideNav');
  const root = document.querySelector('.app-content');
  if (!nav || !root || document.getElementById('privacyMenuBtn')) return;

  const makeButton = (id, text, icon) => {
    const b = document.createElement('button');
    b.id = id;
    b.className = 'nav-item';
    b.type = 'button';
    b.innerHTML = `${icon} <span>${text}</span>`;
    nav.appendChild(b);
    return b;
  };

  const activityBtn = makeButton('activityMenuBtn', 'ACTIVITY HISTORY', '▤');
  const privacyBtn = makeButton('privacyMenuBtn', 'PRIVACY & TERMS', '▣');

  const activity = document.createElement('section');
  activity.id = 'activitySection';
  activity.className = 'case-box hidden';
  activity.innerHTML = `
    <h2>▤ ACTIVITY HISTORY</h2>
    <p>আপনার account-এর file activity এখানে দেখা যাবে।</p>
    <div id="activityResults"><p class="muted">Loading...</p></div>
  `;

  const privacy = document.createElement('section');
  privacy.id = 'privacySection';
  privacy.className = 'case-box hidden';
  privacy.innerHTML = `
    <h2>▣ PRIVACY POLICY & TERMS OF USE</h2>
    <div class="policy-card">
      <h3>Privacy Policy</h3>
      <p>
        GM DIARY আপনার account-এর ফাইল ও মামলা-সংক্রান্ত তথ্য ব্যক্তিগতভাবে সংরক্ষণ করে।
        প্রতিটি user কেবল নিজের অনুমোদিত তথ্য দেখতে পারে।
        তথ্য অন্য কারও কাছে বিক্রি বা প্রকাশ করা হয় না।
      </p>

      <h3>Terms of Use</h3>
      <p>
        এই অ্যাপ আইনজীবীর ব্যক্তিগত পেশাগত ব্যবহারের জন্য।
        নিজের password গোপন রাখুন এবং অন্যের account ব্যবহার করবেন না।
        বেআইনি বা অননুমোদিত তথ্য সংরক্ষণ করা যাবে না।
      </p>

      <p class="policy-date">Last updated: 21 December 2026</p>
    </div>
  `;

  root.append(activity, privacy);

  activityBtn.onclick = async () => {
    activity.classList.remove('hidden');
    activity.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const box = document.getElementById('activityResults');
    const { data: { user } } = await vaultClient.auth.getUser();

    const { data, error } = await vaultClient
      .from('activity_history')
      .select('action,target,created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) {
      box.innerHTML = '<p class="muted">Activity history is not available yet.</p>';
      return;
    }

    box.innerHTML = data.length
      ? data.map(item => `
          <article class="find-case-item">
            <b>${item.action}</b>
            <div>${item.target || ''}</div>
            <p>${new Date(item.created_at).toLocaleString('en-BD')}</p>
          </article>
        `).join('')
      : '<p class="muted">No activity recorded yet.</p>';
  };

  privacyBtn.onclick = () => {
    privacy.classList.remove('hidden');
    privacy.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const style = document.createElement('style');
  style.textContent = `
    #privacySection,
    #activitySection {
      background: #000 !important;
      color: #fff !important;
    }

    .policy-card {
      background: #111;
      border: 1px solid #333;
      border-radius: 14px;
      padding: 18px;
      line-height: 1.7;
    }

    .policy-card h3 {
      color: #60a5fa;
    }

    .policy-card p {
      color: #fff;
    }

    .policy-date {
      color: #aaa !important;
      font-size: 12px;
    }
  `;

  document.head.appendChild(style);
})();

// Privacy Policy, Terms of Use and Activity History
(() => {
  const nav = document.getElementById('sideNav');
  const root = document.querySelector('.app-content');

  if (!nav || !root || document.getElementById('privacyMenuBtn')) return;

  const makeButton = (id, text, icon) => {
    const button = document.createElement('button');
    button.id = id;
    button.className = 'nav-item';
    button.type = 'button';
    button.innerHTML = `${icon} <span>${text}</span>`;
    nav.appendChild(button);
    return button;
  };

  const activityButton = makeButton(
    'activityMenuBtn',
    'ACTIVITY HISTORY',
    '▤'
  );

  const privacyButton = makeButton(
    'privacyMenuBtn',
    'PRIVACY & TERMS',
    '▣'
  );

  const activitySection = document.createElement('section');
  activitySection.id = 'activitySection';
  activitySection.className = 'case-box hidden';
  activitySection.innerHTML = `
    <h2>▤ ACTIVITY HISTORY</h2>
    <p>আপনার account-এর file activity এখানে দেখা যাবে।</p>
    <div id="activityResults">
      <p class="muted">Loading...</p>
    </div>
  `;

  const privacySection = document.createElement('section');
  privacySection.id = 'privacySection';
  privacySection.className = 'case-box hidden';
  privacySection.innerHTML = `
    <h2>▣ PRIVACY POLICY & TERMS OF USE</h2>

    <div class="policy-card">
      <h3>Privacy Policy</h3>
      <p>
        GM DIARY আপনার account-এর ফাইল ও মামলা-সংক্রান্ত তথ্য
        ব্যক্তিগতভাবে সংরক্ষণ করে। প্রতিটি user কেবল নিজের অনুমোদিত
        তথ্য দেখতে পারে। তথ্য অন্য কারও কাছে বিক্রি বা প্রকাশ করা হয় না।
      </p>

      <h3>Terms of Use</h3>
      <p>
        এই অ্যাপ আইনজীবীর ব্যক্তিগত পেশাগত ব্যবহারের জন্য।
        নিজের password গোপন রাখুন এবং অন্যের account ব্যবহার করবেন না।
        বেআইনি বা অননুমোদিত তথ্য সংরক্ষণ করা যাবে না।
      </p>

      <p class="policy-date">
        Last updated: 21 December 2026
      </p>
    </div>
  `;

  root.append(activitySection, privacySection);

  activityButton.onclick = async () => {
    activitySection.classList.remove('hidden');
    activitySection.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    const box = document.getElementById('activityResults');
    const {
      data: { user }
    } = await vaultClient.auth.getUser();

    const { data, error } = await vaultClient
      .from('activity_history')
      .select('action,target,created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) {
      box.innerHTML =
        '<p class="muted">Activity history is not available yet.</p>';
      return;
    }

    box.innerHTML = data.length
      ? data
          .map(
            item => `
              <article class="find-case-item">
                <b>${item.action}</b>
                <div>${item.target || ''}</div>
                <p>
                  ${new Date(item.created_at).toLocaleString('en-BD')}
                </p>
              </article>
            `
          )
          .join('')
      : '<p class="muted">No activity recorded yet.</p>';
  };

  privacyButton.onclick = () => {
    privacySection.classList.remove('hidden');
    privacySection.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  const style = document.createElement('style');

  style.textContent = `
    #privacySection,
    #activitySection {
      background: #000 !important;
      color: #fff !important;
    }

    .policy-card {
      background: #111;
      border: 1px solid #333;
      border-radius: 14px;
      padding: 18px;
      line-height: 1.7;
    }

    .policy-card h3 {
      color: #60a5fa;
    }

    .policy-card p {
      color: #fff;
    }

    .policy-date {
      color: #aaa !important;
      font-size: 12px;
    }
  `;

  document.head.appendChild(style);
})();
// Final ADD FILES menu fallback
setTimeout(()=>{const nav=document.getElementById('sideNav');if(!nav||document.getElementById('addFilesMenuBtn'))return;let input=document.getElementById('fileInput');if(!input){input=document.createElement('input');input.id='fileInput';input.type='file';input.multiple=true;document.body.append(input)}input.style.display='none';input.accept='.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.webp,.svg,.mp4,.mov,.avi,.mkv,.webm,video/*,image/*,application/pdf';let b=document.createElement('button');b.id='addFilesMenuBtn';b.className='nav-item';b.type='button';b.innerHTML='＋ <span>ADD FILES</span>';nav.querySelector('.side-caption')?.after(b);b.onclick=()=>{input.value='';input.click()};input.onchange=e=>e.target.files?.length&&addFiles(e.target.files)},1000);

// Privacy Policy, Terms of Use and Activity History
(() => {
  const nav = document.getElementById('sideNav');
  const root = document.querySelector('.app-content');

  if (!nav || !root || document.getElementById('privacyMenuBtn')) return;

  const makeButton = (id, text, icon) => {
    const button = document.createElement('button');
    button.id = id;
    button.className = 'nav-item';
    button.type = 'button';
    button.innerHTML = `${icon} <span>${text}</span>`;
    nav.appendChild(button);
    return button;
  };

  const activityButton = makeButton(
    'activityMenuBtn',
    'ACTIVITY HISTORY',
    '▤'
  );

  const privacyButton = makeButton(
    'privacyMenuBtn',
    'PRIVACY & TERMS',
    '▣'
  );

  const activitySection = document.createElement('section');
  activitySection.id = 'activitySection';
  activitySection.className = 'case-box hidden';
  activitySection.innerHTML = `
    <h2>▤ ACTIVITY HISTORY</h2>
    <p>আপনার account-এর file activity এখানে দেখা যাবে।</p>
    <div id="activityResults">
      <p class="muted">Loading...</p>
    </div>
  `;

  const privacySection = document.createElement('section');
  privacySection.id = 'privacySection';
  privacySection.className = 'case-box hidden';
  privacySection.innerHTML = `
    <h2>▣ PRIVACY POLICY & TERMS OF USE</h2>

    <div class="policy-card">
      <h3>Privacy Policy</h3>
      <p>
        GM DIARY আপনার account-এর ফাইল ও মামলা-সংক্রান্ত তথ্য
        ব্যক্তিগতভাবে সংরক্ষণ করে। প্রতিটি user কেবল নিজের অনুমোদিত
        তথ্য দেখতে পারে। তথ্য অন্য কারও কাছে বিক্রি বা প্রকাশ করা হয় না।
      </p>

      <h3>Terms of Use</h3>
      <p>
        এই অ্যাপ আইনজীবীর ব্যক্তিগত পেশাগত ব্যবহারের জন্য।
        নিজের password গোপন রাখুন এবং অন্যের account ব্যবহার করবেন না।
        বেআইনি বা অননুমোদিত তথ্য সংরক্ষণ করা যাবে না।
      </p>

      <p class="policy-date">
        Last updated: 21 December 2026
      </p>
    </div>
  `;

  root.append(activitySection, privacySection);

  activityButton.onclick = async () => {
    activitySection.classList.remove('hidden');
    activitySection.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    const box = document.getElementById('activityResults');
    const {
      data: { user }
    } = await vaultClient.auth.getUser();

    const { data, error } = await vaultClient
      .from('activity_history')
      .select('action,target,created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) {
      box.innerHTML =
        '<p class="muted">Activity history is not available yet.</p>';
      return;
    }

    box.innerHTML = data.length
      ? data
          .map(
            item => `
              <article class="find-case-item">
                <b>${item.action}</b>
                <div>${item.target || ''}</div>
                <p>
                  ${new Date(item.created_at).toLocaleString('en-BD')}
                </p>
              </article>
            `
          )
          .join('')
      : '<p class="muted">No activity recorded yet.</p>';
  };

  privacyButton.onclick = () => {
    privacySection.classList.remove('hidden');
    privacySection.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  const style = document.createElement('style');

  style.textContent = `
    #privacySection,
    #activitySection {
      background: #000 !important;
      color: #fff !important;
    }

    .policy-card {
      background: #111;
      border: 1px solid #333;
      border-radius: 14px;
      padding: 18px;
      line-height: 1.7;
    }

    .policy-card h3 {
      color: #60a5fa;
    }

    .policy-card p {
      color: #fff;
    }

    .policy-date {
      color: #aaa !important;
      font-size: 12px;
    }
  `;

  document.head.appendChild(style);
})();


// Court list update
const updatedCourtNames=['জেলা ও দায়রা জজ আদালত','অতিরিক্ত জেলা ও দায়রা জজ আদালত','যুগ্ম জেলা ও দায়রা জজ আদালত','সিনিয়র সিভিল জজ আদালত','সিভিল জজ আদালত','মহানগর দায়রা জজ আদালত','অতিরিক্ত মহানগর দায়রা জজ আদালত','যুগ্ম মহানগর দায়রা জজ আদালত','চিফ মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত','অতিরিক্ত চিফ মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত','মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত','স্পেশাল মেট্রোপলিটন ম্যাজিস্ট্রেট আদালত','চিফ জুডিসিয়াল ম্যাজিস্ট্রেট আদালত','অতিরিক্ত চিফ জুডিসিয়াল ম্যাজিস্ট্রেট আদালত','জুডিসিয়াল ম্যাজিস্ট্রেট আদালত','অর্থঋণ আদালত','পারিবারিক আদালত','বিশেষ জজ আদালত','সিনিয়র স্পেশাল জজ আদালত','মেট্রোপলিটন সিনিয়র স্পেশাল জজ আদালত','বিশেষ ট্রাইব্যুনাল','মহানগর বিশেষ ট্রাইব্যুনাল','দ্রুত বিচার ট্রাইব্যুনাল','নারী ও শিশু নির্যাতন দমন ট্রাইব্যুনাল','জননিরাপত্তা বিঘ্নকারী অপরাধ দমন ট্রাইব্যুনাল','সন্ত্রাসবিরোধী বিশেষ ট্রাইব্যুনাল','মানব পাচার অপরাধ দমন ট্রাইব্যুনাল','সাইবার অপরাধ দমন ট্রাইব্যুনাল','ল্যান্ড সার্ভে ট্রাইব্যুনাল','ল্যান্ড সার্ভে আপিল ট্রাইব্যুনাল','দেউলিয়া বিষয়ক আদালত','আরবিট্রেশন আদালত','পরিবেশ আদালত','পরিবেশ আপিল আদালত','শিশু আদালত','শ্রম আদালত','শ্রম আপিল ট্রাইব্যুনাল','প্রশাসনিক ট্রাইব্যুনাল','প্রশাসনিক আপিল ট্রাইব্যুনাল','কর আপিল ট্রাইব্যুনাল','কাস্টমস, এক্সাইজ ও ভ্যাট আপিল ট্রাইব্যুনাল','নির্বাচনী ট্রাইব্যুনাল','বিদ্যুৎ আদালত','মাদকদ্রব্য অপরাধ সংক্রান্ত বিশেষ আদালত','মানি লন্ডারিং সংক্রান্ত বিশেষ জজ আদালত','নির্বাহী ম্যাজিষ্ট্রেট আদালত','রাজস্ব আদালত','সহকারী কমিশনার ভূমি'];if($('caseCourt'))$('caseCourt').innerHTML='<option value="">আদালত নির্বাচন করুন</option>'+updatedCourtNames.map(n=>'<option value="'+n+'">'+n+'</option>').join('');
// Updated case type options
const updatedCaseTypes=['স্বত্ব মোকদ্দমা','ঘোষণামূলক মোকদ্দমা','নিষেধাজ্ঞা মোকদ্দমা','দখল উদ্ধারের মোকদ্দমা','চুক্তি বাস্তবায়নের মোকদ্দমা (বায়নানামা সংক্রান্ত)','বণ্টন বা অংশীদারি মোকদ্দমা','ক্ষতিপূরণের মোকদ্দমা','প্রতিনিধিত্বমূলক মোকদ্দমা','জি.আর. মামলা','সি.আর. মামলা','দায়রা মামলা','চেক ডিজঅনারজনিত মামলা','প্রতারণা ও বিশ্বাসভঙ্গজনিত মামলা','মানহানির মামলা','অর্থঋণ মোকদ্দমা','অর্থঋণ জারি মামলা','ভরণপোষণের মামলা','দেনমোহরের মামলা','তালাকজনিত মামলা','অভিভাবকত্ব সংক্রান্ত মামলা','নারী ও শিশু নির্যাতন দমন আইনের মামলা','মাদকদ্রব্য নিয়ন্ত্রণ আইনের মামলা','দুর্নীতি দমন কমিশনের মামলা','সাইবার নিরাপত্তা আইনের মামলা','শ্রম আদালতের মামলা','পরিবেশ আদালতের মামলা','১৪৫ ধারার দখল বিরোধের মামলা','নামজারি/মিস আপিল মামলা','জমি অধিগ্রহণ সংক্রান্ত মামলা','রিট মামলা (হাইকোর্ট বিভাগ)','আপিল মামলা (আপিল বিভাগ)','কোম্পানি আদালতের মামলা','সালিশি মামলা','নির্বাচনী ট্রাইব্যুনালের মামলা','পেনাল কোডের মামলা','ভুমি অপরাধ প্রতিরোধ আইনের মামলা','কোম্পানী সম্পর্কীত মামলা'];
if($('caseType'))$('caseType').innerHTML='<option value="">Select case type</option>'+updatedCaseTypes.map(x=>`<option value="${x}">${x}</option>`).join('');
function caseToast(x){let t=document.getElementById('caseToast');if(t)t.remove();t=document.createElement('div');t.id='caseToast';t.textContent=x;t.style='position:fixed;top:20px;left:50%;z-index:9999;background:#16a34a;color:#fff;padding:12px 24px;border-radius:10px;font-weight:700';document.body.append(t);setTimeout(()=>t.remove(),1800)}
function removeCase(i){if(!confirm('Do you want to delete this case?'))return;cases.splice(Number(i),1);localStorage.setItem('case-diary',JSON.stringify(cases));renderCases();caseToast('DELETED')}
let sb=document.getElementById('addCase');if(sb){let os=sb.onclick;sb.onclick=async function(e){let ok=$('caseDistrict')?.value&&$('caseCourt')?.value&&$('caseNumber')?.value.trim()&&$('caseDate')?.value;if(!ok)return os?.call(this,e);let r=await os?.call(this,e);caseToast('SAVED');return r}}
 // VIEW FILES: hide files until opened from the menu. (()=>{const hide=()=>['fileGrid','dropZone','emptyState'].forEach(id=>$(id)?.classList.add('hidden'));const show=()=>{['fileGrid','dropZone','emptyState'].forEach(id=>$(id)?.classList.remove('hidden'));if(typeof render==='function')render()};if(!$('viewFilesMenuBtn')&&$('sideNav')){const b=document.createElement('button');b.id='viewFilesMenuBtn';b.className='nav-item';b.innerHTML='📂 <span>VIEW FILES</span>';const r=document.querySelector('[data-target="caseSection"]');if(r)r.before(b);else $('sideNav').append(b);b.onclick=()=>{show();$('dropZone')?.scrollIntoView({behavior:'smooth',block:'start'});document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));b.classList.add('active')}}hide()})();
 // FIX VIEW FILES: hide the complete files panel until the menu is opened. (()=>{const init=()=>{const nav=$('sideNav'),grid=$('fileGrid');if(!nav||!grid)return false;let root=grid.closest('section,.box,.file-box')||grid.parentElement;const hide=()=>{grid.classList.add('hidden');$('dropZone')?.classList.add('hidden');$('emptyState')?.classList.add('hidden');root?.classList.add('hidden')};const show=()=>{root?.classList.remove('hidden');grid.classList.remove('hidden');$('dropZone')?.classList.remove('hidden');$('emptyState')?.classList.remove('hidden');if(typeof render==='function')render();root?.scrollIntoView({behavior:'smooth',block:'start'})};let b=$('viewFilesMenuBtn');if(!b){b=document.createElement('button');b.id='viewFilesMenuBtn';b.className='nav-item';b.type='button';b.innerHTML='📂 <span>VIEW FILES</span>';nav.append(b)}b.onclick=()=>{show();nav.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));b.classList.add('active')};hide();return true};if(!init()){let n=0,t=setInterval(()=>{if(init()||++n>20)clearInterval(t)},250)}})();
// Functional VIEW FILES menu
(()=>{const init=()=>{const nav=document.getElementById('sideNav'),grid=document.getElementById('fileGrid');if(!nav||!grid)return false;const ids=['fileGrid','dropZone','emptyState'];const hide=()=>ids.forEach(id=>document.getElementById(id)?.classList.add('hidden'));const show=()=>{ids.forEach(id=>document.getElementById(id)?.classList.remove('hidden'));if(typeof render==='function')render();grid.scrollIntoView({behavior:'smooth',block:'start'})};let b=document.getElementById('viewFilesMenuBtn');if(!b){b=document.createElement('button');b.id='viewFilesMenuBtn';b.className='nav-item';b.type='button';b.innerHTML='📂 <span>VIEW FILES</span>';const a=nav.querySelector('[data-target="caseSection"]');if(a)a.before(b);else nav.appendChild(b)}b.onclick=()=>{show();nav.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));b.classList.add('active')};hide();return true};if(!init()){let n=0,t=setInterval(()=>{if(init()||++n>40)clearInterval(t)},250)}})();

// Mobile custom calendar
(()=>{const i=document.getElementById('caseDate'),b=document.getElementById('caseDateBtn'),p=document.getElementById('caseCalendar');if(!i||!b||!p)return;let d=new Date();function draw(){let y=d.getFullYear(),m=d.getMonth(),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();let days=['Su','Mo','Tu','We','Th','Fr','Sa'];p.innerHTML='<div class=cal-head><button type=button id=calPrev>‹</button><b>'+d.toLocaleString('en',{month:'long'})+' '+y+'</b><button type=button id=calNext>›</button></div><div class=cal-grid>'+days.map(x=>'<b>'+x+'</b>').join('')+Array(f).fill('<span></span>').join('')+Array.from({length:n},(_,k)=>'<button type=button data-day=\"'+(k+1)+'\">'+(k+1)+'</button>').join('')+'</div>';p.classList.remove('hidden');p.querySelector('#calPrev').onclick=()=>{d.setMonth(d.getMonth()-1);draw()};p.querySelector('#calNext').onclick=()=>{d.setMonth(d.getMonth()+1);draw()};p.querySelectorAll('[data-day]').forEach(x=>x.onclick=()=>{i.value=y+'-'+String(m+1).padStart(2,'0')+'-'+String(x.dataset.day).padStart(2,'0');p.classList.add('hidden')})}b.onclick=draw;i.onclick=draw})();

// Startup repair for corrupted accessibility text in index(1).html
(()=>{const clean=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const rm=[];while(n=w.nextNode()){let t=n.nodeValue||'';if(t.includes('container')||t.includes('text < section')||t.includes('github.com/'))rm.push(n)}rm.forEach(x=>x.remove());document.getElementById('loginPanel')?.classList.remove('hidden');document.getElementById('setupPanel')?.classList.add('hidden')};clean();setTimeout(clean,300)})();

// Live MONTH actions for the file actually loaded by index(1).html
(()=>{const boot=()=>{const box=document.getElementById('monthResults');if(!box)return;const paint=()=>{box.querySelectorAll('.find-case-item').forEach(card=>{if(card.querySelector('.month-case-actions'))return;const link=card.querySelector('.case-number-link');if(!link)return;const n=link.textContent.trim();const i=cases.findIndex(c=>String(c.number||'').trim()===n);const row=document.createElement('div');row.className='month-case-actions';row.innerHTML='<button type="button" class="month-edit">EDIT</button><button type="button" class="month-delete">DELETE</button>';card.append(row);row.querySelector('.month-edit').onclick=()=>{if(i>=0&&window.editCase)window.editCase(i);let s=card.querySelector('.month-status')||document.createElement('div');s.className='month-status';s.textContent='EDITED';if(!s.parentNode)card.append(s)};row.querySelector('.month-delete').onclick=()=>{if(i<0||!confirm('Do you want to delete this case?'))return;cases.splice(i,1);localStorage.setItem('case-diary',JSON.stringify(cases));card.remove();let s=document.createElement('div');s.className='month-status';s.textContent='DELETED';box.prepend(s)}})};paint();new MutationObserver(paint).observe(box,{childList:true,subtree:true})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();setTimeout(boot,1000)})();

// Direct MONTH card actions
(()=>{const init=()=>{const box=document.getElementById('monthResults');if(!box||box.dataset.actions)return;box.dataset.actions='1';const paint=()=>box.querySelectorAll('.find-case-item').forEach(card=>{if(card.querySelector('.month-actions'))return;const num=card.querySelector('.case-number-link')?.textContent.trim();const i=cases.findIndex(c=>String(c.number||'').trim()===num);const a=document.createElement('div');a.className='month-actions';a.innerHTML='<button type="button">EDIT</button><button type="button">DELETE</button>';card.append(a);a.children[0].onclick=()=>{if(i>=0)editCase(i);let s=document.createElement('strong');s.textContent='EDITED';card.append(s)};a.children[1].onclick=()=>{if(i<0||!confirm('Do you want to delete this case?'))return;cases.splice(i,1);localStorage.setItem('case-diary',JSON.stringify(cases));card.remove();let s=document.createElement('strong');s.textContent='DELETED';box.prepend(s)}});new MutationObserver(paint).observe(box,{childList:true,subtree:true});paint()};setTimeout(init,0);setTimeout(init,1000)})();

// Ensure only one MONTH action row per case.
(()=>{const clean=()=>document.querySelectorAll('#monthResults .find-case-item').forEach(card=>{const rows=card.querySelectorAll('.month-actions,.month-case-actions');rows.forEach((r,i)=>{if(i>0)r.remove()})});setInterval(clean,300);clean()})();


// Remove any duplicate MONTH action rows, regardless of their class names.
(()=>{const clean=()=>document.querySelectorAll('#monthResults .find-case-item').forEach(card=>{const buttons=[...card.querySelectorAll('button')];const edits=buttons.filter(b=>b.textContent.trim()==='EDIT');const dels=buttons.filter(b=>b.textContent.trim()==='DELETE');const rows=[...new Set([...edits.slice(1),...dels.slice(1)].map(b=>b.parentElement).filter(r=>r&&r!==card))];rows.forEach(r=>r.remove())});clean();setInterval(clean,500)})();


/* Prevent the older duplicate MONTH action row from displaying. */
(()=>{const s=document.createElement('style');s.textContent='.month-case-actions{display:none!important}';document.head.append(s)})();


/* Hide legacy duplicate MONTH action row; keep one functional row. */
(()=>{const s=document.createElement('style');s.textContent='.month-case-actions{display:none!important}';document.head.append(s)})();


// Hard guarantee: keep only one MONTH EDIT/DELETE row per case.
(()=>{const trim=()=>document.querySelectorAll('#monthResults .find-case-item').forEach(card=>{const rows=[...card.children].filter(x=>{const t=x.textContent.trim();return t.includes('EDIT')&&t.includes('DELETE')});rows.slice(1).forEach(x=>x.remove())});trim();new MutationObserver(trim).observe(document.getElementById('monthResults')||document.body,{childList:true,subtree:true});})();


// MONTH actions without observers: render exactly one EDIT/DELETE row.
(()=>{const buttons=document.querySelectorAll('#monthButtons .month-button');const names=['january','february','march','april','may','june','july','august','september','october','november','december'];buttons.forEach((b,monthIndex)=>b.addEventListener('click',()=>{const box=document.getElementById('monthResults');if(!box)return;const found=cases.filter(c=>{if(!c.date)return false;const d=new Date(c.date+'T00:00:00');return !Number.isNaN(d.getTime())&&d.getMonth()===monthIndex});if(!found.length)return;box.innerHTML='<h3>'+names[monthIndex]+' মাসের মামলা ('+found.length+')</h3>'+found.map(c=>{const i=cases.indexOf(c);return '<article class="find-case-item"><button class="case-number-link" onclick="openCase('+i+')">'+(c.number||'নম্বর নেই')+'</button><div><b>জেলা:</b> '+(c.district||'')+'</div><div><b>আদালত:</b> '+(c.court||'')+'</div><div><b>পক্ষ:</b> '+(c.parties||'')+'</div><div><b>মামলার ধরন:</b> '+(c.type||'')+'</div><div><b>ধার্য তারিখ:</b> '+formatCaseDate(c.date)+'</div><p><b>নোট:</b> '+(c.note||'কোনো নোট নেই।')+'</p><div class="month-actions"><button type="button" onclick="editCase('+i+')">EDIT</button><button type="button" onclick="removeCase('+i+')">DELETE</button></div></article>'}).join('')})});})();
