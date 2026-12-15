// THÔNG BÁO: dòng nhắn ngắn ở góc màn hình và khung báo khi chưa có nội dung.
const notice = document.getElementById('notice');
const empty = document.getElementById('section-empty');
let timer;

export function showNotice(message) {
  clearTimeout(timer);
  notice.textContent = message;
  notice.hidden = false;
  timer = setTimeout(() => { notice.hidden = true; }, 5500);
}

export function showEmpty(title, message) {
  empty.querySelector('strong').textContent = title;
  empty.querySelector('span').textContent = message;
  empty.hidden = false;
}

export function hideEmpty() {
  empty.hidden = true;
}
