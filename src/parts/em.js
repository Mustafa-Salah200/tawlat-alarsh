const face=(e,m,x='')=>`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#ffc53d"/><path d="M4.5 27a17 17 0 0 0 31 0 20 20 0 0 1-31 0z" fill="#ee9a25"/><g fill="none" stroke="#3a1420" stroke-width="2.6" stroke-linecap="round">${e}${m}</g>${x}</svg>`;
const dots='<path d="M13 16v2M27 16v2"/>', arcs='<path d="M10 18q3-4 6 0M24 18q3-4 6 0"/>', big='<path d="M11 22h18q-1 9-9 9t-9-9z" fill="#a51f2d"/>';
const EM=[
 {id:'laugh',n:'ضحك',s:['هههههه!','يا راجل! هههه'],f:face(arcs,big,'<path d="M7 20q-3 5 0 6 3-1 0-6z" fill="#4fb7ff"/>')},
 {id:'win',n:'انتصار',s:['العرش لي أنا!','شفت كيف؟'],f:face(dots,big,'<path d="M9 9l5 3 6-7 6 7 5-3-2 7H11z" fill="#d8412f"/>')},
 {id:'mock',n:'سخرية',s:['دي نقلة دي؟','نوم العوافي!'],f:face('<path d="M10 17h6M24 15q3-3 6 0"/>','<path d="M14 27q8 3 12-3"/>')},
 {id:'angry',n:'غضب',s:['ما معقول!','استنّى بس!'],f:face('<path d="M10 13l6 4M30 13l-6 4M14 19v1M26 19v1"/>','<path d="M13 29q7-6 14 0"/>')},
 {id:'shock',n:'صدمة',s:['يا زول!!','دي جات من وين؟'],f:face('<circle cx="13" cy="16" r="2.4"/><circle cx="27" cy="16" r="2.4"/>','<circle cx="20" cy="27" r="3.4" fill="#a51f2d"/>')},
 {id:'clap',n:'تحية',s:['لعبة نضيفة','برافو عليك'],f:face(dots,'<path d="M12 24q8 8 16 0"/>')},
 {id:'dance',n:'رقصة',s:['دقّوا الطبل!','هوبا!'],f:face(arcs,'<path d="M12 24q8 8 16 0"/>','<path d="M33 4v9a3 2.4 0 1 1-2-2V6l-5 1V5z" fill="#d8412f"/>')},
 {id:'come',n:'تعال',s:['تعال تعال!','جيب العندك'],f:face('<path d="M10 14l6 2M30 14l-6 2M14 19v1M26 19v1"/>','<path d="M14 27q7 4 12-2"/>','<path d="M29 36v-7q0-2 2-2t2 2v-6q0-2 2-2t2 2v11q-1 5-5 5z" fill="#ffd773" stroke="#3a1420" stroke-width="1.6"/>')},
 {id:'dust',n:'نفض',s:['غبار بس','ساهلة'],f:face('<path d="M10 17h6M24 17h6"/>','<path d="M14 27q7 4 12-2"/>','<path d="M4 8h5M3 12h4M32 6h5M34 10h4" stroke="#cbb89a" stroke-width="2.4" stroke-linecap="round"/>')},
 {id:'yawn',n:'نعسان',s:['صحّيني لما تلعب','هاااه…'],f:face('<path d="M10 16q3 3 6 0M24 16q3 3 6 0"/>','<ellipse cx="20" cy="27" rx="4" ry="5" fill="#a51f2d"/>','<path d="M30 4h6l-6 6h6" fill="none" stroke="#8fd0ff" stroke-width="2.4" stroke-linejoin="round"/>')},
 {id:'nono',n:'لا لا',s:['لا لا لا','ما بتقدر'],f:face('<path d="M10 14l6 2M24 14h6M13 19v1M27 19v1"/>','<path d="M14 28h11"/>','<path d="M33 38V22" stroke="#ffd773" stroke-width="5" stroke-linecap="round"/>')},
 {id:'cry',n:'بكا كضب',s:['يا حرااام!','أبكي ليك؟'],f:face('<path d="M10 18q3-3 6 0M24 18q3-3 6 0"/>','<path d="M14 29q6-5 12 0"/>','<path d="M12 21v9M28 21v9" stroke="#4fb7ff" stroke-width="3" stroke-linecap="round"/>')},
 {id:'thumb',n:'تحت',s:['ضعيف','ما عجبني'],f:face('<path d="M10 14l6 2M30 14l-6 2M14 19v1M26 19v1"/>','<path d="M14 28q6-4 12 0"/>','<path d="M27 22h9v7h-3v7q-3 1-3-3v-4h-3z" fill="#ffd773" stroke="#3a1420" stroke-width="1.6"/>')},
 {id:'kiss',n:'بوسة',s:['مع السلامة يا حلو','ولا يهمك'],f:face('<path d="M10 17q3-3 6 0M25 17h5"/>','<circle cx="19" cy="27" r="2.2" fill="#a51f2d"/>','<path d="M33 34c-6-4-5-9-2-9 1.500 0 2 1.500 2 1.500S33.500 25 35 25c3 0 4 5-2 9z" fill="#ff4d5e"/>')},
 {id:'smirk',n:'واثق',s:['أنا مستنّيك','خد راحتك'],f:face('<path d="M10 16h6M24 14q3-2 6 0M14 19v1M27 18v1"/>','<path d="M15 27q8 2 11-4"/>')}];

