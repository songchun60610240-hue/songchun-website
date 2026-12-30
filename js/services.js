{
const P={
jet:'<rect x="6" y="40" width="88" height="22" rx="11" fill="#123f60" stroke="#a5adb1" stroke-width="3"/><path d="M6 51h30" stroke="#8fa1a8" stroke-width="5" stroke-linecap="round"/><path d="M36 45l12 6l-12 6z" fill="#00bcd8"/><path d="M50 51l26-7M50 51h28M50 51l26 7" stroke="#8fa1a8" stroke-width="3" stroke-linecap="round"/><circle cx="84" cy="54" r="4" fill="#8a7a55"/><path d="M30 14v18M22 24l8 8l8-8" stroke="#00bcd8" stroke-width="4" fill="none" stroke-linecap="round"/>',
suck:'<rect x="6" y="56" width="88" height="22" rx="11" fill="#123f60" stroke="#a5adb1" stroke-width="3"/><path d="M50 78c10-12 30-12 44-6v6H8z" fill="#8a7a55"/><path d="M60 64V14" stroke="#eceeef" stroke-width="8" stroke-linecap="round"/><path d="M48 30l12-12l12 12" stroke="#00bcd8" stroke-width="4" fill="none" stroke-linecap="round"/>',
cam:'<rect x="6" y="36" width="88" height="34" rx="17" fill="#123f60" stroke="#a5adb1" stroke-width="3"/><rect x="18" y="46" width="34" height="14" rx="4" fill="#00bcd8"/><circle cx="56" cy="50" r="6" fill="#eceeef"/><path d="M62 50l26-10v20z" fill="#00bcd8" opacity=".35"/><rect x="24" y="8" width="44" height="22" rx="3" fill="#eceeef"/><path d="M34 22l6-6l6 4l8-8" stroke="#0b3a5c" stroke-width="3" fill="none"/>',
ditch:'<path d="M6 30h22v40h44V30h22" stroke="#a5adb1" stroke-width="4" fill="none"/><path d="M28 70h44V58c-14-6-30-6-44 0z" fill="#8a7a55"/><path d="M28 46h44" stroke="#8fa1a8" stroke-width="4" stroke-dasharray="6 5"/><rect x="40" y="12" width="20" height="10" rx="2" fill="#00bcd8"/>'
};
const svc=[
["s1","jet","管路疏通（通管工程）","以高壓水柱搭配專用噴頭，打散管內油垢、沉積物與異物，恢復排水管路通暢。",["廠區排水管、污水管堵塞排除","高壓沖洗管壁附著物","阻塞點定位後針對處理"],"廠區排水、污水與雨水管線"],
["s2","suck","管路清淤","沖吸兩用清溝車一邊沖洗一邊抽吸，把淤泥、砂土與廢渣直接吸進槽車，現場不落地。",["管線、箱涵內淤積清除","陰井、集水井、截流井清理","淤泥抽吸後集中運離現場"],"工業區道路側溝、廠內集水設施"],
["s3","cam","下水道 CCTV 管線檢視","以 CCTV 檢視車把攝影機送入管內，即時查看破損、錯位、樹根入侵或淤積位置。",["施工前找出堵塞與損壞位置","清淤後拍攝影像確認成果","提供影像紀錄供廠方存查"],"新舊管線檢查、維護前後比對"],
["s4","ditch","排水溝與溝渠清理","清除廠區明溝、截水溝內的落葉、砂石與淤泥，降低豪雨時積淹水風險。",["明溝、U 型溝淤積清除","雨季前預防性清理","可配合排定定期保養"],"廠區周邊排水溝、截水溝"]
];

document.getElementById('svc').innerHTML=svc.map(([id,p,t,d,li,f])=>`<article id="${id}"><div class="pic"><svg viewBox="0 0 100 84" aria-hidden="true">${P[p]}</svg></div><div><h3>${t}</h3><p class="d">${d}</p><p class="for"><b>適用：</b>${f}</p></div><ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('');
document.getElementById('jump').innerHTML=svc.map(([id,,t])=>`<a href="#${id}">${t}</a>`).join('');
const kit=[["沖吸兩用清溝車","高壓沖洗與真空抽吸一車完成，疏通與清淤同步進行，淤泥直接收進槽體。"],["下水道 CCTV 檢視車","攝影機進入管內即時回傳畫面，找出問題位置並留存影像紀錄。"],["現場工安設備","作業區圍設、警示與相關安全設備，依現場條件架設。"]];
document.getElementById('kit').innerHTML=kit.map(([b,p])=>`<div><b>${b}</b><p>${p}</p></div>`).join('');
const steps=[["來電需求","說明堵塞或淤積狀況、地點與管線類型。"],["現場勘查","到場查看人孔、管線與作業動線。"],["報價排程","提出作業方式與費用，約定施工時間。"],["沖洗清淤","架設工安設備後進行疏通與抽吸。"],["影像驗收","以 CCTV 確認管內狀況，交付紀錄。"]];
document.getElementById('steps').innerHTML=steps.map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join('');
document.getElementById('sites').innerHTML=["工業區廠房","廠區排水與污水管","雨水下水道","道路側溝","集水井與陰井","箱涵"].map(s=>`<span>${s}</span>`).join('');
const faq=[["多久可以到場？","依地點與排程而定，請來電告知位置與狀況，我們會回覆可到場時間。"],["清出來的淤泥怎麼處理？","淤泥由清溝車抽吸收集後運離現場，後續依相關規定處理。"],["可以只做 CCTV 檢查嗎？","可以。先檢查再決定是否清淤，也能避免不必要的施工。"],["費用怎麼算？","依管徑、長度、淤積程度與作業條件報價，現場勘查後提供。"]];
document.getElementById('faq').innerHTML=faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
}
