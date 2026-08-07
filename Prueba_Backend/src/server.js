import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import routerVeterinarios from './routers/usuario_routes.js'

const app = express();
dotenv.config();

app.use(express.json());
app.use(cors());
app.set('port', process.env.PORT || 3000);
app.get('/', (req, res) => res.send("Server Activo"));

// Ruta principal
app.get('/',(req,res)=>res.send("Server on"))

// Rutas para veterinarios
app.use('/api',routerVeterinarios)

// Manejo de una ruta que no sea encontrada
app.use((req,res)=>res.status(404).send("Endpoint no encontrado - 404"))

export default app;