(() => {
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

  const siteNav = document.getElementById('site-nav');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const solutionsGrid = document.getElementById('solutions-grid');
  const workflowStepsEl = document.getElementById('workflow-steps');

  const merchGrid = document.getElementById('merch-grid');
  const merchCountEl = document.getElementById('merch-count');
  const merchFilterBtns = Array.from(document.querySelectorAll('.merch-filter-btn'));

  const subjectSelect = document.getElementById('subject-select');
  const artworkInput = document.getElementById('artwork-input');
  const messageInput = document.getElementById('message-input');

  function formatVnd(amount) {
    return `${Number(amount || 0).toLocaleString('vi-VN')}₫`;
  }

  function setMobileMenuOpen(open) {
    if (!siteNav || !mobileMenuToggle) return;
    siteNav.classList.toggle('is-open', open);
    mobileMenuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenuToggle.setAttribute('aria-label', open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
  }

  function scrollToContactAndFill({ subjectValue, artworkValue, messageValue }) {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (subjectSelect && subjectValue) {
      subjectSelect.value = subjectValue;
    }

    if (artworkInput && artworkValue) {
      artworkInput.value = artworkValue;
      artworkInput.classList.add('is-highlighted');
      setTimeout(() => artworkInput.classList.remove('is-highlighted'), 1800);
    }

    if (messageInput && messageValue) {
      messageInput.value = messageValue;
      setTimeout(() => {
        messageInput.focus({ preventScroll: true });
        messageInput.setSelectionRange(messageInput.value.length, messageInput.value.length);
      }, 450);
    }
  }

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
    scrollToContactAndFill({
      subjectValue: 'Tư vấn giải pháp mỹ thuật',
      artworkValue: `Gói: ${service.title}`,
      messageValue: `Mình muốn nhận tư vấn cho gói "${service.title}" (${service.subtitle}).\nKích thước / không gian dự kiến: `
    });
  }

  function inquireMerch(product) {
    const formattedPrice = formatVnd(product.price);
    scrollToContactAndFill({
      subjectValue: 'Đặt mua Art Merchandise',
      artworkValue: `${product.name} (${formattedPrice})`,
      messageValue: `Mình muốn liên hệ đặt mua sản phẩm "${product.name}" (Giá tham khảo: ${formattedPrice}).\nSố lượng: 1\nĐịa chỉ nhận hàng / Ghi chú thêm: `
    });
  }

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

      const inquireBtn = document.createElement('button');
      inquireBtn.type = 'button';
      inquireBtn.className = 'btn-primary merch-inquire-btn';
      inquireBtn.textContent = 'Liên hệ đặt';
      inquireBtn.addEventListener('click', () => inquireMerch(product));

      footer.appendChild(price);
      footer.appendChild(inquireBtn);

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

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav?.classList.contains('is-open')) {
        setMobileMenuOpen(false);
      }
    });
  }

  renderSolutions();
  updateMerchCounts();
  renderMerchGrid();
  bindEvents();
})();
