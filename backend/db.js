import pg from 'pg';
import 'dotenv/config'


const {Pool} = pg

const pool = new Pool({host: process.env.DB_HOST, port: Number(process.env.DB_PORT), user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME});


pool.query('SELECT NOW()')
.then(()=> console.log("succsessfully connected to database"))
.catch((err)=> console.error("error in connection to database ", err.message));

export default pool;