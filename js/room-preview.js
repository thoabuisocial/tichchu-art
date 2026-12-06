(() => {
  const artworks = Array.isArray(window.ARTWORKS) ? window.ARTWORKS : [];
  const sampleRooms = Array.isArray(window.SAMPLE_ROOMS) ? window.SAMPLE_ROOMS : [];

  const modalEl = document.getElementById('room-modal');
  if (!modalEl) return;

  const closeBtn = document.getElementById('room-modal-close');
  const currentArtworkLabel = document.getElementById('room-current-artwork-label');
  const canvasFrameEl = document.getElementById('room-canvas-frame');
  const wallImg = document.getElementById('room-wall-img');
  const artworkLayer = document.getElementById('room-artwork-layer');
  const artworkImg = document.getElementById('room-artwork-img');

  const uploadInput = document.getElementById('room-upload-input');
  const uploadBtn = document.getElementById('room-upload-btn');
  const sampleListEl = document.getElementById('room-sample-list');
  const artworkListEl = document.getElementById('room-artwork-list');
  const frameBtns = Array.from(modalEl.querySelectorAll('.frame-option'));

  const sizeRange = document.getElementById('room-size-range');
  const sizeVal = document.getElementById('room-size-val');
  const brightnessRange = document.getElementById('room-brightness-range');
  const brightnessVal = document.getElementById('room-brightness-val');
  const shadowRange = document.getElementById('room-shadow-range');
  const shadowVal = document.getElementById('room-shadow-val');
  const tiltRange = document.getElementById('room-tilt-range');
  const tiltVal = document.getElementById('room-tilt-val');

  const exportBtn = document.getElementById('room-export-btn');
  const resetBtn = document.getElementById('room-reset-btn');
  const exportStatus = document.getElementById('room-export-status');
  const stageAlert = document.getElementById('room-stage-alert');
  let stageAlertTimer = null;
  let heicLoaderPromise = null;

  const DEFAULT_VIEW = {
    posX: 0.5,
    posY: 0.36,
    scale: 0.3,
    frame: 'none',
    brightness: 100,
    shadow: 45,
    tilt: 0
  };

  const state = {
    isOpen: false,
    artworkId: artworks[0]?.id || '',
    roomSrc: sampleRooms[0]?.src || '',
    isCustomRoom: false,
    customRoomObjectUrl: null,
    lastTriggerEl: null,
    ...DEFAULT_VIEW
  };

  let dragState = null;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function getActiveArtwork() {
    return artworks.find((item) => item.id === state.artworkId) || artworks[0] || null;
  }

  function setStatus(message, isError = false) {
    if (!exportStatus) return;
    exportStatus.textContent = message;
    exportStatus.classList.toggle('is-error', isError);
  }

  function setStageAlert(message, isError = false, autoHideMs = 0) {
    if (stageAlertTimer) {
      clearTimeout(stageAlertTimer);
      stageAlertTimer = null;
    }

    setStatus(message, isError);

    if (!stageAlert) return;
    if (!message) {
      stageAlert.hidden = true;
      stageAlert.textContent = '';
      stageAlert.classList.remove('is-error');
      return;
    }

    stageAlert.textContent = message;
    stageAlert.classList.toggle('is-error', isError);
    stageAlert.hidden = false;

    if (autoHideMs > 0) {
      stageAlertTimer = setTimeout(() => {
        stageAlert.hidden = true;
      }, autoHideMs);
    }
  }

  function formatTiltText(deg) {
    if (deg < 0) return `Trái ${Math.abs(deg)}°`;
    if (deg > 0) return `Phải ${deg}°`;
    return '0°';
  }

  function renderArtworkList() {
    if (!artworkListEl) return;
    artworkListEl.innerHTML = '';

    artworks.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'room-artwork-thumb';
      btn.dataset.artworkId = item.id;
      btn.setAttribute('aria-label', `Chọn tác phẩm ${item.title}`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      img.loading = 'lazy';

      const title = document.createElement('span');
      title.textContent = item.title;

      btn.appendChild(img);
      btn.appendChild(title);
      btn.addEventListener('click', () => selectArtwork(item.id));
      artworkListEl.appendChild(btn);
    });
  }

  function renderSampleRooms() {
    if (!sampleListEl) return;
    sampleListEl.innerHTML = '';

    sampleRooms.forEach((room) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'room-sample-btn';
      btn.dataset.roomSrc = room.src;

      const thumb = document.createElement('img');
      thumb.src = room.src;
      thumb.alt = room.name;
      thumb.loading = 'lazy';

      const label = document.createElement('span');
      label.textContent = room.name;

      btn.appendChild(thumb);
      btn.appendChild(label);
      btn.addEventListener('click', () => {
        state.isCustomRoom = false;
        state.roomSrc = room.src;
        if (wallImg) {
          wallImg.src = room.src;
        }
        updateSampleRoomButtons();
        setStageAlert('');
      });

      sampleListEl.appendChild(btn);
    });
  }

  function updateSampleRoomButtons() {
    if (!sampleListEl) return;
    sampleListEl.querySelectorAll('.room-sample-btn').forEach((btn) => {
      const isActive = !state.isCustomRoom && btn.dataset.roomSrc === state.roomSrc;
      btn.classList.toggle('is-active', isActive);
    });
  }

  function updateArtworkButtons() {
    if (!artworkListEl) return;
    artworkListEl.querySelectorAll('.room-artwork-thumb').forEach((btn) => {
      const isActive = btn.dataset.artworkId === state.artworkId;
      btn.classList.toggle('is-active', isActive);
      if (isActive) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }
    });
  }

  function updateFrameButtons() {
    frameBtns.forEach((btn) => {
      const isActive = btn.dataset.frame === state.frame;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
    });
  }

  function syncSliders() {
    const pct = Math.round(state.scale * 100);
    if (sizeRange) sizeRange.value = String(pct);
    if (sizeVal) sizeVal.textContent = `${pct}%`;

    if (brightnessRange) brightnessRange.value = String(state.brightness);
    if (brightnessVal) brightnessVal.textContent = `${state.brightness}%`;

    if (shadowRange) shadowRange.value = String(state.shadow);
    if (shadowVal) shadowVal.textContent = `${state.shadow}%`;

    if (tiltRange) tiltRange.value = String(state.tilt);
    if (tiltVal) tiltVal.textContent = formatTiltText(state.tilt);
  }

  function updateStageStyles() {
    if (!artworkLayer) return;
    artworkLayer.style.left = `${state.posX * 100}%`;
    artworkLayer.style.top = `${state.posY * 100}%`;
    artworkLayer.style.width = `${state.scale * 100}%`;
    artworkLayer.style.transform = `translate(-50%, -50%) perspective(900px) rotateY(${state.tilt}deg)`;
    artworkLayer.style.setProperty('--art-brightness', String(state.brightness / 100));
    artworkLayer.style.setProperty('--art-shadow', String(state.shadow / 100));
    artworkLayer.setAttribute('data-frame', state.frame);
  }

  function selectArtwork(artworkId) {
    const found = artworks.find((item) => item.id === artworkId) || artworks[0];
    if (!found) return;
    state.artworkId = found.id;

    if (artworkImg) {
      artworkImg.src = found.src;
      artworkImg.alt = `${found.title} — ${found.medium}`;
    }
    if (currentArtworkLabel) {
      currentArtworkLabel.textContent = `${found.title} · ${found.dimensions}`;
    }
    updateArtworkButtons();
    setStageAlert('');
  }

  function resetAdjustments() {
    Object.assign(state, DEFAULT_VIEW);
    updateFrameButtons();
    syncSliders();
    updateStageStyles();
    setStatus('Đã đặt lại vị trí và thông số mặc định.');
  }

  function open(artworkId, triggerEl) {
    state.lastTriggerEl = triggerEl || document.activeElement;

    if (wallImg && !wallImg.getAttribute('src') && state.roomSrc) {
      wallImg.src = state.roomSrc;
    }

    selectArtwork(artworkId || state.artworkId || artworks[0]?.id);
    updateSampleRoomButtons();
    updateFrameButtons();
    syncSliders();
    updateStageStyles();
    setStageAlert('');

    state.isOpen = true;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');

    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function close() {
    if (!state.isOpen) return;
    state.isOpen = false;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');

    const lightboxOpen = document.getElementById('lightbox')?.classList.contains('is-open');
    if (!lightboxOpen) {
      document.body.classList.remove('is-locked');
    }

    if (state.lastTriggerEl && typeof state.lastTriggerEl.focus === 'function') {
      state.lastTriggerEl.focus();
    }
  }

  function readFileAsDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Không thể đọc dữ liệu tệp ảnh.'));
      reader.readAsDataURL(blob);
    });
  }

  function decodeImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          resolve({ img, src });
        } else {
          reject(new Error('Ảnh không hợp lệ.'));
        }
      };
      img.onerror = () => reject(new Error('Trình duyệt không giải mã được định dạng ảnh này.'));
      img.src = src;
    });
  }

  function normalizePhotoDataUrl(img) {
    const maxDim = 2400;
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    if (Math.max(w, h) <= maxDim) {
      return img.src;
    }

    const ratio = maxDim / Math.max(w, h);
    const targetW = Math.round(w * ratio);
    const targetH = Math.round(h * ratio);
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, targetW, targetH);
    return canvas.toDataURL('image/jpeg', 0.92);
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Không tải được thư viện: ${src}`));
      document.head.appendChild(script);
    });
  }

  function loadHeic2Any() {
    if (typeof window.heic2any === 'function') {
      return Promise.resolve(window.heic2any);
    }
    if (!heicLoaderPromise) {
      heicLoaderPromise = loadScriptOnce('https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js')
        .catch(() => loadScriptOnce('https://unpkg.com/heic2any@0.0.4/dist/heic2any.min.js'))
        .then(() => {
          if (typeof window.heic2any !== 'function') {
            throw new Error('Không khởi tạo được bộ chuyển đổi HEIC.');
          }
          return window.heic2any;
        })
        .catch((err) => {
          heicLoaderPromise = null;
          throw err;
        });
    }
    return heicLoaderPromise;
  }

  async function convertHeicToJpegBlob(file) {
    const converter = await loadHeic2Any();
    const converted = await converter({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.9
    });
    return Array.isArray(converted) ? converted[0] : converted;
  }

  async function handleRoomFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const isHeic = /\.(heic|heif)$/i.test(file.name) || /heic|heif/i.test(file.type);
    setStageAlert('Đang tải ảnh không gian...');

    try {
      let decoded = null;

      try {
        const rawDataUrl = await readFileAsDataUrl(file);
        decoded = await decodeImage(rawDataUrl);
      } catch (nativeErr) {
        if (!isHeic) {
          throw nativeErr;
        }
        setStageAlert('Đang chuyển đổi ảnh HEIC (iPhone/Mac)...');
        const jpegBlob = await convertHeicToJpegBlob(file);
        const jpegDataUrl = await readFileAsDataUrl(jpegBlob);
        decoded = await decodeImage(jpegDataUrl);
      }

      const finalSrc = normalizePhotoDataUrl(decoded.img);
      if (state.customRoomObjectUrl) {
        URL.revokeObjectURL(state.customRoomObjectUrl);
        state.customRoomObjectUrl = null;
      }

      state.isCustomRoom = true;
      state.roomSrc = finalSrc;

      if (wallImg) {
        wallImg.src = finalSrc;
      }
      updateSampleRoomButtons();
      setStageAlert('Đã tải ảnh không gian của bạn.', false, 3000);
    } catch {
      const errorMsg = isHeic
        ? `Không thể giải mã ảnh HEIC (${file.name}). Hãy chuyển ảnh sang JPG/PNG rồi thử lại.`
        : `Không thể đọc tệp ảnh "${file.name}". Vui lòng chọn ảnh định dạng JPG, PNG hoặc WebP.`;
      setStageAlert(errorMsg, true);
    } finally {
      event.target.value = '';
    }
  }

  function startDrag(event) {
    if (!canvasFrameEl || !artworkLayer) return;
    if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return;

    const rect = canvasFrameEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    event.preventDefault();
    artworkLayer.setPointerCapture(event.pointerId);
    artworkLayer.classList.add('is-dragging');

    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originPosX: state.posX,
      originPosY: state.posY,
      rectWidth: rect.width,
      rectHeight: rect.height
    };
  }

  function moveDrag(event) {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    const dx = (event.clientX - dragState.startX) / dragState.rectWidth;
    const dy = (event.clientY - dragState.startY) / dragState.rectHeight;
    state.posX = clamp(dragState.originPosX + dx, 0.06, 0.94);
    state.posY = clamp(dragState.originPosY + dy, 0.08, 0.92);
    updateStageStyles();
  }

  function endDrag(event) {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    if (artworkLayer.hasPointerCapture(event.pointerId)) {
      artworkLayer.releasePointerCapture(event.pointerId);
    }
    artworkLayer.classList.remove('is-dragging');
    dragState = null;
  }

  function waitForImage(imgEl) {
    return new Promise((resolve, reject) => {
      if (!imgEl || !imgEl.getAttribute('src')) {
        reject(new Error('Thiếu nguồn ảnh.'));
        return;
      }
      if (imgEl.complete && imgEl.naturalWidth > 0) {
        resolve(imgEl);
        return;
      }
      const onLoad = () => {
        cleanup();
        resolve(imgEl);
      };
      const onError = () => {
        cleanup();
        reject(new Error('Không thể tải ảnh để xuất file.'));
      };
      const cleanup = () => {
        imgEl.removeEventListener('load', onLoad);
        imgEl.removeEventListener('error', onError);
      };
      imgEl.addEventListener('load', onLoad);
      imgEl.addEventListener('error', onError);
    });
  }

  function buildFramedArtworkCanvas(artImg, outerW) {
    let framePx = 0;
    let matPx = 0;

    if (state.frame === 'wood') {
      framePx = Math.max(4, outerW * 0.042);
    } else if (state.frame === 'black') {
      framePx = Math.max(3, outerW * 0.032);
    } else if (state.frame === 'white-mat') {
      framePx = Math.max(3, outerW * 0.028);
      matPx = Math.max(6, (outerW - 2 * framePx) * 0.1);
    }

    const imgW = Math.max(12, outerW - 2 * (framePx + matPx));
    const imgH = imgW * (artImg.naturalHeight / artImg.naturalWidth);
    const outerH = imgH + 2 * (framePx + matPx);

    const artCanvas = document.createElement('canvas');
    artCanvas.width = Math.max(1, Math.round(outerW));
    artCanvas.height = Math.max(1, Math.round(outerH));
    const ctx = artCanvas.getContext('2d');

    ctx.filter = `brightness(${state.brightness}%)`;

    if (state.frame === 'wood') {
      const grad = ctx.createLinearGradient(0, 0, artCanvas.width, artCanvas.height);
      grad.addColorStop(0, '#8D6442');
      grad.addColorStop(0.5, '#6B472B');
      grad.addColorStop(1, '#54351E');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, artCanvas.width, artCanvas.height);

      ctx.strokeStyle = 'rgba(255, 240, 220, 0.18)';
      ctx.lineWidth = Math.max(1, framePx * 0.08);
      ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, artCanvas.width - ctx.lineWidth, artCanvas.height - ctx.lineWidth);

      ctx.strokeStyle = 'rgba(20, 12, 6, 0.35)';
      ctx.strokeRect(framePx - 0.5, framePx - 0.5, imgW + 1, imgH + 1);
    } else if (state.frame === 'black') {
      ctx.fillStyle = '#1E1D1B';
      ctx.fillRect(0, 0, artCanvas.width, artCanvas.height);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = Math.max(1, framePx * 0.08);
      ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, artCanvas.width - ctx.lineWidth, artCanvas.height - ctx.lineWidth);
    } else if (state.frame === 'white-mat') {
      ctx.fillStyle = '#F6F4EF';
      ctx.fillRect(0, 0, artCanvas.width, artCanvas.height);

      ctx.strokeStyle = '#D5CFC3';
      ctx.lineWidth = Math.max(1, framePx * 0.15);
      ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, artCanvas.width - ctx.lineWidth, artCanvas.height - ctx.lineWidth);

      ctx.fillStyle = '#FAF9F6';
      ctx.fillRect(framePx, framePx, artCanvas.width - 2 * framePx, artCanvas.height - 2 * framePx);

      ctx.strokeStyle = 'rgba(38, 37, 35, 0.14)';
      ctx.lineWidth = Math.max(1, framePx * 0.12);
      ctx.strokeRect(framePx, framePx, artCanvas.width - 2 * framePx, artCanvas.height - 2 * framePx);
    }

    const imgX = framePx + matPx;
    const imgY = framePx + matPx;
    ctx.drawImage(artImg, imgX, imgY, imgW, imgH);

    if (state.frame === 'white-mat') {
      ctx.strokeStyle = 'rgba(30, 28, 24, 0.22)';
      ctx.lineWidth = Math.max(1, outerW * 0.0025);
      ctx.strokeRect(imgX, imgY, imgW, imgH);
    }

    ctx.filter = 'none';
    return artCanvas;
  }

  function drawTiltedArtwork(ctx, artCanvas, cx, cy, shadowCfg) {
    const w = artCanvas.width;
    const h = artCanvas.height;
    const rad = (state.tilt * Math.PI) / 180;
    const focal = w * 2.4;

    const projectCol = (u) => {
      const x3d = (u - 0.5) * w;
      const rx = x3d * Math.cos(rad);
      const rz = -x3d * Math.sin(rad);
      const persp = focal / (focal + rz);
      return {
        x: cx + rx * persp,
        halfH: h * 0.5 * persp
      };
    };

    const leftEdge = projectCol(0);
    const rightEdge = projectCol(1);

    // Draw projected drop-shadow first so it blends cleanly onto the wall
    if (shadowCfg.alpha > 0) {
      ctx.save();
      ctx.shadowColor = shadowCfg.color;
      ctx.shadowBlur = shadowCfg.blur;
      ctx.shadowOffsetX = shadowCfg.offsetX;
      ctx.shadowOffsetY = shadowCfg.offsetY;
      ctx.fillStyle = 'rgba(20, 18, 15, 0.9)';
      ctx.beginPath();
      ctx.moveTo(leftEdge.x + 1, cy - leftEdge.halfH + 1);
      ctx.lineTo(rightEdge.x - 1, cy - rightEdge.halfH + 1);
      ctx.lineTo(rightEdge.x - 1, cy + rightEdge.halfH - 1);
      ctx.lineTo(leftEdge.x + 1, cy + leftEdge.halfH - 1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    const strips = Math.min(240, Math.max(80, Math.round(w / 2)));
    for (let i = 0; i < strips; i += 1) {
      const u0 = i / strips;
      const u1 = (i + 1) / strips;
      const p0 = projectCol(u0);
      const p1 = projectCol(u1);
      const sx = u0 * w;
      const sw = (u1 - u0) * w;
      const dx = p0.x;
      const dw = p1.x - p0.x;
      const avgHalfH = (p0.halfH + p1.halfH) * 0.5;
      const dy = cy - avgHalfH;
      const dh = avgHalfH * 2;

      if (dw > 0 && sw > 0) {
        ctx.drawImage(artCanvas, sx, 0, sw, h, dx, dy, dw + 0.65, dh);
      }
    }
  }

  async function exportCompositePng() {
    if (!exportBtn) return;
    const currentArt = getActiveArtwork();
    exportBtn.disabled = true;
    setStatus('Đang tạo ảnh xem thử...');

    try {
      await Promise.all([waitForImage(wallImg), waitForImage(artworkImg)]);

      const naturalW = wallImg.naturalWidth;
      const naturalH = wallImg.naturalHeight;
      const maxDim = 2000;
      const ratio = Math.min(1, maxDim / Math.max(naturalW, naturalH));
      const exportW = Math.round(naturalW * ratio);
      const exportH = Math.round(naturalH * ratio);

      const canvas = document.createElement('canvas');
      canvas.width = exportW;
      canvas.height = exportH;
      const ctx = canvas.getContext('2d');

      ctx.drawImage(wallImg, 0, 0, exportW, exportH);

      const outerW = exportW * state.scale;
      const artCanvas = buildFramedArtworkCanvas(artworkImg, outerW);

      const cx = exportW * state.posX;
      const cy = exportH * state.posY;
      const shadowFactor = state.shadow / 100;
      const shadowCfg = {
        alpha: 0.6 * shadowFactor,
        color: `rgba(18, 16, 13, ${(0.6 * shadowFactor).toFixed(3)})`,
        blur: outerW * (0.04 + 0.09 * shadowFactor),
        offsetX: outerW * (0.006 + 0.014 * shadowFactor),
        offsetY: outerW * (0.02 + 0.05 * shadowFactor)
      };

      if (state.tilt === 0) {
        ctx.save();
        if (shadowCfg.alpha > 0) {
          ctx.shadowColor = shadowCfg.color;
          ctx.shadowBlur = shadowCfg.blur;
          ctx.shadowOffsetX = shadowCfg.offsetX;
          ctx.shadowOffsetY = shadowCfg.offsetY;
        }
        ctx.drawImage(artCanvas, cx - artCanvas.width / 2, cy - artCanvas.height / 2);
        ctx.restore();
      } else {
        drawTiltedArtwork(ctx, artCanvas, cx, cy, shadowCfg);
      }

      const fileSlug = currentArt ? currentArt.id : 'tac-pham';
      const fileName = `uom-tranh-${fileSlug}.png`;

      const triggerDownload = (href, revokeAfter = false) => {
        const link = document.createElement('a');
        link.href = href;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (revokeAfter) {
          setTimeout(() => URL.revokeObjectURL(href), 2000);
        }
      };

      if (canvas.toBlob) {
        await new Promise((resolve, reject) => {
          canvas.toBlob((blob) => {
            if (!blob) {
              reject(new Error('Không thể xuất dữ liệu ảnh.'));
              return;
            }
            const url = URL.createObjectURL(blob);
            triggerDownload(url, true);
            resolve();
          }, 'image/png');
        });
      } else {
        triggerDownload(canvas.toDataURL('image/png'));
      }

      setStatus('Đã tải xuống ảnh xem thử PNG.');
    } catch (error) {
      const msg =
        window.location.protocol === 'file:'
          ? 'Trình duyệt hạn chế xuất PNG khi mở trực tiếp từ ổ đĩa (file://). Hãy mở qua máy chủ web hoặc Cloudflare Pages.'
          : error?.message || 'Không thể tạo ảnh xem thử. Vui lòng thử lại.';
      setStatus(msg, true);
    } finally {
      exportBtn.disabled = false;
    }
  }

  function bindEvents() {
    if (wallImg) {
      wallImg.addEventListener('error', () => {
        const fallbackSrc = sampleRooms[0]?.src;
        if (fallbackSrc && wallImg.getAttribute('src') !== fallbackSrc) {
          state.isCustomRoom = false;
          state.roomSrc = fallbackSrc;
          wallImg.src = fallbackSrc;
          updateSampleRoomButtons();
          setStageAlert('Không thể hiển thị ảnh vừa chọn, đã quay lại ảnh tường mẫu.', true);
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', close);
    }

    if (uploadBtn && uploadInput) {
      uploadBtn.addEventListener('click', () => uploadInput.click());
      uploadInput.addEventListener('change', handleRoomFileChange);
    }

    frameBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.frame = btn.dataset.frame || 'none';
        updateFrameButtons();
        updateStageStyles();
      });
    });

    if (sizeRange) {
      sizeRange.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        state.scale = val / 100;
        if (sizeVal) sizeVal.textContent = `${val}%`;
        updateStageStyles();
      });
    }

    if (brightnessRange) {
      brightnessRange.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        state.brightness = val;
        if (brightnessVal) brightnessVal.textContent = `${val}%`;
        updateStageStyles();
      });
    }

    if (shadowRange) {
      shadowRange.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        state.shadow = val;
        if (shadowVal) shadowVal.textContent = `${val}%`;
        updateStageStyles();
      });
    }

    if (tiltRange) {
      tiltRange.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        state.tilt = val;
        if (tiltVal) tiltVal.textContent = formatTiltText(val);
        updateStageStyles();
      });
    }

    if (artworkLayer) {
      artworkLayer.addEventListener('pointerdown', startDrag);
      artworkLayer.addEventListener('pointermove', moveDrag);
      artworkLayer.addEventListener('pointerup', endDrag);
      artworkLayer.addEventListener('pointercancel', endDrag);
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', exportCompositePng);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', resetAdjustments);
    }

    document.addEventListener('keydown', (event) => {
      if (state.isOpen && event.key === 'Escape') {
        close();
      }
    });
  }

  renderSampleRooms();
  renderArtworkList();
  bindEvents();

  window.RoomPreview = {
    open,
    close
  };
})();
