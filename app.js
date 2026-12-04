// 모든 물품은 실제 재고가 아닌 시제품용 예시입니다.
const items = [
  { id: 1, team: 'KIA 타이거즈', region: '광주', category: '유니폼', name: 'KIA 홈 유니폼', size: '95', color: 'cream', price: 12000, number: '09' },
  { id: 2, team: '삼성 라이온즈', region: '대구', category: '유니폼', name: '삼성 홈 유니폼', size: '100', color: 'blue', price: 12000, number: '21' },
  { id: 3, team: 'LG 트윈스', region: '경기', category: '유니폼', name: 'LG 홈 유니폼', size: '105', color: 'red', price: 15000, number: '17' },
  { id: 4, team: '두산 베어스', region: '서울', category: '유니폼', name: '두산 홈 유니폼', size: '95', color: 'navy', price: 12000, number: '07' },
  { id: 5, team: 'KT 위즈', region: '경기', category: '유니폼', name: 'KT 홈 유니폼', size: '100', color: 'navy', price: 12000, number: '18' },
  { id: 6, team: 'SSG 랜더스', region: '인천', category: '유니폼', name: 'SSG 홈 유니폼', size: '95', color: 'red', price: 12000, number: '20' },
  { id: 7, team: '롯데 자이언츠', region: '부산', category: '유니폼', name: '롯데 홈 유니폼', size: '105', color: 'blue', price: 12000, number: '10' },
  { id: 8, team: '한화 이글스', region: '대전', category: '유니폼', name: '한화 홈 유니폼', size: '100', color: 'cream', price: 12000, number: '11' },
  { id: 9, team: 'NC 다이노스', region: '경남', category: '유니폼', name: 'NC 홈 유니폼', size: '95', color: 'navy', price: 12000, number: '13' },
  { id: 10, team: '키움 히어로즈', region: '서울', category: '유니폼', name: '키움 홈 유니폼', size: '100', color: 'red', price: 12000, number: '01' },
  { id: 11, team: 'LG 트윈스', region: '서울', category: '모자', name: 'LG 응원 모자', color: 'red', price: 5000, symbol: 'CAP' },
  { id: 12, team: '롯데 자이언츠', region: '부산', category: '응원타월', name: '롯데 응원타월', color: 'blue', price: 3000, symbol: 'TOWEL' },
  { id: 13, team: '한화 이글스', region: '서울', category: '응원봉', name: '한화 응원봉', color: 'cream', price: 4000, symbol: 'CHEER' },
  { id: 14, team: 'KIA 타이거즈', region: '경기', category: '머플러', name: 'KIA 응원 머플러', color: 'red', price: 4000, symbol: 'FAN' },
  { id: 15, team: '삼성 라이온즈', region: '대구', category: '기타 응원용품', name: '삼성 응원 깃발', color: 'blue', price: 3000, symbol: 'FLAG' },
  { id: 16, team: 'KIA 타이거즈', region: '서울', category: '유니폼', name: 'KIA 원정 유니폼', size: '100', color: 'red', price: 14000, number: '07' },
  { id: 17, team: 'LG 트윈스', region: '서울', category: '유니폼', name: 'LG 원정 유니폼', size: '95', color: 'navy', price: 14000, number: '19' },
  { id: 18, team: '롯데 자이언츠', region: '경기', category: '유니폼', name: '롯데 클래식 유니폼', size: '100', color: 'cream', price: 15000, number: '10' },
  { id: 19, team: '한화 이글스', region: '대전', category: '유니폼', name: '한화 원정 유니폼', size: '105', color: 'navy', price: 14000, number: '21' }
];
const featuredIds = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
let showFeatured = new URLSearchParams(location.search).get('view') !== 'all';
let searchTerm = '';
const team = document.querySelector('#team');
const region = document.querySelector('#region');
const category = document.querySelector('#category');
const size = document.querySelector('#size');
const products = document.querySelector('#products');
const dialog = document.querySelector('#rental-dialog');
const form = document.querySelector('#rental-form');
const message = document.querySelector('#form-message');
const review = document.querySelector('#rental-review');
const startDate = form.elements.start;
const endDate = form.elements.end;
const delivery = form.elements.delivery;
const search = document.querySelector('#search');
let selectedItem = null;

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function clearReview() {
  review.hidden = true;
  message.textContent = '';
}
for (const value of teams) team.add(new Option(value, value));
for (const value of regions) region.add(new Option(value, value));
for (const value of categories) category.add(new Option(value, value));
for (const value of sizes) size.add(new Option(value, value));
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function render() {
  const registered = loadRegisteredItems().map(item => ({ ...item, registered: true }));
  const visible = [...registered, ...items].filter(item =>
    (!showFeatured || featuredIds.has(item.id)) &&
    (team.value === 'all' || item.team === team.value) &&
    (region.value === 'all' || (item.region === region.value && (!item.registered || item.methods.includes('직거래')))) &&
    (category.value === 'all' || item.category === category.value) &&
    (size.value === 'all' || item.size === size.value) &&
    (!searchTerm || [item.name, item.team, item.region, item.category].some(value => value.toLocaleLowerCase().includes(searchTerm)))
  );
  document.querySelector('#results-title').textContent = showFeatured ? '구단별 홈 유니폼' : '검색 결과';
  document.querySelector('#count').textContent = `${visible.length}개`;
  document.querySelector('#empty').hidden = visible.length > 0;
  products.replaceChildren();
  for (const item of visible) {
    const card = document.createElement('article');
    card.className = 'card';
    const button = document.createElement('button');
    button.className = 'product-button';
    button.type = 'button';
    const itemDetail = item.size ? `${item.category} · ${item.size} 사이즈` : item.category;
    const methods = item.registered ? item.methods.filter(method => ['택배', '직거래'].includes(method)) : ['택배', '직거래'];
    const methodText = methods.map(method => method === '직거래' ? `직거래 ${item.region}` : method).join(' · ');
    const image = item.registered && typeof item.image === 'string' && /^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(item.image) ? item.image : '';
    const artwork = image ? `<img class="product-photo" src="${escapeHtml(image)}" alt="">` : item.category === '유니폼'
      ? `<div class="mini-jersey"><span>${escapeHtml(item.number || '9')}</span></div>`
      : `<div class="gear-art" aria-hidden="true"><span>✳</span><strong>${escapeHtml(item.symbol || 'GEAR')}</strong></div>`;
    const color = ['navy', 'red', 'cream', 'blue'].includes(item.color) ? item.color : 'navy';
    button.innerHTML = `<div class="product-art ${color}"><span class="sample-tag">${item.registered ? '내 등록 물품' : '예시 상품'}</span>${artwork}<span class="art-caption">GAME DAY ESSENTIALS</span></div><div class="card-info"><div class="card-meta">${escapeHtml(item.team)} <span>·</span> ${escapeHtml(itemDetail)}</div><h3>${escapeHtml(item.name)}</h3><p><strong>${item.price.toLocaleString('ko-KR')}원</strong> <span>${item.registered ? '/ 등록 가격' : '/ 예시 가격'}</span></p><div class="card-bottom">${escapeHtml(methodText)} <span aria-hidden="true">↗</span></div></div>`;
    button.setAttribute('aria-label', `${item.name}, ${itemDetail}, ${methodText}, 대여 신청 미리보기`);
    button.addEventListener('click', () => {
      form.reset();
      selectedItem = item;
      clearReview();
      startDate.min = localToday();
      endDate.min = localToday();
      document.querySelector('#selected-product').textContent = item.name;
      document.querySelector('#selected-details').textContent = `${item.team} · ${itemDetail} · ${methodText}`;
      document.querySelector('#selected-price').textContent = `${item.registered ? '등록 가격' : '예시 가격'} ${item.price.toLocaleString('ko-KR')}원`;
      document.querySelector('#selected-description').textContent = item.registered ? `상태: ${item.condition} · ${item.description}` : '';
      for (const option of delivery.options) if (option.value) option.disabled = !methods.includes(option.value);
      dialog.showModal();
    });
    card.append(button); products.append(card);
  }
}
for (const filter of [team, region, size]) filter.addEventListener('change', () => {
  showFeatured = false;
  render();
});
category.addEventListener('change', () => {
  const isGoods = category.value !== 'all' && category.value !== '유니폼';
  if (isGoods) size.value = 'all';
  size.disabled = isGoods;
  showFeatured = false;
  render();
});
document.querySelector('#search-form').addEventListener('submit', event => {
  event.preventDefault();
  searchTerm = search.value.trim().toLocaleLowerCase();
  showFeatured = false;
  render();
});
document.querySelector('#reset-search').addEventListener('click', () => {
  for (const filter of [team, region, category, size]) filter.value = 'all';
  size.disabled = false;
  search.value = '';
  searchTerm = '';
  showFeatured = true;
  render();
});
document.querySelector('.close').addEventListener('click', () => dialog.close());
form.addEventListener('input', clearReview);
form.addEventListener('change', clearReview);
form.addEventListener('submit', event => {
  event.preventDefault();
  clearReview();
  if (!selectedItem || !startDate.value || !endDate.value || !delivery.value || (selectedItem.registered && !selectedItem.methods.includes(delivery.value))) {
    message.textContent = '대여 날짜와 전달 방법을 모두 선택해 주세요.';
    return;
  }
  if (startDate.value < localToday()) {
    message.textContent = '대여 시작일은 오늘 이후로 선택해 주세요.';
    return;
  }
  if (endDate.value < startDate.value) {
    message.textContent = '반납 예정일은 대여 시작일보다 빠를 수 없어요.';
    return;
  }
  document.querySelector('#review-product').textContent = selectedItem.name;
  document.querySelector('#review-dates').textContent = `${startDate.value} ~ ${endDate.value}`;
  document.querySelector('#review-delivery').textContent = delivery.value === '직거래' ? `직거래 · ${selectedItem.region}` : '택배';
  review.hidden = false;
  message.textContent = '선택한 정보를 아래에서 확인해 주세요.';
});
render();
