const teams = ['KIA 타이거즈', '삼성 라이온즈', 'LG 트윈스', '두산 베어스', 'KT 위즈', 'SSG 랜더스', '롯데 자이언츠', '한화 이글스', 'NC 다이노스', '키움 히어로즈'];
const regions = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
const categories = ['유니폼', '모자', '응원타월', '응원봉', '머플러', '기타 응원용품'];
const sizes = ['85', '90', '95', '100', '105', '110', '115', '120', 'FREE'];
const storageKey = '9inning.items.v1';

function loadRegisteredItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved.filter(item => item && typeof item.name === 'string' && typeof item.description === 'string' && teams.includes(item.team) && regions.includes(item.region) && categories.includes(item.category) && Number.isFinite(item.price) && item.price >= 0 && Array.isArray(item.methods) && item.methods.some(method => ['택배', '직거래'].includes(method))) : [];
  } catch {
    return [];
  }
}
