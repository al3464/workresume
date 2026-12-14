// ---------- 留言板 ----------
const msgForm = document.getElementById('msg-form');
const msgList = document.getElementById('msg-list');

async function loadMessages() {
  const res = await fetch('/api/messages');
  const list = await res.json();
  msgList.innerHTML = list.map(m => `
    <li data-id="${m.id}">
      <span class="del" onclick="delMessage('${m.id}')">删除</span>
      <strong>${escapeHtml(m.name)}</strong>
      <span class="time">${new Date(m.createdAt).toLocaleString()}</span>
      <div>${escapeHtml(m.content)}</div>
    </li>
  `).join('');
}

msgForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('msg-name').value.trim();
  const content = document.getElementById('msg-content').value.trim();
  if (!name || !content) return;

  const res = await fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, content })
  });
  if (res.ok) {
    msgForm.reset();
    loadMessages();
  } else {
    const err = await res.json();
    alert(err.error || '提交失败');
  }
});

window.delMessage = async (id) => {
  if (!confirm('确定删除这条留言？')) return;
  await fetch(`/api/messages/${id}`, { method: 'DELETE' });
  loadMessages();
};

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}

// ---------- API 代理 ----------
document.getElementById('quote-btn').addEventListener('click', async () => {
  const el = document.getElementById('quote-result');
  el.textContent = '加载中…';
  try {
    const res = await fetch('/api/quote');
    const data = await res.json();
    el.textContent = data.quote || '获取失败';
  } catch (e) {
    el.textContent = '请求出错';
  }
});

// ---------- 文件上传 ----------
document.getElementById('upload-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fileInput = document.getElementById('upload-file');
  const file = fileInput.files[0];
  if (!file) return;

  const fd = new FormData();
  fd.append('file', file);

  const result = document.getElementById('upload-result');
  result.textContent = '上传中…';

  const res = await fetch('/api/upload', { method: 'POST', body: fd });
  const data = await res.json();
  if (data.ok) {
    result.innerHTML = `上传成功（${(data.size / 1024).toFixed(1)} KB）<br><img src="${data.url}" alt="上传预览">`;
  } else {
    result.textContent = data.error || '上传失败';
  }
});

loadMessages();