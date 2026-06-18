/* ---------- Eigen kleurrijke cursor: wisselt smooth van kleur bij elke klik ---------- */
const customCursor = document.getElementById('customCursor');
const cursorColors = ['#e63946', '#f4c542', '#3aa655', '#3a7ddb']; // rood, geel, groen, blauw
let cursorColorIndex = 0;

document.addEventListener('mousemove', (e) => {
  customCursor.style.left = `${e.clientX}px`;
  customCursor.style.top = `${e.clientY}px`;
});

document.addEventListener('mousedown', () => {
  customCursor.classList.add('clicking');
  cursorColorIndex = (cursorColorIndex + 1) % cursorColors.length;
  customCursor.style.backgroundColor = cursorColors[cursorColorIndex];
});

document.addEventListener('mouseup', () => {
  customCursor.classList.remove('clicking');
});

/* ---------- Navigatie tussen views (Home / Opdrachten / Over BK&V) ---------- */
const navLinks = document.querySelectorAll('.nav-link');
const views = document.querySelectorAll('.view');

navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.dataset.view;

    navLinks.forEach((l) => l.classList.remove('active'));
    link.classList.add('active');

    views.forEach((v) => v.classList.remove('active', 'view-visible'));
    const nextView = document.getElementById(`view-${target}`);
    nextView.classList.add('active');
    // reflow forceren zodat de browser de overgang van opacity 0 -> 1 ook echt animeert
    void nextView.offsetWidth;
    nextView.classList.add('view-visible');

    resetDeck();
  });
});

/* ---------- Zwevende schilderijen ----------
   Kleinere thumbnails (via Wikimedia Special:FilePath?width=) zodat ze
   betrouwbaar laden en de animatie soepel blijft. */
const paintings = [
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=500',
    title: 'De Sterrennacht',
    artist: 'Vincent van Gogh',
    year: '1889',
    desc: 'Een van de bekendste schilderijen ter wereld. Van Gogh schilderde dit uitzicht uit het raam van zijn kamer, met wervelende kleuren en beweging in de lucht.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mona_Lisa.jpg?width=400',
    title: 'Mona Lisa',
    artist: 'Leonardo da Vinci',
    year: '1503 - 1519',
    desc: 'Het beroemdste portret ter wereld, bekend om de mysterieuze glimlach en de subtiele schaduwtechniek (sfumato) die Da Vinci gebruikte.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tsunami_by_hokusai_19th_century.jpg?width=500',
    title: 'De Grote Golf bij Kanagawa',
    artist: 'Katsushika Hokusai',
    year: 'ca. 1831',
    desc: 'Een Japanse houtsnede die een enorme golf toont die boten dreigt te verzwelgen, met de berg Fuji op de achtergrond.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Scream.jpg?width=450',
    title: 'De Schreeuw',
    artist: 'Edvard Munch',
    year: '1893',
    desc: 'Een expressionistisch meesterwerk dat angst uitbeeldt met felle kleuren en vervormde lijnen.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/1665_Girl_with_a_Pearl_Earring.jpg?width=400',
    title: 'Het Meisje met de Parel',
    artist: 'Johannes Vermeer',
    year: 'ca. 1665',
    desc: 'Vaak de "Mona Lisa van het Noorden" genoemd, bekend om het gebruik van licht.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/PicassoGuernica.jpg?width=500',
    title: 'Guernica',
    artist: 'Pablo Picasso',
    year: '1937',
    desc: 'Een groot kubistisch schilderij dat het lijden tijdens het bombardement op Guernica laat zien.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Persistence_of_Memory.jpg?width=500',
    title: 'Het Aanhoudend Geheugen',
    artist: 'Salvador Dalí',
    year: '1931',
    desc: 'Een surrealistisch werk met smeltende klokken, een symbool voor hoe tijd relatief kan voelen.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg?width=400',
    title: 'American Gothic',
    artist: 'Grant Wood',
    year: '1930',
    desc: 'Een iconisch Amerikaans schilderij van een boer en zijn dochter voor hun huis.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Monet_-_Impression,_Sunrise.jpg?width=500',
    title: 'Impression, Sunrise',
    artist: 'Claude Monet',
    year: '1872',
    desc: 'Het schilderij waar de naam "impressionisme" vandaan komt, met losse, snelle penseelstreken.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Botticelli-primavera.jpg?width=500',
    title: 'La Primavera',
    artist: 'Sandro Botticelli',
    year: 'ca. 1480',
    desc: 'Een renaissance-meesterwerk vol symboliek over de lente, met negen figuren uit de mythologie.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg?width=450',
    title: 'De Kus',
    artist: 'Gustav Klimt',
    year: '1908',
    desc: 'Een symbolistisch werk met rijk versierde gouden patronen, bekend om het romantische thema.'
  },
  {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Nightwatch_by_Rembrandt.jpg?width=500',
    title: 'De Nachtwacht',
    artist: 'Rembrandt van Rijn',
    year: '1642',
    desc: 'Een groot groepsportret vol licht en schaduw, een van de bekendste Nederlandse schilderijen.'
  }
];

const track = document.getElementById('paintingTrack');
const modal = document.getElementById('paintingModal');
const modalImg = document.getElementById('paintingModalImg');
const modalTitle = document.getElementById('paintingModalTitle');
const modalMeta = document.getElementById('paintingModalMeta');
const modalDesc = document.getElementById('paintingModalDesc');
const modalClose = document.getElementById('paintingModalClose');
const modalBackdrop = document.getElementById('paintingModalBackdrop');

// De rij wordt 2x achter elkaar gezet zodat de lopende band naadloos kan loopen
[...paintings, ...paintings].forEach((data) => {
  const el = document.createElement('div');
  el.className = 'belt-painting';

  const img = document.createElement('img');
  img.src = data.src;
  img.alt = data.title;
  img.draggable = false;
  img.addEventListener('dragstart', (e) => e.preventDefault());
  // als een schilderij niet laadt, verberg de tegel i.p.v. een kapot icoontje tonen
  img.addEventListener('error', () => { el.style.display = 'none'; });
  el.appendChild(img);

  el.addEventListener('click', () => openPaintingModal(data));
  track.appendChild(el);
});

function openPaintingModal(data) {
  modalImg.src = data.src;
  modalImg.alt = data.title;
  modalTitle.textContent = data.title;
  modalMeta.textContent = `${data.artist} — ${data.year}`;
  modalDesc.textContent = data.desc;

  modal.classList.add('open');
}

function closePaintingModal() {
  modal.classList.remove('open');
}

modalClose.addEventListener('click', closePaintingModal);
modalBackdrop.addEventListener('click', closePaintingModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePaintingModal();
    resetDeck();
  }
});

/* ---------- Opdrachten: deck -> fan -> expand ---------- */
const opdrachten = [
  {
    icon: 'icon-color',
    title: 'WoordBeeld',
    hero: { src: 'images/opdracht1-eindresultaat.png', caption: 'Het eindresultaat: "Light" getekend in het donker' },
    sections: [
      {
        heading: 'Stappenplan',
        images: [
          { src: 'images/opdracht1-schets.png', caption: 'De potloodschets met aantekeningen', size: 'lg' }
        ],
        text: 'Eerst moesten we op een A4\'tje 20 woordbeelden verzinnen. Daarna kozen we er 5 uit om als tekening uit te werken: boek - reader, pen - potlood, warm - koud, nat - droog en berg - heuvel. Hierna moesten we uiteindelijk 1 woord kiezen om als echte, uitgewerkte woordbeeld te gebruiken. Ik koos het Engelse woord "Light", maar dan getekend in het donker ("Dark").\n\nIk heb in de letters allemaal kleine details verwerkt die het geheel mooier maken: de L is gestileerd, de stip van de i is een lichtgevende orb, de g is een zwart gat, in de h zit een klein fietsje met een lichtje (een verwijzing naar de film E.T.), en de t is een sterrenhemel.\n\nEerst hebben we alles op wit papier met potlood geschetst, en pas toen de schets klopte zijn we met stiften aan het echte werkstuk begonnen. Het uiteindelijke werkstuk heb ik op een heel A3-vel gemaakt.'
      },
      {
        heading: 'Kunstenaar: Stefan Sagmeister',
        images: [
          { src: 'images/opdracht1-sagmeister.jpg', caption: 'Stefan Sagmeister', size: 'sm' }
        ],
        text: 'Een kunstenaar die dicht bij mijn eigen werk komt is Stefan Sagmeister. Hij is een Oostenrijkse grafisch ontwerper die vooral bekend is geworden door letters en typografie te combineren met tekeningen en illustraties, precies zoals ik bij WoordBeeld heb gedaan.\n\nSagmeister maakt vaak werk waarin een woord niet zomaar een woord is, maar ook letterlijk laat zien wat het betekent — bijvoorbeeld door de letters te vullen met een tekening die past bij de boodschap. Dat is precies waar ik me door liet inspireren: ik wilde dat het woord "Light" niet alleen leesbaar was, maar dat je ook kon zien wat licht (en het tegenovergestelde, het donker) inhoudt, met dingen zoals een zwart gat, een sterrenhemel en een lichtbron.\n\nSagmeister werkt vaak heel persoonlijk en experimenteel en durft ongebruikelijke materialen en vormen te gebruiken om een boodschap over te brengen. Dat probeerde ik ook te doen, door niet zomaar het woord "Light" te tekenen, maar er een klein verhaal in te verstoppen.'
      },
      {
        heading: 'Evaluatie — Het verhaal',
        text: 'Ik kwam op het idee via natuurkunde. Mijn broer studeert dat en ik vind het zelf ook heel interessant. Twee van de grootste mysteries in de natuurkunde zijn licht en donker — wetenschappers proberen nog steeds precies te begrijpen wat het eigenlijk is. Daar raakte ik door geïnspireerd en ik wilde dat gebruiken als basis voor mijn woordbeeld.'
      },
      {
        heading: 'Evaluatie — Beeldaspecten van de vormgeving',
        text: 'Mijn werk is niet heel kleurrijk, het is vooral eentonig: ik gebruik vooral grijs, zwart en wit, met hier en daar een beetje geel, paars, rood en blauw. Het is 2D, gemaakt op papier. Elke nieuwe letter heeft zijn eigen positie en zijn eigen effect, waardoor het geheel toch afwisselend blijft ondanks de beperkte kleuren.'
      },
      {
        heading: 'Wat ik er zelf nog over kwijt wil',
        text: 'Ik ben heel blij met het eindresultaat, vooral als ik vergelijk hoe het eruitziet met wat ik normaal gesproken kan.'
      }
    ]
  },
  {
    icon: 'icon-art',
    title: 'Vogel van klei',
    hero: { src: 'images/opdracht2-eindresultaat.jpg', caption: 'Het eindresultaat: drie vogeltjes van klei' },
    sections: [
      {
        heading: 'Stappenplan',
        images: [
          { src: 'images/opdracht2-houtskool.jpg', caption: 'De houtskooltekening van een opgezette kat', size: 'lg' },
          { src: 'images/opdracht2-kleipatronen.jpg', caption: 'Geoefende patronen in klei', size: 'sm' }
        ],
        text: 'We begonnen met houtskool tekenen: we moesten een opgezet dier natekenen. Daarna leerden we hoe je met klei moest werken door eerst patronen in klei te snijden, zodat we gevoel kregen voor het materiaal.\n\nAls laatste echte stap zijn we begonnen met de vogel zelf maken. We gebruikten daarbij leuke technieken, zoals ribbels in de klei maken en die met een beetje water besmeren — daardoor gaat de klei plakken en blijft het vast zitten, ongeveer zoals lijm werkt.'
      },
      {
        heading: 'Kunstenaar: Kent Ullberg',
        images: [
          { src: 'images/opdracht2-ullberg.jpg', caption: 'Kent Ullberg', size: 'sm' }
        ],
        text: 'Kent Ullberg is de kunstenaar die het beste bij mijn vogel past. Hij is een Zweeds-Amerikaanse beeldhouwer die vooral bekend is om zijn dierensculpturen, met name vogels en zeedieren, gemaakt van materialen zoals brons.\n\nWat zijn werk zo bijzonder maakt, is hoe levendig zijn dieren eruitzien: ondanks dat het stilstaande beelden zijn, lijkt het alsof ze elk moment kunnen bewegen. Ullberg let heel goed op de natuurlijke houding en vorm van een dier, en probeert net als ik de essentie van het dier te vangen in een simpele, organische vorm. Dat is precies waar ik naar streefde bij mijn kleien vogeltjes: geen overdreven details, maar een vorm die meteen herkenbaar is als vogel en toch rustig en natuurlijk aanvoelt.'
      },
      {
        heading: 'Evaluatie — Het verhaal',
        text: 'Het is een stille en rustige vogel, zoals je ook kunt zien aan de vorm van mijn vogeltjes: ze zitten rustig neer, zonder gekke poses of details, gewoon kalm.'
      },
      {
        heading: 'Evaluatie — Beeldaspecten van de vormgeving',
        text: 'Mijn vogeltjes zijn een organische 3D-vorm: geen rechte lijnen of hoeken, maar ronde, vloeiende vormen zoals je die ook in de natuur ziet. Door het wit van de klei en het zachte licht erop lijken ze heel rustig en simpel, precies zoals ik het wilde laten overkomen.'
      },
      {
        heading: 'Wat ik er zelf nog over kwijt wil',
        text: 'Dit was de eerste keer dat ik met klei heb gewerkt en het ging best wel goed voor mijn gevoel.'
      }
    ]
  },
  {
    icon: 'icon-form',
    title: 'Fortes stoel',
    hero: { src: 'images/opdracht3-eindresultaat.jpeg', caption: 'Het eindresultaat: mijn stoel op Fortes festival' },
    sections: [
      {
        heading: 'Stappenplan',
        images: [
          { src: 'images/opdracht3-inspiratie.png', caption: 'De fantasiewereld waar ik mijn inspiratie vandaan haalde, geïnspireerd door Zelda', size: 'lg' }
        ],
        text: 'We moesten beginnen met op een A3 tekeningen maken van wat we wilden veranderen aan de stoel. De opdracht was om een stoel te maken in een thema dat je zelf koos. Ik begon met een aantal verschillende ideeën, maar geen daarvan vond ik mooi genoeg.\n\nDe stoel zou op het Fortes festival komen te staan, wat betekent dat heel veel mensen mijn stoel zouden gaan zien. Daardoor besloot ik om iets te maken waar ik echt achter stond: een klassieke fantasiewereld, geïnspireerd door Zelda. Ik maakte een klein eilandje, met daarboven een zwevend eiland en een waterval die ertussen naar beneden stroomt.'
      },
      {
        heading: 'Kunstenaar: Wendell Castle',
        images: [
          { src: 'images/opdracht3-castle.jpg', caption: 'Wendell Castle', size: 'sm' }
        ],
        text: 'Wendell Castle is de kunstenaar die het beste bij mijn stoel past. Hij was een Amerikaanse beeldhouwer en meubelontwerper, en wordt vaak gezien als de grondlegger van de "art furniture"-beweging: meubels die niet alleen functioneel zijn, maar vooral ook kunstwerken op zich.\n\nCastle veranderde stoelen en meubels in vloeiende, organische vormen die je normaal niet met een stoel zou associëren — net zoals ik bij mijn opdracht een gewone schoolstoel heb veranderd in een klein fantasielandschap. Hij liet zien dat een stoel meer kan zijn dan iets om op te zitten: het kan ook een verhaal vertellen of een sfeer oproepen, en dat is precies wat ik met mijn Zelda-geïnspireerde wereld wilde doen.'
      },
      {
        heading: 'Evaluatie — Het verhaal',
        text: 'Ik maak graag dingen vol fantasie, omdat ikzelf ook heel veel fantasie heb. Toen ik aan deze stoel moest beginnen, had ik in het begin veel moeite om een goed idee te vinden. Uiteindelijk ging het beter zodra ik gewoon maakte wat ik zelf leuk vind, en daar is deze fantasiewereld uit ontstaan.'
      },
      {
        heading: 'Evaluatie — Beeldaspecten van de vormgeving',
        text: 'Ik heb veel verschillende kleuren gebruikt, en het werk is deels 2D en deels 3D. Voor de materialen heb ik gekleurd papier, verf, ijzerdraad en stof gebruikt, en nog veel meer kleine materialen om de wereld tot leven te brengen.'
      },
      {
        heading: 'Wat ik er zelf nog over kwijt wil',
        text: 'Ik ben enorm trots op wat ik heb gemaakt, zoals eigenlijk altijd, en ik merk dat ik snel groei door creatief bezig te zijn.'
      }
    ]
  }
];

const deckStack = document.getElementById('deckStack');
const deckBackdrop = document.getElementById('fanBackdrop');
const deckClose = document.getElementById('deckClose');

let typingToken = 0;
let deckState = 'closed'; // 'closed' | 'open' | 'expanded'
let expandedCard = null;

const deckColors = ['var(--color-color)', 'var(--color-art)', 'var(--color-form)'];
const cardEls = [];

opdrachten.forEach((data, i) => {
  const card = document.createElement('div');
  card.className = 'deck-card-mini';
  card.style.setProperty('--i', i);
  card.style.background = `linear-gradient(135deg, ${deckColors[i % deckColors.length]}, var(--dark))`;
  // de vaste volgorde-op-nummer (zie .mini-fixed in CSS) geldt alleen zodra
  // de kaart los is van de stapel; gesloten blijft de natuurlijke fan-look

  const title = document.createElement('span');
  title.className = 'mini-title';
  title.textContent = data.title;
  card.appendChild(title);

  if (i === 0) {
    const hint = document.createElement('span');
    hint.className = 'mini-hint';
    hint.textContent = 'Klik om alle opdrachten naast elkaar te zien';
    card.appendChild(hint);
  }

  const body = document.createElement('div');
  body.className = 'mini-body';
  card.appendChild(body);

  card.addEventListener('click', () => handleCardClick(card, data, i));
  deckStack.appendChild(card);
  cardEls.push(card);
});

deckBackdrop.addEventListener('click', () => {
  if (deckState === 'expanded') collapseCard();
  else if (deckState === 'open') closeDeck();
});
deckClose.addEventListener('click', () => {
  if (deckState === 'expanded') collapseCard();
  else if (deckState === 'open') closeDeck();
});

function handleCardClick(card, data, i) {
  if (deckState === 'closed') openDeck();
  else if (deckState === 'open') expandCard(card, data, i);
}

// De positie die een kaart heeft terwijl hij dicht in de stapel zit
function closedRect(i) {
  const base = deckStack.getBoundingClientRect();
  return {
    top: base.top + i * 14,
    left: base.left + i * 22,
    width: base.width,
    height: base.height
  };
}

// De positie die een kaart heeft terwijl de stapel open ligt (naast elkaar)
function openRect(i) {
  const cardWidth = 220;
  const cardHeight = 300;
  const gap = 28;
  const totalWidth = cardEls.length * cardWidth + (cardEls.length - 1) * gap;
  const startLeft = (window.innerWidth - totalWidth) / 2;
  return {
    top: (window.innerHeight - cardHeight) / 2,
    left: startLeft + i * (cardWidth + gap),
    width: cardWidth,
    height: cardHeight
  };
}

function applyRect(card, rect, withTransition) {
  card.style.transition = withTransition ? '' : 'none';
  card.style.top = `${rect.top}px`;
  card.style.left = `${rect.left}px`;
  card.style.width = `${rect.width}px`;
  card.style.height = `${rect.height}px`;
}

function openDeck() {
  deckState = 'open';
  deckBackdrop.classList.add('open');
  deckClose.classList.add('show');

  cardEls.forEach((card, i) => {
    applyRect(card, closedRect(i), false);
    card.classList.add('mini-fixed');
    void card.offsetWidth;
    applyRect(card, openRect(i), true);
    card.style.transitionDelay = `${i * 0.07}s`;
  });
}

function closeDeck() {
  deckState = 'closed';
  deckBackdrop.classList.remove('open');
  deckClose.classList.remove('show');

  cardEls.forEach((card, i) => {
    card.style.transitionDelay = '';
    applyRect(card, closedRect(i), true);
  });

  setTimeout(() => {
    cardEls.forEach((card) => {
      card.classList.remove('mini-fixed');
      card.style.top = '';
      card.style.left = '';
      card.style.width = '';
      card.style.height = '';
      card.style.transition = '';
      card.style.transform = '';
    });
  }, 600);
}

function expandCard(card, data, i) {
  deckState = 'expanded';
  expandedCard = card;
  const myToken = ++typingToken;

  // andere kaarten vagen weg (zij blijven gewoon op hun open-rij-plek staan)
  cardEls.forEach((c) => {
    if (c !== card) c.classList.add('mini-hidden');
  });

  // stap 1: kaart "omdraaien" (edge-on) — vanaf zijn huidige open-rij-plek
  card.style.transition = 'transform 0.26s cubic-bezier(0.4, 0, 1, 1)';
  card.style.transform = 'rotateY(90deg)';

  setTimeout(() => {
    // inhoud wisselen terwijl de kaart edge-on staat (onzichtbaar)
    card.classList.add('mini-expanded');
    const body = card.querySelector('.mini-body');
    body.innerHTML = '';

    const titleEl = document.createElement('h3');
    titleEl.className = 'expand-title';
    titleEl.textContent = data.title;
    body.appendChild(titleEl);

    if (data.hero) {
      const figure = document.createElement('figure');
      figure.className = 'expand-hero';
      const img = document.createElement('img');
      img.src = data.hero.src;
      img.alt = data.hero.caption || data.title;
      img.draggable = false;
      figure.appendChild(img);
      if (data.hero.caption) {
        const figcaption = document.createElement('figcaption');
        figcaption.textContent = data.hero.caption;
        figure.appendChild(figcaption);
      }
      body.appendChild(figure);
    }

    const sectionsWrap = document.createElement('div');
    sectionsWrap.className = 'expand-sections';
    body.appendChild(sectionsWrap);

    // stap 2: groeien + terugflippen naar het midden, uitstrekkend naar beneden
    const targetWidth = Math.min(760, window.innerWidth * 0.92);
    const targetHeight = Math.min(640, window.innerHeight * 0.88);

    card.style.transition = 'none';
    card.style.transform = 'rotateY(-90deg)';
    void card.offsetWidth;

    card.style.transition = '';
    card.style.top = `${(window.innerHeight - targetHeight) / 2}px`;
    card.style.left = `${(window.innerWidth - targetWidth) / 2}px`;
    card.style.width = `${targetWidth}px`;
    card.style.height = `${targetHeight}px`;
    card.style.transform = 'rotateY(0deg)';

    setTimeout(() => typeSections(sectionsWrap, data.sections || [], myToken), 480);
  }, 260);
}

function collapseCard() {
  if (!expandedCard) return;
  const card = expandedCard;
  const i = cardEls.indexOf(card);
  typingToken++;

  card.style.transition = 'transform 0.26s cubic-bezier(0.4, 0, 1, 1)';
  card.style.transform = 'rotateY(90deg)';

  setTimeout(() => {
    card.classList.remove('mini-expanded');
    const body = card.querySelector('.mini-body');
    body.innerHTML = '';

    // terug naar zijn plek in de open rij (niet helemaal dicht — dat doet closeDeck())
    card.style.transition = 'none';
    card.style.transform = 'rotateY(-90deg)';
    void card.offsetWidth;

    card.style.transition = '';
    applyRect(card, openRect(i), true);
    card.style.transform = 'rotateY(0deg)';

    cardEls.forEach((c) => c.classList.remove('mini-hidden'));
    deckState = 'open';
    expandedCard = null;
  }, 260);
}

async function typeSections(container, sections, token) {
  for (const section of sections) {
    if (token !== typingToken) return;

    if (section.heading) {
      const h4 = document.createElement('h4');
      h4.textContent = section.heading;
      container.appendChild(h4);
    }

    // eventuele afbeeldingen bij deze sectie staan meteen, niet getypt —
    // als een verspreide collage met verschil in grootte en lichte rotatie
    if (section.images && section.images.length) {
      const gallery = document.createElement('div');
      gallery.className = 'expand-collage';
      section.images.forEach((imgData) => {
        const figure = document.createElement('figure');
        figure.className = `collage-${imgData.size || 'md'}`;
        const img = document.createElement('img');
        img.src = imgData.src;
        img.alt = imgData.caption || '';
        img.draggable = false;
        figure.appendChild(img);
        if (imgData.caption) {
          const figcaption = document.createElement('figcaption');
          figcaption.textContent = imgData.caption;
          figure.appendChild(figcaption);
        }
        gallery.appendChild(figure);
      });
      container.appendChild(gallery);
    }

    const p = document.createElement('p');
    container.appendChild(p);
    await typeText(p, section.text, token);
  }
}

function typeText(el, text, token, charsPerTick = 4, speed = 8) {
  return new Promise((resolve) => {
    let i = 0;
    el.textContent = '';
    const cursor = document.createElement('span');
    cursor.className = 'typed-cursor';

    const interval = setInterval(() => {
      if (token !== typingToken) {
        clearInterval(interval);
        resolve();
        return;
      }
      i += charsPerTick;
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      if (i >= text.length) {
        clearInterval(interval);
        cursor.remove();
        resolve();
      }
    }, speed);
  });
}

// Directe, harde reset (geen animatie) — gebruikt bij het wisselen van tabblad
// zodat de stapel altijd weer in zijn nette, gesloten startpositie staat,
// ongeacht in welke tussenstand (open/uitgeklapt/halverwege) hij stond.
function resetDeck() {
  typingToken++;
  deckState = 'closed';
  expandedCard = null;

  deckBackdrop.classList.remove('open');
  deckClose.classList.remove('show');

  cardEls.forEach((card) => {
    card.classList.remove('mini-fixed', 'mini-expanded', 'mini-hidden');
    card.style.top = '';
    card.style.left = '';
    card.style.width = '';
    card.style.height = '';
    card.style.transition = '';
    card.style.transitionDelay = '';
    card.style.transform = '';
    const body = card.querySelector('.mini-body');
    if (body) body.innerHTML = '';
  });
}

/* ---------- Scroll reveal (voor evt. losse elementen met .reveal) ---------- */
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((el) => revealObserver.observe(el));
}
