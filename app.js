/* ==========================================
   CONFIGURACIÓN INICIAL Y FECHA
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString('es-MX', dateOptions);
    }
    renderizarAgenda();
    vincularNavegacion();
});

/* ==========================================
   NAVEGACIÓN DEL SIDEBAR (Simulada)
   ========================================== */
function vincularNavegacion() {
    const navLinks = document.querySelectorAll('.sidebar nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // Quitar clase activa de todos
            navLinks.forEach(l => l.classList.remove('active'));
            // Agregar a este
            link.classList.add('active');
            
            const seccion = link.textContent.trim();
            console.log(`Navegando a: ${seccion}`);
            // Aquí podrías ocultar/mostrar divs si tuvieras múltiples vistas
        });
    });
}

/* ==========================================
   LÓGICA DE LA AGENDA
   ========================================== */
const agendaData = [
    { hora: '09:00', paciente: 'Roberto Martínez', motivo: 'Chequeo General', estado: 'completada' },
    { hora: '10:30', paciente: 'Lucía Fernández', motivo: 'Fiebre y fatiga', estado: 'pendiente' },
    { hora: '12:00', paciente: 'Carlos López', motivo: 'Dolor lumbar', estado: 'pendiente' }
];

function renderizarAgenda() {
    const timeline = document.getElementById('agenda-timeline');
    if (!timeline) return;
    
    timeline.innerHTML = ''; // Limpiar
    agendaData.forEach(cita => {
        const estadoClass = cita.estado === 'completada' ? 'completada' : 'pendiente';
        const estadoText = cita.estado.charAt(0).toUpperCase() + cita.estado.slice(1);
        
        timeline.innerHTML += `
            <div class="timeline-item">
                <div class="time">${cita.hora}</div>
                <div class="patient-info" style="flex:1;">
                    <strong>${cita.paciente}</strong>
                    <span class="text-sm text-muted">${cita.motivo}</span>
                </div>
                <div><span class="status ${estadoClass}">${estadoText}</span></div>
            </div>
        `;
    });
}

/* ==========================================
   ASISTENTE CLÍNICO IA
   ========================================== */
function analizarSintomas() {
    const input = document.getElementById('symptoms');
    const resultsDiv = document.getElementById('ai-results');
    const text = input.value.toLowerCase();
    
    if (text.length < 5) {
        alert("Por favor, describe los síntomas con más detalle.");
        return;
    }

    // Feedback visual de "Cargando"
    resultsDiv.classList.remove('hidden');
    resultsDiv.innerHTML = '<p><i class="fa-solid fa-spinner fa-spin"></i> Analizando cuadro clínico...</p>';

    setTimeout(() => {
        let diagnosticos = [];
        let estudios = [];
        let especialidad = 'Medicina General';

        if (text.includes('fiebre') || text.includes('calentura')) {
            diagnosticos.push('Síndrome febril en estudio', 'Infección viral');
            estudios.push('Hemograma completo', 'Examen general de orina');
        } 
        
        if (text.includes('dolor')) {
            diagnosticos.push('Cuadro inflamatorio agudo');
            estudios.push('PCR (Proteína C Reactiva)', 'Ultrasonido de zona afectada');
            especialidad = 'Especialista según zona del dolor';
        }

        if (diagnosticos.length === 0) {
            diagnosticos.push('Sin hallazgos claros por IA');
            estudios.push('Check-up básico');
        }

        resultsDiv.innerHTML = `
            <div style="animation: fadeIn 0.5s ease;">
                <strong style="color:var(--primary)"><i class="fa-solid fa-microchip"></i> Sugerencia MediAgenda:</strong>
                <p class="mt-4"><strong>Posibles Diagnósticos:</strong> ${diagnosticos.join(', ')}</p>
                <p><strong>Estudios:</strong> ${estudios.join(', ')}</p>
                <p><strong>Derivación:</strong> ${especialidad}</p>
            </div>
        `;
    }, 800);
}

/* ==========================================
   GESTIÓN DE MODALES
   ========================================== */
function abrirModalReceta() {
    const modal = document.getElementById('recetaModal');
    modal.classList.remove('hidden');
    modal.style.display = 'flex'; // Asegura que se vea
}

function abrirModalValidacion() {
    const modal = document.getElementById('validacionModal');
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
}

function cerrarModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add('hidden');
    modal.style.display = 'none';
}

// Cerrar modales si se hace clic fuera del contenido
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        event.target.classList.add('hidden');
    }
}

/* ==========================================
   CONFIGURACIÓN Y REGLAS DE NEGOCIO
   ========================================== */
const configDoctor = {
    nombre: "Dra. Alejandra Isabel Ramirez Rios",
    cedula: "CED-8823451",
    horario: { inicio: "09:00", fin: "18:00" },
    comida: { inicio: "14:00", fin: "15:00" },
    descanso: [0, 6] // 0: Domingo, 6: Sábado
};

let agendaData = JSON.parse(localStorage.getItem('mediagenda_data')) || [];

// Validación de Horario
function validarHorario(fechaStr, hora) {
    const fecha = new Date(fechaStr + 'T00:00:00');
    const diaSemana = fecha.getDay();

    if (configDoctor.descanso.includes(diaSemana)) {
        return { valida: false, msg: "El doctor no labora en días de descanso." };
    }
    if (hora < configDoctor.horario.inicio || hora >= configDoctor.horario.fin) {
        return { valida: false, msg: "Fuera del horario laboral (09:00 - 18:00)." };
    }
    if (hora >= configDoctor.comida.inicio && hora < configDoctor.comida.fin) {
        return { valida: false, msg: "El doctor está en su hora de comida." };
    }
    return { valida: true };
}

/* ==========================================
   GESTIÓN FINANCIERA
   ========================================== */
function actualizarFinanzas() {
    const hoy = new Date().toISOString().split('T')[0];
    const mesActual = new Date().getMonth();

    const diario = agendaData
        .filter(c => c.fecha === hoy && c.estado !== 'cancelada')
        .reduce((sum, c) => sum + parseFloat(c.precio || 0), 0);

    const mensual = agendaData
        .filter(c => new Date(c.fecha).getMonth() === mesActual && c.estado !== 'cancelada')
        .reduce((sum, c) => sum + parseFloat(c.precio || 0), 0);

    document.getElementById('stats-diario').textContent = `$${diario.toLocaleString()} MXN`;
    document.getElementById('stats-mensual').textContent = `$${mensual.toLocaleString()} MXN`;
    document.getElementById('stats-citas').textContent = agendaData.filter(c => c.fecha === hoy).length;
}

// Inyectar datos de IA a la Receta
function inyectarIAaReceta(diag, meds, estudios) {
    abrirModalReceta();
    document.getElementById('diagnosticoIA').value = diag;
    document.getElementById('medicamentos').value = meds;
    document.getElementById('estudiosImagen').value = estudios;
}

// Sobrescribir la función de analizar síntomas para que "conecte" con la receta
function analizarSintomas() {
    const text = document.getElementById('symptoms').value.toLowerCase();
    let diag = "Cuadro clínico general";
    let meds = "Paracetamol 500mg cada 8hrs.";
    let estudios = "Ninguno.";

    if (text.includes('dolor') && text.includes('hueso')) {
        diag = "Probable lesión ósea o trauma";
        meds = "Ibuprofeno 400mg; Reposo absoluto.";
        estudios = "Radiografía (X-Ray) de zona afectada; Resonancia Magnética.";
    }

    const resultsDiv = document.getElementById('ai-results');
    resultsDiv.innerHTML = `
        <div class="ai-results">
            <strong>IA detectó: ${diag}</strong>
            <button class="btn-sm-success" onclick="inyectarIAaReceta('${diag}', '${meds}', '${estudios}')">
                Usar en Receta
            </button>
        </div>
    `;
    resultsDiv.classList.remove('hidden');
}