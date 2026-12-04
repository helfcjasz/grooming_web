import express from 'express';
import pool from './db.js';



const app = express();

app.use(express.json());
app.use(express.static('public'));






app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/items', async(req, res) => {
  try{
    const result = await pool.query('SELECT * FROM lab7_visits ORDER BY id');
    res.json(result.rows)
  }catch(err){
    console.error(err);
    res.status(500).json({error: "error at receiving data"})
  }
  
});



app.post('/api/items', async (req, res) => {
  const { catName, catBreed, serviceType, serviceDate, serviceTime, catMass, agr_confirmation } = req.body;

  if (!catName || catName.trim() === '' || catName.length > 100) {
    return res.status(400).json({ error: 'Кличка кота обовʼязкова, до 100 символів' });
  }

  if (catBreed.length > 100) {
    return res.status(400).json({ error: 'Порода кота не може перевищувати 100 символів' });
  }

  if (
    /[<>]/.test(catName) ||
    (catBreed && /[<>]/.test(catBreed)) ||
    (serviceType && /[<>]/.test(serviceType))
  ) {
    return res.status(400).json({ error: 'Поля не можуть містити символи < і >' });
  }



  if (!catMass || catMass < 1 || catMass > 20) {
    return res.status(400).json({ error: 'Вага кота має бути від 1 до 20 кг' });
  }

  if (!serviceDate || !serviceTime) {
    return res.status(400).json({ error: 'Дата та час є обов\'язковими' });
  }

  try{
    const dateCheck = await pool.query(
      `select "serviceTime" from lab7_visits where "serviceDate" = $1`, 
      [serviceDate]
    );


    if(dateCheck.rows.length >= 6){
      return res.status(400).json({error: 'На цю дату вже немає вільних місць' })
    }

    const isTimeTaken = dateCheck.rows.some((row) => row.serviceTime === serviceTime);

    if(isTimeTaken){
      return res.status(400).json({ error: `На ${serviceTime} у цей день вже є запис. Оберіть інший час` });
    }

    const result = await pool.query(
      `insert into lab7_visits ("catName", "catBreed", "serviceType", "serviceDate", "serviceTime", "catMass", agr_confirmation)
      values ($1, $2, $3, $4, $5, $6, $7)
      returning *`, 
      [catName, catBreed, serviceType, serviceDate, serviceTime, catMass, Boolean(agr_confirmation)]
    );

    res.status(201).json(result.rows[0]);
    
  }catch(err){
    console.error(err);
    res.status(500).json({error: 'Не вдалося додати запис'})
  }

});


app.delete('/api/items/:id', async (req, res) => {

  try{
    const result = await pool.query(
      'DELETE FROM lab7_visits WHERE id = $1', 
      [Number(req.params.id)]
    );

    if(result.rowCount === 0){
      return res.status(404).json({error: 'Запис не знайдено'})
    }

    res.json({ok:true});

  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'Не вдалося видалити запис' });
  }
  
});


app.get('/api/search', async (req, res) => {
  const q = req.query.q || '';

  try {
    const sql = `select * from lab7_visits where "catName" ilike $1`;
    console.log('Виконується SQL:', sql);

    const result = await pool.query(sql, [`%${q}%`]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Помилка пошуку' });
  }
});






app.listen(3000, () => {
  console.log('Сервер працює на http://localhost:3000');
});


