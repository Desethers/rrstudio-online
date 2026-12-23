import gsap from "gsap";

/* Task cards on a wheel whose centre sits far below the section. Scrolling the page rolls it,
 * and it can be dragged sideways. The set is repeated once so the arc never runs out. */
export function initTaskWheel(wheel) {
  if (!wheel) return;
  const originals = [...wheel.querySelectorAll(".task-card")];
  const copies = originals.map(card => {
    const copy = card.cloneNode(true);
    copy.tabIndex = -1;
    copy.setAttribute("aria-hidden", "true");
    return copy;
  });
  wheel.append(...copies);
  const cards = [...originals, ...copies];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const centre = 3; // "Publish an exhibition" faces the reader when the wheel is centred.
  const OVERLAP = 70; // At the foot of the cards; less at the top, where the arc is wider.
  const ROLL = 3; // Cards rolled past while the section crosses the screen.
  const wheelState = { angle: 0 };
  let radius = 2100;
  let step = 12;
  let scrolled = 0;
  let dragged = 0;
  let pointer = null;
  let visible = false;

  // A loose hand: no card sits exactly on the arc.
  const TILTS = [-2.6, 1.8, -1.4, 2.4, -2, 1.2, -1.8, 2.8];
  const HEIGHTS = [10, -8, 4, 0, -10, 12, -4, 8];
  const loose = cards.map((_, index) => ({
    tilt: TILTS[index % TILTS.length],
    height: HEIGHTS[index % HEIGHTS.length],
    lift: 0,
    x: 0, y: 0, speedX: 0, speedY: 0, pushX: 0, pushY: 0,
  }));
  const mouse = { x: -9999, y: -9999, moveX: 0, moveY: 0 };
  let hovered = -1;
  let cardMiddle = 220; // From the top of the wheel to the middle of the card facing the reader.
  let arc = 1910; // From the hub to the middle of a card.

  const render = () => {
    const half = cards.length * step / 2;
    cards.forEach((card, index) => {
      const own = loose[index];
      const angle = gsap.utils.wrap(-half, half, (index - centre) * step + wheelState.angle);
      const turn = angle * Math.PI / 180;
      const reach = arc - own.height + own.lift;
      own.baseX = Math.sin(turn) * reach;
      own.baseY = arc - Math.cos(turn) * reach;
      gsap.set(card, {
        x: own.baseX + own.x,
        y: own.baseY + own.y,
        // Cards lean into the push, then straighten up as they come to rest.
        rotation: angle + own.tilt - gsap.utils.clamp(-12, 12, (own.speedX - own.speedY) * .25),
        // The card facing the reader lies on top, its neighbours tuck underneath.
        zIndex: index === hovered ? 200 : 100 - Math.round(Math.abs(angle)),
        autoAlpha: Math.abs(angle) > 75 ? 0 : 1,
      });
    });
  };

  // The mouse shoves the cards it passes over and a damped spring brings each one home.
  let frames = 0;
  const spring = (_time, delta) => {
    if (!visible || reduced.matches) return;
    frames = Math.min(3, frames + delta / (1000 / 60));
    if (frames < 1) return;
    const box = wheel.getBoundingClientRect();
    let moving = false;
    for (; frames >= 1; frames -= 1) {
      for (const own of loose) {
        own.pushX *= .9;
        own.pushY *= .9;
        own.x += own.pushX;
        own.y += own.pushY;
        own.speedX = own.speedX * .8 - own.x * .05;
        own.speedY = own.speedY * .8 - own.y * .05;
        own.x += own.speedX;
        own.y += own.speedY;
        if (mouse.moveX || mouse.moveY) {
          const dx = (mouse.x - box.left - box.width / 2 - own.baseX - own.x) / innerWidth * 2;
          const dy = (mouse.y - box.top - cardMiddle - own.baseY - own.y) / innerHeight * 2;
          const force = Math.max(0, 1 - Math.hypot(dx, dy)) ** 6 * .4;
          own.pushX += mouse.moveX * force;
          own.pushY += mouse.moveY * force;
        }
        if (Math.abs(own.x) + Math.abs(own.y) + Math.abs(own.speedX) + Math.abs(own.speedY) + Math.abs(own.pushX) + Math.abs(own.pushY) > .05) moving = true;
        else own.x = own.y = own.speedX = own.speedY = own.pushX = own.pushY = 0;
      }
      mouse.moveX = mouse.moveY = 0;
    }
    if (moving) render();
  };
  gsap.ticker.add(spring);
  addEventListener("pointermove", event => {
    if (!visible || event.pointerType !== "mouse") return;
    // While the wheel is held, the cards follow the hand instead.
    if (!pointer && mouse.x > -9999) {
      mouse.moveX += event.clientX - mouse.x;
      mouse.moveY += event.clientY - mouse.y;
    }
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  }, { passive: true });

  // The card under the mouse, or focused with the keyboard, rises off the arc with a bounce.
  const raise = index => {
    if (index === hovered) return;
    hovered = index;
    loose.forEach((own, position) => {
      const lift = position === index ? 30 : 0;
      if (!lift && !own.lift && !gsap.isTweening(own)) return;
      gsap.to(own, { lift, duration: reduced.matches ? 0 : .7, ease: lift ? "back.out(2.6)" : "power3.out", overwrite: true, onUpdate: render });
    });
    cards.forEach((card, position) => card.classList.toggle("is-raised", position === index));
    render();
  };
  cards.forEach((card, index) => {
    card.addEventListener("pointerenter", event => { if (event.pointerType === "mouse" && !pointer?.moved) raise(index); });
    card.addEventListener("pointerleave", () => { if (hovered === index) raise(-1); });
  });

  const roll = (duration = .9) => {
    const angle = scrolled + dragged;
    if (reduced.matches || !duration) {
      gsap.killTweensOf(wheelState);
      wheelState.angle = angle;
      return render();
    }
    gsap.to(wheelState, { angle, duration, ease: "power3.out", overwrite: true, onUpdate: render });
  };
  const readScroll = () => {
    if (reduced.matches) return 0;
    const box = wheel.getBoundingClientRect();
    const progress = gsap.utils.clamp(0, 1, (innerHeight - box.top) / (innerHeight + box.height));
    return (.5 - progress) * ROLL * step;
  };
  const layout = () => {
    const phone = innerWidth <= 640;
    radius = phone ? 1200 : Math.max(2100, innerWidth * 1.5);
    const { offsetWidth: width, offsetHeight: height, offsetTop: top } = originals[0];
    const previous = step;
    step = 2 * Math.asin((width - OVERLAP) / 2 / (radius - height)) * 180 / Math.PI;
    dragged *= step / previous;
    // Room for the cards that reach the edges of the screen, lower on the arc.
    const edge = Math.asin(Math.min(1, innerWidth / 2 / radius));
    wheel.style.height = Math.round(top + height + (radius - height) * (1 - Math.cos(edge)) + width / 2 * Math.sin(edge) + 34) + "px";
    cardMiddle = top + height / 2;
    arc = radius - height / 2;
    gsap.set(cards, { xPercent: -50, transformOrigin: "50% 50%" });
    scrolled = readScroll();
    dragged = settle(scrolled + dragged) - scrolled;
    roll(0);
  };

  // Whenever the wheel comes to rest, one card faces the reader.
  const settle = angle => Math.round(angle / step) * step;
  let rest;
  const faceCard = () => {
    if (pointer) return;
    dragged = settle(scrolled + dragged) - scrolled;
    roll(.8);
  };

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { rootMargin: "20% 0px" }).observe(wheel);
  addEventListener("scroll", () => {
    if (!visible) return;
    scrolled = readScroll();
    roll();
    clearTimeout(rest);
    rest = setTimeout(faceCard, 160);
  }, { passive: true });
  let width = innerWidth;
  addEventListener("resize", () => {
    // Phone browsers also resize vertically when their toolbar hides.
    if (innerWidth === width) return;
    width = innerWidth;
    layout();
  });

  const toDegrees = pixels => pixels / (radius - originals[0].offsetHeight / 2) * 180 / Math.PI;
  let suppressClick = false;
  wheel.addEventListener("pointerdown", event => {
    if (event.button) return;
    suppressClick = false;
    clearTimeout(rest);
    pointer = { id: event.pointerId, x: event.clientX, last: event.clientX, time: event.timeStamp, speed: 0, from: dragged, moved: false };
  });
  wheel.addEventListener("pointermove", event => {
    if (!pointer || event.pointerId !== pointer.id) return;
    const distance = event.clientX - pointer.x;
    if (!pointer.moved) {
      if (Math.abs(distance) < 6) return;
      pointer.moved = true;
      wheel.setPointerCapture(event.pointerId);
      wheel.classList.add("is-dragging");
      raise(-1);
    }
    const elapsed = Math.max(1, event.timeStamp - pointer.time);
    pointer.speed = pointer.speed * .6 + (event.clientX - pointer.last) / elapsed * .4;
    pointer.last = event.clientX;
    pointer.time = event.timeStamp;
    dragged = pointer.from + toDegrees(distance);
    roll(.25);
  });
  const release = event => {
    if (!pointer || event.pointerId !== pointer.id) return;
    const { moved, speed, time } = pointer;
    pointer = null;
    if (!moved) return;
    wheel.classList.remove("is-dragging");
    suppressClick = true;
    // Let it roll on, then stop with a card facing the reader.
    const momentum = event.timeStamp - time < 80 ? gsap.utils.clamp(-2 * step, 2 * step, toDegrees(speed * 260)) : 0;
    dragged = settle(scrolled + dragged + momentum) - scrolled;
    roll(1.1);
  };
  wheel.addEventListener("pointerup", release);
  wheel.addEventListener("pointercancel", release);
  wheel.addEventListener("click", event => {
    if (!suppressClick) return;
    event.preventDefault();
    suppressClick = false;
  }, true);
  // Keyboard: bring the focused card to the top of the wheel.
  originals.forEach((card, index) => card.addEventListener("focus", () => {
    if (!card.matches(":focus-visible")) return;
    raise(index);
    const turn = cards.length * step;
    const target = (centre - index) * step;
    const current = scrolled + dragged;
    dragged = target + Math.round((current - target) / turn) * turn - scrolled;
    roll(.6);
  }));
  originals.forEach((card, index) => card.addEventListener("blur", () => { if (hovered === index) raise(-1); }));

  layout();
}
