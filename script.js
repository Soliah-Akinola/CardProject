// grab elements
const nameInput    = document.getElementById('name');
const numberInput  = document.getElementById('number');
const monthInput   = document.getElementById('month');
const yearInput    = document.getElementById('year');
const cvcInput     = document.getElementById('cvc');

const previewName   = document.getElementById('preview-name');
const previewNumber = document.getElementById('preview-number');
const previewMonth  = document.getElementById('preview-month');
const previewYear   = document.getElementById('preview-year');
const previewCvc    = document.getElementById('preview-cvc');

const form        = document.getElementById('card-form');
const thankYou    = document.getElementById('thank-you');
const continueBtn = document.getElementById('continue');

// LIVE PREVIEW (unchanged)
nameInput.addEventListener('input', e => {
  previewName.textContent = e.target.value || 'Jane Appleseed';
});
numberInput.addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g,'').slice(0,16);
  v = v.match(/.{1,4}/g)?.join(' ') || '';
  e.target.value = v;
  previewNumber.textContent = v.padEnd(19,'0');
});
monthInput.addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g,'').slice(0,2);
  e.target.value = v;
  previewMonth.textContent = v.padEnd(2,'0');
});
yearInput.addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g,'').slice(0,2);
  e.target.value = v;
  previewYear.textContent = v.padEnd(2,'0');
});
cvcInput.addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g,'').slice(0,3);
  e.target.value = v;
  previewCvc.textContent = v.padEnd(3,'0');
});

// FORM VALIDATION & STATE SWITCH
form.addEventListener('submit', e => {
  e.preventDefault();
  clearErrors();
  let valid = true;

  if (!nameInput.value.trim()) {
    showError('error-name','Can\'t be blank'); valid=false;
  }
  if (numberInput.value.replace(/\s/g,'').length < 16) {
    showError('error-number','Wrong format'); valid=false;
  }
  if (
    monthInput.value.length!==2 ||
    +monthInput.value<1 ||
    +monthInput.value>12
  ) {
    showError('error-date','Invalid date'); valid=false;
  }
  if (yearInput.value.length!==2) {
    showError('error-date','Invalid date'); valid=false;
  }
  if (cvcInput.value.length!==3) {
    showError('error-cvc','Invalid CVC'); valid=false;
  }

  if (valid) {
    form.classList.add('hidden');
    thankYou.classList.remove('hidden');
  }
});

continueBtn.addEventListener('click', () => {
  form.reset();
  previewName.textContent   = 'Jane Appleseed';
  previewNumber.textContent = '0000 0000 0000 0000';
  previewMonth.textContent  = '00';
  previewYear.textContent   = '00';
  previewCvc.textContent    = '000';
  clearErrors();

  thankYou.classList.add('hidden');
  form.classList.remove('hidden');
});

function showError(id, msg) {
  document.getElementById(id).textContent = msg;
}
function clearErrors() {
  document.querySelectorAll('.error').forEach(el => el.textContent = '');
}