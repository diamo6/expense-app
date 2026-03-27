const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

let data = [];

// โหลดข้อมูลเก่า
if (fs.existsSync('data.json')) {
  data = JSON.parse(fs.readFileSync('data.json'));
}

// เพิ่มข้อมูล
app.post('/api/add', (req, res) => {
  data.push(req.body);
  fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
  res.json({ success: true });
});

// ดูข้อมูล
app.get('/api/list', (req, res) => {
  res.json(data);
});

// สรุป
app.get('/api/summary', (req, res) => {
  let income = 0;
  let expense = 0;

  data.forEach(t => {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  });

  res.json({
    income,
    expense,
    balance: income - expense
  });
});

app.listen(3000, () => {
  console.log('http://localhost:3000');
});