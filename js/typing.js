/**
 * Smooth animated typing effect for the hero section.
 */
(function initTypingEffect() {
  const target = document.getElementById("typing-text");
  if (!target) return;

  const phrases = [
    "AI & Machine Learning Student / Developer",
    "Building Intelligent Applications & Agents",
    "Exploring Web, Android & IoT Ecosystems",
    "Turning Ideas into Clean, Scalable Code",
  ];

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    target.textContent = phrases[0];
    return;
  }

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function tick() {
    const current = phrases[phraseIdx];

    if (isDeleting) {
      charIdx = Math.max(0, charIdx - 1);
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        window.setTimeout(tick, 380);
        return;
      }
      window.setTimeout(tick, 28);
    } else {
      charIdx = Math.min(current.length, charIdx + 1);
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        window.setTimeout(tick, 1900);
        return;
      }
      window.setTimeout(tick, 48);
    }
  }

  tick();
})();
