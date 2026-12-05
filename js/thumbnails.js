const pictures = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const renderThumbnails = (photos, onPictureClick) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const {url, description, likes, comments} = photo;
    const thumbnail = pictureTemplate.cloneNode(true);
    const image = thumbnail.querySelector('.picture__img');

    image.src = url;
    image.alt = description;
    thumbnail.querySelector('.picture__likes').textContent = likes;
    thumbnail.querySelector('.picture__comments').textContent = comments.length;

    thumbnail.addEventListener('click', (evt) => {
      evt.preventDefault();
      onPictureClick(photo);
    });

    fragment.append(thumbnail);
  });

  pictures.querySelectorAll('.picture').forEach((thumbnail) => thumbnail.remove());
  pictures.append(fragment);
};

export {renderThumbnails};
