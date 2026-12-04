const items = [
  { id: 1, team: '서울', name: '서울 홈 유니폼', size: '95', color: 'navy', price: 12000, number: '09' },
  { id: 2, team: '부산', name: '부산 원정 유니폼', size: '100', color: 'red', price: 12000, number: '21' },
  { id: 3, team: '인천', name: '인천 홈 유니폼', size: '105', color: 'cream', price: 15000, number: '17' },
  { id: 4, team: '광주', name: '광주 원정 유니폼', size: '95', color: 'blue', price: 10000, number: '07' }
];
const team = document.querySelector('#team');
const size = document.querySelector('#size');
const products = document.querySelector('#products');
const dialog = document.querySelector('#rental-dialog');
const form = document.querySelector('#rental-form');
const message = document.querySelector('#form-message');
for (const value of new Set(items.map(item => item.team))) team.add(new Option(value, value));
for (const value of [...new Set(items.map(item => item.size))].sort()) size.add(new Option(value, value));
function render() {
  const visible = items.filter(item => (team.value === 'all' || item.team === team.value) && (size.value === 'all' || item.size === size.value));
  document.querySelector('#count').textContent = `예시 ${visible.length}개`;
  document.querySelector('#empty').hidden = visible.length > 0;
  products.replaceChildren();
  for (const item of visible) {
    const card = document.createElement('article');
    card.className = 'card';
    const button = document.createElement('button');
    button.className = 'product-button';
    button.type = 'button';
    button.innerHTML = `<div class="product-art ${item.color}"><span class="sample-tag">예시 상품</span><div class="mini-jersey"><span>${item.number}</span></div><span class="art-caption">GAME DAY ESSENTIALS</span></div><div class="card-info"><div class="card-meta">${item.team} <span>·</span> ${item.size} 사이즈</div><h3>${item.name}</h3><p><strong>${item.price.toLocaleString('ko-KR')}원</strong> <span>/ 예시 가격</span></p><div class="card-bottom">택배 · 직거래 <span aria-hidden="true">↗</span></div></div>`;
    button.setAttribute('aria-label', `${item.name}, ${item.size} 사이즈, 대여 신청 미리보기`);
    button.addEventListener('click', () => {
      form.reset(); message.textContent = '';
      document.querySelector('#selected-product').textContent = `${item.name} · ${item.size} 사이즈`;
      dialog.showModal();
    });
    card.append(button); products.append(card);
  }
}
team.addEventListener('change', render);
size.addEventListener('change', render);
document.querySelector('.close').addEventListener('click', () => dialog.close());
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  if (data.get('end') < data.get('start')) {
    message.textContent = '반납 예정일은 대여 시작일보다 빠를 수 없어요.';
    return;
  }
  message.textContent = '대여 신청 흐름을 확인했어요. 시제품이므로 실제 신청은 접수되지 않았습니다.';
});
render();
