const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !isExpanded);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  });
});

const counters = document.querySelectorAll('.count-up');
const countObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const start = performance.now();
    const duration = 1100;

    const updateCount = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      counter.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(updateCount);
    };

    requestAnimationFrame(updateCount);
    observer.unobserve(counter);
  });
}, { threshold: 0.45 });

counters.forEach((counter) => countObserver.observe(counter));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('figcaption');
const galleryCarousel = document.querySelector('.gallery-carousel');
const galleryFullGrid = document.querySelector('.gallery-full-grid');

galleryCarousel.querySelectorAll('.gallery-card').forEach((card) => {
  const expandedCard = card.cloneNode(true);
  expandedCard.classList.replace('gallery-card', 'gallery-photo');
  galleryFullGrid.append(expandedCard);
});

const galleryButtons = [...galleryCarousel.querySelectorAll('[data-lightbox-src]')];
let activePhotoIndex = 0;

function showPhoto(index) {
  activePhotoIndex = (index + galleryButtons.length) % galleryButtons.length;
  const button = galleryButtons[activePhotoIndex];
  const alt = button.dataset.lightboxAlt;
  lightboxImage.src = button.dataset.lightboxSrc;
  lightboxImage.alt = alt;
  lightboxCaption.textContent = alt;
}

galleryButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    showPhoto(index);
    lightbox.showModal();
  });
});

galleryFullGrid.addEventListener('click', (event) => {
  const clickedButton = event.target.closest('[data-lightbox-src]');
  if (!clickedButton) return;
  const index = galleryButtons.findIndex((button) => button.dataset.lightboxSrc === clickedButton.dataset.lightboxSrc);
  if (index < 0) return;
  showPhoto(index);
  lightbox.showModal();
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showPhoto(activePhotoIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showPhoto(activePhotoIndex + 1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(activePhotoIndex - 1);
  if (event.key === 'ArrowRight') showPhoto(activePhotoIndex + 1);
});

let touchStartX = 0;
lightbox.addEventListener('touchstart', (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });
lightbox.addEventListener('touchend', (event) => {
  const swipeDistance = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(swipeDistance) < 55) return;
  showPhoto(activePhotoIndex + (swipeDistance < 0 ? 1 : -1));
}, { passive: true });

const galleryPrev = document.querySelector('.gallery-prev');
const galleryNext = document.querySelector('.gallery-next');
const galleryExpand = document.querySelector('.gallery-expand');

if (galleryCarousel) {
  const scrollGallery = (direction) => {
    const card = galleryCarousel.querySelector('.gallery-card');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(galleryCarousel).gap) || 16;
    galleryCarousel.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };
  galleryPrev?.addEventListener('click', () => scrollGallery(-1));
  galleryNext?.addEventListener('click', () => scrollGallery(1));
}

if (galleryExpand && galleryFullGrid) {
  galleryExpand.addEventListener('click', () => {
    const expanded = galleryExpand.getAttribute('aria-expanded') === 'true';
    galleryExpand.setAttribute('aria-expanded', String(!expanded));
    galleryFullGrid.classList.toggle('is-visible', !expanded);
    galleryExpand.innerHTML = expanded ? 'View Full Gallery <span aria-hidden="true">↓</span>' : 'Show Less <span aria-hidden="true">↑</span>';
  });
}

const breedTrack = document.querySelector('#breed-grid');

if (breedTrack) {
  const breedSection = document.querySelector('#breeds');
  const breedCards = [...breedTrack.querySelectorAll('.breed-item')];
  const breedDots = [...breedSection.querySelectorAll('.breed-dot')];
  const previousBreed = breedSection.querySelector('.breed-prev');
  const nextBreed = breedSection.querySelector('.breed-next');

  const activeBreedIndex = () => {
    const trackLeft = breedTrack.getBoundingClientRect().left + breedTrack.clientLeft;
    return breedCards.reduce((closestIndex, card, index) => {
      const closestDistance = Math.abs(breedCards[closestIndex].getBoundingClientRect().left - trackLeft);
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      return distance < closestDistance ? index : closestIndex;
    }, 0);
  };

  const updateBreedControls = () => {
    const activeIndex = activeBreedIndex();
    previousBreed.disabled = activeIndex === 0;
    nextBreed.disabled = activeIndex === breedCards.length - 1;
    breedDots.forEach((dot, index) => {
      if (index === activeIndex) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  const showBreed = (index) => {
    const card = breedCards[index];
    if (!card) return;
    const trackLeft = breedTrack.getBoundingClientRect().left + breedTrack.clientLeft;
    const left = breedTrack.scrollLeft + card.getBoundingClientRect().left - trackLeft;
    breedTrack.scrollTo({ left, behavior: 'auto' });
    updateBreedControls();
  };

  previousBreed.addEventListener('click', () => showBreed(activeBreedIndex() - 1));
  nextBreed.addEventListener('click', () => showBreed(activeBreedIndex() + 1));
  breedDots.forEach((dot, index) => dot.addEventListener('click', () => showBreed(index)));
  breedTrack.addEventListener('scroll', updateBreedControls, { passive: true });
  updateBreedControls();
}