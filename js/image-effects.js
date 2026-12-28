const SCALE_STEP = 25;
const MAX_SCALE = 100;
const MIN_SCALE = 25;
const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''},
};

const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const scaleInput = form.querySelector('.scale__control--value');
const zoomOutButton = form.querySelector('.scale__control--smaller');
const zoomInButton = form.querySelector('.scale__control--bigger');
const effects = form.querySelector('.effects__list');
const level = form.querySelector('.img-upload__effect-level');
const levelInput = form.querySelector('.effect-level__value');
const slider = form.querySelector('.effect-level__slider');
let currentEffect;

const setScale = (value) => {
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / MAX_SCALE})`;
};

const applyEffect = (name) => {
  currentEffect = EFFECTS[name];
  level.classList.toggle('hidden', !currentEffect);

  if (!currentEffect) {
    preview.style.removeProperty('filter');
    levelInput.value = '';
    return;
  }

  const {min, max, step} = currentEffect;
  slider.noUiSlider.updateOptions({range: {min, max}, step, start: max});
};

const resetImageEffects = () => {
  setScale(MAX_SCALE);
  applyEffect('none');
};

window.noUiSlider.create(slider, {range: {min: 0, max: 1}, start: 1, step: 0.1});
slider.noUiSlider.on('update', ([value]) => {
  if (currentEffect) {
    const {filter, unit} = currentEffect;
    const intensity = Number(value);
    levelInput.value = intensity;
    preview.style.filter = `${filter}(${intensity}${unit})`;
  }
});

zoomOutButton.addEventListener('click', () => setScale(parseInt(scaleInput.value, 10) - SCALE_STEP));
zoomInButton.addEventListener('click', () => setScale(parseInt(scaleInput.value, 10) + SCALE_STEP));
effects.addEventListener('change', (evt) => applyEffect(evt.target.value));
resetImageEffects();

export {resetImageEffects};
