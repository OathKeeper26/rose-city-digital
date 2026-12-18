const faders = document.querySelectorAll('.fade-in');

    const toggleVisibility = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    };

    const observer = new IntersectionObserver(toggleVisibility, {
      threshold: 0.2,
    });

    faders.forEach(fader => {
      observer.observe(fader);
    });

    // particles.js config
    particlesJS("particles-js", {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: "#1694A2" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 150, color: "#1694A2", opacity: 0.2, width: 1 },
        move: {
          enable: true,
          speed: 1.5,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });

    const modal = document.getElementById('imgModal');
    const modalImg = document.getElementById('modalImg');

    document.querySelectorAll('.images img').forEach(img => {
      img.addEventListener('click', () => {
        modal.style.display = 'flex';
        modalImg.src = img.src;
      });
    });

    modal.addEventListener('click', () => {
      modal.style.display = 'none';
    });
    const imageContainers = document.querySelectorAll('.images');

    imageContainers.forEach(container => {
      const imgs = container.querySelectorAll('img');
      const prevBtn = container.querySelector('.prev-btn');
      const nextBtn = container.querySelector('.next-btn');
      let currentIndex = 0;

      const maxVisible = () => window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;
      const dotsContainer = container.nextElementSibling;

      function updateVisibleImages() {
        imgs.forEach((img, i) => {
          img.style.display = (i >= currentIndex && i < currentIndex + maxVisible()) ? 'block' : 'none';
        });
        updateDots();
      }

      function updateDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        const totalGroups = Math.ceil(imgs.length / maxVisible());
        for (let i = 0; i < totalGroups; i++) {
          const dot = document.createElement('span');
          dot.classList.add('dot');
          if (i === Math.floor(currentIndex / maxVisible())) dot.classList.add('active');
          dot.addEventListener('click', () => {
            currentIndex = i * maxVisible();
            updateVisibleImages();
          });
          dotsContainer.appendChild(dot);
        }
      }

      updateVisibleImages();

      nextBtn.addEventListener('click', () => {
        if (currentIndex + maxVisible() < imgs.length) {
          currentIndex++;
          updateVisibleImages();
        }
      });

      prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
          currentIndex--;
          updateVisibleImages();
        }
      });

      window.addEventListener('resize', updateVisibleImages);
    });