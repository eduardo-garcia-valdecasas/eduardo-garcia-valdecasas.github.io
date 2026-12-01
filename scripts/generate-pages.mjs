import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {adsDiskFigure} from './ads-tessellation.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(await fs.readFile(path.join(root,'source/data/content.json'),'utf8'));
const assetVersion=createHash('sha256').update(await fs.readFile(path.join(root,'source/assets/site.css'))).update(await fs.readFile(path.join(root,'source/assets/site.js'))).digest('hex').slice(0,10);
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// A field can be a plain string (same in both languages) or {en, es}.
const L=(value,lang)=>value&&typeof value==='object'?value[lang]:value;
const arrow='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>';
const external=(label,url,cls='')=>`<a href="${h(url)}"${cls?` class="${cls}"`:''} target="_blank" rel="noopener noreferrer">${h(label)} <span aria-hidden="true">↗</span></a>`;
const button=(label,url,secondary=false)=>`<a class="button${secondary?' secondary':''}" href="${h(url)}">${h(label)}${arrow}</a>`;
const textLink=(label,url)=>`<a class="text-link" href="${h(url)}">${h(label)}${arrow}</a>`;
const dateFormat=(lang,options)=>new Intl.DateTimeFormat(lang==='es'?'es-ES':'en-GB',{timeZone:'UTC',...options});
const longDate=(iso,lang)=>dateFormat(lang,{day:'numeric',month:'long',year:'numeric'}).format(new Date(iso));
const count=(n,lang,one,many)=>`${n} ${n===1?one:many}`;

const I={
  en:{
    me:'About',research:'Research',teaching:'Teaching',outreach:'Outreach',talks:'Talks',
    menu:'Menu',nav:'Main navigation',skip:'Skip to content',language:'Language',profiles:'Academic profiles',
    theoretical:'Theoretical physics',theoreticalPhysicist:'Theoretical physicist',
    dept:'Department of Applied Physics',
    researchInterests:'Research interests',interests:['Quantum field theory','String theory','Holography'],
    profile:'Academic background',positions:'Positions',education:'Education',
    profileIntro:'I studied physics in Madrid and London, and worked as a postdoctoral researcher in Brussels, Cambridge (Massachusetts) and Trieste before returning to Madrid in 2026.',
    thesis:'Thesis',
    contactTitle:'Contact',
    contactText:'Email is the best way to reach me, whether it is about research, a possible PhD or a talk at a school.',
    emailMe:'Email me',studentsQuestion:'Taking Classical Mechanics at ETSIAE?',studentsLink:'Class slides and notes →',phdLink:'PhD enquiries',invite:'Talks at schools',explore:'Research and publications',
    researchTitle:'Symmetry, holography<br>&amp; quantum fields.',
    researchLead:'I study the role of symmetry in quantum field theory, string theory and holography. My current work uses quantities from quantum information to measure symmetry breaking. Earlier projects range from particle phenomenology to supersymmetry breaking in string theory.',
    figureCaption:'A regular tiling of the hyperbolic disk by octagons. The disk is a constant-time slice of anti-de Sitter space, where holography is formulated.',
    areas:'Research areas',areasLabel:'Most recent first',selectedPapers:'Selected papers',
    publications:'Publications',phdNav:'Prospective PhD students',
    articles:'journal articles',article:'journal article',
    pubLead:'Newest first. Each entry links to the arXiv preprint, the published version and the INSPIRE record.',
    searchPub:'Search by title, author or year',all:'All',earlier:'Earlier',filterYear:'Filter by year',
    additional:'Conference proceedings and PhD thesis',
    bib:'Download all references (BibTeX, .bib)',
    arxiv:'arXiv',journal:'Published version',thesisLabel:'PhD thesis',
    phdEyebrow:'PhD',phdTitle:'Prospective PhD<br>students',
    phdIntro:'If you are interested in doing a PhD on a topic related to my research, please email me.',
    phdDetail:'Tell me briefly about your background and the topics that interest you, and include a link to your CV.',
    phdButton:'Email me about a PhD',phdSubject:'Prospective PhD enquiry',
    teachingTitle:'Teaching.',teachingEyebrow:'Teaching · 2026/27',outreachEyebrow:'Videos and school talks',talksEyebrow:'Research talks',
    teachingLead:'I teach Classical Mechanics at the School of Aeronautical and Space Engineering (ETSIAE) of the Universidad Politécnica de Madrid. Here you will find the slides from each class and the lecture notes, in Spanish.',
    teachingCaption:'Phase-space orbits of a harmonic oscillator',
    courses:'Current teaching',
    materialTitle:'Course materials',
    previousTeaching:'Earlier teaching',
    previousTeachingItem:(c)=>`Teaching assistant (${c.hours} hours) in ${c.title_en}, ${c.level_en}, ${c.institution}, ${c.year}.`,
    supervision:'Bachelor’s theses co-supervised',
    supervisionIntro:'At the Universidad Autónoma de Madrid, during my PhD.',
    student:'Student',project:'Thesis',period:'Year',with:'Co-supervised with',
    outreachTitle:'Outreach.',
    outreachLead:'Two short videos in Spanish, made with the Instituto de Física Teórica (IFT UAM-CSIC) in Madrid, in which I explain ideas from theoretical physics for a general audience.',
    outreachVideos:'Outreach videos',spanish:'Spanish',english:'English',
    watch:'Watch on YouTube',play:'Play video',
    schoolEyebrow:'Schools',schoolTitle:'Talks at<br>schools.',
    schoolIntro:'I am happy to give talks at schools and institutes, adapted to the audience.',
    schoolDetail:'Email me with the audience and their level, possible dates, and whether the talk would be in person or online.',
    schoolButton:'Email me about a talk',schoolSubject:'Talk at a school',
    talksTitle:'Talks &amp;<br>seminars.',
    talksLead:'Talks I have given since 2016, with links to event pages, slides and recordings where they exist.',
    recordings:'Recordings',archive:'All talks',
    searchTalk:'Search by title, event or place',
    eventPage:'Event page',slides:'Slides',recording:'Recording',programme:'Programme',
    talk:'talk',talksWord:'talks',
    archiveNote:'Where an event page is linked, the title is the one used there. Talks without links are listed from my CV.',
    given:'Given on',uploaded:'Uploaded on',
    notFound:'Page not found.',notFoundText:'This page does not exist or has moved.',back:'Home page',
    updated:'Last updated',
    homeTitle:'Eduardo García-Valdecasas — Theoretical physicist',
    description:'Eduardo García-Valdecasas, theoretical physicist and Assistant Professor at the Universidad Politécnica de Madrid. Research, publications, teaching, outreach and talks.'
  },
  es:{
    me:'Sobre mí',research:'Investigación',teaching:'Docencia',outreach:'Divulgación',talks:'Charlas',
    menu:'Menú',nav:'Navegación principal',skip:'Saltar al contenido',language:'Idioma',profiles:'Perfiles académicos',
    theoretical:'Física teórica',theoreticalPhysicist:'Físico teórico',
    dept:'Departamento de Física Aplicada a las Ingenierías Aeronáutica y Naval',
    researchInterests:'Áreas de investigación',interests:['Teoría cuántica de campos','Teoría de cuerdas','Holografía'],
    profile:'Trayectoria académica',positions:'Puestos',education:'Formación',
    profileIntro:'Estudié Física en Madrid y Londres, y trabajé como investigador posdoctoral en Bruselas, Cambridge (Massachusetts) y Trieste antes de volver a Madrid en 2026.',
    thesis:'Tesis',
    contactTitle:'Contacto',
    contactText:'La mejor forma de contactar conmigo es por correo electrónico, ya sea para hablar de investigación, de un posible doctorado o de una charla en un centro educativo.',
    emailMe:'Escríbeme',studentsQuestion:'¿Estudias Mecánica Clásica en la ETSIAE?',studentsLink:'Diapositivas de clase y apuntes →',phdLink:'Consultas de doctorado',invite:'Charlas en centros educativos',explore:'Investigación y publicaciones',
    researchTitle:'Simetría, holografía<br>y campos cuánticos.',
    researchLead:'Estudio el papel de las simetrías en la teoría cuántica de campos, la teoría de cuerdas y la holografía. En mi trabajo actual uso magnitudes de la información cuántica para medir la ruptura de simetrías. Mis proyectos anteriores van desde la fenomenología de partículas hasta la ruptura de supersimetría en teoría de cuerdas.',
    figureCaption:'Teselación regular del disco hiperbólico por octógonos. El disco es una sección a tiempo constante del espacio anti-de Sitter, donde se formula la holografía.',
    areas:'Líneas de investigación',areasLabel:'De lo más reciente a lo anterior',selectedPapers:'Artículos destacados',
    publications:'Publicaciones',phdNav:'Doctorado',
    articles:'artículos en revistas',article:'artículo en revista',
    pubLead:'De más reciente a más antiguo. Cada entrada enlaza al preprint en arXiv, a la versión publicada y al registro de INSPIRE.',
    searchPub:'Buscar por título, autor o año',all:'Todos',earlier:'Anteriores',filterYear:'Filtrar por año',
    additional:'Actas de congresos y tesis doctoral',
    bib:'Descargar todas las referencias (BibTeX, .bib)',
    arxiv:'arXiv',journal:'Versión publicada',thesisLabel:'Tesis doctoral',
    phdEyebrow:'Doctorado',phdTitle:'Futuros estudiantes<br>de doctorado',
    phdIntro:'Si te interesa hacer un doctorado sobre un tema relacionado con mi investigación, escríbeme.',
    phdDetail:'Cuéntame brevemente tu formación y los temas que te interesan, e incluye un enlace a tu CV.',
    phdButton:'Escríbeme sobre un doctorado',phdSubject:'Consulta sobre doctorado',
    teachingTitle:'Docencia.',teachingEyebrow:'Docencia · curso 2026/27',outreachEyebrow:'Vídeos y charlas en centros educativos',talksEyebrow:'Charlas de investigación',
    teachingLead:'Imparto Mecánica Clásica en la Escuela Técnica Superior de Ingeniería Aeronáutica y del Espacio (ETSIAE) de la Universidad Politécnica de Madrid. Aquí tienes las diapositivas de cada clase y los apuntes de teoría.',
    teachingCaption:'Órbitas de un oscilador armónico en el espacio de fases',
    courses:'Docencia actual',
    materialTitle:'Materiales de la asignatura',
    previousTeaching:'Docencia anterior',
    previousTeachingItem:(c)=>`Docencia (${c.hours} horas) en ${c.title_es}, ${c.level_es}, ${c.institution}, curso ${c.year}.`,
    supervision:'Trabajos de fin de grado codirigidos',
    supervisionIntro:'En la Universidad Autónoma de Madrid, durante el doctorado.',
    student:'Estudiante',project:'Trabajo',period:'Curso',with:'Codirigido con',
    outreachTitle:'Divulgación.',
    outreachLead:'Dos vídeos breves, grabados con el Instituto de Física Teórica (IFT UAM-CSIC) de Madrid, en los que explico ideas de la física teórica para un público general.',
    outreachVideos:'Vídeos de divulgación',spanish:'Español',english:'Inglés',
    watch:'Ver en YouTube',play:'Reproducir vídeo',
    schoolEyebrow:'Centros educativos',schoolTitle:'Charlas en<br>centros educativos.',
    schoolIntro:'Doy con gusto charlas en colegios e institutos, adaptadas al público.',
    schoolDetail:'Escríbeme indicando a quién va dirigida y su nivel, posibles fechas y si la charla sería presencial o en línea.',
    schoolButton:'Escríbeme sobre una charla',schoolSubject:'Charla en un centro educativo',
    talksTitle:'Charlas y<br>seminarios.',
    talksLead:'Charlas que he dado desde 2016, con enlaces a la página del encuentro, las diapositivas y las grabaciones cuando existen.',
    recordings:'Grabaciones',archive:'Todas las charlas',
    searchTalk:'Buscar por título, encuentro o lugar',
    eventPage:'Página del encuentro',slides:'Diapositivas',recording:'Grabación',programme:'Programa',
    talk:'charla',talksWord:'charlas',
    archiveNote:'Cuando se enlaza la página del encuentro, el título es el que figura allí. Las charlas sin enlaces proceden de mi CV.',
    given:'Charla del',uploaded:'Publicado el',
    notFound:'Página no encontrada.',notFoundText:'Esta página no existe o ha cambiado de dirección.',back:'Página de inicio',
    updated:'Última actualización',
    homeTitle:'Eduardo García-Valdecasas — Físico teórico',
    description:'Eduardo García-Valdecasas, físico teórico y profesor ayudante doctor en la Universidad Politécnica de Madrid. Investigación, publicaciones, docencia, divulgación y charlas.'
  }
};
const paths={me:'index.html',research:'research.html',teaching:'teaching.html',outreach:'outreach.html',talks:'talks.html','404':'404.html'};
const byArxiv=new Map(data.publications.filter(p=>p.arxiv_id).map(p=>[p.arxiv_id,p]));

function emailLink(label,subject='',cls='button'){
 return '<a class="'+h(cls)+' protected-email" href="mailto:" data-contact="'+h(data.contact_code)+'" data-subject="'+h(subject)+'">'+h(label)+arrow+'</a>';
}
const emailFallback='<noscript><p class="email-fallback">eduardo [dot] garcia [dot] valdecasas [at] gmail [dot] com</p></noscript>';
function contactSection(kind,lang){
 const t=I[lang],school=kind==='outreach';
 return '<section class="contact-section" id="'+(school?'invite':'phd')+'" aria-labelledby="'+kind+'-heading"><div class="contact-intro"><p class="eyebrow">'+h(school?t.schoolEyebrow:t.phdEyebrow)+'</p><h2 id="'+kind+'-heading">'+(school?t.schoolTitle:t.phdTitle)+'</h2><p>'+h(school?t.schoolIntro:t.phdIntro)+'</p></div><div class="email-panel"><p>'+h(school?t.schoolDetail:t.phdDetail)+'</p>'+emailLink(school?t.schoolButton:t.phdButton,school?t.schoolSubject:t.phdSubject)+emailFallback+'</div></section>';
}
function dynamics(lang){
 const rings=[35,57,79,101].map((r,i)=>'<ellipse cx="190" cy="136" rx="'+r+'" ry="'+(r*.77)+'" stroke="'+['#356c61','#5c8b79','#8aa994','#b1c4b2'][i]+'" stroke-width="1.1"/>').join('');
 return '<svg class="dynamics-figure" viewBox="0 0 380 270" fill="none" role="img" aria-label="'+h(I[lang].teachingCaption)+'"><path d="M48 136h284M190 30v211" stroke="#cbd6cb" stroke-width=".8"/>'+rings+'<path d="m328 133 4 3-4 3M187 34l3-4 3 4" stroke="#a8bcae" stroke-width=".8"/><text x="337" y="140">x</text><text x="196" y="29">p</text></svg>';
}

function icon(i){
 const content=[
  // Two dotted endpoints feed dashed propagators; only the solid attached line continues to the right of the planar defect.
  `<path d="m28 15 9-6v30l-9 6Z" fill="var(--tint)"/><path d="M5 13 18 27M5 41 18 27M18 27H32.5" stroke-dasharray="2.3 2.8"/><path d="M32.5 27H49"/><g fill="var(--accent)"><circle cx="5" cy="13" r="1.3"/><circle cx="5" cy="41" r="1.3"/><circle cx="18" cy="27" r="1.25"/><circle cx="49" cy="27" r="1.3"/></g>`,
  // Two parallel branes joined by an open string, also suggesting a SymTFT slab.
  `<path d="m8 15 9-6v30l-9 6Zm29 0 9-6v30l-9 6Z" fill="var(--tint)"/><path d="M12.5 27c9-9 20 9 29 0"/><g fill="var(--accent)"><circle cx="12.5" cy="27" r="1.7"/><circle cx="41.5" cy="27" r="1.7"/></g>`,
  // An entangled pair straddling the cut between a subsystem and its complement.
  `<path d="M27 7v40" stroke-dasharray="2 4"/><path d="M11 34c0-24 32-24 32 0"/><g fill="var(--accent)"><circle cx="11" cy="34" r="3"/><circle cx="43" cy="34" r="3"/></g>`,
  // One bipartite dimer cell, with alternating filled and open vertices.
  `<path d="m27 8 16.45 9.5v19L27 46l-16.45-9.5v-19Z"/><g fill="var(--accent)"><circle cx="27" cy="8" r="2.8"/><circle cx="43.45" cy="36.5" r="2.8"/><circle cx="10.55" cy="36.5" r="2.8"/></g><g fill="var(--paper)"><circle cx="43.45" cy="17.5" r="2.8"/><circle cx="27" cy="46" r="2.8"/><circle cx="10.55" cy="17.5" r="2.8"/></g>`
 ][i];
 return `<svg class="area-icon" viewBox="0 0 54 54" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
}

function personJsonLd(){
 const ld={'@context':'https://schema.org','@type':'Person',name:data.name,url:data.site_url+'/',jobTitle:'Assistant Professor',
  affiliation:{'@type':'CollegeOrUniversity',name:data.role.institution},
  alumniOf:[{'@type':'CollegeOrUniversity',name:'Universidad Autónoma de Madrid'},{'@type':'CollegeOrUniversity',name:'Imperial College London'}],
  sameAs:['https://orcid.org/0000-0003-1458-373X','https://inspirehep.net/authors/1515314']};
 return '<script type="application/ld+json">'+JSON.stringify(ld)+'</script>';
}
function home(lang){
 const t=I[lang],prefix=lang==='es'?'../':'';
 const positions=data.positions.map(p=>`<li><span class="date">${h(p.years)}</span><div><strong>${h(L(p.institution,lang))}</strong><span class="detail">${h(L(p.detail,lang))}</span></div></li>`).join('');
 const education=data.education.map(e=>`<div><p class="year">${h(e.years)}</p><h3>${h(L(e.title,lang))}</h3><p>${h(e.institution)}${e.detail?`<br>${h(L(e.detail,lang))}`:''}</p></div>`).join('');
 return `<div class="container"><section class="home-hero"><div class="reveal"><p class="eyebrow">${h(t.theoretical)} <span class="dot" aria-hidden="true"></span> Madrid</p><h1>Eduardo<span>García-Valdecasas</span></h1><p class="role">${h(data.role[lang])}<small>${h(t.dept)} · ETSIAE · ${h(data.role.institution)}</small></p><div class="bio">${data.bio[lang].map(p=>`<p>${h(p)}</p>`).join('')}</div><div class="button-row">${button(t.explore,'research.html')}${emailLink(t.emailMe,'','text-link')}</div>${emailFallback}${data.course_materials?`<p class="students-note">${h(t.studentsQuestion)} <a href="teaching.html#slides">${h(t.studentsLink)}</a></p>`:''}</div><figure class="portrait-wrap reveal"><div class="portrait-frame"><div class="portrait-crop"><img src="${prefix}assets/portrait.jpg" width="1204" height="1600" fetchpriority="high" alt="Eduardo García-Valdecasas"></div></div></figure></section><div class="research-strip"><p class="section-label">${h(t.researchInterests)}</p><div class="interests">${t.interests.map(x=>`<span>${h(x)}</span>`).join('')}</div></div><section class="background-section" aria-labelledby="background-title"><div><p class="eyebrow">${h(t.profile)}</p><h2 id="background-title">${h(t.positions)}</h2><p class="intro">${h(t.profileIntro)}</p></div><ol class="academic-list">${positions}</ol></section><section class="education-summary" aria-labelledby="education-title"><h2 id="education-title" class="section-label">${h(t.education)}</h2><div class="education-grid">${education}</div></section><section class="contact-band" id="contact" aria-labelledby="contact-title"><div><h2 id="contact-title">${h(t.contactTitle)}</h2><p>${h(t.contactText)}</p></div><div class="button-row">${emailLink(t.emailMe)}${textLink(t.phdLink,'research.html#phd')}${textLink(t.invite,'outreach.html#invite')}</div></section></div>${personJsonLd()}`;
}
function authorName(a){
 if(/Garc[ií].*Valdecasas/.test(a.name))return '<strong>Eduardo García-Valdecasas</strong>';
 const fixed=data.display_names?.[a.inspire_author_id];if(fixed)return h(fixed);
 const parts=a.name.split(',').map(s=>s.trim());return h(parts.length>1?parts.slice(1).join(' ')+' '+parts[0]:a.name);
}
function publication(p,lang,filter=true){
 const t=I[lang],j=p.journal;
 const citation=j?`${h(j.name)} <strong>${h(j.volume)}</strong> (${j.year}) ${h(j.article)}`:h(t.thesisLabel)+' · Universidad Autónoma de Madrid (2019)';
 const links=[p.links.arxiv?external(t.arxiv,p.links.arxiv):'',p.links.journal?external(t.journal,p.links.journal):(!p.arxiv_id&&p.links.pdf?external('PDF',p.links.pdf):''),external('INSPIRE',p.links.inspire)].filter(Boolean).join('');
 return `<li class="publication"${filter?` data-search-text="${h([p.title,...p.authors.map(a=>a.name),p.year,j?.name].join(' '))}" data-year="${p.year}"`:''}><span class="pub-year">${p.year}</span><div><h3><a href="${h(p.links.journal??p.links.arxiv??p.links.inspire)}" target="_blank" rel="noopener noreferrer">${h(p.title)}</a></h3><p class="authors">${p.authors.map(authorName).join(', ')}</p><p class="journal">${citation}</p><div class="resource-links">${links}</div></div></li>`;
}
function search(label){return `<label class="search-field"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m12.6 12.6 4.5 4.5"/></svg><input type="search" data-search aria-label="${h(label)}" placeholder="${h(label)}" autocomplete="off"></label>`;}
function areaPapers(area,lang){
 const papers=area.papers.slice(0,3).map(id=>{const p=byArxiv.get(id);if(!p)throw new Error('Unknown arXiv id in research_themes: '+id);return p;}).sort((a,b)=>b.year-a.year||b.arxiv_id.localeCompare(a.arxiv_id));
 const items=papers.map(p=>{const id=p.arxiv_id;return `<li><a href="https://arxiv.org/abs/${h(id)}" target="_blank" rel="noopener noreferrer">${h(p.title)}</a> <span class="paper-year">(${p.year})</span></li>`;}).join('');
 return `<p class="area-papers-label">${h(I[lang].selectedPapers)}</p><ul class="area-papers">${items}</ul>`;
}
function research(lang){
 const t=I[lang],prefix=lang==='es'?'../':'';
 const articles=data.publications.filter(p=>p.type==='journal article');
 const others=data.publications.filter(p=>p.type!=='journal article');
 const filters=[['all',t.all],['2026','2026'],['2025','2025'],['2024','2024'],['earlier',t.earlier]];
 return `<div class="container"><section class="page-hero with-figure"><div><p class="eyebrow">${h(t.research)}</p><h1>${t.researchTitle}</h1><p class="lede">${h(t.researchLead)}</p></div><figure class="scientific-figure ads-figure">${adsDiskFigure(lang)}<figcaption class="figure-caption">${h(t.figureCaption)}</figcaption></figure></section><nav class="sub-navigation" aria-label="${h(t.research)}"><a href="#areas"><span class="index-dot">01</span>${h(t.areas)}</a><a href="#publications"><span class="index-dot">02</span>${h(t.publications)}</a><a href="#phd"><span class="index-dot">03</span>${h(t.phdNav)}</a></nav><section id="areas" aria-labelledby="areas-title"><div class="section-header"><div><p class="section-label">${h(t.areasLabel)}</p><h2 id="areas-title">${h(t.areas)}</h2></div></div><div class="research-areas">${data.research_themes.map((area,i)=>`<article class="research-area"><div class="area-top">${icon(area.icon??i)}<h3>${h(area[lang])}</h3></div><p>${h(area['summary_'+lang])}</p>${areaPapers(area,lang)}</article>`).join('')}</div></section><section class="publications-section" id="publications" data-filter-list="publications" aria-labelledby="pub-title"><div class="section-header"><div><p class="section-label">${articles.length} ${h(t.articles)}</p><h2 id="pub-title">${h(t.publications)}</h2></div><p>${h(t.pubLead)}</p></div><div class="publications-tools">${search(t.searchPub)}<div class="year-filters" role="group" aria-label="${h(t.filterYear)}">${filters.map(([y,label])=>`<button type="button" data-year-filter="${y}" aria-pressed="${y==='all'}">${h(label)}</button>`).join('')}</div></div><p class="results-count" data-results aria-live="polite">${articles.length} ${h(t.articles)}</p><ol class="publication-list">${articles.map(p=>publication(p,lang)).join('')}</ol><p class="empty-results" hidden></p><a class="bib-link" href="${prefix}publications.bib" download>${h(t.bib)} ↓</a></section><details class="additional-publications"><summary>${h(t.additional)}</summary><ol class="publication-list">${others.map(p=>publication(p,lang,false)).join('')}</ol></details>${contactSection('phd',lang)}</div>`;
}
function materials(lang){
 const t=I[lang];
 if(!data.materials?.length)return '<aside class="materials-note"><svg viewBox="0 0 34 34" aria-hidden="true"><path d="M6 4h17l5 5v21H6zM22 4v7h6M10 16h13M10 21h13M10 26h8"/></svg><div><h2>'+h(t.materialTitle)+'</h2><p>'+h(data.materials_plan[lang])+'</p></div></aside>';
 const labels=lang==='es'?{notes:'Apuntes',exercises:'Problemas resueltos',animation:'Animación',video:'Vídeo'}:{notes:'Notes',exercises:'Worked exercises',animation:'Animation',video:'Video'};
 return '<section class="teaching-materials"><div class="section-header"><h2>'+h(t.materialTitle)+'</h2></div><ul class="material-list">'+data.materials.map(m=>'<li><div><span class="section-label">'+h(labels[m.kind]??m.kind)+'</span><h3>'+external(m.title[lang],lang==='es'&&m.url.startsWith('assets/')?'../'+m.url:m.url)+'</h3>'+(m.description?.[lang]?'<p>'+h(m.description[lang])+'</p>':'')+'</div></li>').join('')+'</ul></section>';
}
const fileSize=async url=>{const bytes=(await fs.stat(path.join(root,'source',url))).size;const mb=bytes/1048576;return mb>=1?mb.toFixed(1)+' MB':Math.max(1,Math.round(bytes/1024))+' KB';};
const localSize=(size,lang)=>lang==='es'?size.replace('.',','):size;
const downloadIcon='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10M5.5 8.5 10 13l4.5-4.5M4 16.5h12"/></svg>';
const teachingIcons={
 slides:'<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="8" width="30" height="20" rx="1"/><path d="M20 28v5M14 33h12"/><ellipse cx="20" cy="18" rx="7" ry="4.5"/><circle cx="20" cy="18" r="1.2" fill="currentColor" stroke="none"/></svg>',
 notes:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 10c-4-2.5-9-3-14-2v23c5-1 10-.5 14 2 4-2.5 9-3 14-2V8c-5-1-10-.5-14 2zM20 10v23"/></svg>'
};
const TT={
 en:{slidesTitle:'Class slides',notesTitle:'Lecture notes',theory:'Theory',problems:'Problems',topic:'Topic',decks:n=>n===1?'1 set of slides':`${n} sets of slides`,
  slidesCount:n=>`${n} slides`,lastClass:'Latest',download:'Download',badge:'Preliminary · under construction',pages:'pages',version:'Version of',
  openNotes:'Open the notes',downloadNotes:'Download',origin:'About these notes',emailLabel:'Email me',emailSubject:'Error in the Classical Mechanics notes',
  previous:'Earlier teaching and supervision',previousNote:'Universidad Autónoma de Madrid · 2016–2019',previousCourses:'Courses',
  quickNotes:'Preliminary version · 486 pages'},
 es:{slidesTitle:'Diapositivas de clase',notesTitle:'Apuntes de teoría',theory:'Teoría',problems:'Problemas',topic:'Tema',decks:n=>n===1?'1 presentación':`${n} presentaciones`,
  slidesCount:n=>`${n} diapositivas`,lastClass:'Más reciente',download:'Descargar',badge:'Preliminar · en construcción',pages:'páginas',version:'Versión del',
  openNotes:'Abrir los apuntes',downloadNotes:'Descargar',origin:'Sobre estos apuntes',emailLabel:'Escríbeme',emailSubject:'Errata en los apuntes de Mecánica Clásica',
  previous:'Docencia anterior y trabajos dirigidos',previousNote:'Universidad Autónoma de Madrid · 2016–2019',previousCourses:'Asignaturas',
  quickNotes:'Versión preliminar · 486 páginas'}
};
async function courseMaterials(lang){
 const cm=data.course_materials;if(!cm)return '';
 const es=lang==='es',T=TT[lang],pre=u=>es&&u.startsWith('assets/')?'../'+u:u,n=cm.notes;
 const shortDate=iso=>dateFormat(lang,{day:'numeric',month:'short'}).format(new Date(iso)).replace('.','');
 const weekday=iso=>dateFormat(lang,{weekday:'long'}).format(new Date(iso));
 const notesSize=localSize(await fileSize(n.url),lang);
 // Group the decks by topic (newest topic first), then by class date (newest first).
 const topics=[];
 for(const sl of [...cm.slides].sort((a,b)=>b.date.localeCompare(a.date))){
  let tp=topics.find(x=>x.id===sl.topic);if(!tp)topics.push(tp={id:sl.topic,days:[]});
  let day=tp.days.find(d=>d.date===sl.date);if(!day)tp.days.push(day={date:sl.date,decks:[]});
  day.decks.push({...sl,size:localSize(await fileSize(sl.url),lang)});
 }
 topics.sort((a,b)=>Number(b.id)-Number(a.id));
 const latest=cm.slides.map(s=>s.date).sort().at(-1);
 const deck=d=>`<li class="deck"><span class="deck-kind kind-${h(d.kind)}">${h(T[d.kind])}</span><a class="deck-title" href="${h(pre(d.url))}" target="_blank" rel="noopener">${h(d.title[lang])}</a><span class="deck-meta">${h(T.slidesCount(d.pages))} · ${h(d.size)}</span><a class="deck-download" href="${h(pre(d.url))}" download aria-label="${h(T.download)}: ${h(d.title[lang])} (PDF, ${h(d.size)})">${downloadIcon}<span>PDF</span></a></li>`;
 const topicBlocks=topics.map(tp=>{
  const count=tp.days.reduce((s,d)=>s+d.decks.length,0);
  return `<section class="slide-topic" aria-labelledby="topic-${h(tp.id)}"><header class="topic-head"><h3 id="topic-${h(tp.id)}"><span class="topic-number">${h(T.topic)} ${h(tp.id)}</span>${h(L(cm.topics?.[tp.id],lang)??'')}</h3><span class="topic-count">${h(T.decks(count))}</span></header><ol class="class-list">${tp.days.map(day=>`<li class="class-day${day.date===latest?' is-latest':''}"><div class="class-date"><time datetime="${h(day.date)}">${h(shortDate(day.date))}</time><span>${h(weekday(day.date))}</span>${day.date===latest?`<span class="latest-tag">${h(T.lastClass)}</span>`:''}</div><ul class="deck-list">${day.decks.map(deck).join('')}</ul></li>`).join('')}</ol></section>`;
 }).join('');
 const quick=`<nav class="quick-access" aria-label="${h(I[lang].materialTitle)}"><a class="quick-card" href="#slides"><span class="quick-icon">${teachingIcons.slides}</span><span class="quick-text"><strong>${h(T.slidesTitle)}</strong><span>${h(T.decks(cm.slides.length))} · ${h(T.lastClass.toLowerCase())}: ${h(shortDate(latest))}</span></span><span class="quick-arrow" aria-hidden="true">↓</span></a><a class="quick-card" href="#notes"><span class="quick-icon">${teachingIcons.notes}</span><span class="quick-text"><strong>${h(T.notesTitle)}</strong><span>${h(T.quickNotes)}</span></span><span class="quick-arrow" aria-hidden="true">↓</span></a></nav>`;
 const slides=`<section class="slides-section" id="slides" aria-labelledby="slides-title"><div class="block-head"><h2 id="slides-title">${h(T.slidesTitle)}</h2><p>${h(cm.slides_intro[lang])}</p></div>${topicBlocks}</section>`;
 const notes=`<section class="notes-section" id="notes" aria-labelledby="notes-title"><div class="block-head"><h2 id="notes-title">${h(T.notesTitle)}</h2></div><div class="notes-card"><div class="notes-main"><p class="preliminary-badge">${h(T.badge)}</p><h3>${h(n.title[lang])}</h3><p class="notes-meta">${h(T.version)} ${h(longDate(n.version,lang))}<br>${n.pages} ${h(T.pages)} · PDF · ${h(notesSize)}</p><div class="notes-actions"><a class="button" href="${h(pre(n.url))}" target="_blank" rel="noopener">${h(T.openNotes)}${arrow}</a><a class="text-link" href="${h(pre(n.url))}" download>${h(T.downloadNotes)} (${h(notesSize)})${downloadIcon}</a></div></div><div class="notes-side"><div class="disclaimer" role="note"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 21h20L12 3zM12 10v5M12 18v.5"/></svg><div><p><strong>${h(n.disclaimer[lang])}</strong></p><p>${h(n.errata[lang])}</p>${emailLink(T.emailLabel,T.emailSubject,'text-link')}</div></div><div class="notes-origin"><h4>${h(T.origin)}</h4><p>${h(n.origin[lang])}</p></div></div></div></section>`;
 return {quick,body:slides+notes};
}
async function teaching(lang){
 const t=I[lang],T=TT[lang],join=list=>new Intl.ListFormat(lang,{style:'long',type:'conjunction'}).format(list);
 const course=data.teaching[0];
 const cm=data.course_materials?await courseMaterials(lang):null;
 const previous=data.previous_teaching.map(c=>`<li>${h(t.previousTeachingItem(c))}</li>`).join('');
 const rows=data.supervision.map(s=>`<tr><td>${h(s.student)}</td><td>${h(s.thesis)}</td><td>${h(s.period)}</td><td>${h(join(s.co_supervisors))}</td></tr>`).join('');
 const facts=lang==='es'?[course.school+' · UPM','2.º curso del Grado en Ingeniería Aeroespacial','6 ECTS']:[course.school+' · UPM','Second year, BSc in Aerospace Engineering','6 ECTS'];
 const hero=`<section class="page-hero with-figure teaching-hero"><div><p class="eyebrow">${h(t.teachingEyebrow)}</p><h1>${h(course['title_'+lang])}.</h1><p class="lede">${h(t.teachingLead)}</p><ul class="course-facts">${facts.map(f=>`<li>${h(f)}</li>`).join('')}</ul></div><figure class="scientific-figure">${dynamics(lang)}<figcaption class="figure-caption">${h(t.teachingCaption)}</figcaption></figure></section>`;
 const earlier=`<details class="earlier-teaching"><summary><span class="earlier-title">${h(T.previous)}</span><span class="earlier-note">${h(T.previousNote)}</span></summary><div class="earlier-body"><h3>${h(T.previousCourses)}</h3><ul class="plain-list">${previous}</ul><h3>${h(t.supervision)}</h3><p class="earlier-intro">${h(t.supervisionIntro)}</p><div class="table-scroll"><table class="supervision-table"><thead><tr><th scope="col">${h(t.student)}</th><th scope="col">${h(t.project)}</th><th scope="col">${h(t.period)}</th><th scope="col">${h(t.with)}</th></tr></thead><tbody>${rows}</tbody></table></div></div></details>`;
 return `<div class="container">${hero}${cm?cm.quick+cm.body:''}${data.materials?.length||!cm?materials(lang):''}${earlier}</div>`;
}
function video(v,lang,isOutreach=false){
 const t=I[lang],id=v.id,title=v.display_title??v.title;
 const minutes=Math.floor(v.duration_seconds/60),seconds=String(v.duration_seconds%60).padStart(2,'0');
 const when=isOutreach?v.upload_date.slice(0,4):(v.event_date?`${t.given} ${longDate(v.event_date,lang)}`:`${t.uploaded} ${longDate(v.upload_date,lang)}`);
 const description=isOutreach?v['summary_'+lang]:'';
 const tag=isOutreach?'h2':'h3';
 return `<article class="video-card"><button type="button" class="video-poster" data-video="${id}" data-video-title="${h(title)}" aria-label="${h(t.play+': '+title)}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" width="480" height="360" loading="lazy" alt=""><span class="play-icon"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 2 13 8L5 18z"/></svg></span><span class="video-duration">${minutes}:${seconds}</span></button><p class="video-meta">${h(isOutreach?v.channel:v.event)} · ${h(isOutreach?t.spanish:t.english)}${isOutreach?' · '+h(when):''}</p><${tag}>${h(title)}</${tag}>${description?`<p class="video-description">${h(description)}</p>`:''}<div class="resource-links">${external(t.watch,v.url)}${!isOutreach?`<span class="video-date">${h(when)}</span>`:''}</div></article>`;
}
function outreach(lang){
 const t=I[lang];
 return `<div class="container"><section class="page-hero"><div><p class="eyebrow">${h(t.outreachEyebrow)}</p><h1>${t.outreachTitle}</h1><p class="lede">${h(t.outreachLead)}</p></div></section><section class="video-grid" aria-label="${h(t.outreachVideos)}">${data.outreach.map(v=>video(v,lang,true)).join('')}</section>${contactSection('outreach',lang)}</div>`;
}
function talks(lang){
 const t=I[lang],years=[...new Set(data.talks.map(x=>x.date.slice(0,4)))].sort().reverse();
 const first=years.at(-1),last=years[0];
 const item=a=>{
  const links=[a.event_url?external(t.eventPage,a.event_url):'',a.slides_url?external(t.slides,a.slides_url):'',a.video_url?external(t.recording,a.video_url):'',a.programme_url?external(t.programme,a.programme_url):''].filter(Boolean).join('');
  const where=[L(a.event,lang),L(a.place,lang)].filter(Boolean).join(' · ');
  return `<article class="talk-item" data-year="${a.date.slice(0,4)}" data-search-text="${h([a.title,L(a.event,'en'),L(a.event,'es'),L(a.place,'en'),L(a.place,'es'),a.date.slice(0,4)].join(' '))}"><time datetime="${a.date}">${h(dateFormat(lang,{day:'numeric',month:'short'}).format(new Date(a.date)))}</time><div><h3>${h(a.title)}</h3><p>${h(where)}</p>${links?`<div class="resource-links">${links}</div>`:''}</div></article>`;
 };
 const groups=years.map(y=>{const list=data.talks.filter(a=>a.date.startsWith(y));return `<details class="talk-year" open data-default-open="true"><summary><span>${y}<span class="talk-count">${h(count(list.length,lang,t.talk,t.talksWord))}</span></span></summary>${list.map(item).join('')}</details>`;}).join('');
 return `<div class="container"><section class="page-hero"><div><p class="eyebrow">${h(t.talksEyebrow)}</p><h1>${t.talksTitle}</h1><p class="lede">${h(t.talksLead)}</p></div></section><section class="talk-recordings" aria-labelledby="recordings-title"><div class="section-header"><h2 id="recordings-title">${h(t.recordings)}</h2></div><div class="video-grid">${data.recorded_talks.map(v=>video(v,lang,false)).join('')}</div></section><section class="talk-archive" data-filter-list="talks" aria-labelledby="archive-title"><div class="section-header"><div><p class="section-label">${first}–${last} · ${h(count(data.talks.length,lang,t.talk,t.talksWord))}</p><h2 id="archive-title">${h(t.archive)}</h2></div></div><div class="publications-tools">${search(t.searchTalk)}<p class="results-count" data-results aria-live="polite">${h(count(data.talks.length,lang,t.talk,t.talksWord))}</p></div>${groups}<p class="empty-results" hidden></p><p class="archive-note">${h(t.archiveNote)}</p></section></div>`;
}
// build.mjs makes the 404 page's local links root-relative, since GitHub Pages serves it at any depth.
function utility(id,lang){const t=I[lang],base='';return `<div class="container"><section class="error-page"><div><p class="eyebrow">404</p><h1>${h(t.notFound)}</h1><p class="lede">${h(t.notFoundText)}</p><div class="button-row">${button(t.back,base+'index.html')}${textLink(t.research,base+'research.html')}</div></div></section></div>`;}
const generators={me:home,research,teaching,outreach,talks,'404':l=>utility('404',l)};
for(const lang of ['en','es']){
 await fs.mkdir(path.join(root,'source',lang==='es'?'es':''),{recursive:true});
 for(const [id,generate] of Object.entries(generators)){
  const t=I[lang],filename=paths[id],localizedPath=(lang==='es'?'es/':'')+filename;
  const pagetitle=id==='me'?t.homeTitle:`${id==='404'?t.notFound.replace(/\.$/,''):t[id]} — ${data.name}`;
  const meta={lang,pagetitle,description:t.description,'page-id':id,'asset-version':assetVersion,'contact-code':data.contact_code,'email-label':lang==='es'?'Correo':'Email',prefix:lang==='es'?'../':'','page-url':`${data.site_url}/${localizedPath}`,'english-url':`${data.site_url}/${filename}`,'spanish-url':`${data.site_url}/es/${filename}`,'english-local':lang==='es'?`../${filename}`:filename,'spanish-local':lang==='es'?filename:`es/${filename}`,'skip-label':t.skip,'menu-label':t.menu,'nav-label':t.nav,'language-label':t.language,'profile-label':t.profiles,'me-label':t.me,'research-label':t.research,'teaching-label':t.teaching,'outreach-label':t.outreach,'talks-label':t.talks,'home-path':lang==='es'?'es/index.html':'index.html','research-path':lang==='es'?'es/research.html':'research.html','teaching-path':lang==='es'?'es/teaching.html':'teaching.html','outreach-path':lang==='es'?'es/outreach.html':'outreach.html','talks-path':lang==='es'?'es/talks.html':'talks.html','footer-dept':lang==='es'?'Departamento de Física Aplicada · ETSIAE · UPM':'Department of Applied Physics · ETSIAE · UPM','footer-updated':`${t.updated}: ${longDate(data.updated,lang)}`,'og-locale':lang==='es'?'es_ES':'en_GB',...(lang==='en'?{'english-active':true}:{'spanish-active':true}),...(['me','research','teaching','outreach','talks'].includes(id)?{['active-'+id]:true}:{})};
  const yaml=Object.entries(meta).map(([k,v])=>`${k}: ${typeof v==='boolean'?v:JSON.stringify(v)}`).join('\n');
  await fs.writeFile(path.join(root,'source',lang==='es'?'es':'',filename.replace('.html','.qmd')),`---\n${yaml}\n---\n\n\`\`\`{=html}\n${await generate(lang)}\n\`\`\`\n`);
 }
}
await fs.writeFile(path.join(root,'source/assets/favicon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="5" fill="#f7f6f2"/><g transform="translate(2 2)" fill="none" stroke="#356c61" stroke-width="1.2" stroke-linejoin="round"><path d="m18 5.33 10.97 6.34v12.66L18 30.67 7.03 24.33V11.67Z"/><g fill="#356c61"><circle cx="18" cy="5.33" r="1.87"/><circle cx="28.97" cy="24.33" r="1.87"/><circle cx="7.03" cy="24.33" r="1.87"/></g><g fill="#f7f6f2"><circle cx="28.97" cy="11.67" r="1.87"/><circle cx="18" cy="30.67" r="1.87"/><circle cx="7.03" cy="11.67" r="1.87"/></g></g></svg>');
console.log('Generated 12 bilingual Quarto pages.');
