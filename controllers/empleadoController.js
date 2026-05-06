const db = require('../config/db');

// LISTAR
exports.getEmpleados = (req, res) => {

    const sql = `
        SELECT empleados.*, empresas.nombre AS empresa
        FROM empleados
        INNER JOIN empresas
        ON empleados.id_empresa = empresas.id_empresa
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }

        res.json(result);
    });
};

// CREAR
exports.createEmpleado = (req, res) => {

    console.log(req.body);
    console.log(req.file);

    const nombre = req.body.nombre;
    const id_empresa = req.body.id_empresa;

    const foto = req.file ? req.file.filename : null;

    if (!nombre || !id_empresa) {
        return res.status(400).send('Todos los campos son obligatorios');
    }

    const sql = `
        INSERT INTO empleados(nombre, foto, id_empresa)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [nombre, foto, id_empresa],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send(err);
            }

            res.send('Empleado creado');
        }
    );
};

// EDITAR
exports.updateEmpleado = (req, res) => {

    const id = req.params.id;

    const nombre = req.body.nombre;
    const id_empresa = req.body.id_empresa;

    const foto = req.file ? req.file.filename : null;

    let sql = `
        UPDATE empleados
        SET nombre=?, id_empresa=?
    `;

    let valores = [nombre, id_empresa];

    if (foto) {
        sql += ', foto=?';
        valores.push(foto);
    }

    sql += ' WHERE id_empleado=?';

    valores.push(id);

    db.query(sql, valores, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }

        res.send('Empleado actualizado');
    });
};

// ELIMINAR
exports.deleteEmpleado = (req, res) => {

    const id = req.params.id;

    db.query(
        'DELETE FROM empleados WHERE id_empleado=?',
        [id],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send(err);
            }

            res.send('Empleado eliminado');
        }
    );
};