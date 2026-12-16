/* Public keys only. Authorization is enforced by database and Storage policies. */
// A guest invitation can be shared as #invite=ENCODED_CODE.
// Strip it before initializing Supabase; do not persist or log the code.
const inviteFromLink=(()=>{
 const fragment=location.hash.slice(1);
 if(!fragment.startsWith('invite='))return '';
 const value=new URLSearchParams(fragment).get('invite')||'';
 history.replaceState(history.state,'',location.pathname+location.search);
 return value.length<=128?value:'';
})();
const db=window.supabase?.createClient('https://hlypoqoyvirdxfajcfik.supabase.co','sb_publishable_CdzohLwrL-C1n_8BV84pkA_NxfL1u9N');
let sessionUser=null, captchaToken='',widgetId=null,adminMode=false,isAdmin=false,adminRows=[],refreshTimer=null,mediaUrls=[];
function check(r){if(r.error)throw Error(r.error.message);return r.data}
const status=t=>{$('gateStatus').textContent=t};
if(inviteFromLink){$('inviteCode').value=inviteFromLink;status('Приглашение получено! Пройди проверку и нажми кнопку входа.');}
function onTurnstileLoad(){widgetId=turnstile.render('#captchaBox',{sitekey:'0x4AAAAAAGyueV_X-yG28Vb5',theme:'dark',callback:t=>{captchaToken=t;$('accessSubmit').disabled=false;status($('inviteCode').value?'Всё готово, нажми кнопку входа!':'Всё готово, вводи код!')},'expired-callback':()=>{captchaToken='';$('accessSubmit').disabled=true;status('Проверка истекла, повтори её.');turnstile.reset(widgetId)},'error-callback':()=>{captchaToken='';$('accessSubmit').disabled=true;status('Не удалось загрузить CAPTCHA. Проверь соединение и обнови страницу.')}})}
window.onTurnstileLoad=onTurnstileLoad;
function resetCaptcha(){captchaToken='';$('accessSubmit').disabled=true;if(widgetId!==null)turnstile.reset(widgetId)}
$('adminMode').onclick=()=>{adminMode=!adminMode;$('inviteCode').placeholder=adminMode?'Одноразовый код именинницы':'Код от Леры';$('adminMode').textContent=adminMode?'← Вход гостя':'♛ Вход именинницы';$('inviteCode').value='';status(adminMode?'Введи отдельный код администратора.':'Введи приглашение от Леры.')};
async function readMedia(name){const blob=check(await db.storage.from('squad-photos').download(name));const url=URL.createObjectURL(blob);mediaUrls.push(url);return url}
async function privateMedia(){
 const bucket=db.storage.from('squad-photos');
 const listing=check(await bucket.list('',{limit:100}));const names=new Set(listing.map(x=>x.name));
 if(names.has('captions.json')){try{PHOTO_CAPTIONS=JSON.parse(await (check(await bucket.download('captions.json'))).text())}catch(e){console.warn('Подписи:',e)}}
 if(names.has('avatar.webp'))setAvatar(await readMedia('avatar.webp'));
 const files=Array.from({length:19},(_,i)=>'photo_'+String(i+1).padStart(2,'0')+'.webp');
 // Keep indices stable when a single file is absent.
 photos=await Promise.all(files.map(async name=>{try{return names.has(name)?await readMedia(name):''}catch{return ''}}));renderPhotos();
 const audioFiles=Array.from({length:18},(_,i)=>'track_'+String(i+1).padStart(2,'0')+'.mp3');
 const available=audioFiles.filter(n=>names.has(n));if(available.length){const signed=check(await bucket.createSignedUrls(available,7200));const urls=new Map(signed.map(x=>[x.path,x.signedUrl]));tracks.forEach((t,i)=>{t.src=urls.get(audioFiles[i])||''});loadTrack(0)}
}
async function enterSite(){$('inviteCode').value='';live=true; $('privatePage').hidden=false;$('privatePage').inert=false;$('accessGate').hidden=true;try{count((await api('visit',{})).count);renderComments(await api('comments'));}catch(e){$('commentMsg').textContent='Ошибка подключения: '+e.message;console.error(e)}
 try{await privateMedia()}catch(e){$('albumCount').textContent='Не удалось загрузить фото';console.error(e)}
 try{isAdmin=check(await db.rpc('squad_is_admin'));$('adminPanel').hidden=!isAdmin;if(isAdmin)await refreshAdmin()}catch(e){console.warn('Админка:',e)}
 try{const r=check(await db.from('rsvp').select('name,answer,note,song').eq('user_id',sessionUser.id).maybeSingle());if(r){for(const [k,v] of Object.entries(r))$('rsvpForm').elements[k].value=v;$('rsvpMsg').textContent='Твой ответ уже сохранён. Его можно обновить.'}}catch(e){console.warn(e)}
 clearInterval(refreshTimer);refreshTimer=setInterval(async()=>{if(!live||document.hidden)return;try{renderComments(await api('comments'));count(check(await db.rpc('squad_visitor_count')))}catch(e){console.warn(e)}},20000);
}
$('accessForm').onsubmit=async e=>{e.preventDefault();if(!db){status('Не загрузилась библиотека Supabase. Обнови страницу.');return}const code=$('inviteCode').value.trim();$('accessSubmit').disabled=true;try{
 const s=check(await db.auth.getSession()).session;
 if(!s){if(!captchaToken)throw Error('Сначала пройди проверку.');const data=check(await db.auth.signInAnonymously({options:{captchaToken}}));sessionUser=data.user;}else sessionUser=s.user;
 const ok=check(await db.rpc(adminMode?'squad_claim_admin':'join_squad',adminMode?{admin_code:code}:{invite_code:code}));if(!ok)throw Error('Код неверный или уже использован.');$('inviteCode').value='';await enterSite();
 }catch(err){status(err.message);resetCaptcha();const s=await db.auth.getSession();if(s.data.session)$('accessSubmit').disabled=false;}};
async function boot(){if(!db){status('Не загрузилась библиотека Supabase. Обнови страницу.');return}try{const s=check(await db.auth.getSession()).session;if(s){sessionUser=s.user;if(check(await db.rpc('join_squad',{invite_code:''})))await enterSite();else $('accessSubmit').disabled=false;}}catch(e){status('Не удалось проверить сессию: '+e.message)}}
$('leaveSquad').onclick=async()=>{if(isAdmin&&!confirm('После выхода одноразовый код администратора не сработает снова. Продолжить?'))return;await db.auth.signOut({scope:'local'});location.reload()};
async function refreshAdmin(){if(!isAdmin)return;try{adminRows=check(await db.rpc('squad_admin_rsvp'))||[];const countAnswer=a=>adminRows.filter(x=>x.answer===a).length;$('adminStats').textContent=`Придут: ${countAnswer('yes')} · Думают: ${countAnswer('maybe')} · Не придут: ${countAnswer('no')}`;const r=$('adminRsvp');r.replaceChildren();for(const x of adminRows){r.append(el('div',`${x.name} — ${{yes:'приду',maybe:'думаю',no:'не приду'}[x.answer]}\nПожелания: ${x.note||'—'}\nПесня: ${x.song||'—'}`,'admin-entry'))}const wall=$('adminWall');wall.replaceChildren();for(const c of await api('comments')){const d=el('div',null,'admin-entry');d.append(el('b',c.name+' · '+c.date));d.append(el('p',c.message));const b=el('button','Удалить запись');b.onclick=async()=>{if(!confirm('Удалить запись и её ответы?'))return;try{check(await db.rpc('squad_admin_delete',{comment_id:c.id}));renderComments(await api('comments'));await refreshAdmin()}catch(e){$('adminStatus').textContent=e.message}};d.append(b);wall.append(d)}$('adminStatus').textContent='Данные обновлены.'}catch(e){$('adminStatus').textContent=e.message}}
$('adminRefresh').onclick=refreshAdmin;$('adminExport').onclick=()=>{if(!isAdmin)return;const csv=v=>'"'+String(v??'').replace(/^[=+\-@\t\r\n]/,"'$&").replaceAll('"','""')+'"';const rows=[['Имя','Ответ','Пожелания','Песня','Дата'],...adminRows.map(x=>[x.name,x.answer,x.note,x.song,x.date])];const u=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(csv).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=u;a.download='lerin-squad-rsvp.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
boot();
