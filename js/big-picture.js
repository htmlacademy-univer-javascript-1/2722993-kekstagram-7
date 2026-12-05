const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const caption = bigPicture.querySelector('.social__caption');
const likesCount = bigPicture.querySelector('.likes-count');
const commentCount = bigPicture.querySelector('.comments-count');
const commentCounter = bigPicture.querySelector('.social__comment-count');
const commentList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentList.querySelector('.social__comment').cloneNode(true);
const moreComments = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

const createComment = ({avatar, name, message}) => {
  const comment = commentTemplate.cloneNode(true);
  const author = comment.querySelector('.social__picture');

  author.src = avatar;
  author.alt = name;
  comment.querySelector('.social__text').textContent = message;

  return comment;
};

const closePicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closePicture();
  }
}

const openPicture = ({url, description, likes, comments}) => {
  image.src = url;
  image.alt = description;
  caption.textContent = description;
  likesCount.textContent = likes;
  commentCount.textContent = comments.length;
  commentList.replaceChildren(...comments.map(createComment));

  commentCounter.classList.add('hidden');
  moreComments.classList.add('hidden');
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

closeButton.addEventListener('click', closePicture);

export {openPicture};
