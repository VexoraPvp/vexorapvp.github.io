// شريط التنقل العائم المشترك بين كل الصفحات
(()=>{
  const pages=[
    ["index.html","الرئيسية",'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>'],
    ["modes.html","الأنظمة",'<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4"/>'],
    ["join.html","الدخول",'<path d="M7 4l13 8-13 8z"/>'],
    ["guides.html","الشروحات",'<path d="M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z"/>'],
    ["commands.html","الأوامر",'<path d="M4 17l6-5-6-5M12 19h8"/>'],
    ["rules.html","القوانين",'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>']
  ];
  let here=location.pathname.split("/").pop()||"index.html";
  if(!pages.some(p=>p[0]===here))here="index.html";
  document.getElementById("bar").innerHTML='<nav>'+pages.map(([f,n,i])=>
    `<a href="${f}"${f===here?' aria-current="page"':''}${f.startsWith("http")?' target="_blank" rel="noopener"':''}><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg></span><span>${n}</span></a>`).join("")+'</nav>';
  document.body.insertAdjacentHTML("afterbegin",'<a class="brand" href="index.html"><img src="logo.png" alt="Vexora PvP"></a>');
})();

// خلفية متحركة: جسيمات مضيئة خلف المحتوى
(()=>{
  document.body.insertAdjacentHTML("afterbegin",'<div id="bg"></div><canvas id="fx" aria-hidden="true"></canvas>');
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const c=document.getElementById("fx"),x=c.getContext("2d");
  const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener("resize",size);
  const colors=["#e50914","#ff3344","#a63cff"];
  const dots=Array.from({length:45},(_,i)=>({x:Math.random(),y:Math.random(),r:Math.random()*2+.6,v:Math.random()*.0009+.0003,c:colors[i%3]}));
  (function draw(){
    x.clearRect(0,0,c.width,c.height);
    for(const d of dots){
      d.y-=d.v;if(d.y<0){d.y=1;d.x=Math.random()}
      x.beginPath();x.arc(d.x*c.width,d.y*c.height,d.r,0,7);
      x.fillStyle=x.shadowColor=d.c;x.shadowBlur=10;x.fill();
    }
    requestAnimationFrame(draw);
  })();
})();

// أيقونات العناوين والأزرار + زر الرجوع للأعلى + أيقونة المتصفح
(()=>{
  const icon=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I={
    chat:'<path d="M4 5h16v11H9l-5 4z"/>',play:'<path d="M7 4l13 8-13 8z"/>',
    copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V4h11"/>',
    users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 5a4 4 0 010 7M22 21c0-3-1-5-4-6"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="M16 8l-2 6-6 2 2-6z"/>',
    code:'<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',up:'<path d="M5 15l7-7 7 7"/>'
  };
  const heads={"من نحن":"users","أنظمتنا":"code","خدمات اللوبي":"compass","خرائط Arena":"image","شرح تحويل المال":"play","أجواء اللعب":"image","استكشف الموقع":"compass","المطوّر":"code"};
  document.addEventListener("DOMContentLoaded",()=>{
    document.querySelectorAll("h2").forEach(h=>{const k=heads[h.textContent.trim()];if(k)h.insertAdjacentHTML("afterbegin",icon(I[k]))});
    document.querySelectorAll(".btn").forEach(b=>{
      const h=b.getAttribute("href")||"";
      b.insertAdjacentHTML("afterbegin",icon(h.includes("discord")?I.chat:h.includes("tiktok")?I.play:I.compass));
    });
  });
  document.body.insertAdjacentHTML("beforeend",`<button id="top" aria-label="إلى الأعلى" hidden>${icon(I.up)}</button>`);
  const t=document.getElementById("top");
  t.onclick=()=>scrollTo({top:0,behavior:"smooth"});
  addEventListener("scroll",()=>t.hidden=scrollY<400);
  const f=document.createElement("link");f.rel="icon";f.href="logo.png";document.head.append(f);
})();

// ظهور سلس للأقسام عند التمرير
document.addEventListener("DOMContentLoaded",()=>{
  if(!("IntersectionObserver" in window))return;
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");o.unobserve(e.target)}}));
  document.querySelectorAll(".card,.panel,.gallery figure").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)o.observe(el)});
});

// تطويرات: شاشة تحميل، تكبير الصور، نسخ القانون، أسئلة شائعة
document.addEventListener("DOMContentLoaded",()=>{
  const home=!!document.getElementById("ip");
  // شاشة تحميل قصيرة في الصفحة الرئيسية
  if(home){
    document.body.insertAdjacentHTML("beforeend",'<div id="loader"><img src="logo.png" alt=""><i></i></div>');
    const l=document.getElementById("loader");
    setTimeout(()=>l.classList.add("done"),900);setTimeout(()=>l.remove(),1400);
  }
  const toast=t=>{
    const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;
    document.body.append(d);setTimeout(()=>d.remove(),1800);
  };
  document.addEventListener("click",async e=>{
    // الضغط على صورة يكبّرها
    const img=e.target.closest(".gallery img,.hero img,.npcs img");
    if(img){
      const d=document.createElement("dialog");d.className="zoom";
      d.innerHTML=`<img src="${img.getAttribute("src")}" alt="">`;
      d.onclick=()=>d.close();d.onclose=()=>d.remove();
      document.body.append(d);d.showModal();return;
    }
    // الضغط على قانون ينسخه (مفيد عند التبليغ)
    const r=e.target.closest(".rule.num");
    if(r){
      const text=`القانون ${r.dataset.n}: ${r.querySelector("h3").textContent}\n${r.querySelector("p").textContent}`;
      try{await navigator.clipboard.writeText(text);toast("تم نسخ القانون")}catch{toast("تعذر النسخ، حدد النص يدويًا")}
    }
  });
  if(home){
    const faq=[
      ["ماذا أحتاج لأدخل؟","لعبة GTA San Andreas وعميل SA-MP أو open.mp."],
      ["ما لغة السيرفر؟","العربية والإنجليزية."],
      ["عندي خلاف أو شكوى، ماذا أفعل؟","افتح تذكرة دعم في Discord."],
      ["هل يُسمح بالبرامج المساعدة؟","لا. الغش والـ aimbot والبرامج الخارجية والسكربتات ممنوعة."]
    ];
    document.querySelector("footer").insertAdjacentHTML("beforebegin",'<h2>أسئلة شائعة</h2>'+
      faq.map(([q,a])=>`<details class="rule"><summary>${q}</summary><p>${a}</p></details>`).join(""));
  }
  const hint=document.getElementById("list");
  if(hint&&!document.title.includes("أوامر"))hint.insertAdjacentHTML("beforebegin",'<p style="margin-top:12px;text-align:center">اضغط على أي قانون لنسخه.</p>');
});


// تبديل اللغة: العربية / English
window.EN={"الرئيسية": "Home", "الأنظمة": "Systems", "الدخول": "Join", "الشروحات": "Guides", "الأوامر": "Commands", "القوانين": "Rules", "ادخل الحلبة وأثبت مهارتك": "Enter the arena and prove your skill", "سيرفر مخصص للقتال بين اللاعبين (PvP): منافسة قوية، حركة سريعة، ولعب يعتمد على المهارة.": "A server built for player vs player (PvP) combat: fierce competition, fast action and skill-based gameplay.", "أنظمة مخصصة": "Custom systems", "عربي / English": "عربي / English", "انضم إلى Discord": "Join Discord", "كيف تدخل": "How to join", "ضع-عنوان-السيرفر:7777": "put-server-address:7777", "نسخ العنوان": "Copy address", "من نحن": "About us", "هدفنا توفير بيئة ممتعة وتنافسية تختبر فيها مهاراتك، وتتحدى مقاتلين آخرين، وتستمتع بأنماط لعب متنوعة ضمن مجتمع ينمو باستمرار.": "Our goal is a fun, competitive environment where you test your skills, challenge other fighters and enjoy a variety of game modes in a growing community.", "اللغات: العربية والإنجليزية.": "Languages: Arabic and English.", "أنظمتنا": "Our systems", "قتالات في الساحات وعلى المناطق.": "Fights in arenas and over zones.", "مبارزة مباشرة بين لاعبين.": "A direct duel between two players.", "تحويل Red Money إلى مال حقيقي. الشرح في": "Convert Red Money into real money. Explained on the", "صفحة الشروحات": "Guides page", "أجواء اللعب": "Gameplay mood", "استكشف الموقع": "Explore the site", "Arena وDuel والمزيد.": "Arena, Duel and more.", "ثلاث خطوات للاتصال بالسيرفر.": "Three steps to connect to the server.", "اقرأها قبل دخول الحلبة.": "Read them before entering the arena.", "المطوّر": "Developer", "مطوّر Vexora PvP": "Vexora PvP developer", "صفحة TikTok": "TikTok page", "أسئلة شائعة": "FAQ", "ماذا أحتاج لأدخل؟": "What do I need to join?", "لعبة GTA San Andreas وعميل SA-MP أو open.mp.": "GTA San Andreas and the SA-MP or open.mp client.", "ما لغة السيرفر؟": "What language is the server?", "العربية والإنجليزية.": "Arabic and English.", "عندي خلاف أو شكوى، ماذا أفعل؟": "I have a dispute or complaint. What do I do?", "افتح تذكرة دعم في Discord.": "Open a support ticket on Discord.", "هل يُسمح بالبرامج المساعدة؟": "Are helper programs allowed?", "لا. الغش والـ aimbot والبرامج الخارجية والسكربتات ممنوعة.": "No. Cheats, aimbots, third-party software and scripts are forbidden.", "إلى الأعلى": "Back to top", "بانر Vexora PvP": "Vexora PvP banner", "مقاتل يطلق النار في مدينة": "A fighter shooting in a city", "مواجهة مسلحة بين المباني": "A gunfight between buildings", "لاعبان يتصافحان بعد المواجهة": "Two players shaking hands after a fight", "أنظمة السيرفر": "Server systems", "التركيز الأساسي في Vexora هو قتالات PvP.": "The main focus of Vexora is PvP combat.", "كيف تدخل السيرفر": "How to join the server", "ثلاث خطوات وتكون داخل الحلبة.": "Three steps and you are in the arena.", "ثبّت اللعبة": "Install the game", "ثبّت GTA San Andreas ثم عميل SA-MP أو open.mp.": "Install GTA San Andreas, then the SA-MP or open.mp client.", "انسخ العنوان": "Copy the address", "تجده في": "You will find it on the", "الصفحة الرئيسية": "home page", "اتصل": "Connect", "أضف السيرفر إلى المفضلة، اكتب اسمك، ثم اتصل.": "Add the server to favorites, enter your name, then connect.", "مجتمع Vexora على Discord": "Vexora community on Discord", "انضم إلينا وكن جزءًا من المجتمع.": "Join us and be part of the community.", "اقرأ القوانين": "Read the rules", "كل شروحات Vexora PvP في مكان واحد.": "All Vexora PvP guides in one place.", "تحويل المال": "Money conversion", "فيديو يشرح تحويل Red Money. افتحه على TikTok.": "A video explaining Red Money conversion. Opens on TikTok.", "المزيد من الفيديوهات": "More videos", "صفحة المطوّر karasko_v2 على TikTok.": "The developer's TikTok page, karasko_v2.", "أوامر اللاعبين": "Player commands", "اضغط على أي أمر لنسخه.": "Tap any command to copy it.", "أساسية": "General", "/id [الاسم أو ID]": "/id [name or ID]", "PvP والساحات": "PvP and arenas", "الدردشة": "Chat", "/pm [ID] [الرسالة]": "/pm [ID] [message]", "/o [النص]": "/o [text]", "/b [النص]": "/b [text]", "/s [النص]": "/s [text]", "/l [النص]": "/l [text]", "/w [ID] [النص]": "/w [ID] [text]", "/me [الفعل]": "/me [action]", "/do [الوصف]": "/do [description]", "/newb [السؤال]": "/newb [question]", "/v [النص]": "/v [text]", "البلاغات والمساعدة": "Reports and help", "/helpme [الطلب]": "/helpme [request]", "المال والمتاجر": "Money and shops", "/pay [ID] [المبلغ]": "/pay [ID] [amount]", "/sell [ID] [الغرض]": "/sell [ID] [item]", "/give [ID] [الغرض]": "/give [ID] [item]", "/dicebet [ID] [المبلغ]": "/dicebet [ID] [amount]", "الحقيبة والأغراض": "Backpack and items", "/drop [الغرض]": "/drop [item]", "المركبات": "Vehicles", "/sellcar [ID] [المبلغ]": "/sellcar [ID] [amount]", "المنازل والأعمال": "Houses and businesses", "/sellhouse [ID] [المبلغ]": "/sellhouse [ID] [amount]", "/bwithdraw [المبلغ]": "/bwithdraw [amount]", "العصابات والفصائل": "Gangs and factions", "/gang [الخيار]": "/gang [option]", "/f [النص]": "/f [text]", "/faction [الخيار]": "/faction [option]", "/r [النص]": "/r [text]", "/accept [الخيار]": "/accept [option]", "الوظائف": "Jobs", "الحركات": "Animations", "لا يوجد أمر بهذه الكلمة.": "No command matches this word.", "ابحث: duel، سيارة، مال": "Search: duel, car, money", "ابحث في الأوامر": "Search commands", "قوانين السيرفر": "Server rules", "دخولك إلى السيرفر يعني موافقتك على هذه القوانين.": "Joining the server means you accept these rules.", "اضغط على أي قانون لنسخه.": "Tap any rule to copy it.", "لا توجد قاعدة بهذه الكلمة.": "No rule matches this word.", "ملصق قوانين Vexora PvP": "Vexora PvP rules poster", "ابحث في القوانين / Search": "Search the rules / ابحث", "ابحث في القوانين": "Search the rules", "القتال العادل والروح الرياضية": "Fair Combat & Sportsmanship", "العب بنزاهة في كل القتالات، واحترم شروط المبارزة، وتجنب السلوك السام.": "Play fairly during all fights, respect duel terms, and avoid toxic behavior.", "ممنوع Stream Sniping": "No Stream Sniping", "لا تتعقب اللاعبين أو تستهدفهم عبر البث المباشر أو وسائل تواصل خارجية.": "Do not track or target players using livestreams, broadcasts, or external communications.", "ممنوع استغلال الثغرات": "No Glitching / Exploiting", "لا تلغِ الحركات (animations) ولا تستغل الأخطاء أو الـ glitch للحصول على أفضلية في القتال.": "Do not cancel animations, abuse bugs, or use glitching for combat advantage.", "ممنوع القتل العشوائي (RDM)": "No Random Deathmatch (RDM)", "يمنع منعًا باتًا قتل اللاعبين أو مهاجمتهم أو إيذاؤهم دون سبب PvP صحيح.": "Killing, attacking, or harming players without a valid PVP reason is strictly prohibited.", "ممنوع القتل بالمركبات (VDM)": "No Vehicle Deathmatch (VDM)", "لا يسمح باستخدام المركبات لإصابة اللاعبين أو قتلهم عمدًا.": "Using vehicles to intentionally injure or kill players is not allowed.", "اللعب النظيف والاحترام": "Fair Play & Respect", "حافظ على اللعب النظيف والروح الرياضية، وتجنب الاستغلال والغش.": "Value fair play, sportsmanship, and avoid exploiting or cheating.", "ممنوع القتل عند الظهور (SK)": "No Spawn Killing (SK)", "لا تهاجم اللاعبين في نقاط الظهور أو المناطق الآمنة مباشرة بعد ظهورهم.": "Do not attack players at spawn points or safe zones immediately after spawning.", "ممنوع الخروج أثناء القتال": "No Combat Logging", "يمنع منعًا باتًا قطع الاتصال أثناء القتال أو لتفادي الموت.": "Disconnecting during active combat or to avoid dying is strictly forbidden.", "ممنوع الهاك والبرامج الخارجية": "No Hacking or Third-Party Software", "الغش أو الـ aimbot أو البرامج الخارجية أو السكربتات غير مسموحة.": "Using cheats, aimbots, third-party software, or scripts is not tolerated.", "احترم جميع اللاعبين": "Respect All Players", "السلوك السام والمضايقة والتمييز والاستفزاز المفرط غير مسموحة.": "Toxicity, harassment, discrimination, and excessive trolling are not tolerated.", "قرارات الإدارة": "Staff Decisions", "احترم طاقم الإدارة واتبع تعليماتهم، وافتح تذكرة دعم لأي خلاف.": "Respect staff members and follow their instructions. Support ticket for any disputes.", "قائمة المساعدة بأهم الأوامر": "Help menu with the main commands", "عرض قوانين السيرفر والمرور": "Server and traffic rules", "عرض إحصائيات حسابك": "Your account statistics", "إعداداتك مثل مؤشر الإصابة": "Your settings, such as the hit marker", "إحصائيات السيرفر": "Server statistics", "عرض الوقت (تحتاج ساعة من متجر 24/7)": "Show the time (needs a watch from 24/7)", "البحث عن لاعب": "Find a player", "تغيير كلمة السر": "Change your password", "عرض آخر التحديثات": "Latest updates", "رسالة اليوم": "Message of the day", "معرفة هل اللاعب غائب": "Check if a player is AFK", "الانتحار": "Kill your character", "عند تعلّق شخصيتك": "Use when your character is stuck", "طلب مبارزة (عند شخصية المبارزة NPC)": "Request a duel (at the duel NPC)", "قبول طلب المبارزة": "Accept a duel request", "رفض طلب المبارزة": "Refuse a duel request", "دخول الساحة (عند نقطة الساحة)": "Enter the arena (at the arena point)", "نقاطك والوقت المتبقي داخل الساحة": "Your score and time left in the arena", "إنشاء أو إدارة ديت ماتش خاص": "Create or manage a private deathmatch", "الخروج من الديت ماتش الخاص": "Leave the private deathmatch", "الرجوع للوبي (ممنوع داخل Red Zone)": "Return to the lobby (not inside a Red Zone)", "قائمة المتصدرين": "Leaderboard", "الاستيلاء على Yellow Zone (رتبة 5+ في العصابة، قرب العلم)": "Claim the Yellow Zone (gang rank 5+, next to the flag)", "أخذ حقيبة داخل Red Zone": "Take a bag inside a Red Zone", "نهب لاعب قريب": "Loot a nearby player", "رسالة خاصة": "Private message", "حظر الرسائل الخاصة": "Block private messages", "دردشة عامة OOC": "Global OOC chat", "دردشة OOC قريبة": "Nearby OOC chat", "صراخ": "Shout", "صوت منخفض": "Speak quietly", "همس": "Whisper", "وصف فعل شخصيتك": "Describe your character's action", "وصف ما حولك": "Describe your surroundings", "دردشة المبتدئين": "Newbie chat", "دردشة VIP (تحتاج اشتراك، والأمر /vip)": "VIP chat (needs a subscription, command /vip)", "التبليغ عن قتل عشوائي": "Report random killing", "طلب مساعدة من Helper": "Ask a Helper for help", "إغلاق بلاغك المفتوح": "Close your open report", "الإداريون المتصلون": "Online admins", "المساعدون المتصلون": "Online helpers", "إعطاء مال للاعب": "Give money to a player", "خدمات البنك": "Banking services", "إيداع المال": "Deposit money", "استعمال الصراف": "Use an ATM", "متجر الماس (Diamonds)": "Diamond shop", "التبرع لكل السيرفر": "Donate for the whole server", "الشراء من داخل محل": "Buy inside a shop", "البيع للاعب قريب": "Sell to a nearby player", "إعطاء غرض للاعب قريب": "Give an item to a nearby player", "رهان نرد داخل الكازينو": "Dice bet inside the casino", "غسل المال القذر في المصنع": "Launder dirty money at the factory", "فتح المخزون": "Open your inventory", "التحكم في حقيبة الظهر": "Manage your backpack", "استعمال غرض": "Use an item", "رمي غرض": "Drop an item", "لبس القناع": "Wear a mask", "مكبر الصوت": "Boombox", "إنعاش لاعب (تحتاج ضمادة)": "Revive a player (needs a bandage)", "قائمة أوامر مركبتك (/vehicle)": "Your vehicle commands (/vehicle)", "تشغيل أو إطفاء المحرك": "Start or stop the engine", "حزام الأمان أو الخوذة": "Seatbelt or helmet", "تحديد مكان سيارتك": "Locate your car", "إعطاء مفاتيح": "Give keys", "استرجاع المفاتيح": "Take keys back", "بيع سيارة": "Sell a car", "تغيير لون السيارة": "Change car color", "ترقية السيارة": "Upgrade your car", "إنزال راكب": "Eject a passenger", "شراء منزل": "Buy a house", "بيع منزلك": "Sell your house", "قفل أو فتح الباب": "Lock or unlock the door", "خزنة المنزل": "House safe", "أثاث المنزل": "House furniture", "استئجار منزل": "Rent a house", "شراء محل تجاري": "Buy a business", "سحب من أرباح المحل": "Withdraw business earnings", "شراء مرآب": "Buy a garage", "إدارة العصابة": "Manage your gang", "دردشة العصابة": "Gang chat", "أعضاء العصابة المتصلون": "Online gang members", "عرض المناطق": "Show turfs", "الاستيلاء على نقطة": "Capture a point", "إدارة الفصيل": "Manage your faction", "راديو الفصيل": "Faction radio", "قبول عرض (دعوة، بيع، رهان...)": "Accept an offer (invite, sale, bet...)", "مساعدة الوظائف": "Job help", "مستوى مهاراتك": "Your skill levels", "البحث عن وظيفة": "Find a job", "ترك الوظيفة": "Quit your job", "الصيد": "Fishing", "بيع السمك": "Sell fish", "التعدين": "Mining", "تحديد الأماكن (تحتاج GPS)": "Find places (needs a GPS)", "إلغاء نقطة التتبع": "Cancel the checkpoint", "قائمة كل الحركات": "List of all animations", "رقص": "Dance", "جلوس": "Sit", "استلقاء": "Lie down", "رفع اليدين": "Hands up", "تلويح": "Wave", "ضحك": "Laugh", "إيقاف الحركة": "Stop the animation", "تم النسخ ✓": "Copied ✓", "انسخ النص المحدد": "Copy the selected text", "تم نسخ القانون": "Rule copied", "تعذر النسخ، حدد النص يدويًا": "Copy failed, select the text"};
document.addEventListener("DOMContentLoaded",()=>{
  let lang="ar";try{lang=localStorage.getItem("lang")||"ar"}catch{}
  const en=lang==="en";
  const b=document.createElement("button");b.id="lang";b.textContent=en?"العربية":"English";
  b.onclick=()=>{try{localStorage.setItem("lang",en?"ar":"en")}catch{}location.reload()};
  try{localStorage.setItem("t","1");localStorage.removeItem("t");document.body.append(b)}catch{}
  if(!en)return;
  const root=document.documentElement;root.lang="en";root.dir="ltr";document.body.style.direction="ltr";
  const tr=v=>{
    const k=v.trim(),m=k.match(/^(.*?)( \(\d+\))?$/s),t=window.EN[m[1]];
    return t===undefined?v:v.replace(k,()=>t+(m[2]||""));
  };
  const apply=n=>{
    if(n.nodeType===3){
      if(n.parentNode&&/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))return;
      const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return;
    }
    if(n.nodeType!==1||n===b)return;
    for(const a of ["placeholder","alt","aria-label"])if(n.hasAttribute(a))n.setAttribute(a,tr(n.getAttribute(a)));
    n.childNodes.forEach(apply);
  };
  apply(document.body);
  new MutationObserver(ms=>ms.forEach(m=>m.type==="characterData"?apply(m.target):m.addedNodes.forEach(apply)))
    .observe(document.body,{childList:true,subtree:true,characterData:true});
});
Object.assign(window.EN,{"لافتة الترحيب عند مدخل السيرفر": "Welcome sign at the server entrance", "مدخل السيرفر": "Server entrance", "مقاعد اللوبي وجدار Vexora PvP": "Lobby benches and the Vexora PvP wall", "اللوبي": "Lobby", "منصة المراكز الثلاثة الأولى": "Top three podium", "منصة المتصدرين": "Leaders podium"});

// تحسين الواجهة: شريط التقدم، أرقام متحركة، وهج يتبع اللمس
document.addEventListener("DOMContentLoaded",()=>{
  Object.assign(window.EN,{"قانونًا":"Rules","أمرًا":"Commands","لغتان":"Languages","أنظمة":"Systems"});
  document.body.insertAdjacentHTML("beforeend",'<div id="prog"></div>');
  const bar=document.getElementById("prog");
  const move=()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?scrollY/m:0})`};
  addEventListener("scroll",move,{passive:true});move();
  document.addEventListener("pointermove",e=>{
    const c=e.target.closest(".card,.panel");if(!c)return;
    const r=c.getBoundingClientRect();
    c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px");
  },{passive:true});
  const ip=document.querySelector(".center .ip");if(!ip)return;
  const stats=[[3,"أنظمة","modes.html"],[11,"قانونًا","rules.html"],[103,"أمرًا","commands.html"],[2,"لغتان",null]];
  ip.insertAdjacentHTML("afterend",'<div class="stats">'+stats.map(([n,t,h])=>`<${h?`a href="${h}"`:"div"}><b data-n="${n}">${n}</b><span>${t}</span></${h?"a":"div"}>`).join("")+'</div>');
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const start=performance.now()+900;
  const tick=now=>{
    const k=Math.min(Math.max((now-start)/900,0),1);
    document.querySelectorAll(".stats b").forEach(b=>b.textContent=Math.round(b.dataset.n*k));
    if(k<1)requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

// شريط متحرك، إمالة البانر، وتذييل محسّن
document.addEventListener("DOMContentLoaded",()=>{
  Object.assign(window.EN,{"العب · قاتل · احترم":"Play · Fight · Respect","انسخ العنوان وادخل":"Copy the address and join","نسخ IP":"Copy IP"});
  const foot=document.querySelector("footer");
  if(foot){
    foot.insertAdjacentHTML("beforebegin",'<div class="cta"><h3>العب · قاتل · احترم</h3><p>انضم إلى مجتمع Vexora</p><p style="margin-top:14px"><a class="btn" href="https://discord.gg/XfTGcJhvjs" target="_blank" rel="noopener">انضم إلى Discord</a></p></div>');
  }
  const hero=document.querySelector(".center")&&document.querySelector(".hero");
  if(!hero)return;
  const words=["PvP","DEATHMATCH","DUEL 1VS1","ARENA","ZONE FIGHT","SA-MP"].map(w=>`<span>${w}</span>`).join("");
  hero.insertAdjacentHTML("afterend",`<div class="ticker" dir="ltr" aria-hidden="true"><div>${words}${words}</div></div>`);
  if(matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches){
    hero.addEventListener("pointermove",e=>{
      const r=hero.getBoundingClientRect();
      hero.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*6}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*6}deg)`;
    });
    hero.addEventListener("pointerleave",()=>hero.style.transform="");
  }
});

// الشريط السفلي يختفي عند النزول ويظهر عند الصعود
(()=>{
  let last=0;
  addEventListener("scroll",()=>{
    const y=scrollY,end=y+innerHeight>=document.documentElement.scrollHeight-40;
    if(Math.abs(y-last)<8&&!end)return;
    document.body.classList.toggle("navoff",y>last&&y>200&&!end);
    last=y;
  },{passive:true});
})();
Object.assign(window.EN,{"انضم إلى مجتمع Vexora":"Join the Vexora community"});
Object.assign(window.EN,{"خدمات اللوبي": "Lobby services", "اكتب /duel للدخول": "Type /duel to enter", "اكتب /arena للدخول": "Type /arena to enter", "اضغط ALT لعرض الأسلحة": "Press ALT to see weapons", "اضغط N لفتح المتجر": "Press N to open the shop", "اضغط N للعلاج والمستلزمات الطبية": "Press N for medical services", "اضغط N لتغيير الملابس": "Press N to see clothes", "اضغط N لفتح الخزنة": "Press N to open your stash"});
Object.assign(window.EN,{"خرائط Arena": "Arena maps", "خريطة Arena فوق السطح": "Rooftop arena map", "خريطة Arena بين المباني": "Arena map among buildings"});
Object.assign(window.EN,{"قتال داخل Red Zone": "A fight inside the Red Zone", "اقتل خصومك داخل Red Zone واكسب Dirty Cash.": "Kill opponents inside the Red Zone and earn Dirty Cash.", "اغسل المال عند بوت Dirty Cash.": "Wash the money at the Dirty Cash bot.", "نافس على لقب Red Zone Leader بعدد قتلاتك.": "Compete for Red Zone Leader with your kill count.", "لا يمكنك استعمال /lobby داخل المنطقة.": "You cannot use /lobby inside the zone."});
Object.assign(window.EN,{"متصدرو السيرفر": "Server leaders", "منصة أفضل ثلاثة لاعبين حسب القتلات": "Top three players by kills", "القتلات: 1": "Kills: 1", "القتلات: 0": "Kills: 0", "لقطة بتاريخ 1 يناير 2027. الترتيب المباشر داخل السيرفر.": "Snapshot from 1 January 2027. The live ranking is in the server.", "متجر الأسلحة": "Weapons shop", "متجر الأسلحة: ثلاثة أسلحة بأسعار 100 و20 ألف و70 ألف": "Weapons shop: three weapons priced 100, 20K and 70K", "اذهب إلى شخصية Weapons في اللوبي واضغط ALT. اختر السلاح ثم BUY.": "Go to the Weapons character in the lobby and press ALT. Pick a weapon, then BUY."});
