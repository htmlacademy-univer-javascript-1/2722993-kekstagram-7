import {createPhotos} from './data.js';
import {renderThumbnails} from './thumbnails.js';
import {openPicture} from './big-picture.js';

renderThumbnails(createPhotos(), openPicture);
