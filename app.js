const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

// CARPETA PÚBLICA
app.use(express.static('public'));

app.use('/uploads', express.static('public/uploads'));

// RUTAS
const empresaRoutes = require('./routes/empresaRoutes');
const empleadoRoutes = require('./routes/empleadoRoutes');

app.use('/empresas', empresaRoutes);
app.use('/empleados', empleadoRoutes);

// SERVIDOR
app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});