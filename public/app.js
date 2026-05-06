const API_EMPRESAS = 'http://localhost:3000/empresas';
const API_EMPLEADOS = 'http://localhost:3000/empleados';

// TABLAS
const tablaEmpresas = document.getElementById('tablaEmpresas');
const tablaEmpleados = document.getElementById('tablaEmpleados');

// FORMULARIOS
const formEmpresa = document.getElementById('formEmpresa');
const formEmpleado = document.getElementById('formEmpleado');

// SELECT
const selectEmpresa = document.getElementById('id_empresa');

// IDS PARA EDITAR
let editandoEmpresa = null;
let editandoEmpleado = null;


// =====================================
// EMPRESAS
// =====================================

// CARGAR EMPRESAS
async function cargarEmpresas() {

    const res = await fetch(API_EMPRESAS);

    const empresas = await res.json();

    tablaEmpresas.innerHTML = '';

    selectEmpresa.innerHTML =
        `<option value="">Seleccione empresa</option>`;

    empresas.forEach(empresa => {

        tablaEmpresas.innerHTML += `
            <tr>

                <td>${empresa.id_empresa}</td>

                <td>${empresa.nombre}</td>

                <td>

                    <button
                        class="btn btn-warning btn-sm"
                        onclick="editarEmpresa(
                            ${empresa.id_empresa},
                            '${empresa.nombre}'
                        )"
                    >
                        Editar
                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="eliminarEmpresa(${empresa.id_empresa})"
                    >
                        Eliminar
                    </button>

                </td>

            </tr>
        `;

        selectEmpresa.innerHTML += `
            <option value="${empresa.id_empresa}">
                ${empresa.nombre}
            </option>
        `;
    });
}

// REGISTRAR / EDITAR EMPRESA
formEmpresa.addEventListener('submit', async (e) => {

    e.preventDefault();

    const nombre = document.getElementById('nombre_empresa').value;

    if(editandoEmpresa) {

        await fetch(`${API_EMPRESAS}/${editandoEmpresa}`, {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({ nombre })
        });

        editandoEmpresa = null;

    } else {

        await fetch(API_EMPRESAS, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({ nombre })
        });
    }

    formEmpresa.reset();

    cargarEmpresas();
});

// EDITAR EMPRESA
function editarEmpresa(id, nombre) {

    document.getElementById('nombre_empresa').value = nombre;

    editandoEmpresa = id;
}

// ELIMINAR EMPRESA
async function eliminarEmpresa(id) {

    if(confirm('¿Eliminar empresa?')) {

        await fetch(`${API_EMPRESAS}/${id}`, {
            method: 'DELETE'
        });

        cargarEmpresas();
    }
}



// =====================================
// EMPLEADOS
// =====================================

// CARGAR EMPLEADOS
async function cargarEmpleados() {

    const res = await fetch(API_EMPLEADOS);

    const empleados = await res.json();

    tablaEmpleados.innerHTML = '';

    empleados.forEach(emp => {

        tablaEmpleados.innerHTML += `
            <tr>

                <td>${emp.id_empleado}</td>

                <td>${emp.nombre}</td>

                <td>

                    <img
                        src="http://localhost:3000/uploads/${emp.foto}"
                    >

                </td>

                <td>${emp.empresa}</td>

                <td>

                    <button
                        class="btn btn-warning btn-sm"
                        onclick="editarEmpleado(
                            ${emp.id_empleado},
                            '${emp.nombre}',
                            ${emp.id_empresa}
                        )"
                    >
                        Editar
                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="eliminarEmpleado(${emp.id_empleado})"
                    >
                        Eliminar
                    </button>

                </td>

            </tr>
        `;
    });
}

// REGISTRAR / EDITAR EMPLEADO
formEmpleado.addEventListener('submit', async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append(
        'nombre',
        document.getElementById('nombre').value
    );

    formData.append(
        'id_empresa',
        document.getElementById('id_empresa').value
    );

    if(document.getElementById('foto').files[0]) {

        formData.append(
            'foto',
            document.getElementById('foto').files[0]
        );
    }

    if(editandoEmpleado) {

        await fetch(`${API_EMPLEADOS}/${editandoEmpleado}`, {

            method: 'PUT',
            body: formData
        });

        editandoEmpleado = null;

    } else {

        await fetch(API_EMPLEADOS, {

            method: 'POST',
            body: formData
        });
    }

    formEmpleado.reset();

    cargarEmpleados();
});

// EDITAR EMPLEADO
function editarEmpleado(id, nombre, id_empresa) {

    document.getElementById('nombre').value = nombre;

    document.getElementById('id_empresa').value = id_empresa;

    editandoEmpleado = id;
}

// ELIMINAR EMPLEADO
async function eliminarEmpleado(id) {

    if(confirm('¿Eliminar empleado?')) {

        await fetch(`${API_EMPLEADOS}/${id}`, {

            method: 'DELETE'
        });

        cargarEmpleados();
    }
}

// INICIAR
cargarEmpresas();
cargarEmpleados();