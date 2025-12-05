//src/app.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const authRoutes = require('./routes/auth.routes.js');
const userRoutes = require('./routes/conductor.routes.js');
const vehiculoRoutes = require('./routes/vehiculo.routes.js');
const estacionRoutes = require('./routes/estacionamiento.routes.js');
const registroRoutes = require('./routes/complements/registro.routes.js')

const porteroRoutes = require('./routes/portero.routes.js')
const moderadorRoutes = require('./routes/moderador.routes.js')

const verifyToken = require('./common/middlewares/token.middleware.js')


const app = express();
app.use(cors({
    origin: '*'
    /*
    origin: 'https://parkeasyweb.vercel.app',
    methods: ['GET','POST','PUT','DELETE','OPTIONS'],
    allowedHeaders: ['Content-Type','Authorization']
    */
}));
app.use(express.json());


app.use('/park/auth', authRoutes);

app.use(
    '/park/conductores',
    verifyToken,
    userRoutes
);

app.use(
    '/park/vehiculos',
    verifyToken,
    vehiculoRoutes
);


app.use(
    '/park/estacionamientos',
    verifyToken,
    estacionRoutes
);


app.use(
    '/park/porteros',
    verifyToken,
    porteroRoutes
);


app.use(
    '/park/moderadores',
    verifyToken,
    moderadorRoutes
);

app.use(
    '/park/registros',
    verifyToken,
    registroRoutes
);



app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ message: err.message || 'Internal error' });
});


module.exports = app;