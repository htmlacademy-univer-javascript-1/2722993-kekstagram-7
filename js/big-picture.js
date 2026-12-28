const COMMENTS_PER_BATCH = 5;

const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const caption = bigPicture.querySelector('.social__caption');
const likesCount = bigPicture.querySelector('.likes-count');
const commentCount = bigPicture.querySelector('.comments-count');
const shownCommentCount = bigPicture.querySelector('.social__comment-shown-count');
const commentList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentList.querySelector('.social__comment').cloneNode(true);
const moreComments = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let shownComments = 0;

const createComment = ({avatar, name, message}) => {
  const comment = commentTemplate.cloneNode(true);
  const author = comment.querySelector('.social__picture');

  author.src = avatar;
  author.alt = name;
  comment.querySelector('.social__text').textContent = message;

  return comment;
};

const showMoreComments = () => {
  const batch = currentComments.slice(shownComments, shownComments + COMMENTS_PER_BATCH);
  commentList.append(...batch.map(createComment));
  shownComments += batch.length;

  shownCommentCount.textContent = shownComments;
  moreComments.classList.toggle('hidden', shownComments >= currentComments.length);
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
  currentComments = comments;
  shownComments = 0;
  commentList.replaceChildren();
  showMoreComments();
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onCloseButtonClick = () => closePicture();
const onMoreCommentsClick = () => showMoreComments();

closeButton.addEventListener('click', onCloseButtonClick);
moreComments.addEventListener('click', onMoreCommentsClick);

export {openPicture};
