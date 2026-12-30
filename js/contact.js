{
const f=document.getElementById('f'),msg=document.getElementById('msg');
const checks={name:v=>v.trim(),tel:v=>v.trim(),body:v=>v.trim(),email:v=>!v||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)};
f.addEventListener('submit',e=>{
  e.preventDefault();let first=null;
  for(const id in checks){const el=document.getElementById(id),bad=!checks[id](el.value);el.parentElement.classList.toggle('bad',bad);if(bad)first=first||el}
  const ag=document.getElementById('agree'),bad=!ag.checked;ag.closest('.full').classList.toggle('bad',bad);if(bad)first=first||ag;
  if(first){msg.classList.remove('on');first.focus();return}
  const g=i=>document.getElementById(i).value.trim(),tp=document.getElementById('topic'),to=document.querySelector('a[href^="mailto:"]').getAttribute('href');
  const body=['聯絡人：'+g('name'),'公司／廠商：'+g('company'),'電話：'+g('tel'),'Email：'+g('email'),'詢問項目：'+(tp.options[tp.selectedIndex]?.text||''),'施工地點：'+g('site'),'','現場狀況：',g('body')].join('\n');
  location.href=to+'?subject='+encodeURIComponent('網站詢問｜'+g('name'))+'&body='+encodeURIComponent(body);
  msg.textContent='已開啟您的郵件程式，確認內容後按下寄出即可。若未自動開啟，請直接來電 0975-011-182。';
  msg.classList.add('on');
});
f.addEventListener('input',e=>{const p=e.target.closest('.bad');if(p)p.classList.remove('bad')});
}
