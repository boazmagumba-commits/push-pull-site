/* ═══════════════════════════════════════════════
   ICIPE Push-Pull Platform — Main JS
   Built by Boaz Magumba
   ═══════════════════════════════════════════════ */

/* ── SCROLL REVEAL ── */
document.addEventListener('DOMContentLoaded', () => {
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.08 });
  revealEls.forEach(el => io.observe(el));

  /* Active nav link */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path || (path === 'index.html' && a.getAttribute('href') === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* Mobile nav toggle */
  const toggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (toggle && navMenu) {
    toggle.addEventListener('click', () => navMenu.classList.toggle('open'));
  }
});

/* ── LIGHTBOX ── */
let currentLb = 0;
let galleryItems = [];

function initGallery(items) { galleryItems = items; }

function openLightbox(i) {
  currentLb = i;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function updateLightbox() {
  const item = galleryItems[currentLb];
  document.getElementById('lbEmoji').textContent = item.emoji;
  document.getElementById('lbTitle').textContent = item.title;
  document.getElementById('lbCaption').textContent = item.caption;
  document.getElementById('lbCounter').textContent = (currentLb + 1) + ' / ' + galleryItems.length;
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function closeLightboxOutside(e) { if (e.target.id === 'lightbox') closeLightbox(); }
function lightboxNext() { currentLb = (currentLb + 1) % galleryItems.length; updateLightbox(); }
function lightboxPrev() { currentLb = (currentLb - 1 + galleryItems.length) % galleryItems.length; updateLightbox(); }

document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open')) {
    if (e.key === 'ArrowRight') lightboxNext();
    if (e.key === 'ArrowLeft')  lightboxPrev();
    if (e.key === 'Escape')     closeLightbox();
  }
});

/* ── CONTACT FORM ── */
function submitForm() {
  const fname    = document.getElementById('fname')?.value.trim();
  const email    = document.getElementById('femail')?.value.trim();
  const country  = document.getElementById('fcountry')?.value;
  const enquiry  = document.getElementById('fenquiry')?.value;
  const message  = document.getElementById('fmessage')?.value.trim();
  const checked  = document.getElementById('fcheck')?.checked;
  if (!fname || !email || !country || !enquiry || !message) { alert('Please fill in all required fields.'); return; }
  if (!checked) { alert('Please agree to the privacy policy to continue.'); return; }
  document.getElementById('formArea').style.display = 'none';
  document.getElementById('formSuccess').classList.add('show');
}
function resetForm() {
  ['fname','lname','femail','fcountry','fenquiry','fmessage'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const chk = document.getElementById('fcheck');
  if (chk) chk.checked = false;
  document.getElementById('formArea').style.display = 'block';
  document.getElementById('formSuccess').classList.remove('show');
}

/* ── GUIDE LANGUAGE SWITCHER ── */
const guideData = {
  'English':   { title:"Push-Pull Farmer's Guide", desc:"A complete illustrated planting guide with step-by-step instructions for setting up, managing, and harvesting a push-pull field. 24 pages, full colour, print-ready.", btn:"⬇ Download English guide (PDF)" },
  'Kiswahili': { title:"Mwongozo wa Kilimo cha Push-Pull", desc:"Mwongozo kamili wa upandaji mmea wenye maelezo ya hatua kwa hatua. Kurasa 24, rangi kamili.", btn:"⬇ Pakua mwongozo wa Kiswahili (PDF)" },
  'Dholuo':    { title:"Buk mar Luo mar Push-Pull", desc:"Buk ma nigi picha ma nyiso yo mar pudho, rieyo, kod kayo. Ipo 24, langi duto.", btn:"⬇ Gonyo buk mar Dholuo (PDF)" },
  'Luganda':   { title:"Ebiragiro by'Okulima kwa Push-Pull", desc:"Ebiragiro ebyuungu eby'okusimba ebigimusa n'amateeka gakwata ku kusimba. Epeeji 24.", btn:"⬇ Yambula ebiragiro by'Oluganda (PDF)" },
  'Amharic':   { title:"Push-Pull የገበሬ መመሪያ", desc:"Push-pull ማሳ ለማዋቀር ደረጃ በደረጃ መመሪያ። 24 ገጾች፣ ሙሉ ቀለም።", btn:"⬇ የአማርኛ መመሪያ አውርድ (PDF)" }
};
function setLang(btn, lang) {
  document.querySelectorAll('.guide-lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const d = guideData[lang];
  document.getElementById('guideTitle').textContent = d.title;
  document.getElementById('guideDesc').textContent  = d.desc;
  document.getElementById('guideBtn').textContent   = d.btn;
}

/* ── YIELD SIMULATOR ── */
function calcYield() {
  const size = parseFloat(document.getElementById('farmSize').value);
  const soil = parseInt(document.getElementById('soilQ').value);
  const soilLabels = ['','Poor','Average','Good'];
  const soilMult   = [0, 0.7, 1.0, 1.35];
  document.getElementById('farmSizeVal').textContent = size + ' ac';
  document.getElementById('soilQVal').textContent    = soilLabels[soil];
  const base = 4, ppMult = 3.2;
  const normal = Math.round(size * base * soilMult[soil]);
  const pp     = Math.round(size * base * ppMult * soilMult[soil]);
  document.getElementById('ppYield').textContent  = pp;
  document.getElementById('vsResult').textContent = 'vs ~' + normal + ' bags without push-pull';
  document.getElementById('uplift').textContent   = '+' + (pp - normal);
}

/* ── INTERACTIVE MAP ── */
const mapData = {
  Kenya:    { flag:'🇰🇪', farms:'~50,000', yield:'3.8×', striga:'82%', income:'$285', site:'Mbita Point, Homa Bay' },
  Uganda:   { flag:'🇺🇬', farms:'~20,000', yield:'3.2×', striga:'76%', income:'$210', site:'Tororo District' },
  Tanzania: { flag:'🇹🇿', farms:'~15,000', yield:'3.0×', striga:'74%', income:'$195', site:'Mbeya Region' },
  Ethiopia: { flag:'🇪🇹', farms:'~8,000',  yield:'2.8×', striga:'68%', income:'$170', site:'Oromia Region' },
  Rwanda:   { flag:'🇷🇼', farms:'~5,000',  yield:'2.6×', striga:'65%', income:'$155', site:'Eastern Province' },
  DRC:      { flag:'🇨🇩', farms:'Growing', yield:'2.4×', striga:'60%', income:'$130', site:'North Kivu' }
};
function showMapTip(country) {
  const d = mapData[country];
  if (!d) return;
  document.getElementById('mapCountry').textContent = d.flag + ' ' + country;
  document.getElementById('mapStats').innerHTML =
    ['Farms reached','Avg yield increase','Striga reduction','Extra income/yr','Key research site']
    .map((label, i) => {
      const val = [d.farms, d.yield, d.striga, d.income, d.site][i];
      return `<div class="map-tip-stat"><span>${label}</span><span class="map-tip-val">${val}</span></div>`;
    }).join('');
}
function hoverMap(id) {
  const el = document.getElementById(id);
  if (el && !el.classList.contains('active')) el.style.fill = '#b5d97a';
}
function unhoverMap(id) {
  const el = document.getElementById(id);
  if (el && !el.classList.contains('active')) el.style.fill = '';
}
