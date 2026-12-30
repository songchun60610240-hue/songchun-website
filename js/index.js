{
const stats=[["沖吸兩用清溝車","高壓沖洗與真空抽吸一車完成"],["下水道 CCTV 檢視車","管線內部影像紀錄"],["工業區廠商","深耕中彰地區工業區"],["現場工安設備","依規範配置，安全施工"]];
document.getElementById('stats').innerHTML=stats.map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');

const ic={
truck:'<rect x="4" y="18" width="30" height="20" rx="3" fill="#0f4d75"/><path d="M34 24h10l7 8v6H34z" fill="#00bcd8"/><circle cx="14" cy="42" r="5" fill="#15191b"/><circle cx="42" cy="42" r="5" fill="#15191b"/>',
loop:'<rect x="4" y="22" width="48" height="14" rx="7" fill="#0f4d75"/><path d="M10 29h30" stroke="#00bcd8" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 5"/><path d="M40 22l10 7l-10 7z" fill="#00bcd8"/>',
lab:'<rect x="6" y="18" width="32" height="22" rx="4" fill="#0f4d75"/><path d="M38 24l12-6v20l-12-6z" fill="#0f4d75"/><circle cx="22" cy="29" r="7" fill="#00bcd8"/><circle cx="22" cy="29" r="3" fill="#0f4d75"/>',
doc:'<rect x="8" y="10" width="40" height="38" rx="5" fill="#0f4d75"/><path d="M8 20h40" stroke="#00bcd8" stroke-width="4"/><path d="M18 6v8M38 6v8" stroke="#0f4d75" stroke-width="4" stroke-linecap="round"/><path d="M18 33l6 6l12-12" stroke="#00bcd8" stroke-width="4" fill="none" stroke-linecap="round"/>'
};
const svc=[
["truck","管溝清淤","以沖吸兩用清溝車清除排水溝、集水井與管溝內的污泥淤積。"],
["loop","通管工程","高壓水刀疏通阻塞管路，排除油脂、沉積物與異物。"],
["lab","CCTV 管線檢視","以下水道 CCTV 檢視車拍攝管內影像，找出破損、錯位與堵塞點。"],
["doc","定期維護保養","依廠區需求安排定期清淤，降低淹水與停工風險。"]
];
document.getElementById('svc').innerHTML=svc.map(([i,t,d])=>`<article><svg viewBox="0 0 56 56" aria-hidden="true">${ic[i]}</svg><h3>${t}</h3><p>${d}</p></article>`).join('');

const steps=[["需求諮詢","說明阻塞、積水或異味狀況。"],["現場勘查","到廠確認管溝位置，必要時以 CCTV 檢視。"],["方案報價","提出施工方式、時程與費用。"],["清淤疏通","清溝車進場沖洗、抽吸並清運污泥。"],["完工檢視","CCTV 複檢管線，提供影像紀錄。"]];
document.getElementById('steps').innerHTML=steps.map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join('');
}
