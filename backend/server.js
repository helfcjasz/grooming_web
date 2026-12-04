import express from 'express';
import Database from 'better-sqlite3';
const db = new Database('data.db');


const app = express();

app.use(express.json());

app.use(express.static('public'));

let items = [
  {
    id: 1,
    catName: 'Ніка',
    catBreed: 'сіамська кішка',
    serviceType: 'Вичісування',
    serviceDate: '2026-11-06',
    serviceTime: '12:00',
    catMass: 5.5,
    agr_confirmation: false
  },
  {
    id: 2,
    catName: 'Мія',
    catBreed: 'метис',
    serviceType: 'Купання та сушіння',
    serviceDate: '2026-11-03',
    serviceTime: '13:00',
    catMass: 3.4,
    agr_confirmation: true
  },
  {
    id: 3,
    catName: 'Люся',
    catBreed: 'сибірська',
    serviceType: 'Вичісування',
    serviceDate: '2026-11-01',
    serviceTime: '10:00',
    catMass: 3.1,
    agr_confirmation: true
  },
  {
    id:4,
    catName: 'Йосип',
    catBreed: 'метис',
    serviceType: 'Догляд за кігтиками та вушками',
    serviceDate: '2026-11-05',
    serviceTime: '11:00',
    catMass: 5.2,
    agr_confirmation: true
  },
  {
    id: 5,
    catName: 'Марсік',
    catBreed: 'британський короткошерстий',
    serviceType: 'Гігієнічна стрижка',
    serviceDate: '2026-11-20',
    serviceTime: '15:00',
    catMass: 4.8,
    agr_confirmation: true
  }

];


let nextId = 6;

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/items', (req, res) => {
  res.json(items);
});



app.post('/api/items', (req, res) => {
  const { catName, catBreed, serviceType, serviceDate, serviceTime, catMass, agr_confirmation } = req.body;

  if (!catName || catName.trim() === '') {
    return res.status(400).json({ error: "Поле catName є обов'язковим" });
  }

  if (!catMass || catMass < 1 || catMass > 20) {
    return res.status(400).json({ error: 'Вага кота має бути від 1 до 20 кг' });
  }

  if (!serviceDate || !serviceTime) {
    return res.status(400).json({ error: 'Дата та час є обов\'язковими' });
  }

  const appointmentsOnDate = items.filter(item => item.serviceDate === serviceDate);


  if (appointmentsOnDate.length >= 6) {
    return res.status(400).json({ error: 'На цю дату вже немає вільних місць' });
  }


  const isTimeTaken = appointmentsOnDate.some(item => item.serviceTime === serviceTime);

  
  if (isTimeTaken) {
    return res.status(400).json({ error: `На ${serviceTime} у цей день вже є запис. Оберіть інший час` });
  }

  const newItem = {
    id: nextId,
    catName: catName,
    catBreed: catBreed,
    serviceType: serviceType,
    serviceDate: serviceDate,
    serviceTime: serviceTime,
    catMass: catMass,
    agr_confirmation: Boolean(agr_confirmation)
  };

  nextId = nextId + 1;
  items.push(newItem);

  res.status(201).json(newItem);
});


app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Запис не знайдено' });
  }

  items.splice(index, 1);
  res.json({ ok: true });
});






app.listen(3000, () => {
  console.log('Сервер працює на http://localhost:3000');
});


