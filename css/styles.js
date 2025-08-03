
    function mostrarDatos() {
        const nombres = document.getElementById('Nombres').value;
        const apellidos = document.getElementById('Apellidos').value;
        const telefono = document.getElementById('Telefono').value;
        const correo = document.getElementById('Correo').value;
        const fecha = document.getElementById('fecha').value;
        const mensaje = document.getElementById('Mensaje').value;

        alert(`${nombres} ${apellidos}\n${telefono}\n${correo}\n${fecha}\n${mensaje}`);
    }

