import pg from 'pg';
import 'dotenv/config'


const {Pool} = pg

const pool = new Pool({host: process.env.DB_HOST, port: Number(process.env.DB_PORT), user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME});


pool.query('SELECT NOW()')
.then(()=> console.log("succsessfully connected to database"))
.catch((err)=> console.error("error in connection to database ", err.message));


async function init_db(){
    await pool.query(
        `CREATE TABLE IF NOT EXISTS lab7_visits (
        id SERIAL PRIMARY KEY,
        "catName" TEXT NOT NULL,
        "catBreed" TEXT,
        "serviceType" TEXT,
        "serviceDate" TEXT NOT NULL,
        "serviceTime" TEXT NOT NULL,
        "catMass" REAL,
        agr_confirmation BOOLEAN DEFAULT false
        )`
    );

    console.log("table created")

    const { rows } = await pool.query(`select count (*) from lab7_visits`);

    if(Number(rows[0].count) === 0){
        await pool.query(
           `insert into lab7_visits ("catName", "catBreed", "serviceType", "serviceDate", "serviceTime", "catMass", agr_confirmation)
           values ($1, $2, $3, $4, $5, $6, $7), ($8, $9, $10, $11, $12, $13, $14)`,
           [
            'Люся', 'сибірська', 'Вичісування', '2026-11-01', '10:00', 3.1, true,
            'Ніка', 'сіамська кішка', 'Вичісування', '2026-11-06', '12:00', 5.5, false,
           ]
        );
    }
    console.log("table ready");
}


init_db().catch((err)=> console.log("error at init"))


export default pool;