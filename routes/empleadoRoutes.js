const express = require('express');
const router = express.Router();
const empleadoController = require('../controllers/empleadoController');

const multer = require('multer');
const path = require('path');

// CONFIGURAR MULTER
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/uploads/');
    },

    filename: function (req, file, cb) {

        const nombre = Date.now() + path.extname(file.originalname);

        cb(null, nombre);
    }
});

const upload = multer({
    storage: storage
});

// RUTAS
router.get('/', empleadoController.getEmpleados);

router.post(
    '/',
    upload.single('foto'),
    empleadoController.createEmpleado
);

router.put(
    '/:id',
    upload.single('foto'),
    empleadoController.updateEmpleado
);

router.delete('/:id', empleadoController.deleteEmpleado);

module.exports = router;