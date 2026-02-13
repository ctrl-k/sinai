/* ===== Sharm El Sheikh Marine Life – App Logic ===== */

let activeCategory = 'all';
let searchQuery = '';

/* ---------- 1. Category helper ---------- */
function getCatMeta(id) {
  return categories.find(function (c) { return c.id === id; }) || categories[0];
}

/* ---------- 2. Filter buttons ---------- */
function renderFilters() {
  var container = document.getElementById('filters');
  if (!container) return;

  var counts = { all: creatures.length };
  categories.forEach(function (cat) { counts[cat.id] = 0; });
  creatures.forEach(function (c) {
    if (counts[c.category] !== undefined) counts[c.category]++;
  });

  var html = '<button class="filter-btn active" data-cat="all">All <span class="count">' + creatures.length + '</span></button>';
  categories.forEach(function (cat) {
    html += '<button class="filter-btn" data-cat="' + cat.id + '">' +
      cat.label + ' <span class="count">' + (counts[cat.id] || 0) + '</span></button>';
  });
  container.innerHTML = html;

  container.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCategory = btn.getAttribute('data-cat');
      container.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      renderGrid();
    });
  });
}

/* ---------- 3. Filtering logic ---------- */
function getFiltered() {
  return creatures.filter(function (c) {
    var catMatch = activeCategory === 'all' || c.category === activeCategory;
    var q = searchQuery.toLowerCase().trim();
    var searchMatch = !q ||
      c.name.toLowerCase().indexOf(q) !== -1 ||
      c.scientific.toLowerCase().indexOf(q) !== -1 ||
      c.category.toLowerCase().indexOf(q) !== -1 ||
      c.description.toLowerCase().indexOf(q) !== -1;
    return catMatch && searchMatch;
  });
}

/* ---------- 4. Species grid ---------- */
function renderGrid() {
  var grid = document.getElementById('grid');
  var countEl = document.getElementById('resultCount');
  if (!grid) return;

  var filtered = getFiltered();
  if (countEl) countEl.textContent = filtered.length;

  var html = '';
  filtered.forEach(function (c) {
    var meta = getCatMeta(c.category);
    var idx = creatures.indexOf(c);
    var hasImg = c.image ? ' has-img' : '';
    var imgTag = c.image
      ? '<img class="card-img" src="' + c.image + '" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.remove(\'has-img\')" alt="' + c.name + '">'
      : '';

    html += '<div class="card" onclick="openModal(' + idx + ')">' +
      '<div class="card-visual' + hasImg + '" style="background:' + (meta.gradient || meta.color || '#0c4a6e') + '">' +
        imgTag +
        '<div class="card-emoji">' + c.emoji + '</div>' +
      '</div>' +
      '<div class="card-body">' +
        '<span class="card-cat cat-' + c.category + '">' + meta.label + '</span>' +
        '<h3>' + c.name + '</h3>' +
        '<p class="sci">' + c.scientific + '</p>' +
        '<p class="desc">' + c.description + '</p>' +
        '<div class="card-footer">' +
          '<span>' + c.size + '</span>' +
          '<span>' + c.depth + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  });

  grid.innerHTML = html;
}

/* ---------- 5. Creature detail modal ---------- */
function openModal(idx) {
  var c = creatures[idx];
  if (!c) return;

  var overlay = document.getElementById('modalOverlay');
  var modal = document.getElementById('modal');
  if (!overlay || !modal) return;

  var meta = getCatMeta(c.category);
  var hasImg = c.image ? ' has-img' : '';
  var imgTag = c.image
    ? '<img class="modal-img" src="' + c.image + '" onerror="this.style.display=\'none\';this.parentElement.classList.remove(\'has-img\')" alt="' + c.name + '">'
    : '';

  var factsHtml = '';
  if (c.facts && c.facts.length) {
    factsHtml = '<h4>Interesting Facts</h4><ul class="facts-list">';
    c.facts.forEach(function (f) { factsHtml += '<li>' + f + '</li>'; });
    factsHtml += '</ul>';
  }

  var sitesHtml = '';
  if (c.diveSites && c.diveSites.length) {
    sitesHtml = '<h4>Best Dive Sites</h4><div class="dive-sites-tags">';
    c.diveSites.forEach(function (s) { sitesHtml += '<span class="dive-tag">' + s + '</span>'; });
    sitesHtml += '</div>';
  }

  modal.innerHTML =
    '<div class="modal-hero' + hasImg + '" style="background:' + (meta.gradient || meta.color || '#0c4a6e') + '">' +
      imgTag +
      '<button class="modal-close" onclick="closeModal()">&times;</button>' +
      '<div class="modal-emoji">' + c.emoji + '</div>' +
    '</div>' +
    '<div class="modal-content">' +
      '<span class="card-cat cat-' + c.category + '">' + meta.label + '</span>' +
      '<h2>' + c.name + '</h2>' +
      '<p class="sci">' + c.scientific + '</p>' +
      '<p class="description">' + c.description + '</p>' +
      '<div class="modal-stats">' +
        '<div class="stat-box"><span class="stat-label">Size</span><span class="stat-value">' + c.size + '</span></div>' +
        '<div class="stat-box"><span class="stat-label">Depth</span><span class="stat-value">' + c.depth + '</span></div>' +
        '<div class="stat-box"><span class="stat-label">Conservation</span><span class="stat-value">' + c.conservation + '</span></div>' +
      '</div>' +
      factsHtml +
      sitesHtml +
    '</div>';

  overlay.classList.add('open');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ---------- 6. Close modal ---------- */
function closeModal() {
  var overlay = document.getElementById('modalOverlay');
  var modal = document.getElementById('modal');
  if (overlay) overlay.classList.remove('open');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- 7. Dive map SVG markers ---------- */
function renderMap() {
  var svg = document.getElementById('diveMap');
  if (!svg) return;

  diveSites.forEach(function (site, i) {
    var ns = 'http://www.w3.org/2000/svg';

    /* Outer group handles positioning only */
    var wrapper = document.createElementNS(ns, 'g');
    wrapper.setAttribute('transform', 'translate(' + site.mapX + ',' + site.mapY + ')');

    /* Inner group gets the hover scale */
    var g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'map-marker');
    g.style.cursor = 'pointer';

    var glow = document.createElementNS(ns, 'circle');
    glow.setAttribute('class', 'glow');
    glow.setAttribute('cx', '0');
    glow.setAttribute('cy', '0');
    glow.setAttribute('r', '14');
    glow.setAttribute('fill', 'rgba(56,189,248,0.25)');

    var dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('class', 'dot');
    dot.setAttribute('cx', '0');
    dot.setAttribute('cy', '0');
    dot.setAttribute('r', '6');
    dot.setAttribute('fill', '#38bdf8');
    dot.setAttribute('filter', 'url(#glow)');

    var label = document.createElementNS(ns, 'text');
    label.setAttribute('class', 'map-label');
    label.setAttribute('x', '0');
    label.setAttribute('y', '22');
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', '#e0f2fe');
    label.setAttribute('font-size', '10');
    label.textContent = site.name;

    g.appendChild(glow);
    g.appendChild(dot);
    g.appendChild(label);
    g.addEventListener('click', function () { openSite(i); });

    wrapper.appendChild(g);
    svg.appendChild(wrapper);
  });
}

/* ---------- 8. Open dive site panel ---------- */
function openSite(idx) {
  var site = diveSites[idx];
  if (!site) return;

  var overlay = document.getElementById('siteOverlay');
  var panel = document.getElementById('sitePanel');
  if (!overlay || !panel) return;

  var heroStyle = site.image
    ? 'background-image:url(' + site.image + ');background-size:cover;background-position:center;'
    : 'background:linear-gradient(135deg, #0c4a6e, #0284c7, #38bdf8);';

  var highlightsHtml = '';
  if (site.highlights && site.highlights.length) {
    highlightsHtml = '<h4>Highlights</h4><ul class="sp-highlights">';
    site.highlights.forEach(function (h) { highlightsHtml += '<li>' + h + '</li>'; });
    highlightsHtml += '</ul>';
  }

  var creaturesHtml = '';
  if (site.creatures && site.creatures.length) {
    creaturesHtml = '<h4 class="sp-creatures-title">Notable Species</h4><div class="sp-creatures">';
    site.creatures.forEach(function (name) {
      var creature = creatures.find(function (c) { return c.name === name; });
      var cIdx = creature ? creatures.indexOf(creature) : -1;

      if (creature) {
        var thumb = '';
        if (creature.image) {
          thumb = '<img src="' + creature.image + '" alt="' + creature.name + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'">' +
            '<span class="sp-creature-emoji" style="display:none">' + creature.emoji + '</span>';
        } else {
          thumb = '<span class="sp-creature-emoji">' + creature.emoji + '</span>';
        }
        creaturesHtml += '<div class="sp-creature" onclick="closeSite();openModal(' + cIdx + ')">' +
          '<div class="sp-creature-thumb">' + thumb + '</div>' +
          '<span class="sp-cname">' + creature.name + '</span>' +
        '</div>';
      } else {
        creaturesHtml += '<div class="sp-creature">' +
          '<div class="sp-creature-thumb"><span class="sp-creature-emoji">\uD83D\uDC1F</span></div>' +
          '<span class="sp-cname">' + name + '</span>' +
        '</div>';
      }
    });
    creaturesHtml += '</div>';
  }

  panel.innerHTML =
    '<div class="sp-hero" style="' + heroStyle + '">' +
      (site.image ? '' : '<div class="sp-icon">' + (site.icon || '\uD83C\uDF0A') + '</div>') +
      '<button class="sp-close" onclick="closeSite()">&times;</button>' +
    '</div>' +
    '<div class="sp-body">' +
      '<h2>' + site.name + '</h2>' +
      '<span class="sp-type">' + (site.type || '') + '</span>' +
      '<p>' + (site.desc || '') + '</p>' +
      '<div class="sp-info">' +
        '<span class="sp-tag">' + (site.depth || '') + '</span>' +
        '<span class="sp-tag">' + (site.level || '') + '</span>' +
        '<span class="sp-tag">' + (site.type || '') + '</span>' +
      '</div>' +
      highlightsHtml +
      creaturesHtml +
    '</div>';

  overlay.classList.add('open');
  panel.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ---------- 9. Close site panel ---------- */
function closeSite() {
  var overlay = document.getElementById('siteOverlay');
  var panel = document.getElementById('sitePanel');
  if (overlay) overlay.classList.remove('open');
  if (panel) panel.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- 10. Dive site cards ---------- */
function renderDiveSites() {
  var grid = document.getElementById('diveGrid');
  if (!grid) return;

  var html = '';
  diveSites.forEach(function (site, i) {
    var heroStyle = site.image
      ? 'background-image:url(' + site.image + ');background-size:cover;background-position:center;'
      : 'background:linear-gradient(135deg, #0c4a6e, #0284c7, #38bdf8);';

    html += '<div class="dive-card" onclick="openSite(' + i + ')">' +
      '<div class="dive-card-hero" style="' + heroStyle + '">' +
        (site.image ? '' : '<span class="dive-card-icon">' + (site.icon || '\uD83C\uDF0A') + '</span>') +
      '</div>' +
      '<div class="dive-card-body">' +
        '<h3>' + site.name + '</h3>' +
        '<span class="dive-type">' + (site.type || '') + '</span>' +
        '<p>' + (site.desc || '') + '</p>' +
        '<div class="dive-info">' +
          '<span>' + (site.depth || '') + '</span>' +
          '<span>' + (site.level || '') + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  });

  grid.innerHTML = html;
}

/* ---------- 11. Animated bubbles ---------- */
function createBubbles() {
  var container = document.getElementById('bubbles');
  if (!container) return;

  for (var i = 0; i < 20; i++) {
    var bubble = document.createElement('div');
    bubble.className = 'bubble';
    var size = Math.random() * 20 + 6;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.animationDuration = (Math.random() * 8 + 6) + 's';
    bubble.style.animationDelay = (Math.random() * 10) + 's';
    bubble.style.opacity = Math.random() * 0.4 + 0.1;
    container.appendChild(bubble);
  }
}

/* ---------- 12. Search handler ---------- */
(function () {
  var searchInput = document.getElementById('search');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      renderGrid();
    });
  }
})();

/* ---------- 13. Modal overlay + Escape handlers ---------- */
(function () {
  var modalOverlay = document.getElementById('modalOverlay');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) closeModal();
    });
  }

  /* 14. Site overlay click handler */
  var siteOverlay = document.getElementById('siteOverlay');
  if (siteOverlay) {
    siteOverlay.addEventListener('click', function () {
      closeSite();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeSite();
    }
  });
})();

/* ---------- Init ---------- */
createBubbles();
renderFilters();
renderGrid();
renderMap();
renderDiveSites();

(function () {
  var speciesEl = document.getElementById('speciesCount');
  if (speciesEl) speciesEl.textContent = creatures.length;
})();
