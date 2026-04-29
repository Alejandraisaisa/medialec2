# 🏥 MediAgenda - HealthTech MVP

MediAgenda es una plataforma médica integral (SaaS) diseñada para optimizar la gestión de consultorios clínicos. Combina la administración tradicional de pacientes con herramientas avanzadas de asistencia clínica basadas en IA y la emisión segura de recetas electrónicas con validación criptográfica (QR).

## 🚀 Características Principales

* **Dashboard Moderno:** Interfaz intuitiva y responsiva con métricas clave en tiempo real (pacientes atendidos, ingresos diarios, ranking de impacto social).
* **Gestión de Agenda:** Sistema de calendario visual (timeline) para el seguimiento de citas, estados de pacientes e historial clínico.
* **Asistente Clínico IA (Simulado):** Herramienta de apoyo diagnóstico que analiza los síntomas ingresados mediante procesamiento de lenguaje natural (NLP) para sugerir estudios, posibles cuadros clínicos y derivaciones a especialistas.
* **Generación de Recetas Seguras (PDF):** Emisión automatizada de recetas médicas en formato PDF con formato profesional.
* **Sistema Antifraude (Validación QR):** Cada receta genera un folio único y un código QR escaneable que permite a las farmacias verificar la autenticidad del documento y las credenciales del médico.

## 🛠️ Stack Tecnológico (MVP)

Este prototipo fue construido priorizando la velocidad y la compatibilidad para demostraciones locales:

* **Frontend:** HTML5, CSS3 (Flexbox/Grid), JavaScript Vanilla (ES6+).
* **Diseño:** UI/UX inspirado en SaaS modernos (Stripe, Notion) con iconografía de FontAwesome y tipografía Inter.
* **Librerías de Terceros:**
    * `jsPDF`: Generación de documentos PDF en el lado del cliente.
    * `QRCode.js`: Renderizado dinámico de códigos QR para validación.

## 📂 Estructura del Proyecto

```text
mediagenda-mvp/
│
├── index.html       # Estructura principal, Dashboard y Modales
├── styles.css       # Estilos globales, variables y diseño responsivo
├── app.js           # Lógica de interfaz, simulador de IA y agenda
├── receta.js        # Motor de generación PDF, códigos QR y mock DB
└── README.md        # Documentación del proyecto