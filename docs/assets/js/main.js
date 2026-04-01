const PLOT_COORDS = [56.626901436027, -5.305677031588];

function initMap() {
  const map = L.map("map", { scrollWheelZoom: true }).setView(PLOT_COORDS, 14);

  const darkLayer = L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    maxZoom: 19});

  const lightLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19
  });

  darkLayer.addTo(map);

  L.control
    .layers(
      {
        Sombre: darkLayer,
        Clair: lightLayer,
      },
      {},
      { position: "topright", collapsed: false }
    )
    .addTo(map);

  const crownIcon = L.divIcon({
    className: "crown-marker-wrapper",
    html: '<div class="crown-marker" aria-hidden="true">👑</div>',
    iconSize: [40, 40],
    iconAnchor: [20, 34],
    popupAnchor: [0, -28],
  });

  const marker = L.marker(PLOT_COORDS, { icon: crownIcon }).addTo(map);
  marker.bindPopup(
    "<strong>Parcelle V15876</strong><br/>Lady Valentine Josse <span aria-label='bisou'>👑</span>",
  );
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function initConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  const colors = ["#f7c6d6", "#f18fb0", "#f8e2a8", "#b2d8ff", "#e8edf8"];
  const particles = [];
  const count = 120;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function makeParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      size: 4 + Math.random() * 8,
      speedY: 1.2 + Math.random() * 2.2,
      drift: -1 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
    };
  }

  function seedParticles() {
    particles.length = 0;
    for (let i = 0; i < count; i += 1) {
      particles.push(makeParticle());
    }
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.y += p.speedY;
      p.x += p.drift;
      p.rot += 0.05;

      if (p.y > canvas.height + 10) {
        p.y = -15;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      ctx.restore();
    });

    requestAnimationFrame(render);
  }

  window.addEventListener("resize", resize);
  resize();
  seedParticles();
  render();
}

window.addEventListener("DOMContentLoaded", () => {
  initMap();
  initReveal();
  initConfetti();
});
