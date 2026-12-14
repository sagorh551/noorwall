/* Muse Tech — টেক নিউজ পোস্ট। ডেটা থাকে tech-posts.json ফাইলে;
   অ্যাডমিন প্যানেল (admin.html) থেকে কোড ছাড়াই পোস্ট যোগ/এডিট করা যায়। */
window.TECH_POSTS = [];
fetch("tech-posts.json?v=" + Date.now()).then(function(r){ return r.json(); }).then(function(posts){
  window.TECH_POSTS = posts || [];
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
    var stepNo = 0;
    var steps = p.guide.map(function(g){
      var m = String(g).trim().match(/^\[img:(.+)\]$/);
      if(m) return '<li class="tech-img-step"><img src="' + m[1] + '" alt="" loading="lazy"></li>';
      stepNo++;
      return '<li><span class="step-num">' + bn(stepNo) + "</span><span>" + g + "</span></li>";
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
}).catch(function(){});
