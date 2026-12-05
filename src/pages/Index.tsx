import { useState } from "react";
import { ArrowUpRight, ArrowDown, Menu, X, Sun, Brain, Rocket, Compass, Code, Mail, Linkedin, Phone } from "lucide-react";
import portrait from "@/assets/profile-headshot.jpg";
import conclave from "@/assets/rising-sun-conclave.jpg";
import speaking from "@/assets/speaking-1.jpg";
import leaders from "@/assets/leaders-group.jpg";
import team from "@/assets/team-event.jpg";

const ventures = [
  { name: "Cloud Energy", category: "01 / Clean energy infrastructure", description: "Digitally reservable renewable energy, battery storage and energy-management infrastructure.", url: "/cloud-energy/", icon: Sun, tags: "Solar · BESS · Infrastructure" },
  { name: "Sthapana Technologies", category: "02 / Enterprise & defence", description: "Applied AI, industrial intelligence, enterprise software and autonomous systems.", url: "https://www.sthapanatechnologies.com", icon: Rocket, tags: "AI · Industrial systems · Defence" },
  { name: "FinAI", category: "03 / Financial intelligence", description: "Agentic finance OS for cash forecasting, reconciliation, AP/AR and financial intelligence.", url: "/finai/", icon: Brain, tags: "Agentic AI · Finance" },
  { name: "Celestial Navigation", category: "04 / Defence technology", description: "Celestially referenced, integrity-bounded navigation for defence and autonomous platforms.", url: "/defence-technology/", icon: Compass, tags: "Navigation · Autonomy" },
  { name: "WapVenture", category: "05 / Digital technology", description: "Enterprise platforms, automation and digital transformation.", url: "https://www.wapventure.com", icon: Code, tags: "Software · Enterprise" },
];
const milestones = [
  { year: "2026", title: "Cloud Energy × USD.SOLAR", detail: "Signed US$500 million investment LOI for solar infrastructure." },
  { year: "Present", title: "Founder & CEO, Sthapana Technologies", detail: "Applied AI, enterprise software and defence technology." },
  { year: "2023", title: "CEO at 21, Connect India Japan", detail: "Professionally appointed to lead a bilateral business platform." },
  { year: "India–Japan", title: "Editor-in-Chief", detail: "Bilingual India–Japan magazine." },
  { year: "2022", title: "Rising Sun Conclave", detail: "Youngest speaker at the conclave." },
  { year: "2021", title: "Founded WapVenture", detail: "Enterprise platforms and digital solutions." },
  { year: "2020", title: "Published author", detail: "World of Hidden Thoughts, poetry and reflections." },
];
const nav = [{label:"Work",href:"#projects"},{label:"About",href:"#about"},{label:"India–Japan",href:"/india-japan/"},{label:"Press",href:"/press/"}];
const contact = [
  {label:"Personal email", value:"shreyansh.singh3011@gmail.com", href:"mailto:shreyansh.singh3011@gmail.com", icon:Mail},
  {label:"Business email", value:"hi@sthapanatechnologies.com", href:"mailto:hi@sthapanatechnologies.com", icon:Mail},
  {label:"WhatsApp", value:"+91 7355201794", href:"https://wa.me/917355201794", icon:Phone},
  {label:"LinkedIn", value:"Connect on LinkedIn", href:"https://www.linkedin.com/in/shreyansh-singh-259773216", icon:Linkedin},
];

const styles = `
  .folio { --paper:#f5f3ed; --ink:#182823; --muted:#53635b; --line:#d9ddd4; --green:#254c3d; --lime:#d8edac; background:var(--paper); color:var(--ink); font-family:Inter,system-ui,sans-serif; font-size:16px; line-height:1.6; overflow:clip; min-height:100vh; }
  .folio * { box-sizing:border-box; }
  .folio a { text-decoration:none; color:inherit; }
  .folio a:focus-visible,.folio button:focus-visible { outline:3px solid #72974d; outline-offset:5px; }
  .folio img { display:block; width:100%; }
  .folio .shell { width:min(1280px,calc(100% - 112px)); margin-inline:auto; }
  .folio .eyebrow { font-size:11px; font-weight:700; letter-spacing:.15em; text-transform:uppercase; color:var(--muted); display:flex; align-items:center; gap:10px; }
  .folio .eyebrow:before { content:""; width:7px; height:7px; border-radius:50%; background:#7d9c65; flex:none; }
  .folio .section { padding:88px 0; scroll-margin-top:90px; }
  .folio h1,.folio h2,.folio h3,.folio p { margin:0; }
  .folio h2 { font-size:clamp(38px,5vw,72px); line-height:1.04; letter-spacing:-.065em; font-weight:600; }
  .folio .section-head { display:flex; align-items:flex-end; justify-content:space-between; gap:30px; margin-bottom:34px; }
  .folio .section-head .eyebrow { margin-bottom:15px; }
  .folio .section-head p { max-width:355px; color:var(--muted); }
  .folio .header { position:sticky; top:0; z-index:20; background:rgba(245,243,237,.96); backdrop-filter:blur(14px); border-bottom:1px solid var(--line); }
  .folio .header-inner { display:flex; align-items:center; justify-content:space-between; min-height:76px; gap:24px; }
  .folio .brand { display:flex; align-items:center; gap:12px; font-weight:700; letter-spacing:-.035em; white-space:nowrap; }
  .folio .monogram { width:35px;height:35px;display:grid;place-items:center;background:var(--ink);color:white;border-radius:50%;font-size:12px;letter-spacing:-.04em; }
  .folio .nav { display:flex; align-items:center; gap:30px; font-size:13px; font-weight:500; }
  .folio .nav a:hover,.folio .text-link:hover { color:#537c43; }
  .folio .button { display:inline-flex; align-items:center; justify-content:center; gap:12px; border-radius:7px; padding:13px 21px; font-size:14px; font-weight:600; min-height:48px; transition:background .2s,transform .2s; }
  .folio .button:hover { transform:translateY(-2px); }
  .folio .primary { background:var(--green); color:#fff; }
  .folio .primary:hover { background:#39624f; }
  .folio .outline { border:1px solid #bcc8bb; }
  .folio .header .button { min-height:39px;padding:9px 14px;font-size:12px; }
  .folio .menu-toggle { display:none; border:0; background:transparent; padding:8px; cursor:pointer; }
  .folio .hero { display:grid; grid-template-columns:1.15fr .85fr; align-items:center; gap:clamp(30px,6vw,100px); padding:76px 0 64px; }
  .folio .hero h1 { font-size:clamp(62px,8.1vw,116px); line-height:.91; letter-spacing:-.078em; font-weight:600; margin:24px 0 25px; }
  .folio .hero h1 span { display:block; }
  .folio .hero .role { color:var(--green); font-weight:600; font-size:clamp(16px,1.8vw,22px); margin-bottom:15px; }
  .folio .hero .intro { font-size:clamp(16px,1.6vw,19px); color:var(--muted); max-width:510px; }
  .folio .actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:30px; }
  .folio .portrait-wrap { position:relative; padding:12px 12px 0 0; }
  .folio .portrait-wrap:before { content:""; position:absolute; top:0; right:0; width:75%;height:75%;border:1px solid #b7c4b4;border-radius:18px; }
  .folio .portrait { position:relative; background:#080808; aspect-ratio:4/5; border-radius:12px; overflow:hidden; }
  .folio .portrait img { height:100%;object-fit:contain;object-position:center; }
  .folio .portrait-caption { display:flex; justify-content:space-between; gap:10px; padding-top:12px; font-size:10px; text-transform:uppercase; letter-spacing:.12em; color:var(--muted); font-weight:600; }
  .folio .proof { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); border-block:1px solid var(--line); }
  .folio .proof a,.folio .proof div { padding:22px 24px; min-width:0; }
  .folio .proof > :first-child { padding-left:0; }
  .folio .proof > :not(:first-child) { border-left:1px solid var(--line); }
  .folio .proof strong { font-size:clamp(25px,3.7vw,48px); letter-spacing:-.055em; line-height:1.1; display:block; font-weight:600; }
  .folio .proof span { font-size:12px;color:var(--muted);display:block;margin-top:7px; }
  .folio .feature { display:grid;grid-template-columns:1.12fr .88fr; background:#17372b; color:#f7f8f1; border-radius:16px; overflow:hidden; }
  .folio .feature-copy { padding:clamp(30px,5vw,78px); align-self:center; }
  .folio .feature .eyebrow { color:#c6d6c1; }
  .folio .feature .eyebrow:before { background:var(--lime); }
  .folio .feature-number { font-size:clamp(65px,8.2vw,125px); line-height:.98; letter-spacing:-.08em; color:var(--lime); font-weight:600; margin:28px 0 10px; }
  .folio .feature-unit { color:#c6d6c1; font-size:16px; margin-bottom:25px; }
  .folio .feature h3 { font-size:clamp(22px,2.8vw,34px); line-height:1.15; letter-spacing:-.04em; font-weight:600; margin-bottom:15px; }
  .folio .feature p { color:#d3ded0; max-width:510px; }
  .folio .feature .fine { font-size:12px; color:#b4c7b4; margin-top:17px; }
  .folio .feature .button { background:var(--lime);color:#17372b;margin-top:24px; }
  .folio .feature figure { margin:0;display:flex;flex-direction:column; min-width:0; background:#10291f; }
  .folio .feature-photo { flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:20px 20px 0; }
  .folio .feature-photo img { max-height:550px;width:100%;height:auto;object-fit:contain;border-radius:8px; }
  .folio figcaption { padding:13px 20px 16px; font-size:11px; color:#c2d1c0; }
  .folio .venture-grid { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:12px; }
  .folio .venture { grid-column:span 2; min-height:235px; display:flex; flex-direction:column; padding:25px; background:#fbfaf6; border:1px solid var(--line);border-radius:12px; transition:background .2s,border-color .2s,transform .2s; }
  .folio .venture:nth-child(-n+2) { grid-column:span 3; min-height:270px; }
  .folio .venture:hover { background:#e9eee1; border-color:#9eb09c; transform:translateY(-3px); }
  .folio .venture-top { display:flex; align-items:center;justify-content:space-between;gap:10px;margin-bottom:24px;color:var(--green); }
  .folio .venture-top .symbol { width:42px;height:42px;display:grid;place-items:center;background:#e5ecdf;border-radius:9px; }
  .folio .venture .category { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:.09em; color:var(--muted); }
  .folio .venture h3 { font-size:clamp(21px,2.2vw,30px);line-height:1.15;letter-spacing:-.045em;font-weight:600;margin:9px 0 10px; }
  .folio .venture p { font-size:14px;color:var(--muted);margin-bottom:22px; }
  .folio .venture .tags { border-top:1px solid var(--line);padding-top:12px;margin-top:auto;font-size:11px;color:var(--green);font-weight:600; }
  .folio .about { background:#e8ece1; }
  .folio .about-grid { display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(30px,8vw,110px);align-items:start; }
  .folio .about .eyebrow { margin-bottom:15px; }
  .folio .about .bio { font-size:clamp(19px,2.2vw,27px);letter-spacing:-.026em;line-height:1.5; }
  .folio .about .bio + p { color:var(--muted);margin-top:20px; }
  .folio .text-link { display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:14px;color:var(--green);margin-top:22px;border-bottom:1px solid currentColor;padding-bottom:3px; }
  .folio .about-portrait { margin:28px 0 0; width:min(100%,280px); border-radius:10px; overflow:hidden; background:#d4dbcf; } .folio .about-portrait img { aspect-ratio:1/1; object-fit:cover; object-position:center 25%; } .folio .gallery { display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:12px;margin-top:40px; }
  .folio .gallery figure { margin:0;position:relative;overflow:hidden;border-radius:10px;background:#d4dbcf; }
  .folio .gallery figure:first-child { grid-row:span 2; }
  .folio .gallery figure:last-child { grid-column:span 2; }
  .folio .gallery img { width:100%;height:100%;aspect-ratio:1.55;object-fit:cover; }
  .folio .gallery figure:first-child img { aspect-ratio:.86; }
  .folio .gallery figcaption { position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,.75));color:white;padding-top:35px; }
  .folio .timeline { display:grid;grid-template-columns:1fr 1.65fr;gap:60px; }
  .folio .timeline .eyebrow { margin-bottom:15px; }
  .folio .timeline-list { border-top:1px solid var(--line); }
  .folio .milestone { display:grid;grid-template-columns:105px 1fr;gap:15px;padding:18px 0;border-bottom:1px solid var(--line); }
  .folio .milestone time { color:var(--green);font-size:12px;font-weight:600;padding-top:4px; }
  .folio .milestone h3 { font-size:17px;letter-spacing:-.02em;font-weight:600; }
  .folio .milestone p { font-size:13px;color:var(--muted);margin-top:4px; }
  .folio .expertise { border-top:1px solid var(--line);padding-top:28px;margin-top:48px;display:flex;align-items:flex-start;gap:24px;flex-wrap:wrap; }
  .folio .expertise h3 { font-size:14px;font-weight:600;padding-top:6px; }
  .folio .tags-list { display:flex;gap:7px;flex-wrap:wrap; }
  .folio .tags-list span { padding:6px 12px;border:1px solid #c5cec1;border-radius:5px;color:var(--muted);font-size:12px; }
  .folio .contact { background:#182823;color:#f8f8f3; }
  .folio .contact .eyebrow { color:#c4d0c2;margin-bottom:18px; }
  .folio .contact-grid { display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start; }
  .folio .contact h2 { color:#f8f8f3; }
  .folio .contact p { color:#c4d0c2;margin-top:20px;max-width:410px; }
  .folio .contact .button { background:var(--lime);color:var(--ink);margin-top:25px; }
  .folio .contact-list { border-top:1px solid #4b6055; }
  .folio .contact-row { display:flex;align-items:center;gap:14px;padding:17px 0;border-bottom:1px solid #4b6055; }
  .folio .contact-row > svg { color:#c9e2a4;flex:none; }
  .folio .contact-row span { display:block;min-width:0;flex:1;overflow-wrap:anywhere; }
  .folio .contact-row small { display:block;color:#b2c3b7;font-size:11px; }
  .folio .contact-row strong { font-size:14px;font-weight:500; }
  .folio .contact-row:hover strong { color:var(--lime); }
  .folio .footer { background:#182823;color:#c4d0c2;border-top:1px solid #4b6055;padding:24px 0; }
  .folio .footer-inner { display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;font-size:12px; }
  .folio .footer-links { display:flex;gap:16px;flex-wrap:wrap; }
  @media(max-width:1000px) { .folio .shell{width:calc(100% - 64px)} .folio .nav{gap:17px} .folio .hero{gap:36px} .folio .section{padding:65px 0} .folio .venture{padding:20px} }
  @media(max-width:760px) {
    .folio .shell{width:calc(100% - 36px)} .folio .header-inner{min-height:64px;gap:12px} .folio .header .desktop-cta{display:none} .folio .menu-toggle{display:block}
    .folio .nav{display:none;position:absolute;top:64px;left:0;right:0;background:var(--paper);padding:20px 18px;border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch;gap:0} .folio .nav.open{display:flex} .folio .nav a{padding:13px 8px}
    .folio .hero{grid-template-columns:1fr;gap:30px;padding:46px 0 30px} .folio .hero h1{font-size:clamp(62px,14vw,96px)} .folio .portrait-wrap{max-width:460px;width:100%;margin:auto} .folio .portrait{aspect-ratio:3/4}
    .folio .proof a,.folio .proof div{padding:16px 9px} .folio .proof strong{font-size:clamp(22px,5.7vw,34px)} .folio .proof span{font-size:10px}
    .folio .section{padding:52px 0;scroll-margin-top:65px} .folio .section-head{display:block;margin-bottom:25px} .folio .section-head p{margin-top:14px} .folio .feature{grid-template-columns:1fr} .folio .feature-copy{padding:27px 23px} .folio .feature-number{font-size:clamp(70px,19vw,108px)} .folio .feature-photo{padding:12px 12px 0} .folio .feature-photo img{max-height:470px}
    .folio .venture-grid{grid-template-columns:1fr} .folio .venture,.folio .venture:nth-child(-n+2){grid-column:auto;min-height:0} .folio .venture-top{margin-bottom:15px}
    .folio .about-grid,.folio .timeline,.folio .contact-grid{grid-template-columns:1fr;gap:25px} .folio .gallery{grid-template-columns:1fr 1fr;gap:8px;margin-top:27px} .folio .gallery figure:first-child{grid-column:span 2;grid-row:auto} .folio .gallery figure:first-child img{aspect-ratio:1.5} .folio .gallery figure:last-child{grid-column:span 2}
    .folio .milestone{grid-template-columns:77px 1fr;gap:10px} .folio .expertise{margin-top:30px;gap:12px} .folio .footer-inner{display:block} .folio .footer-links{margin-top:12px}
  }
  @media(prefers-reduced-motion:reduce){.folio *{transition:none!important;scroll-behavior:auto!important}}
`;

export default function Index() {
  const [open,setOpen] = useState(false);
  return (
    <div className="folio">
      <style>{styles}</style>
      <header className="header">
        <div className="shell header-inner">
          <a className="brand" href="/" aria-label="Shreyansh Singh home"><span className="monogram">SS</span>Shreyansh Singh</a>
          <nav id="main-navigation" aria-label="Main navigation" className={open ? "nav open" : "nav"}>
            {nav.map(item=><a key={item.href} href={item.href} onClick={()=>setOpen(false)}>{item.label}</a>)}
            <a href="#contact" onClick={()=>setOpen(false)}>Contact</a>
          </nav>
          <a className="button primary desktop-cta" href="#contact">Get in touch <ArrowUpRight size={15}/></a>
          <button className="menu-toggle" type="button" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}>{open?<X size={24}/>:<Menu size={24}/>}</button>
        </div>
      </header>
      <main>
        <div className="shell">
          <section className="hero" aria-labelledby="hero-title">
            <div>
              <div className="eyebrow">Founder · Technologist · Entrepreneur</div>
              <h1 id="hero-title"><span>Shreyansh</span><span>Singh.</span></h1>
              <p className="role">Building at the intersection of technology and infrastructure.</p>
              <p className="intro">I build companies and applied technologies across artificial intelligence, clean energy and defence, with a focus on real-world impact and long-term value.</p>
              <div className="actions"><a className="button primary" href="#projects">Explore my work <ArrowDown size={16}/></a><a className="button outline" href="#about">About me <ArrowUpRight size={16}/></a></div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3JNSn6AW1r6aYkoT0BwdA7n8hWR/2d34e6ba-1e29-4aeb-8d2b-a9d9c4978a95.png" alt="Black-and-white portrait of Shreyansh Singh" width="1056" height="1408" fetchPriority="high" decoding="async"/></div>
              <div className="portrait-caption"><span>Shreyansh Singh</span><span>India · Building globally</span></div>
            </div>
          </section>
          <div className="proof" aria-label="Selected milestones">
            <a href="#latest"><strong>$500M</strong><span>Signed investment LOI</span></a>
            
            <div><strong>3</strong><span>Core sectors: AI, energy, defence</span></div>
          </div>
          <section className="section" id="latest">
            <div className="section-head"><div><div className="eyebrow">Latest accomplishment / 2026</div><h2>A defining milestone.</h2></div><p>Advancing the next chapter of clean-energy infrastructure.</p></div>
            <article className="feature" aria-labelledby="loi-title">
              <div className="feature-copy">
                <div className="eyebrow">Cloud Energy × USD.SOLAR</div>
                <div className="feature-number">$500M</div>
                <div className="feature-unit">US dollars · Proposed equity investment programme</div>
                <h3 id="loi-title">Signed investment letter of intent.</h3>
                <p>A significant milestone in Cloud Energy's mission to originate, develop and finance scalable solar energy infrastructure, supported by a signed LOI with USD.SOLAR.</p>
                <p className="fine">Non-binding LOI; investments remain subject to project due diligence, approvals and definitive agreements.</p>
                <a className="button" href="/cloud-energy/">Explore Cloud Energy <ArrowUpRight size={17}/></a>
              </div>
              <figure><div className="feature-photo"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3JNSn6AW1r6aYkoT0BwdA7n8hWR/59428597-f688-4097-83af-73c0235be580.jpg" alt="Photograph commemorating the Cloud Energy and USD.SOLAR LOI milestone" width="1056" height="1408" loading="lazy" decoding="async"/></div><figcaption>Cloud Energy · Investment programme milestone</figcaption></figure>
            </article>
          </section>
          <section id="projects" className="section" style={{paddingTop:0}}>
            <div className="section-head"><div><div className="eyebrow">Selected work / Ventures</div><h2>What I'm building.</h2></div><p>Technology-led businesses spanning applied AI, renewable infrastructure and autonomous systems.</p></div>
            <div className="venture-grid">{ventures.map(v=><a className="venture" key={v.name} href={v.url}><div className="venture-top"><span className="symbol"><v.icon size={22} strokeWidth={1.7}/></span><ArrowUpRight size={19}/></div><span className="category">{v.category}</span><h3>{v.name}</h3><p>{v.description}</p><span className="tags">{v.tags}</span></a>)}</div>
          </section>
        </div>
        <section className="section about" id="about">
          <div className="shell">
            <div className="about-grid">
              <div><div className="eyebrow">About me</div><h2>Entrepreneur.<br/>Technologist.<br/>Builder.</h2></div>
              <div><p className="bio">I'm the founder of Sthapana Technologies, Cloud Energy and WapVenture. My work spans artificial intelligence, clean energy, defence technology and enterprise software.</p><p>I was appointed CEO of Connect India Japan at 21 and am a published author and former Editor-in-Chief of a bilingual India–Japan magazine. My focus is building technology and businesses with long-term, global impact.</p><a className="text-link" href="/about/shreyansh-singh/">Read my official biography <ArrowUpRight size={16}/></a><figure className="about-portrait"><img src={portrait} alt="Professional portrait of Shreyansh Singh" width="768" height="768" loading="lazy" decoding="async"/></figure></div>
            </div>
            <div className="gallery">
              <figure><img src={conclave} alt="Shreyansh speaking at the Rising Sun Conclave" loading="lazy"/><figcaption>Rising Sun Conclave · Youngest speaker</figcaption></figure>
              <figure><img src={speaking} alt="Shreyansh speaking at a podium" loading="lazy"/></figure>
              <figure><img src={leaders} alt="Shreyansh with industry leaders" loading="lazy"/></figure>
              <figure><img src={team} alt="Connect India Japan team" loading="lazy"/><figcaption>Connect India Japan</figcaption></figure>
            </div>
          </div>
        </section>
        <section className="section" id="journey"><div className="shell">
          <div className="timeline"><div><div className="eyebrow">Career / Milestones</div><h2>The journey.</h2><a className="text-link" href="/press/">Press & evidence <ArrowUpRight size={16}/></a></div>
          <div className="timeline-list">{milestones.map(m=><article className="milestone" key={m.title}><time>{m.year}</time><div><h3>{m.title}</h3><p>{m.detail}</p></div></article>)}</div></div>
          <div className="expertise" id="skills"><h3>Areas of focus</h3><div className="tags-list">{["Agentic AI","Enterprise software","Financial intelligence","Industrial automation","Renewable energy","Defence technology","Product strategy","Strategic partnerships","Cross-border business"].map(s=><span key={s}>{s}</span>)}</div></div>
        </div></section>
        <section className="section contact" id="contact"><div className="shell contact-grid">
          <div><div className="eyebrow">Contact / Collaborate</div><h2>Let's build<br/>something meaningful.</h2><p>Open to strategic partnerships, investment conversations, advisory roles and speaking engagements.</p><a className="button" href="mailto:shreyansh.singh3011@gmail.com">Start a conversation <ArrowUpRight size={17}/></a></div>
          <div className="contact-list">{contact.map(c=><a key={c.label} className="contact-row" href={c.href}><c.icon size={21} strokeWidth={1.6}/><span><small>{c.label}</small><strong>{c.value}</strong></span><ArrowUpRight size={16}/></a>)}</div>
        </div></section>
      </main>
      <footer className="footer"><div className="shell footer-inner"><span>© {new Date().getFullYear()} Shreyansh Singh</span><div className="footer-links"><a href="/about/shreyansh-singh/">Official bio</a><a href="/india-japan/">India–Japan</a><a href="/cloud-energy/">Cloud Energy</a><a href="/defence-technology/">Defence</a><a href="/press/">Press</a><a href="https://github.com/Shreyanshsingh3011">GitHub</a></div></div></footer>
    </div>
  );
}
