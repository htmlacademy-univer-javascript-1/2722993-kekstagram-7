import {sendPhoto} from './api.js';
import {showUploadMessage} from './messages.js';
import {resetImageEffects} from './image-effects.js';

const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const closeButton = form.querySelector('.img-upload__cancel');
const submitButton = form.querySelector('.img-upload__submit');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const preview = form.querySelector('.img-upload__preview img');
const effectPreviews = form.querySelectorAll('.effects__preview');
const defaultPreview = preview.getAttribute('src');
let previewUrl;

const resetPreview = () => {
  if (previewUrl) {
    preview.src = defaultPreview;
    effectPreviews.forEach((effectPreview) => effectPreview.style.removeProperty('background-image'));
    URL.revokeObjectURL(previewUrl);
    previewUrl = undefined;
  }
};

const showPreview = (file) => {
  resetPreview();
  previewUrl = URL.createObjectURL(file);
  preview.src = previewUrl;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const pristine = new window.Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error',
}, false);
form.noValidate = false;

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

pristine.addValidator(hashtagsInput,
  (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag)),
  'Хэш-тег должен начинаться с # и содержать от 1 до 19 букв или цифр.',
  3, true);
pristine.addValidator(hashtagsInput,
  (value) => getHashtags(value).length <= MAX_HASHTAGS,
  'Допустимо не больше пяти хэш-тегов.',
  2, true);
pristine.addValidator(hashtagsInput,
  (value) => new Set(getHashtags(value)).size === getHashtags(value).length,
  'Хэш-теги не должны повторяться.',
  1, true);
pristine.addValidator(descriptionInput,
  (value) => value.length <= MAX_DESCRIPTION_LENGTH,
  'Комментарий не должен быть длиннее 140 символов.');

const closeForm = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  form.reset();
  resetPreview();
  resetImageEffects();
  pristine.reset();
};

function onDocumentKeydown(evt) {
  if (!submitButton.disabled && evt.key === 'Escape' && evt.target !== hashtagsInput && evt.target !== descriptionInput) {
    evt.preventDefault();
    closeForm();
  }
}

fileInput.addEventListener('change', () => {
  const [file] = fileInput.files;
  if (file) {
    showPreview(file);
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
  }
});

closeButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  if (!submitButton.disabled) {
    closeForm();
  }
});

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (submitButton.disabled || !pristine.validate([hashtagsInput, descriptionInput])) {
    return;
  }

  submitButton.disabled = true;
  closeButton.disabled = true;
  let result;

  try {
    await sendPhoto(new FormData(form));
    result = 'success';
  } catch (error) {
    result = 'error';
  } finally {
    submitButton.disabled = false;
    closeButton.disabled = false;
  }

  if (result === 'success') {
    closeForm();
  }
  showUploadMessage(result);
});
