import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './src/config/db.js';
import userRoutes from './src/routes/userRoutes.js';
import errorHandler from './src/middlewares/errorHandler.js';
import createUserTable from './src/data/createUserTable.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

//Middlewares
app.use(cors());
app.use(express.json());



//Routes
app.use('/api', userRoutes);


// manejo de errores
app.use(errorHandler)

//crar tabla
createUserTable();



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    }
); 

//testing postgres connection 1
app.get('/', async (req, res) => {
    const result= await pool.query('SELECT current_database()');
    res.send(`Connected to database: ${result.rows[0].current_database}`); 
}
);