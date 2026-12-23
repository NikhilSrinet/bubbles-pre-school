import { writeFileSync } from 'node:fs';

const pages = { index: 'Home', about: 'About Us', class: 'Classes', team: 'Teachers', gallery: 'Gallery', contact: 'Contact', blog: 'Learning at home' };
const links = Object.entries(pages).slice(0,6).map(([id,name]) => `<a href="${id}.html">${name}</a>`).join('\n');
const email = 'info@bubblespreschool.com';
const address = '<a href="https://www.google.com/maps/search/?api=1&amp;query=26.9016073,81.1125656">Lucknow–Ayodhya Road,<br>Safedabad, 225003 ↗</a>';
const phones = '<a href="tel:+919956858549">99568 58549</a> · <a href="tel:+917905406483">79054 06483</a>';
const mail = `<a href="mailto:${email}">${email}</a>`;
const logo = '<a href="index.html"><img class="logo" src="logo.jpg" alt="Bubbles Pre School home"></a>';
const visit = '<a class="btn" href="contact.html">Plan a Visit <span>→</span></a>';
const footer = `<footer><div class="wrap">
  <div class="grid">
    <div><h3>Bubbles Pre School</h3>${address}<p><a href="https://www.instagram.com/reel/DGmxkTvT2U4/">Instagram ↗</a></p></div>
    <div><h3>Explore</h3><div class="links">${links}<a href="blog.html">Learning at home</a></div></div>
    <div><h3>Get in touch</h3>${phones}<br>${mail}<p>Office hours · Mon–Sat<br>8:30 am – 3:00 pm</p></div>
  </div>
  <div class="credit"><span>© Bubbles Pre School</span><span>Designed by <strong>Nikhil Srinet</strong></span><a href="#top">Back to top ↑</a></div>
</div></footer>`;

const hero = `<section class="showcase" aria-label="Life at Bubbles">
  <img class="scene" src="img/class22.jpg" alt="Children gathered for a classroom activity" fetchpriority="high">
  <img class="scene" src="img/class1.jpg" alt="Children celebrating Shape Day" hidden>
  <img class="scene" src="img/class4.jpg" alt="Creative activities with a teacher" hidden>
  <div class="wrap">
    <div class="tag">Bubbles Pre School &nbsp; / &nbsp; Safedabad</div>
    <h1>Growing up<br><em>together.</em></h1>
    <p>From first friendships to favourite stories, every day brings something new to discover.</p>
    <div class="actions"><a class="btn" href="class.html">Explore Classes <span>→</span></a><a href="gallery.html">View Gallery →</a></div>
    <div class="slides" hidden>
      <button aria-label="Previous school photo">←</button><output>01 / 03</output><button aria-label="Next school photo">→</button>
    </div>
  </div>
</section>
<div class="details"><div class="wrap">
  <a href="contact.html"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><path d="M16 8v9l6 3"/></svg><div>School hours<strong>Mon–Sat · 8:30 am – 12:30 pm</strong></div></a>
  <a href="https://www.google.com/maps/search/?api=1&amp;query=26.9016073,81.1125656"><svg viewBox="0 0 32 32"><path d="M16 30Q5 19 5 13a11 11 0 1 1 22 0q0 6-11 17Z"/><circle cx="16" cy="13" r="4"/></svg><div>Find us<strong>Lucknow–Ayodhya Road, Safedabad</strong></div></a>
  <a href="tel:+919956858549"><svg viewBox="0 0 32 32"><path d="M4 5l6-2 4 8-4 3q2 5 8 8l3-4 8 4-2 6Q8 30 4 5Z"/></svg><div>Admissions<strong>+91 99568 58549</strong></div></a>
</div></div>`;
const section = (label,title,body,style='') => `<section class="block ${style}"><div class="wrap">
  <div class="heading"><div class="tag">${label}</div><h2>${title}</h2></div>
  ${body}
</div></section>`;
const features = section('Life at Bubbles','A day full of discovery',`<div class="grid">${[
 ['Playground','Climb, balance and make new friends through outdoor play.','M4 34V14L14 4l10 10v20M2 14h24M4 20h20M10 21v13m7-13v13M24 18c8 0 5 13 14 13v3H24'],
 ['Music & dance','Sing along, follow a beat and move together.','M14 29V9l20-5v21M14 15l20-5M14 29a6 5 0 1 1-6-5h6M34 25a6 5 0 1 1-6-5h6'],
 ['Arts & crafts','Draw, paint and turn everyday materials into something new.','M5 35l2-10L27 5q3-3 7 1t1 7L15 33zM7 25l8 8M23 9l8 8M11 29l16-16'],
 ['Safe transport','School transport helps children get to class and back home safely.','M6 31V10Q6 5 20 5t14 5v21H6M6 12h28M6 22h28M12 26h1m14 0h1M10 32v4m20-4v4'],
 ['Healthy meals','Balanced meals give children energy to learn and play.','M20 14C1 4 3 36 15 36l5-1 5 1c12 0 14-32-5-22ZM20 14Q20 4 13 3M21 11q1-9 11-8-1 8-11 8Z'],
 ['School trips','Explore the world beyond the classroom on educational outings.','M4 10l11-5 10 5 11-5v25l-11 5-10-5-11 5zM15 5v25m10-20v25']
].map(([title,text,path])=>`<article class="feature"><svg aria-hidden="true" viewBox="0 0 40 40"><path d="${path}"/></svg><div><h3>${title}</h3>${text}</div></article>`).join('\n')}</div>`);
const intro = `<section class="block"><div class="wrap split">
<img class="photo" loading="lazy" src="img/about.jpg" alt="A teacher helping a child with a drawing">
<div><div class="tag">Our approach</div><h2>Learning through play</h2>
<p>At Bubbles Pre School, children learn by doing. A drawing becomes a story, a game teaches turn-taking, and a handful of shapes becomes a first maths lesson.</p>
<p>Our teachers give children time to explore at their own pace in a safe, welcoming classroom.</p>${visit}</div></div></section>`;
const people = [['ceo1','Mr. Shamshad Rayeen','Founder & CEO'],['samreen','Samreen Praveen','Director & Day Care Incharge'],['PriyaSingh','Priya Singh','Center Head'],['Vaishnavi','Vaishnavi Mishra','Teacher'],['suchita','Suchita Tripathi','Teacher'],['poojasingh','Pooja Singh','Teacher'],['SaritaSchoolHelper','Sarita','School Helper'],['Nisha%20Housekeeping','Nisha','Housekeeping']];
function team(count){
 return section('Our team','Meet the people at Bubbles',`<p class="lead">Mr. Shamshad Rayeen founded Bubbles Pre School in March 2024 to give young children a place to build confidence, creativity and everyday skills.</p><div class="people">${people.slice(0,count).map(([src,name,role])=>`<article><img src="img/${src}.jpg" alt="" loading="lazy"><h3>${name}</h3>${role}</article>`).join('\n')}</div>${count<8?'<a class="outline" href="team.html">Meet the full team →</a>':''}`,'tint center');
}
const quotes = section('Parent stories','What families say',`<div class="quotes">${[
 ['Pragya Pandey','My daughter enjoys every moment at school and is learning so much through fun activities.'],
 ['Samarth Singh','The learning approach is interactive, and my son has developed confidence and social skills.'],
 ['Subash Rai','The teachers are so patient and caring, and the classrooms are bright, colorful, and well-equipped.'],
 ['Rashi Singh','My child has learned numbers, alphabets, and even good manners—all through play!']
].map(([name,text])=>`<blockquote>“${text}”<strong>${name}</strong></blockquote>`).join('\n')}</div>`);
const cards = (items)=>`<div class="wrap grid block">${items.map(([src,title,text])=>`<article class="card"><img src="img/${src}" alt=""><div><h2>${title}</h2><p>${text}</p></div></article>`).join('\n')}</div>`;
const classes = cards([
 ['class4.jpg','Drawing','Children experiment with lines, colour and shading as they sketch and paint their own pictures.'],
 ['class22.jpg','Activity class','Stories, music and group games help children practise listening, coordination and sharing.'],
 ['class3.png','Basic learning','Hands-on activities introduce letters, numbers, shapes and colours through familiar objects.']
]) + '<div class="center end">'+visit+'</div>';
const blog = cards([
 ['port8.jpg','Go on a shape hunt','Choose a shape and take turns spotting it around the house. Can your child find a circle on a clock, a plate and a button?'],
 ['port4.jpg','Tell a picture story','Invite your child to draw a place they like. Ask who lives there and what happens next. Write their story below the drawing and read it together.'],
 ['class22.jpg','Clap a pattern','Clap twice and pause. Let your child echo the sound, then swap roles. Add a tap or a stamp as the pattern becomes familiar.']
]);
const contact = `<div class="wrap block split"><div><div class="tag">Visit Bubbles</div><h2>Come see our school</h2>
<p>Call our office to arrange a visit or ask about classes and admissions.</p><h3>${phones}</h3><p>${mail}</p><p>${address}</p><a class="btn" href="tel:+919956858549">Call the office →</a></div>
<article class="hours"><h3>School hours</h3>Monday to Saturday<br>8:30 am – 12:30 pm<hr><h3>Office hours</h3>Monday to Saturday<br>8:30 am – 3:00 pm</article></div>`;
const photos = [
 ['IMG-20250228-WA0012.jpg','Celebrations'],['port1.jpg','Celebrations'],['port2.jpg','Art'],['port3.jpg','Celebrations'],['port4.jpg','Art'],['port5.jpg','Art'],['port6.png','Play'],['port7.jpg','Celebrations'],['port8.jpg','Celebrations'],['port9.jpg','Art'],['port10.webp','School life'],['port11.webp','School life'],['port12.jpg','School life'],['WhatsApp Image 2025-02-28 at 14.18.36_122f4253.jpg','School life'],['IMG-20250228-WA0014.jpg','Play'],['IMG-20250228-WA0017.jpg','Play']
];
const gallery = `<div class="wrap block"><div class="filters">${['All',...new Set(photos.map(p=>p[1]))].map(label=>`<button aria-pressed="${label==='All'}">${label}</button>`).join('')}</div>
<div class="grid gallery">${photos.map(([file,label],i)=>`<a data-group="${label}" href="img/${encodeURI(file)}"><img loading="lazy" src="img/${encodeURI(file)}" alt="${label} at Bubbles, photo ${i+1}"></a>`).join('\n')}</div></div>
<dialog aria-label="School photos"><img alt=""><div><button aria-label="Previous photo">←</button><button>Close</button><button aria-label="Next photo">→</button></div></dialog>`;
const content = {index:hero+intro+features+team(4)+quotes,about:intro+features+team(6),class:classes,team:team(8)+quotes,gallery,contact,blog};
for(const [id,title] of Object.entries(pages)){
 const banner = id==='index'?'':`<div class="banner"><div class="wrap"><h1>${title}</h1><a href="index.html">Home</a> / ${title}</div></div>`;
 writeFileSync(id+'.html',`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Bubbles Pre School, Safedabad</title>
  <link rel="stylesheet" href="css/school.css">
  <script defer src="js/school.js"></script>
</head>
<body id="top">
<header class="wrap">
  ${logo}
  <button class="menu" aria-controls="nav" aria-expanded="false">☰ Menu</button>
  <nav id="nav">${links.replace('href="'+id+'.html"','aria-current="page" href="'+id+'.html"')}</nav>
  ${id==='contact'?'<a class="btn" href="tel:+919956858549">Call Us →</a>':visit}
</header>
<main>${banner}${content[id]}</main>
${footer}
</body>
</html>
`);
}
