// bg music and button
document.addEventListener('DOMContentLoaded', () => {
  const music = document.querySelector('#background-music');
  const musicToggle = document.querySelector('#music-toggle');

  if (music && musicToggle) {
    music.volume = 0.35;

    const updateMusicButton = () => {
      const isPlaying = !music.paused;
      const label = isPlaying && !music.muted ? 'Mute background music' : 'Play background music';
      musicToggle.setAttribute('aria-label', label);
      musicToggle.title = label;
      musicToggle.dataset.playing = String(isPlaying && !music.muted);
    };

    music.play().then(updateMusicButton).catch(updateMusicButton);
    music.addEventListener('play', updateMusicButton);
    music.addEventListener('pause', updateMusicButton);
    musicToggle.addEventListener('click', () => {
      if (music.paused) {
        music.muted = false;
        music.play().then(updateMusicButton).catch(updateMusicButton);
      } else {
        music.muted = !music.muted;
        updateMusicButton();
      }
    });
  }

// about section swiper
  if (document.querySelector('.aboutSwiper')) {
    const swiper = new Swiper('.aboutSwiper', {
      loop: true,
      centeredSlides: true,
      spaceBetween: 0,
      slidesPerView: 1,
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        640: {
          slidesPerView: 1,
        },
        900: {
          slidesPerView: 1,
        },
      },
    });

    window.aboutSwiper = swiper;
  }
});
