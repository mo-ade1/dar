
const properties = [
  { id:1, type:'فيلا', name:'فيلا النخيل', loc:'القاهرة الجديدة', price:'٨٫٥ مليون', priceNum:8500000, purpose:'للبيع', rooms:5, baths:4, area:450, icon:'🏡', bg:'bg-villa', desc:'فيلا فاخرة مستقلة في قلب القاهرة الجديدة، تتميز بحديقة خاصة وحمام سباحة وموقع متميز بالقرب من المدارس الدولية والمراكز التجارية.' },
  { id:2, type:'شقة', name:'شقة النيل بلازا', loc:'الزمالك', price:'٣٫٢ مليون', priceNum:3200000, purpose:'للبيع', rooms:3, baths:2, area:180, icon:'🏙️', bg:'bg-apt', desc:'شقة راقية مطلة على نهر النيل في قلب الزمالك، تشطيبات سوبر لوكس وإطلالة بانورامية لا مثيل لها.' },
  { id:3, type:'مكتب', name:'مكتب بزنس بارك', loc:'6 أكتوبر', price:'١٥ألف/شهر', priceNum:15000, purpose:'للإيجار', rooms:0, baths:2, area:120, icon:'🏢', bg:'bg-office', desc:'مكتب تنفيذي احترافي في مجمع أعمال متكامل، مزود بجميع الخدمات من استقبال وأمن وصيانة وكافتيريا.' },
  { id:4, type:'شالية', name:'شالية ساحل الحلم', loc:'الساحل الشمالي', price:'٢٫٨ مليون', priceNum:2800000, purpose:'للبيع', rooms:3, baths:2, area:200, icon:'🌊', bg:'bg-chalet', desc:'شالية متميز على الواجهة البحرية مباشرة في الساحل الشمالي، مع ترس خاص وإطلالة رائعة على البحر المتوسط.' },
  { id:5, type:'محل', name:'محل التجمع التجاري', loc:'القاهرة الجديدة', price:'٢٥ألف/شهر', priceNum:25000, purpose:'للإيجار', rooms:0, baths:1, area:80, icon:'🏪', bg:'bg-shop', desc:'محل تجاري في موقع حيوي وسط التجمع الخامس، واجهة زجاجية بالكامل وموقف سيارات واسع.' },
  { id:6, type:'فيلا', name:'فيلا المعادي الهادئة', loc:'المعادي', price:'٦٫٥ مليون', priceNum:6500000, purpose:'للبيع', rooms:4, baths:3, area:380, icon:'🌳', bg:'bg-villa', desc:'فيلا دوبليكس في أهدأ أحياء المعادي، محاطة بالحدائق والأشجار، مثالية للعائلات التي تبحث عن الهدوء والخصوصية.' },
  { id:7, type:'شقة', name:'شقة سيتي ستارز', loc:'مدينة نصر', price:'١٨ألف/شهر', priceNum:18000, purpose:'للإيجار', rooms:2, baths:1, area:110, icon:'⭐', bg:'bg-apt', desc:'شقة أنيقة بالقرب من مول سيتي ستارز، تشطيب حديث وتكييف مركزي وأمن ٢٤ ساعة.' },
  { id:8, type:'أرض', name:'أرض الشروق الاستثمارية', loc:'الشروق', price:'٤ مليون', priceNum:4000000, purpose:'للبيع', rooms:0, baths:0, area:600, icon:'🌅', bg:'bg-land', desc:'أرض سكنية مميزة في الشروق بتصريح بناء ٤ طوابق، استثمار مثالي في منطقة تتنامى بسرعة ومستقبل واعد.' },
  { id:9, type:'شالية', name:'شالية مراسي', loc:'الساحل الشمالي', price:'٧٠ألف/صيف', priceNum:70000, purpose:'للإيجار', rooms:4, baths:3, area:250, icon:'⛵', bg:'bg-chalet', desc:'شالية فاخر في قرية مراسي يطل على مرسى اليخوت، مع حمام سباحة خاص ونادٍ شاطئي حصري.' },
];

let currentFilter = 'الكل';

function renderProperties(data) {
  const grid = document.getElementById('propsGrid');
  grid.innerHTML = '';
  data.forEach(p => {
    const specsHTML = p.type !== 'أرض' && p.type !== 'محل' && p.type !== 'مكتب'
      ? `<div class="spec"><span>${p.rooms}</span> غرف</div>
         <div class="spec"><span>${p.baths}</span> حمامات</div>
         <div class="spec"><span>${p.area}</span> م²</div>`
      : `<div class="spec"><span>${p.area}</span> م² مساحة</div>`;
    const badge = p.purpose === 'للإيجار'
      ? `<div class="prop-badge rent">للإيجار</div>`
      : `<div class="prop-badge">للبيع</div>`;
    grid.innerHTML += `
      <div class="prop-card reveal" onclick="openModal(${p.id})">
        <div class="prop-img">
          <div class="prop-img-inner ${p.bg}">${p.icon}</div>
          ${badge}
          <div class="prop-fav" onclick="toggleFav(event, this)">♡</div>
        </div>
        <div class="prop-body">
          <div class="prop-type">${p.type}</div>
          <div class="prop-name">${p.name}</div>
          <div class="prop-loc">📍 ${p.loc}</div>
          <div class="prop-specs">${specsHTML}</div>
          <div class="prop-footer">
            <div class="prop-price">
              ${p.price}
              <small>جنيه مصري</small>
            </div>
            <button class="prop-btn" onclick="event.stopPropagation(); openModal(${p.id})">التفاصيل</button>
          </div>
        </div>
      </div>`;
  });
  observeReveal();
}

function filterProps(type, btn) {
  currentFilter = type;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const filtered = type === 'الكل' ? properties : properties.filter(p => p.type.includes(type.slice(0,-1)) || p.type === type);
  renderProperties(filtered);
}

function doSearch() {
  const type = document.getElementById('searchType').value;
  const area = document.getElementById('searchArea').value;
  const purpose = document.getElementById('searchPurpose').value;
  let filtered = properties;
  if (type) filtered = filtered.filter(p => p.type === type);
  if (area) filtered = filtered.filter(p => p.loc.includes(area));
  if (purpose) filtered = filtered.filter(p => p.purpose === purpose);
  renderProperties(filtered);
  document.getElementById('properties').scrollIntoView({behavior:'smooth'});
  showToast(`تم العثور على ${filtered.length} عقار`);
}

function openModal(id) {
  const p = properties.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modalImg').innerHTML = `<span style="font-size:7rem;">${p.icon}</span>`;
  document.getElementById('modalImg').className = `modal-img ${p.bg}`;
  document.getElementById('modalType').textContent = p.type + ' — ' + p.purpose;
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalLoc').textContent = '📍 ' + p.loc;
  document.getElementById('modalPrice').textContent = p.price + ' جنيه';
  const specs = p.rooms > 0
    ? `<div class="modal-spec"><div class="ms-val">${p.rooms}</div><div class="ms-key">غرف نوم</div></div>
       <div class="modal-spec"><div class="ms-val">${p.baths}</div><div class="ms-key">حمامات</div></div>
       <div class="modal-spec"><div class="ms-val">${p.area}م²</div><div class="ms-key">المساحة</div></div>`
    : `<div class="modal-spec"><div class="ms-val">${p.area}م²</div><div class="ms-key">المساحة الإجمالية</div></div>
       <div class="modal-spec"><div class="ms-val">${p.purpose}</div><div class="ms-key">الغرض</div></div>
       <div class="modal-spec"><div class="ms-val">${p.type}</div><div class="ms-key">النوع</div></div>`;
  document.getElementById('modalSpecs').innerHTML = specs;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModalBtn();
}
function closeModalBtn() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function toggleFav(e, el) {
  e.stopPropagation();
  el.classList.toggle('active');
  el.textContent = el.classList.contains('active') ? '♥' : '♡';
  if (el.classList.contains('active')) showToast('تم إضافة العقار للمفضلة ❤️');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

function submitForm(e) {
  e.preventDefault();
  showToast('تم إرسال طلبك بنجاح! سنتواصل معك خلال ٢٤ ساعة');
  e.target.reset();
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

function observeReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

renderProperties(properties);
observeReveal();