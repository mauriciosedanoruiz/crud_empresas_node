const db = require('../config/db');

// LISTAR
exports.getEmpresas = (req, res) => {
    db.query('SELECT * FROM empresas', (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
};

// CREAR
exports.createEmpresa = (req, res) => {
    const { nombre } = req.body;

    if (!nombre) {
        return res.status(400).send('Nombre es obligatorio');
    }

    db.query('INSERT INTO empresas (nombre) VALUES (?)', [nombre], (err, result) => {
        if (err) return res.send(err);
        res.send('Empresa creada');
    });
};

// EDITAR
exports.updateEmpresa = (req, res) => {
    const { id } = req.params;
    const { nombre } = req.body;

    db.query('UPDATE empresas SET nombre=? WHERE id_empresa=?', [nombre, id], (err) => {
        if (err) return res.send(err);
        res.send('Empresa actualizada');
    });
};

// ELIMINAR
exports.deleteEmpresa = (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM empresas WHERE id_empresa=?', [id], (err) => {
        if (err) return res.send(err);
        res.send('Empresa eliminada');
    });
};