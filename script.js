const btnAbrirModal = document.getElementById('btnAbrirModal');
const modalOverlay = document.getElementById('modalOverlay');
const btnCancelar = document.getElementById('btnCancelar');
const inputCategoria = document.getElementById('inputCategoria');
const categoriaOpciones = document.getElementById('categoriaOpciones');
const btnCrearCategoria = document.getElementById('btnCrearCategoria');
const modalCategoria = document.getElementById('modalCategoria');
const inputNuevaCategoria = document.getElementById('inputNuevaCategoria');
const btnCancelarCategoria = document.getElementById('btnCancelarCategoria');
const btnAceptarCategoria = document.getElementById('btnAceptarCategoria');
const notificacionExito = document.getElementById('notificacionExito');
const descripcionTextarea = document.getElementById('descripcionTextarea');
const contadorCaracteres = document.getElementById('contadorCaracteres');
const botonesOferta = document.querySelectorAll('.lightbox-producto__opciones button');
const botonCamara = document.getElementById('botonCamara');
const botonGaleria = document.getElementById('botonGaleria');
const inputCamara = document.getElementById('inputCamara');
const inputGaleria = document.getElementById('inputGaleria');
const opcionesImagen = document.getElementById('opcionesImagen');
const btnElegirOtra = document.getElementById('btnElegirOtra');
const btnMeGusta = document.getElementById('btnMeGusta');
const imagenPreview = document.getElementById('imagenPreview');
const imagenMostrar = document.getElementById('imagenMostrar');
const inputPrecio = document.getElementById('inputPrecio');

btnAbrirModal.addEventListener('click', () => {
    modalOverlay.classList.add('activo');
});

btnCancelar.addEventListener('click', () => {
    modalOverlay.classList.remove('activo');
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('activo');
    }
});

botonCamara.addEventListener('click', () => {
    inputCamara.click();
});

botonGaleria.addEventListener('click', () => {
    inputGaleria.click();
});

inputCamara.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onload = (event) => {
            imagenMostrar.src = event.target.result;
            imagenPreview.classList.add('activo');
            botonCamara.classList.add('oculto');
            botonGaleria.classList.add('oculto');
            opcionesImagen.classList.add('activo');
        };

        reader.readAsDataURL(file);
    }
});

inputGaleria.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onload = (event) => {
            imagenMostrar.src = event.target.result;
            imagenPreview.classList.add('activo');
            botonCamara.classList.add('oculto');
            botonGaleria.classList.add('oculto');
            opcionesImagen.classList.add('activo');
        };

        reader.readAsDataURL(file);
    }
});

btnElegirOtra.addEventListener('click', () => {
    opcionesImagen.classList.remove('activo');
    imagenPreview.classList.remove('activo');
    botonCamara.classList.remove('oculto');
    botonGaleria.classList.remove('oculto');
    inputCamara.value = '';
    inputGaleria.value = '';
    imagenMostrar.src = '';
});

btnMeGusta.addEventListener('click', () => {
    console.log('Imagen confirmada');
});

inputCategoria.addEventListener('click', () => {
    categoriaOpciones.classList.toggle('activo');
});

document.querySelectorAll('.categoria-opcion:not(.categoria-crear)').forEach(opcion => {
    opcion.addEventListener('click', () => {
        inputCategoria.value = opcion.getAttribute('data-categoria');
        categoriaOpciones.classList.remove('activo');
    });
});

btnCrearCategoria.addEventListener('click', () => {
    modalCategoria.classList.add('activo');
    inputNuevaCategoria.value = '';
    inputNuevaCategoria.focus();
});

btnCancelarCategoria.addEventListener('click', () => {
    modalCategoria.classList.remove('activo');
});

btnAceptarCategoria.addEventListener('click', () => {
    if (inputNuevaCategoria.value.trim() !== '') {
        const nuevaCategoria = inputNuevaCategoria.value.trim();
        inputCategoria.value = nuevaCategoria;

        const nuevaOpcion = document.createElement('div');
        nuevaOpcion.className = 'categoria-opcion';
        nuevaOpcion.setAttribute('data-categoria', nuevaCategoria);
        nuevaOpcion.textContent = nuevaCategoria;
        nuevaOpcion.addEventListener('click', () => {
            inputCategoria.value = nuevaCategoria;
            categoriaOpciones.classList.remove('activo');
        });

        btnCrearCategoria.parentNode.insertBefore(nuevaOpcion, btnCrearCategoria);

        modalCategoria.classList.remove('activo');
        categoriaOpciones.classList.remove('activo');

        notificacionExito.classList.add('mostrar');
        setTimeout(() => {
            notificacionExito.classList.remove('mostrar');
        }, 3000);
    }
});

inputNuevaCategoria.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btnAceptarCategoria.click();
    }
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.categoria-selector')) {
        categoriaOpciones.classList.remove('activo');
    }
});

descripcionTextarea.addEventListener('input', () => {
    const caracteres = descripcionTextarea.value.length;
    contadorCaracteres.textContent = caracteres + '/45';
});

botonesOferta.forEach(boton => {
    boton.addEventListener('click', () => {
        botonesOferta.forEach(b => b.classList.remove('activo'));
        boton.classList.add('activo');
    });
});

inputPrecio.addEventListener('input', (e) => {
    let valor = e.target.value;
    valor = valor.replace(/\D/g, '');

    if (valor === '') {
        e.target.value = '';
        return;
    }

    let numero = parseInt(valor);
    let formateado = '';

    if (numero >= 1000) {
        let numeroStr = numero.toString();
        let partes = [];
        let contador = 0;

        for (let i = numeroStr.length - 1; i >= 0; i--) {
            if (contador === 3) {
                partes.unshift('.');
                contador = 0;
            }
            partes.unshift(numeroStr[i]);
            contador++;
        }

        formateado = '$ ' + partes.join('');
    } else {
        formateado = '$ ' + numero;
    }

    e.target.value = formateado;
});

inputPrecio.addEventListener('focus', (e) => {
    if (e.target.value === '') {
        e.target.value = '$ ';
    }
});

inputPrecio.addEventListener('blur', (e) => {
    if (e.target.value === '$ ' || e.target.value === '$') {
        e.target.value = '';
    }
});