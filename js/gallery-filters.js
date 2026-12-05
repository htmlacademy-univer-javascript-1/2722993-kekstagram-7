import {getRandomInteger} from './util.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';
const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const shuffled = photos.slice();
  const count = Math.min(RANDOM_PHOTO_COUNT, shuffled.length);

  for (let index = 0; index < count; index++) {
    const randomIndex = getRandomInteger(index, shuffled.length - 1);
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled.slice(0, count);
};

const getDiscussedPhotos = (photos) => photos.slice()
  .sort((first, second) => second.comments.length - first.comments.length);

const sortPhotos = {
  'filter-default': (photos) => photos,
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos,
};

const initGalleryFilters = (photos, renderPhotos) => {
  let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);
  let timeoutId;

  filters.classList.remove('img-filters--inactive');
  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button === activeButton) {
      return;
    }

    activeButton.classList.remove(ACTIVE_CLASS);
    activeButton = button;
    activeButton.classList.add(ACTIVE_CLASS);

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => renderPhotos(sortPhotos[button.id](photos)), RENDER_DELAY);
  });
};

export {initGalleryFilters};
