(() => {
  const artworks = Array.isArray(window.ARTWORKS) ? window.ARTWORKS : [];
  const config = window.GALLERY_CONFIG || {};
  const categories = window.CATEGORIES || {
    all: 'Tất cả',
    'son-dau': 'Sơn dầu',
    'mau-nuoc': 'Màu nước',
    'ky-hoa': 'Ký họa'
  };

  let activeCategory = 'all';
  let filteredArtworks = artworks.slice();
  let activeIndex = 0;
  let lastTriggerEl = null;
  let touchStartX = 0;

  const headerEl = document.getElementById('site-header');
  const gridEl = document.getElementById('gallery-grid');
  const emptyEl = document.getElementById('gallery-empty');
  const galleryCountEl = document.getElementById('gallery-count');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

  // Lightbox elements
  const lightboxEl = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxMedium = document.getElementById('lightbox-medium');
  const lightboxDimensions = document.getElementById('lightbox-dimensions');
  const lightboxYear = document.getElementById('lightbox-year');
  const lightboxStatus = document.getElementById('lightbox-status');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxCloseBtn = document.getElementById('lightbox-close');
  const lightboxPrevBtn = document.getElementById('lightbox-prev');
  const lightboxNextBtn = document.getElementById('lightbox-next');
  const lightboxInquireBtn = document.getElementById('lightbox-inquire');
  const lightboxRoomBtn = document.getElementById('lightbox-room-btn');
  const openRoomNavBtn = document.getElementById('open-room-nav-btn');
  const openRoomHeroBtn = document.getElementById('open-room-hero-btn');

  // Contact elements
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyFeedbackEl = document.getElementById('copy-feedback');
  const contactForm = document.getElementById('contact-form');
  const honeyInput = document.getElementById('contact-honey');
  const nameInput = document.getElementById('name-input');
  const emailInput = document.getElementById('email-input');
  const subjectSelect = document.getElementById('subject-select');
  const artworkInput = document.getElementById('artwork-input');
  const messageInput = document.getElementById('message-input');
  const formConsentWrap = document.getElementById('form-consent-wrap');
  const privacyConsentCheckbox = document.getElementById('privacy-consent-checkbox');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');
  const formStatusEl = document.getElementById('form-status');
  const formStatusTextEl = document.getElementById('form-status-text');
  const copyInquiryBtn = document.getElementById('copy-inquiry-btn');
  const directEmailCta = document.getElementById('direct-email-cta');
  const footerYearEl = document.getElementById('footer-year');

  // Privacy consent elements
  const PRIVACY_STORAGE_KEY = 'tichchu_privacy_consent_v1';
  const privacyBanner = document.getElementById('privacy-banner');
  const privacyBannerAccept = document.getElementById('privacy-banner-accept');
  const privacyModal = document.getElementById('privacy-modal');
  const privacyModalClose = document.getElementById('privacy-modal-close');
  const privacyModalAccept = document.getElementById('privacy-modal-accept');
  let lastPrivacyTriggerEl = null;

  function applyConfig() {
    if (config.galleryName) {
      document.title = `${config.galleryName} — Xưởng Vẽ & Phòng Tranh Độc Lập`;
    }

    document.querySelectorAll('[data-config]').forEach((el) => {
      const key = el.getAttribute('data-config');
      if (config[key]) {
        el.textContent = config[key];
      }
    });

    document.querySelectorAll('[data-config-href]').forEach((el) => {
      const key = el.getAttribute('data-config-href');
      if (config[key]) {
        el.setAttribute('href', config[key]);
      }
    });

    document.querySelectorAll('[data-config-mailto]').forEach((el) => {
      const key = el.getAttribute('data-config-mailto');
      if (config[key]) {
        el.setAttribute('href', `mailto:${config[key]}`);
      }
    });

    if (directEmailCta && config.email) {
      const mailSubject = encodeURIComponent('Liên hệ đặt vẽ / mua tranh');
      directEmailCta.setAttribute('href', `mailto:${config.email}?subject=${mailSubject}`);
    }

    if (footerYearEl) {
      footerYearEl.textContent = String(new Date().getFullYear());
    }
  }

  function updateCategoryCounts() {
    const counts = { all: artworks.length };
    Object.keys(categories).forEach((cat) => {
      if (cat !== 'all') {
        counts[cat] = artworks.filter((item) => item.category === cat).length;
      }
    });

    document.querySelectorAll('[data-count-for]').forEach((badge) => {
      const key = badge.getAttribute('data-count-for');
      badge.textContent = String(counts[key] ?? 0);
    });
  }

  function observeCards(cards) {
    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    cards.forEach((card) => observer.observe(card));
  }

  function renderGallery() {
    if (!gridEl) return;

    filteredArtworks =
      activeCategory === 'all'
        ? artworks.slice()
        : artworks.filter((item) => item.category === activeCategory);

    if (galleryCountEl) {
      galleryCountEl.textContent = `${filteredArtworks.length} tác phẩm`;
    }

    gridEl.innerHTML = '';

    if (filteredArtworks.length === 0) {
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    const fragment = document.createDocumentFragment();
    const createdCards = [];

    filteredArtworks.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'artwork-card';
      card.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'artwork-trigger';
      trigger.setAttribute('aria-label', `Xem tác phẩm ${item.title}`);
      trigger.addEventListener('click', () => openLightbox(index, trigger));

      const frame = document.createElement('div');
      frame.className = 'artwork-frame';

      const imgWrap = document.createElement('div');
      imgWrap.className = 'artwork-image-wrap';

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = `${item.title} — ${item.medium}`;
      img.loading = index < 3 ? 'eager' : 'lazy';
      img.decoding = 'async';

      imgWrap.appendChild(img);
      frame.appendChild(imgWrap);

      const meta = document.createElement('div');
      meta.className = 'artwork-meta';

      const title = document.createElement('h3');
      title.className = 'artwork-title';
      title.textContent = item.title;

      const year = document.createElement('span');
      year.className = 'artwork-year';
      year.textContent = String(item.year || '');

      meta.appendChild(title);
      meta.appendChild(year);

      const sub = document.createElement('p');
      sub.className = 'artwork-sub';
      sub.textContent = `${item.medium} · ${item.dimensions}`;

      const badgeRow = document.createElement('div');
      badgeRow.className = 'artwork-badge-row';

      const badge = document.createElement('span');
      badge.className = 'artwork-badge';
      badge.textContent = categories[item.category] || item.category;

      const statusText = document.createElement('span');
      statusText.className = 'artwork-status-text';
      statusText.textContent = item.status || 'Còn tranh';

      badgeRow.appendChild(badge);
      badgeRow.appendChild(statusText);

      trigger.appendChild(frame);
      trigger.appendChild(meta);
      trigger.appendChild(sub);
      trigger.appendChild(badgeRow);
      card.appendChild(trigger);

      fragment.appendChild(card);
      createdCards.push(card);
    });

    gridEl.appendChild(fragment);
    observeCards(createdCards);
  }

  function setCategory(category) {
    activeCategory = category;
    filterBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-category') === category;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
    renderGallery();
  }

  function preloadAdjacent(index) {
    if (filteredArtworks.length <= 1) return;
    const prevIdx = (index - 1 + filteredArtworks.length) % filteredArtworks.length;
    const nextIdx = (index + 1) % filteredArtworks.length;
    [prevIdx, nextIdx].forEach((idx) => {
      const preload = new Image();
      preload.src = filteredArtworks[idx].src;
    });
  }

  function renderLightboxItem(index) {
    const item = filteredArtworks[index];
    if (!item || !lightboxEl) return;

    activeIndex = index;
    lightboxImg.src = item.src;
    lightboxImg.alt = `${item.title} — ${item.medium}`;
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = categories[item.category] || item.category;
    lightboxCounter.textContent = `${index + 1} / ${filteredArtworks.length}`;
    lightboxMedium.textContent = item.medium || 'Đang cập nhật';
    lightboxDimensions.textContent = item.dimensions || 'Đang cập nhật';
    lightboxYear.textContent = String(item.year || '');
    lightboxStatus.textContent = item.status || 'Còn tranh';
    lightboxDesc.textContent = item.description || '';

    const hasMultiple = filteredArtworks.length > 1;
    lightboxPrevBtn.hidden = !hasMultiple;
    lightboxNextBtn.hidden = !hasMultiple;

    preloadAdjacent(index);
  }

  function openLightbox(index, triggerEl) {
    if (!lightboxEl || filteredArtworks.length === 0) return;
    lastTriggerEl = triggerEl || document.activeElement;
    renderLightboxItem(index);
    lightboxEl.classList.add('is-open');
    lightboxEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxEl || !lightboxEl.classList.contains('is-open')) return;
    lightboxEl.classList.remove('is-open');
    lightboxEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function stepLightbox(delta) {
    if (filteredArtworks.length <= 1) return;
    const nextIndex = (activeIndex + delta + filteredArtworks.length) % filteredArtworks.length;
    renderLightboxItem(nextIndex);
  }

  function handleInquireCurrentArtwork() {
    const current = filteredArtworks[activeIndex];
    closeLightbox();

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (subjectSelect) {
      subjectSelect.value = 'Mua tranh có sẵn';
    }

    if (artworkInput && current) {
      artworkInput.value = `${current.title} (${current.year})`;
      artworkInput.classList.add('is-highlighted');
      setTimeout(() => artworkInput.classList.remove('is-highlighted'), 1800);
    }

    if (messageInput) {
      setTimeout(() => messageInput.focus({ preventScroll: true }), 450);
    }
  }

  function readPrivacyConsent() {
    try {
      return localStorage.getItem(PRIVACY_STORAGE_KEY) === 'accepted';
    } catch {
      return false;
    }
  }

  function savePrivacyConsent() {
    try {
      localStorage.setItem(PRIVACY_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }

  function initPrivacyBanner() {
    if (!privacyBanner) return;
    privacyBanner.hidden = readPrivacyConsent();
  }

  function openPrivacyModal(triggerEl) {
    if (!privacyModal) return;
    lastPrivacyTriggerEl = triggerEl || document.activeElement;
    privacyModal.classList.add('is-open');
    privacyModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    if (privacyModalClose) {
      privacyModalClose.focus();
    }
  }

  function closePrivacyModal() {
    if (!privacyModal || !privacyModal.classList.contains('is-open')) return;
    privacyModal.classList.remove('is-open');
    privacyModal.setAttribute('aria-hidden', 'true');

    const lightboxOpen = lightboxEl?.classList.contains('is-open');
    const roomModalOpen = document.getElementById('room-modal')?.classList.contains('is-open');
    if (!lightboxOpen && !roomModalOpen) {
      document.body.classList.remove('is-locked');
    }

    if (lastPrivacyTriggerEl && typeof lastPrivacyTriggerEl.focus === 'function') {
      lastPrivacyTriggerEl.focus();
    }
  }

  function acceptPrivacyPolicy() {
    savePrivacyConsent();
    if (privacyBanner) {
      privacyBanner.hidden = true;
    }
    closePrivacyModal();
  }

  function showFormStatus(text, type = 'info', showCopyEmailBtn = false) {
    if (!formStatusEl || !formStatusTextEl) return;
    formStatusEl.hidden = false;
    formStatusEl.classList.toggle('is-error', type === 'error');
    formStatusEl.classList.toggle('is-success', type === 'success');
    formStatusTextEl.textContent = text;
    if (copyInquiryBtn) {
      copyInquiryBtn.hidden = !showCopyEmailBtn;
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(temp);
    return copied;
  }

  function bindEvents() {
    window.addEventListener(
      'scroll',
      () => {
        if (headerEl) {
          headerEl.classList.toggle('is-scrolled', window.scrollY > 20);
        }
      },
      { passive: true }
    );

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category') || 'all';
        setCategory(category);
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', closeLightbox);
    }
    if (lightboxPrevBtn) {
      lightboxPrevBtn.addEventListener('click', () => stepLightbox(-1));
    }
    if (lightboxNextBtn) {
      lightboxNextBtn.addEventListener('click', () => stepLightbox(1));
    }
    if (lightboxInquireBtn) {
      lightboxInquireBtn.addEventListener('click', handleInquireCurrentArtwork);
    }
    if (lightboxRoomBtn) {
      lightboxRoomBtn.addEventListener('click', () => {
        const current = filteredArtworks[activeIndex];
        closeLightbox();
        window.RoomPreview?.open(current?.id, lightboxRoomBtn);
      });
    }
    if (openRoomNavBtn) {
      openRoomNavBtn.addEventListener('click', () => {
        window.RoomPreview?.open(undefined, openRoomNavBtn);
      });
    }
    if (openRoomHeroBtn) {
      openRoomHeroBtn.addEventListener('click', () => {
        window.RoomPreview?.open(undefined, openRoomHeroBtn);
      });
    }

    document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (event) => {
      if (privacyModal?.classList.contains('is-open') && event.key === 'Escape') {
        closePrivacyModal();
        return;
      }
      if (!lightboxEl || !lightboxEl.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
    });

    document.querySelectorAll('[data-open-privacy]').forEach((btn) => {
      btn.addEventListener('click', () => openPrivacyModal(btn));
    });

    document.querySelectorAll('[data-privacy-close]').forEach((el) => {
      el.addEventListener('click', closePrivacyModal);
    });

    if (privacyModalClose) {
      privacyModalClose.addEventListener('click', closePrivacyModal);
    }

    if (privacyBannerAccept) {
      privacyBannerAccept.addEventListener('click', acceptPrivacyPolicy);
    }

    if (privacyModalAccept) {
      privacyModalAccept.addEventListener('click', acceptPrivacyPolicy);
    }

    if (privacyConsentCheckbox) {
      privacyConsentCheckbox.addEventListener('change', () => {
        if (privacyConsentCheckbox.checked && formConsentWrap) {
          formConsentWrap.classList.remove('is-invalid');
        }
      });
    }

    if (lightboxEl) {
      lightboxEl.addEventListener(
        'touchstart',
        (event) => {
          touchStartX = event.changedTouches[0]?.clientX || 0;
        },
        { passive: true }
      );

      lightboxEl.addEventListener(
        'touchend',
        (event) => {
          const touchEndX = event.changedTouches[0]?.clientX || 0;
          const diff = touchStartX - touchEndX;
          if (Math.abs(diff) > 50) {
            stepLightbox(diff > 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', async () => {
        const email = config.email || 'thoa.bui.social@gmail.com';
        try {
          await copyText(email);
          if (copyFeedbackEl) {
            copyFeedbackEl.textContent = 'Đã sao chép địa chỉ email.';
            setTimeout(() => {
              copyFeedbackEl.textContent = '';
            }, 2500);
          }
        } catch {
          if (copyFeedbackEl) {
            copyFeedbackEl.textContent = `Email: ${email}`;
          }
        }
      });
    }

    if (contactForm) {
      contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const name = nameInput.value.trim();
        const contactInfo = emailInput.value.trim();
        const subjectType = subjectSelect.value;
        const artwork = artworkInput.value.trim();
        const message = messageInput.value.trim();
        const honey = honeyInput ? honeyInput.value.trim() : '';

        if (!name || !contactInfo || !message) {
          showFormStatus('Vui lòng điền đầy đủ họ tên, Email/Zalo/SĐT và lời nhắn trước khi gửi.', 'error', false);
          return;
        }

        if (!privacyConsentCheckbox || !privacyConsentCheckbox.checked) {
          if (formConsentWrap) {
            formConsentWrap.classList.add('is-invalid');
          }
          showFormStatus('Vui lòng tích đồng ý với Chính sách quyền riêng tư trước khi gửi lời nhắn.', 'error', false);
          if (privacyConsentCheckbox) {
            privacyConsentCheckbox.focus();
          }
          return;
        }

        if (formConsentWrap) {
          formConsentWrap.classList.remove('is-invalid');
        }

        if (honey) {
          contactForm.reset();
          return;
        }

        const recipient = config.email || 'thoa.bui.social@gmail.com';
        const payload = {
          'Họ và tên': name,
          'Email / Zalo / SĐT': contactInfo,
          'Nhu cầu': subjectType,
          'Tác phẩm quan tâm': artwork || 'Chưa chọn cụ thể',
          'Lời nhắn': message,
          'Đồng ý chính sách quyền riêng tư': 'Đã đồng ý',
          _subject: 'Khách liên hệ mới từ website art team TÍCH CHU.',
          _template: 'table',
          _captcha: 'false',
          _honey: honey
        };

        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactInfo)) {
          payload.email = contactInfo;
        }

        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = true;
          contactSubmitBtn.textContent = 'Đang gửi lời nhắn...';
        }
        if (formStatusEl) {
          formStatusEl.hidden = true;
        }

        try {
          const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(payload)
          });

          const result = await response.json().catch(() => ({}));
          if (!response.ok || result.success === false || result.success === 'false') {
            throw new Error(result.message || 'Send failed');
          }

          contactForm.reset();
          showFormStatus(
            'Đã gửi lời nhắn thành công tới art team TÍCH CHU.! Tụi mình sẽ phản hồi bạn sớm nhất nhé.',
            'success',
            false
          );
        } catch {
          showFormStatus(
            `Chưa thể gửi lời nhắn lúc này do lỗi kết nối mạng. Bạn có thể sao chép nhanh email ${recipient} để gửi trực tiếp nhé.`,
            'error',
            true
          );
        } finally {
          if (contactSubmitBtn) {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.textContent = 'Gửi yêu cầu';
          }
        }
      });
    }

    if (copyInquiryBtn) {
      copyInquiryBtn.addEventListener('click', async () => {
        const recipient = config.email || 'thoa.bui.social@gmail.com';
        try {
          await copyText(recipient);
          copyInquiryBtn.textContent = 'Đã sao chép email!';
          setTimeout(() => {
            copyInquiryBtn.textContent = `Sao chép email ${recipient}`;
          }, 2500);
        } catch {
          // Ignore clipboard error silently
        }
      });
    }
  }

  applyConfig();
  updateCategoryCounts();
  renderGallery();
  initPrivacyBanner();
  bindEvents();
})();
