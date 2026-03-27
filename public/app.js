function toggleForm() {
  const form = document.getElementById('form');
  form.style.display = form.style.display === 'block' ? 'none' : 'block';
}

async function load() {
  const res = await fetch('/api/summary');
  const s = await res.json();

  document.getElementById('balance').innerText = s.balance;
  document.getElementById('income').innerText = s.income;
  document.getElementById('expense').innerText = s.expense;

  document.getElementById('date').innerText =
    new Date().toLocaleDateString();

  const listRes = await fetch('/api/list');
  const data = await listRes.json();

  const ul = document.getElementById('list');
  ul.innerHTML = "";

  data.reverse().forEach(t => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${t.title}</span>
      <span style="color:${t.type === 'expense' ? 'red' : 'green'}">
        ${t.amount}
      </span>
    `;
    ul.appendChild(li);
  });
}

async function add() {
  const title = document.getElementById('title').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  await fetch('/api/add', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ title, amount, type })
  });

  toggleForm();
  load();
}

load();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}