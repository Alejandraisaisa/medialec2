// Base de datos de validación simulada (En producción sería tu Backend/Firebase)
const baseDeDatosRecetas = {};

function generarPDF() {
    const paciente = document.getElementById('pacienteNombre').value;
    const medicamentos = document.getElementById('medicamentos').value;
    
    if (!paciente || !medicamentos) return alert("Llena todos los campos.");

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Generar Folio Único
    const folio = 'RX-' + Math.floor(100000 + Math.random() * 900000);
    const fecha = new Date().toLocaleDateString('es-MX');
    const urlValidacion = `https://mediagenda.com/validar/${folio}`;

    // Guardar en la "DB" para la validación simulada
    baseDeDatosRecetas[folio] = {
        medico: 'Dra. Alejandra Isabel Ramirez Rios',
        cedula: 'CED-9876543',
        paciente: paciente,
        fecha: fecha,
        estado: 'Válida - Emitida Oficialmente'
    };

    // Diseño del PDF
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235); // Azul Primary
    doc.text("MediAgenda", 20, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("Gestión Médica Inteligente", 20, 26);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`Médico: Dra. Alejandra Isabel Ramirez Rios`, 20, 45);
    doc.text(`Cédula Profesional: CED-9876543`, 20, 52);
    doc.text(`Fecha: ${fecha}`, 150, 45);
    doc.text(`Folio: ${folio}`, 150, 52);

    doc.line(20, 60, 190, 60); // Separador

    doc.setFont("helvetica", "bold");
    doc.text(`Paciente: ${paciente}`, 20, 75);
    
    doc.setFont("helvetica", "normal");
    doc.text("Prescripción Médica:", 20, 90);
    
    // Split text para medicamentos largos
    const splitMeds = doc.splitTextToSize(medicamentos, 170);
    doc.text(splitMeds, 20, 100);

    // Generar código QR oculto para extraer imagen
    const qrContainer = document.getElementById('qr-container');
    qrContainer.innerHTML = ''; // Limpiar previo
    new QRCode(qrContainer, {
        text: urlValidacion,
        width: 100,
        height: 100
    });

    // Pequeño timeout para asegurar que el canvas del QR se renderice antes de capturarlo
    setTimeout(() => {
        const qrCanvas = qrContainer.querySelector('canvas');
        if (qrCanvas) {
            const qrImage = qrCanvas.toDataURL("image/png");
            doc.addImage(qrImage, 'PNG', 150, 240, 40, 40);
            doc.setFontSize(8);
            doc.text("Escanea para validar", 152, 285);
        }
        
        // Firma
        doc.line(20, 260, 80, 260);
        doc.text("Firma del Médico", 35, 265);

        // Guardar PDF
        doc.save(`Receta_${paciente.replace(/\s+/g, '_')}_${folio}.pdf`);
        cerrarModal('recetaModal');
        
        // Limpiar campos
        document.getElementById('pacienteNombre').value = '';
        document.getElementById('medicamentos').value = '';
    }, 500);
}

// Simulador de Validación de Recetas
function validarFolio() {
    const folioInput = document.getElementById('folioValidar').value.trim();
    const resultadoDiv = document.getElementById('resultadoValidacion');
    
    if(!folioInput) return alert("Ingresa un folio.");

    const receta = baseDeDatosRecetas[folioInput];

    if (receta) {
        resultadoDiv.innerHTML = `
            <div style="padding: 15px; background: #ecfdf5; border: 1px solid #10b981; border-radius: 8px;">
                <h3 style="color: #059669; margin-bottom: 10px;"><i class="fa-solid fa-circle-check"></i> Receta Auténtica</h3>
                <p><strong>Médico:</strong> ${receta.medico}</p>
                <p><strong>Cédula:</strong> ${receta.cedula}</p>
                <p><strong>Paciente:</strong> ${receta.paciente}</p>
                <p><strong>Fecha de Emisión:</strong> ${receta.fecha}</p>
            </div>
        `;
    } else {
        resultadoDiv.innerHTML = `
            <div style="padding: 15px; background: #fef2f2; border: 1px solid #ef4444; border-radius: 8px;">
                <h3 style="color: #dc2626;"><i class="fa-solid fa-circle-xmark"></i> Folio no encontrado o alterado.</h3>
            </div>
        `;
    }
}

function generarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const paciente = document.getElementById('pacienteNombre').value;
    const diagnostico = document.getElementById('diagnosticoIA').value;
    const medicamentos = document.getElementById('medicamentos').value;
    const estudios = document.getElementById('estudiosImagen').value;
    const folio = 'RX-' + Math.floor(100000 + Math.random() * 900000);

    // Encabezado Profesional
    doc.setFontSize(22); doc.setTextColor(59, 130, 246);
    doc.text("MediAgenda Pro", 20, 20);
    
    doc.setFontSize(10); doc.setTextColor(100);
    doc.text(configDoctor.nombre, 20, 30);
    doc.text(`Cédula: ${configDoctor.cedula}`, 20, 35);
    doc.text(`Folio: ${folio}`, 150, 35);

    doc.setLineWidth(0.5); doc.line(20, 40, 190, 40);

    // Cuerpo de la Receta
    doc.setFontSize(12); doc.setTextColor(0);
    doc.setFont("helvetica", "bold");
    doc.text(`Paciente: ${paciente}`, 20, 55);

    doc.text("Diagnóstico Clínico:", 20, 70);
    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(diagnostico, 160), 20, 78);

    doc.setFont("helvetica", "bold");
    doc.text("Tratamiento y Medicamentos:", 20, 100);
    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(medicamentos, 160), 20, 108);

    if(estudios) {
        doc.setFont("helvetica", "bold");
        doc.text("Estudios de Imagen / Laboratorio:", 20, 140);
        doc.setFont("helvetica", "normal");
        doc.text(doc.splitTextToSize(estudios, 160), 20, 148);
    }

    // Pie de página con QR
    const qrContainer = document.getElementById('qr-container');
    new QRCode(qrContainer, { text: `https://validar.mediagenda.com/${folio}`, width: 100, height: 100 });
    
    setTimeout(() => {
        const qrCanvas = qrContainer.querySelector('canvas');
        if (qrCanvas) doc.addImage(qrCanvas.toDataURL(), 'PNG', 150, 240, 40, 40);
        doc.save(`Receta_${folio}.pdf`);
    }, 300);
}