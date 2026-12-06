(() => {
  const CART_STORAGE_KEY = 'tichchu_merch_cart_v1';

  const ART_SOLUTIONS = [
    {
      id: 've-tranh-tuong',
      badge: 'Mural & Thương mại',
      title: 'Vẽ tranh tường',
      subtitle: 'Quán cà phê, nhà hàng, homestay & văn phòng',
      description: 'Biến những mảng tường trống thành điểm nhấn giàu bản sắc thương hiệu, bền màu và hài hòa với dòng di chuyển của khách.',
      bullets: ['Khảo sát trực tiếp & lên bản phối 2D', 'Sơn acrylic chuyên dụng chống ẩm mốc'],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"></path><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"></path><path d="M14.5 17.5 4.5 15"></path></svg>`
    },
    {
      id: 'tu-van-phoi-tranh',
      badge: 'Nội thất & Ánh sáng',
      title: 'Tư vấn & Phối tranh nội thất',
      subtitle: 'Chọn bộ tranh, kích thước & khung hợp ánh sáng phòng',
      description: 'Đồng hành cùng gia chủ và kiến trúc sư để tìm tỷ lệ treo tranh, chất liệu khung và bảng màu nâng đỡ cảm xúc căn phòng.',
      bullets: ['Gợi ý bộ tranh đơn hoặc bộ đôi/bộ ba', 'Ướm thử trực tiếp lên ảnh tường thật của bạn'],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><rect x="7" y="7" width="10" height="10" rx="1"></rect></svg>`
    },
    {
      id: 'sang-tac-doc-ban',
      badge: 'Độc bản 1-1',
      title: 'Sáng tác tranh độc bản 1-1 theo yêu cầu',
      subtitle: 'Sơn dầu, màu nước hoặc ký họa theo câu chuyện riêng',
      description: 'Mỗi tác phẩm được khởi tạo từ ký ức, khung cảnh quen thuộc hay món quà kỷ niệm dành riêng cho bạn — không sao chép hàng loạt.',
      bullets: ['Cập nhật tiến độ từng lớp vẽ tại xưởng', 'Đóng gói chống sốc & kèm chứng nhận bản gốc'],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path><circle cx="11" cy="11" r="2"></circle></svg>`
    },
    {
      id: 'workshop-my-thuat',
      badge: 'Workshop & Sự kiện',
      title: 'Workshop mỹ thuật & Team Building',
      subtitle: 'Trải nghiệm vẽ thư giãn cho đội nhóm & doanh nghiệp',
      description: 'Thiết kế buổi vẽ tương tác nhẹ nhàng giúp gắn kết đồng đội, nạp lại năng lượng sáng tạo cùng họa cụ chuẩn từ art team TÍCH CHU.',
      bullets: ['Chuẩn bị trọn bộ toan, màu, tạp dề & giá vẽ', 'Linh hoạt tổ chức tại văn phòng hoặc ngoài trời'],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`
    }
  ];

  const WORKFLOW_STEPS = [
    {
      step: '01',
      title: 'Khảo sát & Moodboard',
      detail: 'Lắng nghe nhu cầu, đo đạc không gian và thống nhất bảng màu cảm hứng.'
    },
    {
      step: '02',
      title: 'Phác thảo & Ướm thử lên tường thật',
      detail: 'Gửi bản phác thảo bố cục kèm hình ghép phối cảnh trực tiếp trên ảnh phòng.'
    },
    {
      step: '03',
      title: 'Thi công & Bàn giao',
      detail: 'Hoàn thiện tỉ mỉ bằng họa cụ bền màu, lắp đặt và bảo hành tận tâm.'
    }
  ];

  const MERCH_CATEGORIES = {
    all: 'Tất cả',
    'tranh-in': 'Tranh in & Postcard',
    'phu-kien-vai': 'Phụ kiện vải',
    'do-dung-nghe-thuat': 'Đồ dùng nghệ thuật'
  };

  const MERCH_PRODUCTS = [
    {
      id: 'tote-nang-chieu',
      name: 'Túi Tote Canvas "Nắng Chiều"',
      price: 220000,
      category: 'phu-kien-vai',
      src: 'images/merch/tote-nang-chieu.svg',
      specs: 'Canvas 12oz dày dặn · Khổ 36 × 40 cm'
    },
    {
      id: 'postcard-pho-viet',
      name: 'Bộ Postcard & Art Print Phố Việt',
      price: 150000,
      category: 'tranh-in',
      src: 'images/merch/postcard-pho-viet.svg',
      specs: 'Bộ 6 mẫu giấy mỹ thuật 300gsm · Khổ A6'
    },
    {
      id: 'so-tay-tich-chu',
      name: 'Sổ Tay Ký Họa Bìa Vải Tích Chu',
      price: 185000,
      category: 'do-dung-nghe-thuat',
      src: 'images/merch/so-tay-tich-chu.svg',
      specs: 'Giấy màu nước/chì 200gsm · 64 trang · Khổ A5'
    },
    {
      id: 'ban-in-giclee-a3',
      name: 'Bản In Giclée khổ A3 có chữ ký',
      price: 380000,
      category: 'tranh-in',
      src: 'images/merch/ban-in-giclee-a3.svg',
      specs: 'In Giclée giấy cotton chuẩn bảo tàng · Kèm chữ ký'
    }
  ];

  let activeMerchCategory = 'all';
  let cart = loadCart();
  let toastTimer = null;
  let lastTriggerEl = null;

  // DOM elements
  const siteNav = document.getElementById('site-nav');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const solutionsGrid = document.getElementById('solutions-grid');
  const workflowStepsEl = document.getElementById('workflow-steps');

  const merchGrid = document.getElementById('merch-grid');
  const merchCountEl = document.getElementById('merch-count');
  const merchFilterBtns = Array.from(document.querySelectorAll('.merch-filter-btn'));

  const openCartBtn = document.getElementById('open-cart-btn');
  const cartCountBadge = document.getElementById('cart-count-badge');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartDrawerClose = document.getElementById('cart-drawer-close');
  const cartDrawerCount = document.getElementById('cart-drawer-count');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartEmptyState = document.getElementById('cart-empty-state');
  const cartBrowseMerch = document.getElementById('cart-browse-merch');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartCheckoutBtn = document.getElementById('cart-checkout-btn');
  const cartClearBtn = document.getElementById('cart-clear-btn');

  const cartToast = document.getElementById('cart-toast');
  const cartToastText = document.getElementById('cart-toast-text');
  const cartToastOpen = document.getElementById('cart-toast-open');

  // Contact form elements for seamless prefill
  const subjectSelect = document.getElementById('subject-select');
  const artworkInput = document.getElementById('artwork-input');
  const messageInput = document.getElementById('message-input');
  const nameInput = document.getElementById('name-input');

  function formatVnd(amount) {
    return `${Number(amount || 0).toLocaleString('vi-VN')}₫`;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return {};
      const validIds = new Set(MERCH_PRODUCTS.map((p) => p.id));
      const clean = {};
      Object.entries(parsed).forEach(([id, qty]) => {
        const count = Number(qty);
        if (validIds.has(id) && Number.isInteger(count) && count > 0) {
          clean[id] = count;
        }
      });
      return clean;
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota / privacy mode issues
    }
  }

  function getCartEntries() {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const product = MERCH_PRODUCTS.find((p) => p.id === id);
        return product ? { product, qty } : null;
      })
      .filter(Boolean);
  }

  function getCartTotals() {
    const entries = getCartEntries();
    const totalQty = entries.reduce((sum, entry) => sum + entry.qty, 0);
    const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
    return { entries, totalQty, subtotal };
  }

  /* Mobile Menu */
  function setMobileMenuOpen(open) {
    if (!siteNav || !mobileMenuToggle) return;
    siteNav.classList.toggle('is-open', open);
    mobileMenuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenuToggle.setAttribute('aria-label', open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
  }

  /* Art Solutions */
  function renderSolutions() {
    if (solutionsGrid) {
      solutionsGrid.innerHTML = '';
      ART_SOLUTIONS.forEach((service) => {
        const card = document.createElement('article');
        card.className = 'solution-card';

        const top = document.createElement('div');
        top.className = 'solution-card-top';

        const iconBox = document.createElement('div');
        iconBox.className = 'solution-icon';
        iconBox.innerHTML = service.icon;

        const badge = document.createElement('span');
        badge.className = 'artwork-badge';
        badge.textContent = service.badge;

        top.appendChild(iconBox);
        top.appendChild(badge);

        const title = document.createElement('h3');
        title.className = 'solution-title';
        title.textContent = service.title;

        const subtitle = document.createElement('p');
        subtitle.className = 'solution-subtitle';
        subtitle.textContent = service.subtitle;

        const desc = document.createElement('p');
        desc.className = 'solution-desc';
        desc.textContent = service.description;

        const list = document.createElement('ul');
        list.className = 'solution-bullets';
        service.bullets.forEach((line) => {
          const li = document.createElement('li');
          li.textContent = line;
          list.appendChild(li);
        });

        const cta = document.createElement('button');
        cta.type = 'button';
        cta.className = 'btn-secondary solution-cta';
        cta.textContent = 'Nhận tư vấn gói này';
        cta.addEventListener('click', () => inquireSolution(service));

        card.appendChild(top);
        card.appendChild(title);
        card.appendChild(subtitle);
        card.appendChild(desc);
        card.appendChild(list);
        card.appendChild(cta);
        solutionsGrid.appendChild(card);
      });
    }

    if (workflowStepsEl) {
      workflowStepsEl.innerHTML = '';
      WORKFLOW_STEPS.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'workflow-step-item';

        const num = document.createElement('span');
        num.className = 'workflow-step-num';
        num.textContent = item.step;

        const textWrap = document.createElement('div');
        textWrap.className = 'workflow-step-text';

        const title = document.createElement('strong');
        title.textContent = item.title;

        const detail = document.createElement('p');
        detail.textContent = item.detail;

        textWrap.appendChild(title);
        textWrap.appendChild(detail);
        li.appendChild(num);
        li.appendChild(textWrap);
        workflowStepsEl.appendChild(li);
      });
    }
  }

  function inquireSolution(service) {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (subjectSelect) {
      subjectSelect.value = 'Tư vấn giải pháp mỹ thuật';
    }

    if (artworkInput) {
      artworkInput.value = `Gói: ${service.title}`;
      artworkInput.classList.add('is-highlighted');
      setTimeout(() => artworkInput.classList.remove('is-highlighted'), 1800);
    }

    if (messageInput) {
      messageInput.value = `Mình muốn nhận tư vấn cho gói "${service.title}" (${service.subtitle}).\nKích thước / không gian dự kiến: `;
      setTimeout(() => {
        messageInput.focus({ preventScroll: true });
        messageInput.setSelectionRange(messageInput.value.length, messageInput.value.length);
      }, 450);
    }
  }

  /* Art Merchandise */
  function updateMerchCounts() {
    document.querySelectorAll('[data-merch-count-for]').forEach((badge) => {
      const cat = badge.getAttribute('data-merch-count-for');
      const count =
        cat === 'all'
          ? MERCH_PRODUCTS.length
          : MERCH_PRODUCTS.filter((p) => p.category === cat).length;
      badge.textContent = String(count);
    });
  }

  function renderMerchGrid() {
    if (!merchGrid) return;
    const list =
      activeMerchCategory === 'all'
        ? MERCH_PRODUCTS
        : MERCH_PRODUCTS.filter((p) => p.category === activeMerchCategory);

    if (merchCountEl) {
      merchCountEl.textContent = `${list.length} sản phẩm`;
    }

    merchGrid.innerHTML = '';
    list.forEach((product) => {
      const card = document.createElement('article');
      card.className = 'merch-card';

      const media = document.createElement('div');
      media.className = 'merch-media';

      const img = document.createElement('img');
      img.src = product.src;
      img.alt = product.name;
      img.loading = 'lazy';
      media.appendChild(img);

      const body = document.createElement('div');
      body.className = 'merch-body';

      const catBadge = document.createElement('span');
      catBadge.className = 'artwork-badge';
      catBadge.textContent = MERCH_CATEGORIES[product.category] || product.category;

      const title = document.createElement('h3');
      title.className = 'merch-title';
      title.textContent = product.name;

      const specs = document.createElement('p');
      specs.className = 'merch-specs';
      specs.textContent = product.specs;

      const footer = document.createElement('div');
      footer.className = 'merch-footer';

      const price = document.createElement('span');
      price.className = 'merch-price';
      price.textContent = formatVnd(product.price);

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn-primary merch-add-btn';
      addBtn.textContent = '+ Thêm vào đơn';
      addBtn.addEventListener('click', () => addToCart(product.id));

      footer.appendChild(price);
      footer.appendChild(addBtn);

      body.appendChild(catBadge);
      body.appendChild(title);
      body.appendChild(specs);
      body.appendChild(footer);

      card.appendChild(media);
      card.appendChild(body);
      merchGrid.appendChild(card);
    });
  }

  function setMerchCategory(category) {
    activeMerchCategory = category;
    merchFilterBtns.forEach((btn) => {
      const isMatch = btn.dataset.merchCategory === category;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
    renderMerchGrid();
  }

  /* Cart Drawer & Toast */
  function showToast(message) {
    if (!cartToast || !cartToastText) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    cartToastText.textContent = message;
    cartToast.hidden = false;
    toastTimer = setTimeout(() => {
      cartToast.hidden = true;
    }, 3400);
  }

  function syncCartUI(pulseBadge = false) {
    const { entries, totalQty, subtotal } = getCartTotals();

    if (cartCountBadge) {
      cartCountBadge.textContent = String(totalQty);
      if (pulseBadge) {
        cartCountBadge.classList.remove('is-popped');
        void cartCountBadge.offsetWidth;
        cartCountBadge.classList.add('is-popped');
      }
    }

    if (cartDrawerCount) {
      cartDrawerCount.textContent = `${totalQty} sản phẩm`;
    }

    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = formatVnd(subtotal);
    }

    if (cartCheckoutBtn) {
      cartCheckoutBtn.disabled = totalQty === 0;
    }
    if (cartClearBtn) {
      cartClearBtn.hidden = totalQty === 0;
    }

    if (!cartItemsList || !cartEmptyState) return;
    cartItemsList.innerHTML = '';

    if (entries.length === 0) {
      cartEmptyState.hidden = false;
      return;
    }

    cartEmptyState.hidden = true;
    entries.forEach(({ product, qty }) => {
      const row = document.createElement('div');
      row.className = 'cart-item';

      const thumb = document.createElement('img');
      thumb.className = 'cart-item-thumb';
      thumb.src = product.src;
      thumb.alt = product.name;

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const name = document.createElement('h3');
      name.className = 'cart-item-name';
      name.textContent = product.name;

      const unitPrice = document.createElement('p');
      unitPrice.className = 'cart-item-price';
      unitPrice.textContent = `${formatVnd(product.price)} × ${qty} = ${formatVnd(product.price * qty)}`;

      const controls = document.createElement('div');
      controls.className = 'cart-item-controls';

      const stepper = document.createElement('div');
      stepper.className = 'cart-qty-stepper';

      const decBtn = document.createElement('button');
      decBtn.type = 'button';
      decBtn.className = 'cart-qty-btn';
      decBtn.setAttribute('aria-label', `Giảm số lượng ${product.name}`);
      decBtn.textContent = '−';
      decBtn.addEventListener('click', () => updateQty(product.id, -1));

      const qtyVal = document.createElement('span');
      qtyVal.className = 'cart-qty-val';
      qtyVal.textContent = String(qty);

      const incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'cart-qty-btn';
      incBtn.setAttribute('aria-label', `Tăng số lượng ${product.name}`);
      incBtn.textContent = '+';
      incBtn.addEventListener('click', () => updateQty(product.id, 1));

      stepper.appendChild(decBtn);
      stepper.appendChild(qtyVal);
      stepper.appendChild(incBtn);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cart-remove-btn';
      removeBtn.textContent = 'Xóa';
      removeBtn.addEventListener('click', () => removeItem(product.id));

      controls.appendChild(stepper);
      controls.appendChild(removeBtn);

      info.appendChild(name);
      info.appendChild(unitPrice);
      info.appendChild(controls);

      row.appendChild(thumb);
      row.appendChild(info);
      cartItemsList.appendChild(row);
    });
  }

  function addToCart(productId) {
    const product = MERCH_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    cart[productId] = (cart[productId] || 0) + 1;
    saveCart();
    syncCartUI(true);
    showToast(`Đã thêm "${product.name}" vào đơn.`);
  }

  function updateQty(productId, delta) {
    const next = (cart[productId] || 0) + delta;
    if (next <= 0) {
      delete cart[productId];
    } else {
      cart[productId] = next;
    }
    saveCart();
    syncCartUI(false);
  }

  function removeItem(productId) {
    delete cart[productId];
    saveCart();
    syncCartUI(false);
  }

  function clearCart(silent = false) {
    cart = {};
    saveCart();
    syncCartUI(false);
    if (!silent) {
      showToast('Đã xóa toàn bộ sản phẩm trong giỏ.');
    }
  }

  function openCart(triggerEl) {
    if (!cartDrawer) return;
    lastTriggerEl = triggerEl || document.activeElement;
    syncCartUI(false);
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    if (cartToast) cartToast.hidden = true;
    if (cartDrawerClose) cartDrawerClose.focus();
  }

  function closeCart() {
    if (!cartDrawer || !cartDrawer.classList.contains('is-open')) return;
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');

    const lightboxOpen = document.getElementById('lightbox')?.classList.contains('is-open');
    const roomModalOpen = document.getElementById('room-modal')?.classList.contains('is-open');
    if (!lightboxOpen && !roomModalOpen) {
      document.body.classList.remove('is-locked');
    }

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function checkoutToContactForm() {
    const { entries, totalQty, subtotal } = getCartTotals();
    if (totalQty === 0) return;

    const lines = entries.map(
      ({ product, qty }, idx) =>
        `${idx + 1}. ${product.name} — SL: ${qty} × ${formatVnd(product.price)} = ${formatVnd(product.price * qty)}`
    );

    const summaryText = [
      'CHI TIẾT ĐƠN ĐẶT HÀNG ART MERCHANDISE:',
      ...lines,
      `Tổng tạm tính: ${formatVnd(subtotal)}`,
      '',
      'Địa chỉ nhận hàng / Ghi chú thêm: '
    ].join('\n');

    closeCart();

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (subjectSelect) {
      subjectSelect.value = 'Đặt mua Art Merchandise';
    }

    if (artworkInput) {
      artworkInput.value = `Đơn Art Merchandise (${totalQty} sp — ${formatVnd(subtotal)})`;
      artworkInput.classList.add('is-highlighted');
      setTimeout(() => artworkInput.classList.remove('is-highlighted'), 1800);
    }

    if (messageInput) {
      messageInput.value = summaryText;
    }

    if (nameInput) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
    }
  }

  function bindEvents() {
    if (mobileMenuToggle) {
      mobileMenuToggle.addEventListener('click', () => {
        const isOpen = siteNav?.classList.contains('is-open');
        setMobileMenuOpen(!isOpen);
      });
    }

    if (siteNav) {
      siteNav.querySelectorAll('a, button').forEach((item) => {
        item.addEventListener('click', () => setMobileMenuOpen(false));
      });
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    });

    merchFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMerchCategory(btn.dataset.merchCategory || 'all');
      });
    });

    if (openCartBtn) {
      openCartBtn.addEventListener('click', () => openCart(openCartBtn));
    }

    if (cartDrawerClose) {
      cartDrawerClose.addEventListener('click', closeCart);
    }

    document.querySelectorAll('[data-cart-close]').forEach((el) => {
      el.addEventListener('click', closeCart);
    });

    if (cartBrowseMerch) {
      cartBrowseMerch.addEventListener('click', closeCart);
    }

    if (cartClearBtn) {
      cartClearBtn.addEventListener('click', () => clearCart(false));
    }

    if (cartCheckoutBtn) {
      cartCheckoutBtn.addEventListener('click', checkoutToContactForm);
    }

    if (cartToastOpen) {
      cartToastOpen.addEventListener('click', () => openCart(openCartBtn));
    }

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (cartDrawer?.classList.contains('is-open')) {
        closeCart();
      } else if (siteNav?.classList.contains('is-open')) {
        setMobileMenuOpen(false);
      }
    });
  }

  renderSolutions();
  updateMerchCounts();
  renderMerchGrid();
  syncCartUI(false);
  bindEvents();

  window.MerchCart = {
    open: openCart,
    close: closeCart,
    clearCart
  };
})();
