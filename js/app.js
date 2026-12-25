let modalProjectId = null;
let modalSlideIdx = 0;
let activeCategory = "all";
function renderApp() {
  const container = document.getElementById("projects-container");
  const langBtn = document.getElementById("lang-toggle");

  langBtn.textContent = currentLang === "ru" ? "English" : "Русский";

  const profile = PROFILE_DATA[PAGE_FILTER][currentLang];
  document.getElementById("profile-role").textContent = profile.role;
  document.getElementById("profile-bio").textContent = profile.bio;

  const resumeBtn = document.getElementById("resume-btn");
  resumeBtn.textContent = profile.resumeLabel;
  resumeBtn.href = profile.resumeUrl;

  if (typeof PROJECTS_DATA === "undefined") {
    container.innerHTML = "<p>Ошибка: файл data/projects.js не найден или содержит ошибку.</p>";
    return;
  }

  const filtered = PROJECTS_DATA.filter(function(p) {
    return p.pages && p.pages.includes(PAGE_FILTER);
  });
// Собираем только те категории, которые есть среди проектов этой страницы
  const categoriesSet = new Set(["all"]);
  filtered.forEach(function(p) {
    if (p.category) categoriesSet.add(p.category);
  });

  // Если категория была выбрана, но при смене языка/данных пропала — сбрасываем на "all"
  if (!categoriesSet.has(activeCategory)) activeCategory = "all";

  // Рисуем кнопки фильтров в шапке (если категорий больше одной)
  const filterBar = document.getElementById("filter-bar");
  if (filterBar) {
    if (categoriesSet.size > 2) {
      filterBar.innerHTML = Array.from(categoriesSet).map(function(cat) {
        const label = (CATEGORY_NAMES[cat] && CATEGORY_NAMES[cat][currentLang]) ? CATEGORY_NAMES[cat][currentLang] : cat;
        const activeCls = cat === activeCategory ? " active" : "";
        return '<button class="filter-btn' + activeCls + '" data-action="filter" data-cat="' + cat + '">' + label + '</button>';
      }).join("");
    } else {
      filterBar.innerHTML = "";
    }
  }

  // Оставляем только карточки выбранной категории
  const visibleProjects = activeCategory === "all" ? filtered : filtered.filter(function(p) {
    return p.category === activeCategory;
  });

  if (!filtered.length) {
    container.innerHTML = "<p>" + UI_DICT[currentLang].emptyList + "</p>";
    return;
  }

  container.innerHTML = visibleProjects.map(function(project) {
    const title = project.title[currentLang] || project.title.en;
    const desc = project.description[currentLang] || project.description.en;
 const tags = project.tags ? project.tags : [];
    const tagsHtml = tags.length ? '<div class="project-tags">' + tags.map(function(t) {
      return '<span class="tag-badge">' + t + '</span>';
    }).join("") + '</div>' : "";
    const MAX_LEN = 220;
    const isLong = desc.length > MAX_LEN;
    const shortDesc = isLong ? desc.slice(0, MAX_LEN).trim() + "..." : desc;

    let descHtml = '<p class="project-desc">' + desc + '</p>';
    if (isLong) {
      descHtml =
        '<div class="desc-wrapper">' +
          '<p class="project-desc" id="desc-' + project.id + '" data-expanded="false">' + shortDesc + '</p>' +
          '<button class="btn-read-more" data-action="toggle-desc" data-id="' + project.id + '">' +
            UI_DICT[currentLang].readMore +
          '</button>' +
        '</div>';
    }

    const slidesHtml = project.media.map(function(item, idx) {
      const activeClass = idx === 0 ? "active" : "";
      const caption = item.caption ? (item.caption[currentLang] || item.caption.en) : "";
      let mediaTag = "";
      let expandBtn = "";

       if (item.type === "image") {
        mediaTag = '<img src="' + item.src + '" alt="' + title + '" loading="lazy">';
        expandBtn = '<button class="btn-expand" data-action="expand" data-id="' + project.id + '" data-index="' + idx + '">&#x26F6;</button>';
      } else if (item.type === "video") {
        mediaTag = '<video src="' + item.src + '" controls preload="metadata"></video>';
      } else if (item.type === "3d") {
        mediaTag = '<model-viewer src="' + item.src + '" bounds="tight" camera-controls auto-rotate autoplay shadow-intensity="1"></model-viewer>';
        expandBtn = '<button class="btn-expand" data-action="expand" data-id="' + project.id + '" data-index="' + idx + '">&#x26F6;</button>';
           } else if (item.type === "video360") {
        if (item.poster) {
          mediaTag = '<img src="' + item.poster + '" alt="' + title + '" loading="lazy">';
        } else {
          mediaTag = '<video src="' + item.src + '" muted preload="metadata"></video>';
        }
        expandBtn = '<button class="btn-expand btn-360" data-action="expand" data-id="' + project.id + '" data-index="' + idx + '">360&#176; &#x26F6;</button>';
       } else if (item.type === "image360") {
        mediaTag = '<img src="' + item.src + '" alt="' + title + '" loading="lazy">';
        expandBtn = '<button class="btn-expand btn-360" data-action="expand" data-id="' + project.id + '" data-index="' + idx + '">360&#176; &#x26F6;</button>';
      }


      const captionTag = caption ? '<span class="slide-caption">' + caption + '</span>' : "";
      return '<div class="slide ' + activeClass + '" data-index="' + idx + '">' + mediaTag + expandBtn + captionTag + '</div>';
    }).join("");

    let navHtml = "";
    if (project.media.length > 1) {
      navHtml =
        '<button class="slider-btn prev" data-action="slide" data-id="' + project.id + '" data-step="-1">&#10094;</button>' +
        '<button class="slider-btn next" data-action="slide" data-id="' + project.id + '" data-step="1">&#10095;</button>' +
        '<div class="slider-counter" id="counter-' + project.id + '">1 / ' + project.media.length + '</div>';
    }

    const links = project.links ? project.links : [];
    const linksHtml = links.map(function(link) {
      const label = link.label[currentLang] || link.label.en;
      const target = link.newTab ? ' target="_blank" rel="noopener"' : "";
      const downloadAttr = link.type === "download" ? " download" : "";
      return '<a href="' + link.url + '" class="action-btn btn-' + link.type + '"' + target + downloadAttr + '>' + label + '</a>';
    }).join("");

    return (
      '<article class="project-card" id="card-' + project.id + '">' +
        '<div class="card-media">' +
          '<div class="slider-track">' + slidesHtml + '</div>' +
          navHtml +
        '</div>' +
        '<div class="card-info">' +
          '<h2>' + title + '</h2>' +
          tagsHtml +
          descHtml +
          '<div class="card-actions">' + linksHtml + '</div>' +
        '</div>' +
      '</article>'
    );
  }).join("");

}

function moveSlide(projectId, step) {
  const card = document.getElementById("card-" + projectId);
  const slides = card.querySelectorAll(".slide");
  let currentIdx = Array.from(slides).findIndex(function(s) {
    return s.classList.contains("active");
  });

  const currentVideo = slides[currentIdx].querySelector("video");
  if (currentVideo) currentVideo.pause();

  slides[currentIdx].classList.remove("active");
  const nextIdx = (currentIdx + step + slides.length) % slides.length;
  slides[nextIdx].classList.add("active");

  const counter = document.getElementById("counter-" + projectId);
  if (counter) counter.textContent = (nextIdx + 1) + " / " + slides.length;
}

function toggleDesc(projectId, btn) {
  const project = PROJECTS_DATA.find(function(p) {
    return p.id === projectId;
  });
  if (!project) return;

  const fullDesc = project.description[currentLang] || project.description.en;
  const shortDesc = fullDesc.slice(0, 220).trim() + "...";
  const descEl = document.getElementById("desc-" + projectId);
  const isExpanded = descEl.getAttribute("data-expanded") === "true";

  if (isExpanded) {
    descEl.textContent = shortDesc;
    descEl.setAttribute("data-expanded", "false");
    btn.textContent = UI_DICT[currentLang].readMore;
  } else {
    descEl.textContent = fullDesc;
    descEl.setAttribute("data-expanded", "true");
    btn.textContent = UI_DICT[currentLang].showLess;
  }
}
function openMediaModal(projectId, index) {
  modalProjectId = projectId;
  modalSlideIdx = Number(index) || 0;
  renderModalSlide();
  document.getElementById("media-modal").classList.add("open");
}

function renderModalSlide() {
  const project = PROJECTS_DATA.find(function(p) {
    return p.id === modalProjectId;
  });
  if (!project || !project.media.length) return;

  const total = project.media.length;
  modalSlideIdx = (modalSlideIdx + total) % total;
  const item = project.media[modalSlideIdx];

  const content = document.getElementById("modal-content");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");
  const counter = document.getElementById("modal-counter");

  const showNav = total > 1 ? "flex" : "none";
  prevBtn.style.display = showNav;
  nextBtn.style.display = showNav;
  counter.textContent = total > 1 ? (modalSlideIdx + 1) + " / " + total : "";

  if (item.type === "image") {
    content.innerHTML = '<img src="' + item.src + '" alt="Fullscreen">';
  } else if (item.type === "video") {
    content.innerHTML = '<video src="' + item.src + '" controls autoplay></video>';
  } else if (item.type === "3d") {
    content.innerHTML = '<model-viewer src="' + item.src + '" bounds="tight" camera-controls auto-rotate autoplay shadow-intensity="1"></model-viewer>';
  } else if (item.type === "video360") {
    content.innerHTML =
      '<a-scene embedded vr-mode-ui="enabled: false" style="width: 100%; height: 100%; border-radius: 12px; overflow: hidden;">' +
        '<a-assets>' +
          '<video id="active-360-vid" src="' + item.src + '" autoplay loop playsinline crossorigin="anonymous"></video>' +
        '</a-assets>' +
        '<a-videosphere src="#active-360-vid" rotation="0 -90 0"></a-videosphere>' +
      '</a-scene>';
  } else if (item.type === "image360") {
    content.innerHTML =
      '<a-scene embedded vr-mode-ui="enabled: false" style="width: 100%; height: 100%; border-radius: 12px; overflow: hidden;">' +
        '<a-sky src="' + item.src + '" rotation="0 -90 0"></a-sky>' +
      '</a-scene>';
  }
}

function closeMediaModal() {
  const activeVid = document.getElementById("active-360-vid");
  if (activeVid) {
    activeVid.pause();
    activeVid.src = "";
  }
  const modal = document.getElementById("media-modal");
  modal.classList.remove("open");
  document.getElementById("modal-content").innerHTML = "";
  modalProjectId = null;
}

// Единый обработчик всех кликов на странице (слайдеры, фильтры, полный экран)
document.addEventListener("click", function(e) {
  if (e.target.id === "media-modal") {
    closeMediaModal();
    return;
  }

  const btn = e.target.closest("[data-action]");
  if (!btn) return;

  const action = btn.getAttribute("data-action");
  const projectId = btn.getAttribute("data-id");

  if (action === "slide") {
    moveSlide(projectId, Number(btn.getAttribute("data-step")));
  } else if (action === "toggle-desc") {
    toggleDesc(projectId, btn);
  } else if (action === "filter") {
    activeCategory = btn.getAttribute("data-cat");
    renderApp();
  } else if (action === "expand") {
    openMediaModal(projectId, btn.getAttribute("data-index"));
  } else if (action === "modal-slide") {
    modalSlideIdx += Number(btn.getAttribute("data-step"));
    renderModalSlide();
  } else if (action === "close-modal") {
    closeMediaModal();
  }
});

// Управление стрелками клавиатуры и Esc в полноэкранном режиме
document.addEventListener("keydown", function(e) {
  if (!modalProjectId) return;
  if (e.key === "Escape") closeMediaModal();
  if (e.key === "ArrowLeft") { modalSlideIdx -= 1; renderModalSlide(); }
  if (e.key === "ArrowRight") { modalSlideIdx += 1; renderModalSlide(); }
});

// Автоматический выбор анимаций для 3D-моделей
document.addEventListener("load", function(e) {
  const viewer = e.target;
  if (!viewer || viewer.tagName !== "MODEL-VIEWER") return;

  const anims = viewer.availableAnimations || [];
  if (anims.length <= 1) return;

  const parent = viewer.parentElement;
  const oldSelect = parent.querySelector(".anim-select");
  if (oldSelect) oldSelect.remove();

  const select = document.createElement("select");
  select.className = "anim-select";
  select.title = "Выбор анимации / Select animation";

  anims.forEach(function(name) {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    select.appendChild(opt);
  });

  viewer.animationName = anims[0];
  viewer.play();

  select.addEventListener("change", function() {
    viewer.animationName = select.value;
    viewer.play();
  });

  parent.appendChild(select);
}, true);

// Запуск переключения языка и первая отрисовка
document.getElementById("lang-toggle").addEventListener("click", toggleLanguage);
renderApp();
