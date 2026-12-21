const SCHOOLS=[...new Set(CATALOGUE.map(r=>r.school))];
const LOGO=`<img src="logo-full.png" alt="GADX Global Association for Digital Transformation &amp; Excellence">`;
const avail=c=>c.level==="Foundation"||c.level==="Professional";
const TOP=[["Certifications",["Certifications"],"certifications.html"],["Learning",["Learning"],"online-courses.html"],["Resources",["Standards","Insights"],"insights.html"],["Membership",["Membership"],"membership.html"],["Get Involved",["Volunteer"],"volunteer.html"],["Events",["Events"],"events.html"],["GADX for Organizations",["Business"],"business.html"],["About GADX",["About"],"mission.html"]];
function header(active){
const items=TOP.map(t=>{
 const cols=NAV.filter(g=>t[1].includes(g[0])).flatMap(g=>g[1]);
 const drop=cols.map(c=>`<div><h6>${c[0]}</h6>${c[1].map(l=>`<a href="${l[1]}">${l[0]}</a>`).join("")}</div>`).join("");
 return `<li><a href="${t[2]}" class="${active===t[0]?'on':''}">${t[0]}</a><div class="pdrop"><div class="wrap"><div class="cols">${drop}</div></div></div></li>`}).join("");
return `<header class="main" id="hdr"><div class="wrap hd1"><a class="logo" href="index.html">${LOGO}</a><div class="acts"><a href="store.html" class="hide-m">Store</a><span class="sep hide-m"></span><a href="verify.html" class="hide-m">Check a certification</a><a href="account-login.html">Log in</a><a class="reg" href="account-register.html">Register</a><button class="burger" aria-label="Menu" onclick="document.getElementById('hdr').classList.toggle('open')">&#9776;</button></div></div>
<div class="hd2"><div class="wrap"><ul class="pm">${items}</ul><form class="srch" onsubmit="event.preventDefault();location.href='search.html?q='+encodeURIComponent(this.q.value)"><input name="q" placeholder="Search" aria-label="Search"><button type="submit" aria-label="Submit search">&#128269;</button></form></div></div></header>`}
function footer(){
const f=(t,l)=>`<div><h5>${t}</h5>${l.map(x=>`<a href="${x[1]}">${x[0]}</a>`).join("")}</div>`;
return `<footer><div class="wrap"><div class="fcols4">
${f("Quick links",[["Maintain & renew","maintain-renew.html"],["Report CPD hours","maintain-renew.html"],["Online courses","online-courses.html"],["Body of Knowledge","dtxbok.html"],["Webinars","webinars.html"],["Events","events.html"],["Store","store.html"]])}
${f("Certifications",[["Digital Transformation Professional","cert.html?code=GX-DTP"],["Business Analysis Professional","cert.html?code=GX-BAP"],["Project Management Foundation","cert.html?code=GX-PMF"],["Compare certifications","certifications.html"],["Check a certification","verify.html"],["Report exam misconduct","exam-policies.html"]])}
${f("Membership",[["Become a member","membership.html"],["Local chapters","chapters.html"],["Membership FAQs","membership-faq.html"]])}
${f("Community",[["Latest from the community","community.html"],["Discussions","community.html"],["Templates","community.html"],["Blogs","blog.html"],["Volunteering","volunteer.html"]])}
${f("Partner with GADX",[["Enterprise & commercial partners","commercial-partners.html"],["Training partners","partners.html"],["Academic institutions","academic-institutions.html"]])}
${f("Organization",[["Our mission & vision","mission.html"],["Our purpose","purpose.html"],["Our leadership","leadership.html"],["The GADX blog","blog.html"],["What is digital transformation?","what-is-digital-transformation.html"],["Press & media","press.html"],["Careers","careers-gadx.html"]])}
${f("Support",[["Contact us","contact.html"],["Store help","store-help.html"],["Certification FAQs","certification-faqs.html"]])}
</div>
<div class="fbrand"><a class="logo" href="index.html">${LOGO}</a><div style="font-size:14px">&copy; <span id="yr"></span> GADX. All rights reserved. <a href="accessibility.html" style="display:inline;margin-left:14px">Accessibility</a><a href="privacy.html" style="display:inline;margin-left:14px">Privacy</a><a href="sitemap.html" style="display:inline;margin-left:14px">Sitemap</a><a href="terms.html" style="display:inline;margin-left:14px">Terms of use</a><a href="purchasing-terms.html" style="display:inline;margin-left:14px">Purchasing terms</a></div></div>
<div class="also"><b>Also of interest: </b><a href="certifications.html">All GADX certifications</a><a href="cert.html?code=GX-DTF">Digital Transformation Foundation</a><a href="career-navigator.html">Career Navigator</a><a href="what-is-digital-transformation.html">What is digital transformation?</a></div>
<p style="font-size:12.5px;margin:18px 0 0;color:#9a90bd">GADX is a new certification body and is not currently accredited under ISO/IEC 17024. Pricing and some pages are drafts for review before launch.</p></div>
<div class="modal" id="modal"><div class="mbox"><button class="x" onclick="closeM()">×</button><div id="mcontent"></div></div></div></footer>`}
function mount(active){document.body.insertAdjacentHTML("afterbegin",header(active));document.body.insertAdjacentHTML("beforeend",footer());document.getElementById("yr").textContent=new Date().getFullYear();
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id=="modal")closeM()})}
function closeM(){document.getElementById("modal").classList.remove("on")}
function openCert(code){location.href="cert.html?code="+code}
function exp(c){return c.level==="Foundation"?"No experience required":c.level==="Professional"?"2+ years of experience":c.level==="Leader"?"5+ years of experience":"3+ years of experience"}
const DESC={Foundation:"Build the core concepts and vocabulary every practitioner needs.",Professional:"Prove you can apply proven practice on real transformation work.",Leader:"Show you can set direction, govern and lead at scale.",Specialist:"Validate focused, hands-on expertise in a specific domain."};

const TBC="To be confirmed";
function fmt(c){const p=(c.format||"").split(", ");return p.length>=4?p:[TBC,TBC,"online proctored",TBC]}
function money(c){return c.fee?"$"+c.fee:TBC}
function hrs(c){return c.hours?c.hours+" hrs":TBC}
function blurb(c){const s=(typeof COURSE!=="undefined"&&COURSE[c.code]||{}).s||DESC[c.level];let f=s.split(". ")[0];return f.length>150?f.slice(0,147)+"…":f.replace(/\.$/,"")+"."}
