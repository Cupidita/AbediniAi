export function mountCompanion({ chapters, track, getActiveChapter }) {
  const companion = document.getElementById("site-companion");
  const companionButton = companion && companion.querySelector(".companion-trigger");
  const companionBubble = companion && document.getElementById("companion-bubble");
  const companionTour = companion && document.getElementById("companion-tour");
  if (companion && companionButton && companionBubble && companionTour) {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tourCopy = [
      "از نوار تصویری پایین، چهار بخش اصلی را باز می‌کنی: شروع، خدمات، نمونه‌کارها و همکاری.",
      "هر بخش چهار کارت دارد. شمارهٔ بالای کارت فعال جای تو را نشان می‌دهد؛ چهار مسیر در هر صفحه، در مجموع شانزده مسیر اصلی.",
      "تب‌های هر کارت زیر همان ردیف‌اند. با اسکرول یا کشیدن در هر جهت، هر بار یک کارت جلو یا عقب می‌روی.",
      "نمونه‌کارها در بخش ۰۳ است. در بخش ۰۴، همکاری، دربارهٔ من، رزومه و راه تماس را پیدا می‌کنی."
    ];
    const tourStepLabel = document.getElementById("companion-tour-step");
    const tourCopyElement = document.getElementById("companion-tour-copy");
    const tourNext = companionTour.querySelector(".companion-tour-next");
    const tourPrev = companionTour.querySelector(".companion-tour-prev");
    const tourSkip = companionTour.querySelector(".companion-tour-skip");
    const tourClose = companionTour.querySelector(".companion-tour-close");
    const tourStorageKey = "abedini-ai-tour-v1";
    let tourOpen = false;
    let tourStepIndex = 0;
    const linePools = {
      dock: [
        "آخیش، اینجا جای خوبیه… ادامه بدین.",
        "رسیدیم! از اینجا مسیرها رو بهتر می‌بینم.",
        "اوه، ببخشید؛ حواستون پرت شد؟ بفرمایید ادامه بدین.",
        "چه سکوی نرمی! فکر کنم یه لحظه همین‌جا بمونم.",
        "شما انتخاب کنین؛ من نگهبان اینجام.",
        "فرود بی‌نقص بود… تقریباً!"
      ],
      toolbar: [
        "این تب رو خوب انتخاب کردین؛ ببینیم توش چه خبره.",
        "رسیدیم به چیزی که دنبالش بودین؟",
        "اوه، این گوشه رو می‌شناسم؛ دید بهتری داره.",
        "من مزاحم نمی‌شم، فقط مسیر رو نگاه می‌کنم.",
        "آخیش، اینجا راحت‌تره… شما ادامه بدین.",
        "یه فرود کوچولو و بی‌صدا!",
        "این یکی رنگش رو دوست دارم. شما هم؟"
      ],
      card: [
        "اوو، یه مسیر تازه باز شد! بذارین ببینم.",
        "آخیش، اینجا راحت‌تره… اوه، حواستون پرت شد؟ ادامه بدین.",
        "به‌موقع رسیدم که انتخابتون رو ببینم.",
        "از این بالا بهتر می‌تونم همراهی کنم.",
        "من این سکوی تازه رو تأیید می‌کنم!",
        "این انتخاب یه جای خوب برای فرود داشت."
      ],
      hello: [
        "سلام! من دنبال یه جای دنج می‌گشتم.",
        "پیدام کردین! حالا کجا بریم؟",
        "یه ذره شارژ گرفتم؛ آماده‌ام.",
        "ببخشید، داشتم نورام رو مرتب می‌کردم.",
        "من همه‌جا رو از نزدیک بررسی می‌کنم.",
        "من اینجام؛ آروم و بی‌عجله."
      ],
      follow: [
        "منم باهاتون میام؛ مسیر رو بلدم.",
        "اوه، بخش تازه! یه جا برام نگه دارین.",
        "رسیدم به سکوی بعدی؛ شما ادامه بدین.",
        "از اینجا هم حواسم به مسیر هست."
      ]
    };
    const lineBags = new Map();
    const gestures = ["react-wave", "react-peek", "react-wiggle", "react-twirl", "react-surprise"];
    let gestureBag = [];
    let previousLine = "";
    let currentAnimation = null;
    let currentAnchor = null;
    let roamTimer = 0;
    let speechTimer = 0;
    let gestureTimer = 0;
    let scrollSettleTimer = 0;
    let bubbleFrame = 0;
    let noticedResetTimer = 0;
    let gazeFrame = 0;
    let flightCount = 0;
    let lastUserActivity = performance.now();
    let lastNearReaction = 0;
    let gazePoint = null;

    function randomBetween(min, max) { return min + Math.random() * (max - min); }
    function shuffled(source) {
      const values = source.slice();
      for (let i = values.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = values[i]; values[i] = values[j]; values[j] = temp;
      }
      return values;
    }
    function nextLine(context) {
      const pool = linePools[context] || linePools.hello;
      let bag = lineBags.get(context) || [];
      if (!bag.length) bag = shuffled(pool);
      let line = bag.pop();
      if (line === previousLine && bag.length) { const replacement = bag.pop(); bag.unshift(line); line = replacement; }
      lineBags.set(context, bag);
      previousLine = line;
      return line;
    }
    function say(context, target, x, y) {
      if (tourOpen) return;
      window.clearTimeout(speechTimer);
      companionBubble.textContent = nextLine(context);
      companionBubble.setAttribute("aria-hidden", "true");
      if (!positionBubble(target, x, y)) {
        dismissWhisper();
        return;
      }
      companionBubble.setAttribute("aria-hidden", "false");
      companion.classList.add("has-line", "is-speaking");
      speechTimer = window.setTimeout(function () {
        dismissWhisper();
      }, 3900);
    }
    function dismissWhisper() {
      window.clearTimeout(speechTimer);
      if (bubbleFrame) cancelAnimationFrame(bubbleFrame);
      bubbleFrame = 0;
      companion.classList.remove("has-line", "is-speaking");
      companionBubble.setAttribute("aria-hidden", "true");
      companionBubble.textContent = "";
    }
    function repositionVisibleBubble() {
      if (!tourOpen && !companion.classList.contains("has-line")) return;
      const rect = companion.getBoundingClientRect();
      if (tourOpen) positionBubble(null, rect.left, rect.top, companionTour);
      else if (!positionBubble(currentAnchor, rect.left, rect.top, companionBubble)) dismissWhisper();
    }
    function scheduleBubbleReposition() {
      if ((!tourOpen && !companion.classList.contains("has-line")) || bubbleFrame) return;
      bubbleFrame = requestAnimationFrame(function () {
        bubbleFrame = 0;
        repositionVisibleBubble();
      });
    }
    function playGesture(className) {
      gestures.forEach(function (name) { companion.classList.remove(name); });
      window.clearTimeout(gestureTimer);
      void companion.offsetWidth;
      companion.classList.add(className);
      gestureTimer = window.setTimeout(function () { companion.classList.remove(className); }, 820);
    }
    function nextGesture() {
      if (!gestureBag.length) gestureBag = shuffled(gestures);
      return gestureBag.pop();
    }
    function colorFromTarget(target) {
      if (!target) return "#b9a2f2";
      const style = getComputedStyle(target);
      return style.getPropertyValue("--tab-accent").trim() ||
        style.getPropertyValue("--card-accent").trim() ||
        style.getPropertyValue("--chapter-accent").trim() || "#b9a2f2";
    }
    function clamp(value, low, high) { return Math.max(low, Math.min(high, value)); }
    function anchorPosition(target) {
      const box = target.getBoundingClientRect();
      const width = companion.getBoundingClientRect().width || 78;
      const height = companion.getBoundingClientRect().height || 78;
      let x = box.left + box.width / 2 - width / 2;
      let y = box.top - height + 8;
      if (window.innerWidth <= 760 && target.classList.contains("field-tab")) x = box.right - width;
      if (target.classList.contains("field-card") && box.top < 105) {
        x = box.left + Math.min(14, Math.max(5, box.width * .06));
        y = box.top + Math.max(54, (box.height - height) * .46);
      }
      x = clamp(x, 5, window.innerWidth - width - 5);
      y = clamp(y, 7, window.innerHeight - height - 8);
      return { x: x, y: y, top: box.top, bottom: box.bottom };
    }
    function findSafeRestSpot(slide) {
      if (window.innerWidth <= 760 || !slide) return null;
      const width = companion.offsetWidth || 78;
      const height = companion.offsetHeight || 78;
      const obstacles = Array.from(slide.querySelectorAll(".field-grid, .selection-band, .subnav-bar, .detail-copy, .visual-index, .visual-caption, .profile-panel, .about-profile"));
      const dock = document.querySelector(".chapter-dock");
      if (dock) obstacles.push(dock);
      const candidates = [];
      [72, 142, 224, 306].forEach(function (x) {
        [0.51, 0.57, 0.63, 0.68].forEach(function (ratio) {
          const y = clamp(window.innerHeight * ratio, 7, window.innerHeight - height - 8);
          const box = { left: x, right: x + width, top: y, bottom: y + height };
          const blocked = obstacles.some(function (element) {
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 && box.left < rect.right && box.right > rect.left && box.top < rect.bottom && box.bottom > rect.top;
          });
          if (!blocked && box.right < window.innerWidth - 16) candidates.push({ x: x, y: y });
        });
      });
      return candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;
    }
    function positionBubble(target, x, y, bubbleElement) {
      bubbleElement = bubbleElement || companionBubble;
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
      const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
      const padding = 10;
      const gap = 12;
      const bubbleWidth = bubbleElement.offsetWidth || Math.min(224, viewportWidth - padding * 2);
      const bubbleHeight = bubbleElement.offsetHeight || 48;
      const mascotRect = companion.getBoundingClientRect();
      const mascot = {
        left: Number.isFinite(x) ? x : mascotRect.left,
        top: Number.isFinite(y) ? y : mascotRect.top,
        right: (Number.isFinite(x) ? x : mascotRect.left) + mascotRect.width,
        bottom: (Number.isFinite(y) ? y : mascotRect.top) + mascotRect.height
      };
      const mascotClearance = inflateRect(mascot, 10);
      const targetVisibleRect = target && target.isConnected ? visibleRectForElement(target, viewportWidth, viewportHeight) : null;
      const targetRect = targetVisibleRect ? inflateRect(targetVisibleRect, 9) : null;
      const excluded = new Set([companion, companionBubble, companionTour, bubbleElement]);
      const obstacleSelector = bubbleElement === companionTour
        ? "button, a[href], input, select, textarea, summary, [role='button'], [role='tab'], [role='menuitem'], [data-whisper-obstacle], .chapter-dock"
        : "button, a[href], input, select, textarea, summary, [role='button'], [role='tab'], [role='menuitem'], [data-whisper-obstacle], h1, h2, h3, h4, p, li, label, small, strong, em, span, time, dt, dd, figcaption, blockquote, .field-card, .field-tab, .field-route-number, .field-name, .field-caption, .selection-overline, .subnav-label, .detail-kicker, .deliverables, .detail-outcome, .visual-index, .visual-caption";
      const obstacles = Array.from(document.querySelectorAll(obstacleSelector)).reduce(function (rects, element) {
        if (element.closest("#site-companion") || element.closest("[aria-hidden='true']")) return rects;
        if (excluded.has(element)) return rects;
        const rect = visibleRectForElement(element, viewportWidth, viewportHeight);
        if (!rect || rect.right - rect.left < 1 || rect.bottom - rect.top < 1) return rects;
        const isControl = element.matches("button, a[href], input, select, textarea, summary, [role='button'], [role='tab'], [role='menuitem']");
        rects.push(inflateRect(rect, isControl ? 9 : 5));
        return rects;
      }, []);
      const inSafeViewport = function (box) {
        return box.left >= padding && box.top >= padding && box.right <= viewportWidth - padding && box.bottom <= viewportHeight - padding;
      };
      const collides = function (box) {
        if (!inSafeViewport(box) || overlaps(box, mascotClearance)) return true;
        if (targetRect && overlaps(box, targetRect)) return true;
        return obstacles.some(function (obstacle) { return overlaps(box, obstacle); });
      };
      const mascotCenterX = (mascot.left + mascot.right) / 2;
      const mascotCenterY = (mascot.top + mascot.bottom) / 2;
      const candidates = [];
      const seen = new Set();
      function addCandidate(side, left, top) {
        left = clamp(left, padding, viewportWidth - bubbleWidth - padding);
        top = clamp(top, padding, viewportHeight - bubbleHeight - padding);
        const key = Math.round(left) + ":" + Math.round(top);
        if (seen.has(key)) return;
        seen.add(key);
        const box = { left: left, top: top, right: left + bubbleWidth, bottom: top + bubbleHeight };
        if (collides(box)) return;
        const centerX = left + bubbleWidth / 2;
        const centerY = top + bubbleHeight / 2;
        const sideBias = side === "above" ? 0 : side === "right" || side === "left" ? 8 : 14;
        candidates.push({ side: side, left: left, top: top, score: Math.hypot(centerX - mascotCenterX, centerY - mascotCenterY) + sideBias });
      }
      const centeredLeft = mascotCenterX - bubbleWidth / 2;
      const centeredTop = mascotCenterY - bubbleHeight / 2;
      [centeredLeft, mascot.left, mascot.right - bubbleWidth].forEach(function (left) {
        addCandidate("above", left, mascot.top - bubbleHeight - gap);
        addCandidate("below", left, mascot.bottom + gap);
      });
      [mascot.top - bubbleHeight / 2, centeredTop, mascot.bottom - bubbleHeight / 2].forEach(function (top) {
        addCandidate("right", mascot.right + gap, top);
        addCandidate("left", mascot.left - bubbleWidth - gap, top);
      });
      let best = candidates.sort(function (a, b) { return a.score - b.score; })[0] || null;

      // If all four nearby sides are busy, search the viewport for the closest clear rectangle.
      if (!best && bubbleWidth <= viewportWidth - padding * 2 && bubbleHeight <= viewportHeight - padding * 2) {
        const stepX = viewportWidth < 520 ? 12 : 22;
        const stepY = viewportHeight < 600 ? 12 : 20;
        for (let top = padding; top <= viewportHeight - bubbleHeight - padding; top += stepY) {
          for (let left = padding; left <= viewportWidth - bubbleWidth - padding; left += stepX) {
            const box = { left: left, top: top, right: left + bubbleWidth, bottom: top + bubbleHeight };
            if (collides(box)) continue;
            const centerX = left + bubbleWidth / 2;
            const centerY = top + bubbleHeight / 2;
            const isAbove = box.bottom <= mascot.top;
            const isBelow = box.top >= mascot.bottom;
            const isRight = box.left >= mascot.right;
            const side = isAbove ? "above" : isBelow ? "below" : isRight ? "right" : "left";
            const score = Math.hypot(centerX - mascotCenterX, centerY - mascotCenterY) + (side === "above" ? 0 : side === "below" ? 14 : 8);
            if (!best || score < best.score) best = { side: side, left: left, top: top, score: score };
          }
        }
      }
      if (!best) return false;

      bubbleElement.style.left = (best.left - mascot.left).toFixed(1) + "px";
      bubbleElement.style.top = (best.top - mascot.top).toFixed(1) + "px";
      bubbleElement.style.right = "auto";
      bubbleElement.style.bottom = "auto";
      const tailX = clamp(mascotCenterX - best.left, 12, bubbleWidth - 12);
      const tailY = clamp(mascotCenterY - best.top, 12, bubbleHeight - 12);
      bubbleElement.style.setProperty("--bubble-tail-x", tailX.toFixed(1) + "px");
      bubbleElement.style.setProperty("--bubble-tail-y", tailY.toFixed(1) + "px");
      bubbleElement.classList.remove("bubble-below", "bubble-side-left", "bubble-side-right");
      bubbleElement.classList.toggle("bubble-below", best.side === "below");
      bubbleElement.classList.toggle("bubble-side-left", best.side === "left");
      bubbleElement.classList.toggle("bubble-side-right", best.side === "right");
      return true;
    }
    function renderTourStep() {
      tourStepLabel.textContent = String(tourStepIndex + 1).padStart(2, "0") + " / " + String(tourCopy.length).padStart(2, "0");
      tourCopyElement.textContent = tourCopy[tourStepIndex];
      tourPrev.hidden = tourStepIndex === 0;
      tourNext.textContent = tourStepIndex === tourCopy.length - 1 ? "شروع کنیم" : "بعدی";
    }
    function positionTour() {
      if (!tourOpen) return;
      const rect = companion.getBoundingClientRect();
      if (!positionBubble(null, rect.left, rect.top, companionTour)) {
        const width = companionTour.offsetWidth || Math.min(310, window.innerWidth - 24);
        const height = companionTour.offsetHeight || 190;
        const left = clamp((window.innerWidth - width) / 2, 10, window.innerWidth - width - 10);
        const top = clamp(window.innerHeight - height - 24, 10, window.innerHeight - height - 10);
        companionTour.style.left = (left - rect.left) + "px";
        companionTour.style.top = (top - rect.top) + "px";
        companionTour.style.right = "auto";
        companionTour.style.bottom = "auto";
      }
    }
    function openTour() {
      tourStepIndex = 0;
      renderTourStep();
      tourOpen = true;
      window.clearTimeout(roamTimer);
      companionTour.hidden = false;
      companionTour.setAttribute("aria-hidden", "false");
      companion.classList.add("is-guiding");
      window.requestAnimationFrame(positionTour);
    }
    function closeTour() {
      if (!tourOpen) return;
      tourOpen = false;
      companionTour.hidden = true;
      companionTour.setAttribute("aria-hidden", "true");
      companion.classList.remove("is-guiding");
      try { window.localStorage.setItem(tourStorageKey, "done"); } catch (error) { /* Storage may be disabled. */ }
      scheduleRoam();
    }
    function advanceTour() {
      if (tourStepIndex >= tourCopy.length - 1) { closeTour(); return; }
      tourStepIndex += 1;
      renderTourStep();
      window.requestAnimationFrame(positionTour);
    }
    tourNext.addEventListener("click", advanceTour);
    tourPrev.addEventListener("click", function () {
      tourStepIndex = Math.max(0, tourStepIndex - 1);
      renderTourStep();
      window.requestAnimationFrame(positionTour);
    });
    tourSkip.addEventListener("click", closeTour);
    tourClose.addEventListener("click", closeTour);
    window.addEventListener("keydown", function (event) {
      if (tourOpen && event.key === "Escape") { event.preventDefault(); closeTour(); }
    });
    function inflateRect(rect, amount) {
      return { left: rect.left - amount, top: rect.top - amount, right: rect.right + amount, bottom: rect.bottom + amount };
    }
    function overlaps(a, b) {
      return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    }
    function visibleRectForElement(element, viewportWidth, viewportHeight) {
      if (!element.getClientRects().length) return null;
      const rect = element.getBoundingClientRect();
      const clip = { left: 0, top: 0, right: viewportWidth, bottom: viewportHeight };
      let ancestor = element;
      while (ancestor && ancestor !== document.body) {
        const style = getComputedStyle(ancestor);
        if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return null;
        if (/(auto|scroll|hidden|clip|overlay)/.test(style.overflowX) || /(auto|scroll|hidden|clip|overlay)/.test(style.overflowY)) {
          const bounds = ancestor.getBoundingClientRect();
          if (/(auto|scroll|hidden|clip|overlay)/.test(style.overflowX)) {
            clip.left = Math.max(clip.left, bounds.left);
            clip.right = Math.min(clip.right, bounds.right);
          }
          if (/(auto|scroll|hidden|clip|overlay)/.test(style.overflowY)) {
            clip.top = Math.max(clip.top, bounds.top);
            clip.bottom = Math.min(clip.bottom, bounds.bottom);
          }
        }
        ancestor = ancestor.parentElement;
      }
      const visibleRect = {
        left: Math.max(rect.left, clip.left),
        top: Math.max(rect.top, clip.top),
        right: Math.min(rect.right, clip.right),
        bottom: Math.min(rect.bottom, clip.bottom)
      };
      return visibleRect.right > visibleRect.left && visibleRect.bottom > visibleRect.top ? visibleRect : null;
    }
    function setPosition(x, y) {
      companion.style.setProperty("--companion-x", x.toFixed(1) + "px");
      companion.style.setProperty("--companion-y", y.toFixed(1) + "px");
    }
    function settleAt(x, y, target, userInitiated, gesture) {
      setPosition(x, y);
      companion.classList.remove("is-flying");
      companion.classList.add("is-landed");
      window.setTimeout(function () { companion.classList.remove("is-landed"); }, 500);
      if (target) companion.style.setProperty("--companion-accent", colorFromTarget(target));
      currentAnchor = target || null;
      if (userInitiated && gesture) playGesture(gesture);
      if (!motionPreference.matches) scheduleRoam();
    }
    function flyTo(target, context, userInitiated, explicitPosition) {
      dismissWhisper();
      if (userInitiated) lastUserActivity = performance.now();
      const currentRect = companion.getBoundingClientRect();
      const startX = currentRect.left;
      const startY = currentRect.top;
      if (currentAnimation) {
        companion.style.setProperty("--companion-x", startX + "px");
        companion.style.setProperty("--companion-y", startY + "px");
        currentAnimation.cancel();
        currentAnimation = null;
      }
      const goal = explicitPosition || (target ? anchorPosition(target) : { x: startX, y: startY });
      const sameAnchor = target && target === currentAnchor;
      if (target) companion.style.setProperty("--companion-accent", colorFromTarget(target));
      if (sameAnchor || motionPreference.matches || !companion.animate) {
        if (sameAnchor) playGesture(nextGesture());
        settleAt(goal.x, goal.y, target, userInitiated && !sameAnchor, userInitiated && !sameAnchor ? nextGesture() : "");
        if (userInitiated) say(context, target, goal.x, goal.y);
        return;
      }

      const height = companion.offsetHeight || 78;
      const distance = Math.hypot(goal.x - startX, goal.y - startY);
      if (distance < 12) {
        settleAt(goal.x, goal.y, target, userInitiated, userInitiated ? nextGesture() : "");
        if (userInitiated) say(context, target, goal.x, goal.y);
        return;
      }
      flightCount += 1;
      const direction = goal.x < startX ? "left" : "right";
      companion.dataset.flightDirection = direction;
      companion.classList.remove("is-landed");
      companion.classList.add("is-flying", "is-ready");
      const duration = clamp(670 + distance * .21 + randomBetween(0, 110), 760, 1240);
      const arc = Math.min(68, Math.max(26, distance * .105));
      let arcDirection = flightCount % 2 ? -1 : 1;
      if (goal.y + height + arc > window.innerHeight - 84) arcDirection = -1;
      const angle = direction === "left" ? -1 : 1;
      const keyframes = [0, .24, .56, .82, 1].map(function (t, index) {
        const inverse = 1 - t;
        const x = startX * inverse + goal.x * t;
        const y = startY * inverse + goal.y * t - arcDirection * arc * 4 * t * inverse;
        const rotations = [0, angle * 6, angle * 2, -angle * 4, 0];
        const scaleX = [1, 1.09, 1.035, .98, 1][index];
        return { offset: t, transform: "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotate(" + rotations[index] + "deg) scaleX(" + scaleX + ")" };
      });
      companion.style.setProperty("--companion-x", startX + "px");
      companion.style.setProperty("--companion-y", startY + "px");
      const animation = companion.animate(keyframes, { duration: duration, easing: "cubic-bezier(.22,.76,.19,1)", fill: "forwards" });
      currentAnimation = animation;
      const gesture = userInitiated ? nextGesture() : "";
      animation.onfinish = function () {
        if (currentAnimation !== animation) return;
        currentAnimation = null;
        animation.cancel();
        settleAt(goal.x, goal.y, target, userInitiated, gesture);
        if (userInitiated) say(context, target, goal.x, goal.y);
      };
    }
    function scheduleRoam() {
      window.clearTimeout(roamTimer);
      if (tourOpen || motionPreference.matches || document.hidden || window.innerWidth <= 760 || companion.contains(document.activeElement)) return;
      roamTimer = window.setTimeout(function () {
        if (tourOpen || document.hidden || performance.now() - lastUserActivity < 18000 || companion.contains(document.activeElement)) {
          scheduleRoam(); return;
        }
        const slide = chapters[Math.max(0, getActiveChapter())];
        const spot = findSafeRestSpot(slide);
        if (!spot) { scheduleRoam(); return; }
        const current = companion.getBoundingClientRect();
        if (Math.abs(spot.x - current.left) < 24 && Math.abs(spot.y - current.top) < 24) { scheduleRoam(); return; }
        flyTo(null, "", false, spot);
      }, randomBetween(23000, 33000));
    }

    setPosition(window.innerWidth <= 760 ? 6 : 72, window.innerWidth <= 760 ? window.innerHeight * .52 : window.innerHeight * .55);
    window.requestAnimationFrame(function () {
      const safeSpot = findSafeRestSpot(chapters[Math.max(0, getActiveChapter())] || chapters[0]);
      if (safeSpot) setPosition(safeSpot.x, safeSpot.y);
      companion.classList.add("is-ready");
    });
    scheduleRoam();

    window.setTimeout(function () {
      let seen = false;
      try { seen = window.localStorage.getItem(tourStorageKey) === "done"; } catch (error) { seen = false; }
      if (!seen) openTour();
    }, 900);

    companionButton.addEventListener("click", function () {
      lastUserActivity = performance.now();
      if (tourOpen) { advanceTour(); playGesture(nextGesture()); return; }
      const rect = companion.getBoundingClientRect();
      say("hello", currentAnchor, rect.left, rect.top);
      playGesture(nextGesture());
      scheduleRoam();
    });
    document.addEventListener("click", function (event) {
      const origin = event.target instanceof Element ? event.target : event.target.parentElement;
      if (!origin || origin.closest("#site-companion")) return;
      if (tourOpen) return;
      const target = origin.closest(".chapter-dock-link, .field-tab, .field-card, .detail-action");
      if (!target) return;
      const context = target.matches(".chapter-dock-link") ? "dock" : target.matches(".field-card") ? "card" : "toolbar";
      flyTo(target, context, true);
    });
    window.addEventListener("pointermove", function (event) {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      lastUserActivity = performance.now();
      gazePoint = { x: event.clientX, y: event.clientY };
      if (gazeFrame) return;
      gazeFrame = window.requestAnimationFrame(function () {
        gazeFrame = 0;
        const rect = companion.getBoundingClientRect();
        const dx = gazePoint.x - (rect.left + rect.width / 2);
        const dy = gazePoint.y - (rect.top + rect.height * .42);
        const distance = Math.hypot(dx, dy);
        const gazeX = clamp(dx / 95, -1.25, 1.25);
        const gazeY = clamp(dy / 115, -1, 1);
        companion.style.setProperty("--gaze-x", gazeX.toFixed(2) + "px");
        companion.style.setProperty("--gaze-y", gazeY.toFixed(2) + "px");
        companion.classList.toggle("is-noticed", distance < 145 && !companion.classList.contains("is-flying"));
        if (distance < 84 && !tourOpen && !companion.contains(document.activeElement) && !companion.classList.contains("is-flying") && performance.now() - lastNearReaction > 6200) {
          lastNearReaction = performance.now();
          playGesture(nextGesture());
        }
      });
    }, { passive: true });
    document.addEventListener("pointerdown", function (event) {
      if (event.target instanceof Element && event.target.closest("#site-companion")) return;
      if (event.pointerType !== "touch" && event.pointerType !== "pen") return;
      const rect = companion.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2));
      if (distance < 78 && performance.now() - lastNearReaction > 1400) {
        lastNearReaction = performance.now();
        playGesture(nextGesture());
      }
    }, { passive: true });
    track.addEventListener("scroll", function () {
      window.clearTimeout(scrollSettleTimer);
      scheduleBubbleReposition();
      scrollSettleTimer = window.setTimeout(function () {
        if (currentAnchor && currentAnchor.closest(".story-slide")) {
          const box = currentAnchor.getBoundingClientRect();
          if (box.right < 0 || box.left > window.innerWidth) {
            const activeLink = document.querySelector('.chapter-dock-link[data-dock-section="' + chapters[getActiveChapter()]?.id + '"]');
            if (activeLink) flyTo(activeLink, "follow", true);
          }
        }
      }, 260);
    }, { passive: true });
    window.addEventListener("scroll", function () {
      scheduleBubbleReposition();
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (currentAnimation) {
        const rect = companion.getBoundingClientRect();
        currentAnimation.cancel(); currentAnimation = null;
        companion.classList.remove("is-flying");
        setPosition(clamp(rect.left, 5, window.innerWidth - companion.offsetWidth - 5), clamp(rect.top, 7, window.innerHeight - companion.offsetHeight - 8));
      }
      if (currentAnchor && currentAnchor.isConnected) {
        const point = anchorPosition(currentAnchor);
        setPosition(point.x, point.y);
      } else {
        const rect = companion.getBoundingClientRect();
        setPosition(clamp(rect.left, 5, window.innerWidth - companion.offsetWidth - 5), clamp(rect.top, 7, window.innerHeight - companion.offsetHeight - 8));
      }
      repositionVisibleBubble();
    }, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) window.clearTimeout(roamTimer);
      else scheduleRoam();
    });
    motionPreference.addEventListener("change", function (event) {
      if (event.matches) {
        window.clearTimeout(roamTimer);
        if (currentAnimation) {
          const rect = companion.getBoundingClientRect();
          currentAnimation.cancel(); currentAnimation = null;
          companion.classList.remove("is-flying");
          if (currentAnchor && currentAnchor.isConnected) {
            const point = anchorPosition(currentAnchor); setPosition(point.x, point.y);
          } else setPosition(rect.left, rect.top);
        }
      } else scheduleRoam();
    });
  }


}
