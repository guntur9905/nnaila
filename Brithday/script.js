(function () {
  const openBtn = document.getElementById("openBtn");
  const main = document.getElementById("main");
  const loading = document.getElementById("loading");
  const music = document.getElementById("music");
  const slide = document.getElementById("slide");

  if (!openBtn) {
    console.error("Element #openBtn tidak ditemukan.");
    return;
  }

  const photos = [
    "foto1.jpeg",
    "foto2.jpeg",
    "foto3.jpeg",
    "foto4.jpeg",
  ].filter(Boolean);

  let index = 0;
  let sliderInterval = null;

  function setSlide(src) {
    if (!slide) return;
    slide.style.display = "";
    slide.src = src;
    slide.onerror = () => {
      // jika sumber gambar tidak ditemukan, sembunyikan slider
      slide.style.display = "none";
    };
  }

  function startSlider() {
    if (!slide || photos.length === 0) return;

    setSlide(photos[0]);

    sliderInterval = setInterval(() => {
      index = (index + 1) % photos.length;
      setSlide(photos[index]);
    }, 3000);
  }

  function typingEffect() {
    const text = `Selamat ulang tahun ❤️\n\nSemoga di usia yang baru ini kamu selalu diberikan kesehatan, kebahagiaan, dan semua impianmu dapat tercapai.\n\nTerima kasih sudah menjadi orang yang spesial.\n\nSemoga hari ini menjadi hari yang paling indah untukmu. 🎂🎉`;

    const typing = document.getElementById("typing");
    if (!typing) return;

    typing.textContent = "";
    let i = 0;

    const interval = setInterval(() => {
      typing.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(interval);
      }
    }, 40);
  }

  function confetti() {
    const count = 30;
    const particles = [];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.textContent = "🎉";
      Object.assign(el.style, {
        position: "fixed",
        left: Math.random() * 100 + "%",
        top: "-30px",
        fontSize: `${12 + Math.random() * 28}px`,
        pointerEvents: "none",
        transform: "translateY(0) rotate(0deg)",
        zIndex: 9999,
      });
      document.body.appendChild(el);

      particles.push({
        el,
        y: -30,
        speed: 1 + Math.random() * 3,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8,
      });
    }

    function animate() {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y += p.speed;
        p.rot += p.rotSpeed;
        p.el.style.transform = `translateY(${p.y}px) rotate(${p.rot}deg)`;

        if (p.y > window.innerHeight + 50) {
          p.el.remove();
          particles.splice(i, 1);
        }
      }

      if (particles.length > 0) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  function openHandler() {
    if (loading) loading.style.display = "none";
    if (main) main.style.display = "block";

    if (music) {
      music.play().catch(() => {
        console.log("Autoplay diblokir — gunakan kontrol audio jika perlu.");
      });
    }

    startSlider();
    typingEffect();
    confetti();

    openBtn.disabled = true;
    openBtn.removeEventListener("click", openHandler);
  }

  openBtn.addEventListener("click", openHandler);
})();