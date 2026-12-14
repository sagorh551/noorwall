/* Muse Tech widgets — Bangla clock & calendar, weather, prayer times,
   visitor counter, per-post view counts, welcome salam. No API keys needed. */
(function(){
"use strict";
var BN = ["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
function bn(n){ return String(n).replace(/[0-9]/g, function(d){ return BN[+d]; }); }
function pad(n){ return (n < 10 ? "0" : "") + n; }

/* ---------- Dhaka time helpers ---------- */
function dhakaNow(){
  return new Date(new Date().toLocaleString("en-US", {timeZone:"Asia/Dhaka"}));
}
var DAYS_BN = ["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
var MONTHS_BN = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
var MONTHS_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];

/* ---------- Bengali (Bangladesh revised) calendar ---------- */
var BN_MONTHS = ["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র","আশ্বিন","কার্তিক","অগ্রহায়ণ","পৌষ","মাঘ","ফাল্গুন","চৈত্র"];
var BN_MONTH_DAYS = [31,31,31,31,31,31,30,30,30,30,29,30]; /* BD revised: first 6 months 31 */
function isLeap(y){ return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
function bengaliDate(d){
  var y = d.getFullYear();
  var startYear = (d.getMonth() > 3 || (d.getMonth() === 3 && d.getDate() >= 14)) ? y : y - 1;
  var start = new Date(startYear, 3, 14);
  var diff = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - start) / 86400000);
  var days = BN_MONTH_DAYS.slice();
  if(isLeap(startYear + 1)) days[10] = 30;
  var m = 0;
  while(diff >= days[m]){ diff -= days[m]; m++; }
  return {day: diff + 1, month: m, monthName: BN_MONTHS[m], year: startYear - 593};
}

/* ---------- welcome salam ---------- */
function greeting(h){
  if(h < 4) return "রাত জেগে আছেন? Muse Tech-এ স্বাগতম।";
  if(h < 6) return "শুভ ভোর! Muse Tech-এ স্বাগতম।";
  if(h < 12) return "শুভ সকাল! Muse Tech-এ স্বাগতম।";
  if(h < 15) return "শুভ দুপুর! Muse Tech-এ স্বাগতম।";
  if(h < 18) return "শুভ বিকাল! Muse Tech-এ স্বাগতম।";
  if(h < 20) return "শুভ সন্ধ্যা! Muse Tech-এ স্বাগতম।";
  return "শুভ রাত্রি! Muse Tech-এ স্বাগতম।";
}
try{
  if(!sessionStorage.getItem("mt-welcomed")){
    sessionStorage.setItem("mt-welcomed", "1");
    var toast = document.createElement("div");
    toast.className = "welcome-toast";
    toast.setAttribute("role", "status");
    toast.innerHTML = '<div class="salam">আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ</div>' +
      "<p>" + greeting(dhakaNow().getHours()) + " ফ্রি ওয়ালপেপার, টেক গাইড আর ডিজাইন — সব এক জায়গায়।</p>" +
      '<button type="button" class="wt-close" aria-label="বন্ধ করুন">✕</button>';
    document.body.appendChild(toast);
    requestAnimationFrame(function(){ setTimeout(function(){ toast.classList.add("show"); }, 350); });
    var hide = function(){ toast.classList.remove("show"); setTimeout(function(){ toast.remove(); }, 600); };
    toast.querySelector(".wt-close").addEventListener("click", hide);
    setTimeout(hide, 9000);
  }
}catch(e){}

/* ---------- clock + dates ---------- */
var clockEl = document.getElementById("wClock");
var dateEl = document.getElementById("wDateLine");
var bnDateEl = document.getElementById("wBnDate");
var hijriEl = document.getElementById("wHijri");
function periodName(h){
  if(h < 4) return "রাত"; if(h < 6) return "ভোর"; if(h < 12) return "সকাল";
  if(h < 15) return "দুপুর"; if(h < 18) return "বিকাল"; if(h < 20) return "সন্ধ্যা"; return "রাত";
}
function tickClock(){
  var d = dhakaNow();
  var h = d.getHours(), h12 = h % 12 === 0 ? 12 : h % 12;
  if(clockEl) clockEl.textContent = periodName(h) + " " + bn(h12) + ":" + bn(pad(d.getMinutes())) + ":" + bn(pad(d.getSeconds()));
  if(dateEl) dateEl.textContent = DAYS_BN[d.getDay()] + ", " + bn(d.getDate()) + " " + MONTHS_BN[d.getMonth()] + " " + bn(d.getFullYear()) +
    " (" + d.getDate() + " " + MONTHS_EN[d.getMonth()] + " " + d.getFullYear() + ")";
  if(bnDateEl){
    var b = bengaliDate(d);
    bnDateEl.textContent = bn(b.day) + " " + b.monthName + " " + bn(b.year) + " বঙ্গাব্দ";
  }
}
tickClock(); setInterval(tickClock, 1000);
if(hijriEl){
  try{
    var HIJRI_BN = ["মুহাররম","সফর","রবিউল আউয়াল","রবিউস সানি","জমাদিউল আউয়াল","জমাদিউস সানি",
      "রজব","শাবান","রমজান","শাওয়াল","জিলকদ","জিলহজ"];
    var parts = new Intl.DateTimeFormat("en-u-ca-islamic", {day:"numeric", month:"numeric", year:"numeric", timeZone:"Asia/Dhaka"})
      .formatToParts(new Date());
    var hp = {};
    parts.forEach(function(p){ hp[p.type] = p.value; });
    hijriEl.textContent = bn(parseInt(hp.day, 10)) + " " + HIJRI_BN[parseInt(hp.month, 10) - 1] + " " + bn(parseInt(hp.year, 10)) + " হিজরি";
  }catch(e){ hijriEl.textContent = ""; }
}

/* ---------- mini calendar (English month, Bangla numerals) ---------- */
var calEl = document.getElementById("wCalendar");
if(calEl){
  var now = dhakaNow(), y = now.getFullYear(), m = now.getMonth();
  var first = new Date(y, m, 1), startDow = first.getDay();
  var dim = new Date(y, m + 1, 0).getDate(), prevDim = new Date(y, m, 0).getDate();
  var bNow = bengaliDate(now);
  var html = '<div class="cal-head"><b>' + MONTHS_BN[m] + " " + bn(y) + "</b><span>" +
    MONTHS_EN[m] + " " + y + " · " + bNow.monthName + " মাস</span></div><div class=\"cal-grid\">";
  ["রবি","সোম","মঙ্গল","বুধ","বৃহঃ","শুক্র","শনি"].forEach(function(d){ html += '<span class="dow">' + d + "</span>"; });
  for(var i = 0; i < startDow; i++) html += '<span class="day dim">' + bn(prevDim - startDow + 1 + i) + "</span>";
  for(var day = 1; day <= dim; day++){
    var dow = new Date(y, m, day).getDay();
    html += '<span class="day' + (day === now.getDate() ? " today" : "") + (dow === 5 ? " fri" : "") + '">' + bn(day) + "</span>";
  }
  var tail = (startDow + dim) % 7;
  if(tail) for(var j = 1; j <= 7 - tail; j++) html += '<span class="day dim">' + bn(j) + "</span>";
  calEl.innerHTML = html + "</div>";
}

/* ---------- weather (Open-Meteo, free, no key) ---------- */
var WMO = {0:"পরিষ্কার আকাশ",1:"প্রায় পরিষ্কার",2:"আংশিক মেঘলা",3:"মেঘলা",45:"কুয়াশা",48:"ঘন কুয়াশা",
  51:"হালকা গুঁড়ি বৃষ্টি",53:"গুঁড়ি বৃষ্টি",55:"ঘন গুঁড়ি বৃষ্টি",61:"হালকা বৃষ্টি",63:"বৃষ্টি",65:"ভারী বৃষ্টি",
  66:"বরফ-বৃষ্টি",67:"ভারী বরফ-বৃষ্টি",71:"হালকা তুষার",73:"তুষার",75:"ভারী তুষার",80:"হালকা ঝিরঝিরে বৃষ্টি",
  81:"ঝিরঝিরে বৃষ্টি",82:"ভারী ঝিরঝিরে বৃষ্টি",95:"বজ্রবৃষ্টি",96:"শিলাবৃষ্টিসহ বজ্রবৃষ্টি",99:"শিলাবৃষ্টিসহ বজ্রবৃষ্টি"};
function loadWeather(lat, lon, place){
  var box = document.getElementById("wWeather");
  if(!box) return;
  fetch("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia%2FDhaka")
    .then(function(r){ return r.json(); })
    .then(function(j){
      var c = j.current;
      box.innerHTML =
        '<div class="w-big">' + bn(Math.round(c.temperature_2m)) + "°C</div>" +
        '<div class="w-sub">' + place + " · " + (WMO[c.weather_code] || "আবহাওয়া") + "</div>" +
        '<div class="w-row"><span>অনুভূত তাপমাত্রা</span><b>' + bn(Math.round(c.apparent_temperature)) + "°C</b></div>" +
        '<div class="w-row"><span>আর্দ্রতা</span><b>' + bn(c.relative_humidity_2m) + "%</b></div>" +
        '<div class="w-row"><span>বাতাসের গতি</span><b>' + bn(Math.round(c.wind_speed_10m)) + " কি.মি./ঘণ্টা</b></div>";
    })
    .catch(function(){ box.innerHTML = '<div class="w-sub">আবহাওয়ার তথ্য এখন পাওয়া যাচ্ছে না।</div>'; });
}
loadWeather(22.87, 91.10, "নোয়াখালী");
var geoBtn = document.getElementById("wGeoBtn");
if(geoBtn) geoBtn.addEventListener("click", function(){
  if(!navigator.geolocation){ geoBtn.textContent = "এই ব্রাউজারে লোকেশন নেই"; return; }
  geoBtn.textContent = "লোকেশন খুঁজছি…";
  navigator.geolocation.getCurrentPosition(function(p){
    loadWeather(p.coords.latitude.toFixed(3), p.coords.longitude.toFixed(3), "আপনার এলাকা");
    geoBtn.textContent = "আপনার এলাকার আবহাওয়া দেখাচ্ছে";
  }, function(){ geoBtn.textContent = "লোকেশন অনুমতি পাইনি — নোয়াখালী দেখাচ্ছে"; }, {timeout: 8000});
});

/* ---------- prayer times (Aladhan, Noakhali, Hanafi) ---------- */
var prayerBox = document.getElementById("wPrayer");
if(prayerBox){
  var d0 = dhakaNow();
  var datestr = pad(d0.getDate()) + "-" + pad(d0.getMonth() + 1) + "-" + d0.getFullYear();
  fetch("https://api.aladhan.com/v1/timings/" + datestr + "?latitude=22.87&longitude=91.10&method=1&school=1")
    .then(function(r){ return r.json(); })
    .then(function(j){
      var t = j.data.timings;
      var list = [["ফজর", t.Fajr], ["সূর্যোদয়", t.Sunrise], ["যোহর", t.Dhuhr],
                  ["আসর", t.Asr], ["মাগরিব", t.Maghrib], ["এশা", t.Isha]];
      var nowMin = d0.getHours() * 60 + d0.getMinutes(), nextIdx = -1;
      var mins = list.map(function(p){ var a = p[1].split(":"); return (+a[0]) * 60 + (+a[1]); });
      for(var i = 0; i < mins.length; i++) if(mins[i] > nowMin){ nextIdx = i; break; }
      if(nextIdx === -1) nextIdx = 0;
      function fmt(s){
        var a = s.split(":"), h = +a[0], h12 = h % 12 === 0 ? 12 : h % 12;
        return bn(h12) + ":" + bn(a[1]);
      }
      var html = "";
      list.forEach(function(p, i){
        html += '<div class="w-row' + (i === nextIdx ? " next" : "") + '"><span>' + p[0] +
          (i === nextIdx ? " (পরবর্তী)" : "") + "</span><b>" + fmt(p[1]) + "</b></div>";
      });
      prayerBox.innerHTML = html + '<div class="w-sub">নোয়াখালী ও আশপাশের এলাকার জন্য</div>';
    })
    .catch(function(){ prayerBox.innerHTML = '<div class="w-sub">নামাজের সময় এখন পাওয়া যাচ্ছে না।</div>'; });
}

/* ---------- visitor + per-post view counters (Abacus, free) ---------- */
var NS = "musetechbd-website";
function counter(path){
  return fetch("https://abacus.jasoncameron.dev/" + path).then(function(r){ return r.json(); });
}
var totalEl = document.getElementById("wVisitorsTotal");
var todayEl = document.getElementById("wVisitorsToday");
if(totalEl || todayEl){
  var d1 = dhakaNow();
  var todayKey = "visits-" + d1.getFullYear() + "-" + pad(d1.getMonth() + 1) + "-" + pad(d1.getDate());
  var counted = false;
  try{ counted = !!sessionStorage.getItem("mt-counted"); sessionStorage.setItem("mt-counted", "1"); }catch(e){}
  var verb = counted ? "get" : "hit";
  if(totalEl) counter(verb + "/" + NS + "/total-visits")
    .then(function(j){ totalEl.textContent = bn(j.value); })
    .catch(function(){ totalEl.textContent = "—"; });
  if(todayEl) counter(verb + "/" + NS + "/" + todayKey)
    .then(function(j){ todayEl.textContent = bn(j.value); })
    .catch(function(){ todayEl.textContent = "—"; });
}

/* per-post views: badge on each card, count opens/downloads */
function postKey(img){
  var src = img.getAttribute("src") || "";
  return "post-" + src.split("/").pop().replace(/[^a-zA-Z0-9_-]/g, "-");
}
function addViewBadges(){
  var figs = document.querySelectorAll(".card figure, .thumb-card figure");
  figs.forEach(function(fig){
    if(fig.querySelector(".view-badge")) return;
    var img = fig.querySelector("img");
    if(!img) return;
    var badge = document.createElement("span");
    badge.className = "view-badge";
    badge.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>…</span>';
    fig.appendChild(badge);
    badge.dataset.key = postKey(img);
    if(window.IntersectionObserver){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){
            io.disconnect();
            counter("get/" + NS + "/" + badge.dataset.key)
              .then(function(j){ badge.querySelector("span").textContent = bn(j.value || 0); })
              .catch(function(){ badge.querySelector("span").textContent = "০"; });
          }
        });
      }, {rootMargin: "200px"});
      io.observe(badge);
    }
    fig.addEventListener("click", function(){
      counter("hit/" + NS + "/" + badge.dataset.key)
        .then(function(j){ badge.querySelector("span").textContent = bn(j.value); })
        .catch(function(){});
    });
  });
}
addViewBadges();
/* galleries re-render on filter/search — re-add badges */
["wallGrid","thumbGrid","posterGrid","bizGrid","shortsGrid"].forEach(function(id){
  var g = document.getElementById(id);
  if(g && window.MutationObserver){
    var mo = new MutationObserver(function(){ addViewBadges(); });
    mo.observe(g, {childList: true});
  }
});
})();

/* order submit -> WhatsApp */
(function(){
  var btn=document.getElementById("oSend"); if(!btn) return;
  btn.addEventListener("click",function(){
    var name=document.getElementById("oName").value.trim();
    var type=document.getElementById("oType").value;
    var detail=document.getElementById("oDetail").value.trim();
    var text="আসসালামু আলাইকুম, আমি "+(name||"")+"। আমার "+type+" ডিজাইন লাগবে।"+(detail?" বিবরণ: "+detail:"");
    window.open("https://wa.me/"+((window.MT_SETTINGS&&window.MT_SETTINGS.whatsapp)||"8801855875571")+"?text="+encodeURIComponent(text),"_blank");
  });
})();

/* wallpaper post: click opens post with text, ad, download/save/donate */
(function(){
  var dlg=document.getElementById("wallDialog"); if(!dlg) return;
  var current=null, adLoaded=false;
  function saved(){ try{return JSON.parse(localStorage.getItem("mt-saved")||"[]");}catch(e){return [];} }
  window.openWallPost=function(w){
    current=w;
    document.getElementById("wallDlgImg").src=w.src;
    document.getElementById("wallDlgImg").alt=w.title;
    document.getElementById("wallDlgTitle").textContent=w.title;
    document.getElementById("wallDlgSub").textContent=w.sub||"";
    var post=document.getElementById("wallDlgPost");
    var text=w.post||("এই ওয়ালপেপারটি ফ্রিতে ডাউনলোড করে মোবাইলের হোম স্ক্রিন বা লক স্ক্রিনে লাগাতে পারবেন।\n\n"+(w.sub||"")+"\n\nপ্রতিদিন নতুন ওয়ালপেপার পেতে Muse Tech-এর সাথে থাকুন।");
    post.innerHTML="";
    text.split("\n").forEach(function(line){
      var m=line.trim().match(/^\[img:(.+)\]$/);
      if(m){ var im=document.createElement("img"); im.src=m[1]; im.alt=""; im.loading="lazy"; post.appendChild(im); }
      else if(line.trim()){ var p=document.createElement("p"); p.textContent=line; post.appendChild(p); }
    });
    var dl=document.getElementById("wallDlgDl"); dl.href=w.src;
    dl.setAttribute("download", w.title+".jpg");
    var sv=document.getElementById("wallDlgSave");
    sv.textContent=saved().some(function(x){return x.src===w.src;})?"🔖 সেভ করা আছে":"🔖 সেভ করুন";
    if(!adLoaded){
      adLoaded=true;
      var cfAd=location.hostname.indexOf("pages.dev")>-1; var adKey=cfAd?"a4cc85984c8a0bff71fb00b2ecd41475":"fcde6284a4c9963ae583a477a60f0890"; window.atOptions={key:adKey,format:"iframe",height:250,width:300,params:{}};
      var sc=document.createElement("script"); sc.setAttribute("data-cfasync","false");
      sc.src="https://bauval.org/22/"+adKey;
      document.getElementById("wallDlgAd").appendChild(sc);
    }
    if(dlg.showModal && !dlg.open) dlg.showModal();
    dlg.scrollTop=0;
  };
  document.getElementById("wallDlgClose").addEventListener("click",function(){ if(dlg.open) dlg.close(); });
  dlg.addEventListener("click",function(e){ if(e.target===dlg) dlg.close(); });
  document.getElementById("wallDlgSave").addEventListener("click",function(){
    if(!current) return;
    var list=saved(), i=list.findIndex(function(x){return x.src===current.src;});
    if(i>-1){ list.splice(i,1); this.textContent="🔖 সেভ করুন"; }
    else{ list.unshift({src:current.src,title:current.title}); this.textContent="🔖 সেভ করা আছে"; }
    localStorage.setItem("mt-saved",JSON.stringify(list));
  });
  document.getElementById("wallDlgDonate").addEventListener("click",function(){
    var text="আসসালামু আলাইকুম, Muse Tech ওয়েবসাইট থেকে আমি ডোনেট করতে চাই। কীভাবে পাঠাবো জানাবেন।";
    window.open("https://wa.me/"+((window.MT_SETTINGS&&window.MT_SETTINGS.whatsapp)||"8801855875571")+"?text="+encodeURIComponent(text),"_blank");
  });
})();

/* custom code/widgets from admin panel */
(function(){
  fetch("custom-widgets.json?v="+Date.now()).then(function(r){return r.json();}).then(function(items){
    (items||[]).filter(function(x){return x.enabled!==false;}).forEach(function(item){
      var slot=document.querySelector('[data-slot="'+item.position+'"]');
      if(!slot) return;
      var box=document.createElement("div");
      box.className="custom-widget";
      box.innerHTML=item.code||"";
      slot.appendChild(box);
      box.querySelectorAll("script").forEach(function(old){
        var sc=document.createElement("script");
        for(var i=0;i<old.attributes.length;i++) sc.setAttribute(old.attributes[i].name, old.attributes[i].value);
        sc.textContent=old.textContent;
        old.replaceWith(sc);
      });
    });
  }).catch(function(){});
})();

/* site settings from admin panel */
window.MT_SETTINGS={};
fetch("settings.json?v="+Date.now()).then(function(r){return r.json();}).then(function(st){
  window.MT_SETTINGS=st||{};
  var bar=document.getElementById("announceBar");
  if(bar && st.announcementOn && st.announcement){
    bar.textContent=st.announcement; bar.classList.remove("hide");
  }
  if(st.donateOn===false){
    var d=document.getElementById("wallDlgDonate"); if(d) d.style.display="none";
  }
}).catch(function(){});
