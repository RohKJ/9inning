const form = document.querySelector('#registration-form');
const photo = document.querySelector('#photo');
const preview = document.querySelector('#photo-preview');
const placeholder = document.querySelector('#photo-placeholder');
const removePhoto = document.querySelector('#remove-photo');
const photoMessage = document.querySelector('#photo-message');
const message = document.querySelector('#registration-message');
const saveButton = document.querySelector('#save-item');
const photoLimit = 1.5 * 1024 * 1024;
let previewUrl = '';
let photoError = false;

for (const value of teams) form.elements.team.add(new Option(value, value));
for (const value of regions) form.elements.region.add(new Option(value, value));
for (const value of categories) form.elements.category.add(new Option(value, value));
for (const value of sizes) form.elements.size.add(new Option(value, value));

form.elements.category.addEventListener('change', () => {
  const isUniform = form.elements.category.value === '유니폼';
  document.querySelector('#size-field').hidden = !isUniform;
  form.elements.size.disabled = !isUniform;
  form.elements.size.required = isUniform;
  if (!isUniform) form.elements.size.value = '';
});

function clearPreview() {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = '';
  preview.removeAttribute('src');
  preview.hidden = true;
  placeholder.hidden = false;
  removePhoto.hidden = true;
}

photo.addEventListener('change', () => {
  clearPreview();
  message.textContent = '';
  photoError = false;
  photoMessage.textContent = '';
  const file = photo.files[0];
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > photoLimit) {
    photo.value = '';
    photoError = true;
    photoMessage.textContent = '사진은 1.5MB 이하의 JPG, PNG, WEBP 파일만 선택할 수 있어요. 다른 사진을 선택하거나 사진 삭제를 눌러 주세요.';
    removePhoto.hidden = false;
    return;
  }
  previewUrl = URL.createObjectURL(file);
  preview.src = previewUrl;
  preview.hidden = false;
  placeholder.hidden = true;
  removePhoto.hidden = false;
});
removePhoto.addEventListener('click', () => {
  photo.value = '';
  photoError = false;
  photoMessage.textContent = '';
  clearPreview();
});

function readPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('사진을 읽지 못했습니다.'));
    reader.readAsDataURL(file);
  });
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  message.textContent = '';
  if (photoError) {
    message.textContent = '사진 선택란의 오류를 확인해 주세요.';
    photoMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    photo.focus();
    return;
  }
  const methods = [...form.querySelectorAll('input[name="methods"]:checked')].map(input => input.value);
  if (!methods.length) { message.textContent = '택배 또는 직거래를 하나 이상 선택해 주세요.'; return; }
  const name = form.elements.name.value.trim();
  const description = form.elements.description.value.trim();
  if (!name || !description) { message.textContent = '물품 이름과 설명을 입력해 주세요.'; return; }
  const file = photo.files[0];
  if (file && (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > photoLimit)) {
    message.textContent = '사진은 1.5MB 이하의 JPG, PNG, WEBP 파일만 선택할 수 있어요.'; return;
  }
  saveButton.disabled = true;
  try {
    const image = file ? await readPhoto(file) : '';
    const item = {
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name, description, image,
      team: form.elements.team.value,
      category: form.elements.category.value,
      size: form.elements.size.value,
      condition: form.elements.condition.value,
      region: form.elements.region.value,
      price: Number(form.elements.price.value),
      methods
    };
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(saved)) throw new Error('등록 정보를 읽을 수 없습니다.');
    const existing = saved;
    localStorage.setItem(storageKey, JSON.stringify([item, ...existing]));
    form.reset();
    form.elements.size.disabled = true;
    form.elements.size.required = false;
    document.querySelector('#size-field').hidden = true;
    clearPreview();
    message.textContent = '이 브라우저에 등록했습니다. 오른쪽 위의 물품 둘러보기에서 확인할 수 있어요.';
  } catch (error) {
    message.textContent = error.name === 'QuotaExceededError' ? '브라우저 저장 공간이 부족해요. 더 작은 사진으로 다시 시도해 주세요.' : '저장하지 못했어요. 브라우저의 저장 설정과 사진 파일을 확인해 주세요.';
  } finally {
    saveButton.disabled = false;
  }
});
