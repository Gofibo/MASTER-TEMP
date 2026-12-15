// FOOTER: điền tên và Zalo của tư vấn viên. Không khai báo thì giữ giá trị mặc định trong index.html.
export function setupFooter({ consultant }) {
  if (consultant?.name) document.getElementById('consultant-name').textContent = `Consultant — ${consultant.name}`;
  if (consultant?.zalo) document.getElementById('consultant-zalo').textContent = `Zalo — ${consultant.zalo}`;
}
