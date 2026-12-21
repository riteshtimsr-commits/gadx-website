const SCHOOLS=[...new Set(CATALOGUE.map(r=>r.school))];
const LOGO=`<svg viewBox="0 0 40 40"><path d="M4 36V20a16 16 0 0 1 32 0v16z" fill="#00a79d"/><path d="M12 36V21a8 8 0 0 1 16 0v15z" fill="#101f3f"/><circle cx="20" cy="22" r="3.4" fill="#f2b84b"/></svg>`;
const avail=c=>c.level==="Foundation"||c.level==="Professional";
function header(active){
const top=["Certifications","Learning","Membership","Business","About"];
const items=NAV.filter(g=>top.includes(g[0])).map(g=>{
 const cols=g[1].map(c=>`<div><div class="h">${c[0]}</div>${c[1].map(l=>`<a href="${l[1]}">${l[0]}</a>`).join("")}</div>`).join("");
 const first=g[1][0][1][0][1];
 return `<li><a href="${g[0]==="Certifications"?"certifications.html":g[0]==="Membership"?"membership.html":g[0]==="Business"?"business.html":g[0]==="About"?"mission.html":"topics.html"}" class="${active===g[0]?'on':''}">${g[0]==="Business"?"Business solutions":g[0]}</a><div class="drop" style="min-width:${g[1].length>2?720:g[1].length>1?520:280}px"><div style="display:grid;grid-template-columns:repeat(${g[1].length},1fr);gap:26px">${cols}</div></div></li>`}).join("");
const all=NAV.map(g=>`<div><h5>${g[0]}</h5>${g[1].map(c=>c[1].map(l=>`<a href="${l[1]}">${l[0]}</a>`).join("")).join("")}</div>`).join("");
return `<div class="util"><div class="wrap"><div>Independent professional certification for digital transformation &amp; excellence</div><div><a href="store.html">Store</a><a href="verify.html">Check a certification</a><a href="account-login.html">Log in</a><a href="account-register.html">Register</a></div></div></div>
<header class="main"><div class="wrap nav"><a class="logo" href="index.html">${LOGO}<span>GADX<small>GLOBAL ASSOCIATION</small></span></a>
<ul class="menu">${items}</ul><div class="right"><a class="login" href="search.html" aria-label="Search">🔍 Search</a><button class="btn ghost" style="padding:9px 18px" onclick="document.getElementById('mega').classList.toggle('on')">☰ All menus</button><a class="btn" href="certifications.html">Get certified</a></div><button class="burger" aria-label="Menu" onclick="document.getElementById('mega').classList.toggle('on')">☰</button></div>
<div id="mega"><div class="wrap"><div class="megagrid">${all}</div></div></div></header>`}
function footer(){
const col=(t,links)=>`<div><h5>${t}</h5>${links.map(l=>`<a href="${l[1]}">${l[0]}</a>`).join("")}</div>`;
return `<footer><div class="wrap"><div class="fcols"><div><a class="logo" href="index.html">${LOGO}<span>GADX</span></a><p style="margin-top:14px;font-size:14px">Global Association for Digital Transformation &amp; Excellence. An independent, exam-based certification body.</p><p style="font-size:13px"><a href="social.html">Follow GADX</a></p></div>
${col("Certifications",[["Foundation","certifications.html?level=Foundation"],["Professional","certifications.html?level=Professional"],["Compare certifications","certifications.html"],["Maintain & renew","maintain-renew.html"],["Check a certification","verify.html"],["Report exam misconduct","exam-policies.html"]])}
${col("Learning",[["Online courses","online-courses.html"],["Free online courses","free-online-courses.html"],["Webinars","webinars.html"],["Body of Knowledge","dtxbok.html"],["Events","events.html"],["Store","store.html"]])}
${col("Membership & community",[["Become a member","membership.html"],["Local chapters","chapters.html"],["Membership FAQs","membership-faq.html"],["Online community","community.html"],["Volunteering","volunteer.html"],["Training partners","partners.html"]])}
${col("About GADX",[["Our mission & vision","mission.html"],["Our purpose","purpose.html"],["Our leadership","leadership.html"],["The GADX blog","blog.html"],["What is digital transformation?","what-is-digital-transformation.html"],["Press & media","press.html"],["Careers","careers-gadx.html"],["Contact us","contact.html"]])}</div>
<div class="legal"><div>© <span id="yr"></span> GADX. All rights reserved. <a href="accessibility.html" style="display:inline;margin-left:12px">Accessibility</a><a href="privacy.html" style="display:inline;margin-left:12px">Privacy</a><a href="sitemap.html" style="display:inline;margin-left:12px">Sitemap</a><a href="terms.html" style="display:inline;margin-left:12px">Terms of use</a><a href="purchasing-terms.html" style="display:inline;margin-left:12px">Purchasing terms</a><a href="advertising.html" style="display:inline;margin-left:12px">Advertising &amp; sponsorship</a></div><div>GADX is not currently accredited under ISO/IEC 17024. Names of other organisations belong to their owners.</div></div></div></footer>
<div class="modal" id="modal"><div class="mbox"><button class="x" onclick="closeM()">×</button><div id="mcontent"></div></div></div>`}
function mount(active){document.body.insertAdjacentHTML("afterbegin",header(active));document.body.insertAdjacentHTML("beforeend",footer());document.getElementById("yr").textContent=new Date().getFullYear();
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id=="modal")closeM()})}
function closeM(){document.getElementById("modal").classList.remove("on")}
function openCert(code){location.href="cert.html?code="+code}
function exp(c){return c.level==="Foundation"?"No experience required":c.level==="Professional"?"2+ years of experience":c.level==="Leader"?"5+ years of experience":"3+ years of experience"}
const DESC={Foundation:"Build the core concepts and vocabulary every practitioner needs.",Professional:"Prove you can apply proven practice on real transformation work.",Leader:"Show you can set direction, govern and lead at scale.",Specialist:"Validate focused, hands-on expertise in a specific domain."};
