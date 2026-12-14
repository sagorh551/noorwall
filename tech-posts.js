/* Muse Tech — টেক নিউজ পোস্ট।
   নতুন ভিডিও হলে এই তালিকার একদম উপরে নতুন পোস্ট যোগ হবে:
   {id, date, title, sub, youtube (ভিডিও ID), facebook (Reel লিংক বা ""),
    guide: ["ধাপ ১...", "ধাপ ২..."], note: "সতর্কতা/নোট বা ''"} */
window.TECH_POSTS = [
  {
    id: "muse-bangladesh",
    date: "১৪ ডিসেম্বর ২০২৬",
    title: "বাংলাদেশ থেকে Muse খোলা যাবে? সত্যিটা জানো",
    sub: "Muse এখন কোন দেশে আছে, ভুয়া অ্যাপ থেকে সাবধান, আর ফ্রি কোড",
    youtube: "yO4q7N1grQk",
    facebook: "",
    guide: [
      "Muse এখনো বাংলাদেশে অফিসিয়ালি আসেনি — আমেরিকা, কানাডা, জাপান, সিঙ্গাপুরসহ কিছু দেশে আছে।",
      "কেউ যদি বলে টাকা দিলে বাংলাদেশ থেকে Muse খুলে দেবে, বা APK ডাউনলোড করতে বলে — সেটা ভুয়া, টাকা দেবেন না।",
      "আসল ঠিকানা শুধু muse.ai — অন্য কোনো সাইটে পাসওয়ার্ড দেবেন না।",
      "যাদের অ্যাকাউন্ট আছে, তারা Settings থেকে Redeem token-এ গিয়ে কোড 8ET1J7 দিলে দুজনেই ১ বিলিয়ন ফ্রি টোকেন পাবেন (জয়েনের ৪৮ ঘণ্টার মধ্যে)।",
      "পুরো গাইড পড়ুন: musetechbd.netlify.app/muse-guide.html"
    ],
    note: "ভুয়া অ্যাপ/লিংক থেকে সাবধান — আসল Muse শুধু muse.ai ঠিকানায়।"
  },
  {
    id: "neir-imei-check",
    date: "১৪ ডিসেম্বর ২০২৬",
    title: "তোমার ফোন কি বন্ধ হয়ে যাবে? ১ মিনিটে নিজেই চেক করো!",
    sub: "NEIR সিস্টেমে IMEI চেক করার সহজ উপায়",
    youtube: "pdgFbU0_Pqc",
    facebook: "https://www.facebook.com/reel/1043315778057097/",
    guide: [
      "ফোনের ডায়াল প্যাডে *#06# ডায়াল করুন — স্ক্রিনে IMEI নম্বর আসবে, লিখে রাখুন।",
      "মেসেজ অপশনে গিয়ে লিখুন: KYD তারপর স্পেস দিয়ে IMEI নম্বর। যেমন: KYD 123456789012345",
      "মেসেজটা পাঠান 16002 নম্বরে।",
      "ফিরতি মেসেজে জানা যাবে ফোনটা বৈধভাবে নিবন্ধিত আছে কিনা।",
      "এখন চালু থাকা ফোন বন্ধ হবে না — নতুন ফোন কেনার আগে অবশ্যই এভাবে চেক করে কিনুন।"
    ],
    note: "নতুন ফোন কেনার আগে IMEI চেক করা সবচেয়ে নিরাপদ উপায়।"
  },
  {
    id: "phone-slow-fix",
    date: "১৪ ডিসেম্বর ২০২৬",
    title: "ফোন স্লো হয়ে গেছে? নতুন ফোন কেনা লাগবে না!",
    sub: "৩টা কাজেই ফোনের স্পিড বাড়বে",
    youtube: "ndHPpM4xgic",
    facebook: "https://www.facebook.com/reel/40859463163667609/",
    guide: [
      "Settings থেকে Storage-এ গিয়ে অপ্রয়োজনীয় বড় ফাইল, পুরনো ভিডিও আর ডাউনলোড মুছে ফেলুন — জায়গা খালি হলেই ফোন হালকা হবে।",
      "যে অ্যাপগুলো ব্যবহার করেন না, সেগুলো Uninstall করুন; ব্যাকগ্রাউন্ডে চলা অ্যাপ ফোন স্লো করে।",
      "সপ্তাহে একবার ফোন Restart করুন — জমে থাকা মেমোরি পরিষ্কার হয়ে স্পিড বাড়বে।",
      "তবু স্লো থাকলে গুরুত্বপূর্ণ ছবি/নম্বর ব্যাকআপ নিয়ে Factory Reset শেষ উপায়।"
    ],
    note: "Factory Reset-এর আগে অবশ্যই ছবি আর নম্বরের ব্যাকআপ নিন।"
  }
];

(function(){
  "use strict";
  var grid = document.getElementById("techGrid");
  if(!grid || !window.TECH_POSTS) return;
  var BN = ["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
  function bn(n){ return String(n).replace(/[0-9]/g, function(d){ return BN[+d]; }); }
  window.TECH_POSTS.forEach(function(p){
    var card = document.createElement("article");
    card.className = "tech-card";
    card.innerHTML =
      '<button type="button" class="tech-thumb" aria-label="পোস্ট পড়ুন: ' + p.title + '">' +
        '<img src="https://i.ytimg.com/vi/' + p.youtube + '/hqdefault.jpg" alt="' + p.title + '" loading="lazy">' +
        '<span class="tech-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7Z"/></svg></span>' +
        '<span class="badge">টেক নিউজ</span>' +
      "</button>" +
      '<div class="tech-body"><span class="tech-date">' + p.date + "</span>" +
      "<h3>" + p.title + "</h3><p>" + p.sub + "</p>" +
      '<button type="button" class="btn btn-gold tech-open">ভিডিও + গাইড পড়ুন</button></div>';
    var open = function(){ openPost(p); };
    card.querySelector(".tech-thumb").addEventListener("click", function(){
      var thumb = card.querySelector(".tech-thumb");
      thumb.outerHTML = '<div class="tech-embed"><iframe src="https://www.youtube-nocookie.com/embed/' + p.youtube +
        '?rel=0&autoplay=1" title="' + p.title + '" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
    });
    card.querySelector(".tech-open").addEventListener("click", open);
    grid.appendChild(card);
  });

  var dlg = document.getElementById("techDialog");
  function openPost(p){
    document.getElementById("techDlgTitle").textContent = p.title;
    document.getElementById("techDlgDate").textContent = p.date + " · Muse Tech";
    document.getElementById("techDlgVideo").innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' + p.youtube + '?rel=0" title="' + p.title +
      '" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    var steps = p.guide.map(function(g, i){
      return '<li><span class="step-num">' + bn(i + 1) + "</span><span>" + g + "</span></li>";
    }).join("");
    document.getElementById("techDlgGuide").innerHTML =
      "<h4>কীভাবে করবেন — ধাপে ধাপে</h4><ol class=\"tech-steps\">" + steps + "</ol>" +
      (p.note ? '<p class="tech-note">' + p.note + "</p>" : "") +
      '<p class="tech-links"><a href="https://youtube.com/shorts/' + p.youtube + '" target="_blank" rel="noopener">YouTube-এ ভিডিও দেখুন</a>' +
      (p.facebook ? ' · <a href="' + p.facebook + '" target="_blank" rel="noopener">Facebook Reel দেখুন</a>' : "") + "</p>";
    if(dlg.showModal && !dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  function closePost(){
    document.getElementById("techDlgVideo").innerHTML = "";
    if(dlg.open) dlg.close();
  }
  document.getElementById("techDlgClose").addEventListener("click", closePost);
  dlg.addEventListener("click", function(e){ if(e.target === dlg) closePost(); });
  dlg.addEventListener("cancel", function(){ document.getElementById("techDlgVideo").innerHTML = ""; });
})();
