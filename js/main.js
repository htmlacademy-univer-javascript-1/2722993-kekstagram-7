import {getPhotos} from './api.js';
import {renderThumbnails} from './thumbnails.js';
import {openPicture} from './big-picture.js';
import {showGalleryError} from './messages.js';
import './upload-form.js';

getPhotos()
  .then((photos) => renderThumbnails(photos, openPicture))
  .catch(showGalleryError);
