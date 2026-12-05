import {getPhotos} from './api.js';
import {renderThumbnails} from './thumbnails.js';
import {initGalleryFilters} from './gallery-filters.js';
import {openPicture} from './big-picture.js';
import {showGalleryError} from './messages.js';
import './upload-form.js';

const renderPhotos = (photos) => renderThumbnails(photos, openPicture);

getPhotos()
  .then((photos) => {
    renderPhotos(photos);
    initGalleryFilters(photos, renderPhotos);
  })
  .catch(showGalleryError);
