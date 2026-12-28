const showUploadMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown, true);
    previousFocus.focus();
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  const onMessageButtonClick = () => closeMessage();

  button.addEventListener('click', onMessageButtonClick);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onMessageKeydown, true);
  document.body.append(message);
  button.focus();
};

const showGalleryError = () => {
  const message = document.createElement('p');
  message.className = 'gallery-error data-error';
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу и попробуйте снова.';
  document.querySelector('.pictures').prepend(message);
};

export {showUploadMessage, showGalleryError};
