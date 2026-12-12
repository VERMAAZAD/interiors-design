document.documentElement.classList.add('js');
/* ===== EDIT HERE: WhatsApp number (digits only, with country code, e.g. "91XXXXXXXXXX") ===== */
var CFG={whatsapp:""};
/* ===== EDIT HERE: every image path used by the cards, projects and gallery ===== */
var IMG={
 services:["./assets/images/service-architecture.jpg","./assets/images/service-residential.jpg","./assets/images/service-commercial.jpg","./assets/images/service-interior.jpg","./assets/images/service-planning.jpg","./assets/images/service-renovation.jpg"],
 projects:["./assets/images/project-1.jpg","./assets/images/project-2.jpg","./assets/images/project-3.jpg","./assets/images/project-4.jpg","./assets/images/project-5.jpg","./assets/images/project-6.jpg"],
 gallery:["./assets/images/interior-img2.jpg","./assets/images/interior-img3.jpg","./assets/images/interior-img4.jpg","./assets/images/interior-img5.jpg","./assets/images/interior-img6.jpg","./assets/images/interior-img7.jpg","./assets/images/interior-img8.jpg","./assets/images/interior-img9.jpg"]};
var $=function(s){return document.querySelector(s)};
var wa=function(t){return"https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent(t)};
function img(src,alt,w,h){return'<img src="'+src+'" alt="'+alt+'" width="'+w+'" height="'+h+'" loading="lazy">'}
var S=[["Architectural Design","Concepts, layouts and drawings shaped around how you live and work.",["Architectural concepts","Floor plans","Drawings"],"Hello Azad Art, I am interested in your architectural design services."],
["Residential Construction","Independent homes and villas, built with care from structure to finish.",["Independent homes","Villas","Finishing"],"Hello Azad Art, I would like to discuss my residential construction project."],
["Commercial Construction","Offices and retail spaces with functional, business-ready layouts.",["Offices","Retail spaces","Commercial buildings"],"Hello Azad Art, I am interested in discussing a commercial project."],
["Interior Design","Living rooms, bedrooms, kitchens and offices designed with light and materials in mind.",["Lighting","Materials","Furniture planning"],"Hello Azad Art, I would like to know more about your interior design services."],
["Building Planning","Careful planning that connects design intent with construction.",["Space planning","Design development","Coordination"],"Hello Azad Art, I am interested in your architectural design services."],
["Renovation & Remodeling","Update existing spaces with better layouts and upgraded materials.",["Layout updates","Interior renovation","Material upgrades"],"Hello Azad Art, I would like to discuss a renovation project."]];
$("#sv").className="sv";$("#pj").className="pj";
$("#sv").innerHTML=S.map(function(s,i){return'<a class="svc rv" data-wa="'+s[3]+'"><div class="im">'+img(IMG.services[i],s[0],800,1000)+'</div><div class="b"><span class="n">0'+(i+1)+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p><div class="ft"><div><ul>'+s[2].map(function(f){return"<li>"+f+"</li>"}).join("")+'</ul></div></div><span class="go">Explore Service →</span></div></a>'}).join("");
var P=[["Courtyard House","Residential","Hisar (sample)","A concept for a home organised around a shaded central court."],["Corner Office Block","Commercial","Haryana (sample)","A compact commercial building with flexible floor plates."],["Warm Minimal Living","Interiors","Sample","A living-room concept using timber, stone and soft daylight."],["Light Shaft Villa","Architecture","Sample","A massing study exploring light, void and privacy."],["Retail Frontage","Commercial","Sample","A street-facing retail facade concept."],["Open Kitchen Remodel","Interiors","Sample","An open kitchen layout focused on storage and flow."]];
var cats=["All","Residential","Commercial","Interiors","Architecture"],cur="All";
function rp(){$("#pj").innerHTML=P.map(function(p,i){return[p,i]}).filter(function(x){return cur==="All"||x[0][1]===cur}).map(function(x){var p=x[0];return'<a class="pc" data-wa="Hello Azad Art, I viewed your portfolio and would like to discuss a similar project."><div class="im"><span class="tag">Sample concept</span>'+img(IMG.projects[x[1]],p[0],1200,800)+'</div><div class="pt"><span class="meta">'+p[1]+" · "+p[2]+'</span><h3>'+p[0]+' <i>↗</i></h3><p>'+p[3]+'</p></div></a>'}).join("");wire()}
$("#fl").innerHTML=cats.map(function(c){return'<button type="button" aria-pressed="'+(c===cur)+'">'+c+"</button>"}).join("");
$("#fl").onclick=function(e){var b=e.target.closest("button");if(!b)return;cur=b.textContent;[].forEach.call($("#fl").children,function(x){x.setAttribute("aria-pressed",x===b)});rp()};
var ic='<svg viewBox="0 0 32 32"><path d="M4 28V12l12-8 12 8v16M12 28V18h8v10"/></svg>';
var W=[["Thoughtful Design","Every project starts with ideas shaped around you and your site."],["Functional Planning","Layouts that work for daily life and business use."],["Quality Focus","Careful choices in materials and workmanship."],["Client-Centered Approach","Clear communication and decisions made together."],["Design & Execution","Design and construction connected under one team."],["Attention to Detail","Junctions, finishes and edges are resolved, not left to chance."]];
$("#wy").innerHTML=W.map(function(t){return'<div class="feat rv">'+ic+"<h3>"+t[0]+"</h3><p>"+t[1]+"</p></div>"}).join("");
var G=["Modern villa facade","Living room interior","Residential exterior","Commercial building","Architectural detail","Kitchen interior","Material close-up","Construction detail"],R=["4/5","4/3","1/1","3/4","4/3","4/5","1/1","4/3"];
$("#gl").innerHTML=G.map(function(g,i){return'<button type="button" data-i="'+i+'" aria-label="Open image: '+g+'"><div class="im" style="--r:'+R[i]+'">'+img(IMG.gallery[i],g,800,600)+"</div></button>"}).join("");
var F=[["What services does Azad Art provide?","Azad Art works across architectural design, building planning, residential and commercial construction, interior design, and renovation. Confirm the exact scope for your project with the team."],
["Do you offer architectural design?","Yes. Architectural concepts, layouts, floor plans and drawings are part of the studio’s services."],
["Can I discuss a residential construction project?","Yes. Share your plot, requirements and budget, and the team will discuss how to proceed."],
["Do you work on commercial buildings?","Yes. Offices, retail spaces and other commercial buildings can be discussed with the team."],
["Can I request interior design?","Yes. Interior design for living rooms, bedrooms, kitchens and offices is available."],
["How can I discuss project costs?","Use the enquiry form or WhatsApp to share your requirements and budget range. Costs depend on the scope, so the team will discuss them with you directly."],
["Do you provide renovation services?","Yes. Layout updates, interior renovation and material upgrades for existing spaces can be discussed."],
["How can I view previous projects?","Ask the team on WhatsApp. Verified project photographs will be added to this site as they are supplied."],
["How can I contact Azad Art?","Use the enquiry form, the WhatsApp button on this page, or the details in the contact section."]];
$("#fq").innerHTML=F.map(function(f){return"<details><summary>"+f[0]+"</summary><p>"+f[1]+"</p></details>"}).join("");
/* WhatsApp links */
function wire(){document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener noreferrer"});
document.querySelectorAll(".im img").forEach(function(i){i.onerror=function(){i.style.display="none"}})}
rp();wire();
/* Header + menu */
var hd=$("#hd"),lk=$("#lk"),bg=$("#bg");
function sc(){hd.classList.toggle("solid",scrollY>40)}sc();addEventListener("scroll",sc,{passive:true});
function cl(){lk.classList.remove("open");bg.setAttribute("aria-expanded","false")}
bg.onclick=function(){bg.setAttribute("aria-expanded",lk.classList.toggle("open"))};
lk.addEventListener("click",function(e){if(e.target.closest("a"))cl()});
/* Lightbox */
var lb=$("#lb"),k=0,tx=0;
function show(n){k=(n+G.length)%G.length;var i=$("#li");i.style.display="";i.src=IMG.gallery[k];i.alt=G[k];$("#lc").textContent=G[k]+" ("+(k+1)+"/"+G.length+")"}
$("#gl").onclick=function(e){var b=e.target.closest("button");if(b){show(+b.dataset.i);lb.showModal()}};
lb.querySelector(".x").onclick=function(){lb.close()};lb.querySelector(".p").onclick=function(){show(k-1)};lb.querySelector(".n").onclick=function(){show(k+1)};
lb.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")show(k-1);if(e.key==="ArrowRight")show(k+1)});
lb.addEventListener("touchstart",function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(k+(d<0?1:-1))});
lb.addEventListener("click",function(e){if(e.target===lb||e.target.classList.contains("lb"))lb.close()});
/* Form */
function chk(el,ok,m){el.setAttribute("aria-invalid",!ok);el.parentNode.querySelector(".err").textContent=ok?"":m;return ok}
$("#ef").onsubmit=function(e){e.preventDefault();var n=$("#n"),p=$("#p"),m=$("#e"),r=$("#r");
var ok=[chk(n,n.value.trim().length>=2,"Enter your name."),chk(p,/^[+\d][\d\s-]{8,14}$/.test(p.value.trim()),"Enter a valid phone number."),chk(m,!m.value||/^\S+@\S+\.\S+$/.test(m.value),"Enter a valid email."),chk(r,r.value.trim().length>=10,"Please add a few details.")].every(Boolean);if(!ok)return;
var t="Hello Azad Art,\n\nName: "+n.value.trim()+"\nPhone: "+p.value.trim()+"\nEmail: "+(m.value||"-")+"\nProject type: "+$("#t").value+"\nLocation: "+($("#l").value||"-")+"\nBudget: "+$("#b").value+"\nRequirements: "+r.value.trim();
window.open(wa(t),"_blank","noopener");$("#msg").textContent="WhatsApp is opening with your details. Your enquiry is only sent once you press send there."};
/* Parallax on full-screen sections */
var px=[].slice.call(document.querySelectorAll(".fs>.im img"));
function par(){px.forEach(function(i){var b=i.parentNode.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;i.style.transform="translateY("+(b.top*-.1)+"px) scale(1.2)"})}
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){addEventListener("scroll",par,{passive:true});par()}
/* Reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});


/* Map: change q to the verified address when you have it */
(function(){
  var q="Hisar, Haryana, India";
  var e=encodeURIComponent(q);
  $("#mp").src="https://www.google.com/maps?q="+e+"&output=embed";
  $("#dir").href="https://www.google.com/maps/dir/?api=1&destination="+e;
  $("#opn").href="https://www.google.com/maps/search/?api=1&query="+e;
  $("#mt").onclick=function(){var l=$("#visit").classList.toggle("light");this.setAttribute("aria-pressed",l)};
})();