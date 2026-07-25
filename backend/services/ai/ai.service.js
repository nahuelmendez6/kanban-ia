/**
 * Servicio de IA integrado con Groq Cloud (Gratuito y Ultrarrápido)
 */
import Groq from "groq-sdk";

// Inicializamos el cliente de Groq con la clave de entorno
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export const enrichWithAI = async (taskTitle) => {
    // 1. Redactamos el prompt solicitando la respuesta estricta en JSON
    const prompt = `
        Actúa como un asistente de gestión de proyectos y productividad técnica avanzado.
        Analiza el siguiente título de tarea proporcionado por el usuario y determina su prioridad lógica, 
        genera hasta 3 o 4 etiquetas de desarrollo o categorías asociadas en minúsculas, y desglósala en una lista 
        de subtareas atómicas y claras para su ejecución.

        Título de la tarea: "${taskTitle}"

        Debes responder ÚNICA Y EXCLUSIVAMENTE con un objeto JSON válido sin bloques markdown, utilizando exactamente este formato:
        {
          "priority": "LOW" | "MEDIUM" | "HIGH",
          "tags": ["etiqueta1", "etiqueta2"],
          "subtasks": ["subtarea 1", "subtarea 2"]
        }
    `;

    // 2. Realizamos la llamada al modelo ultrarrápido Llama 3.3 70B de Groq
    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: "Eres un asistente técnico que responde únicamente en formato JSON estructurado."
            },
            {
                role: "user",
                content: prompt
            }
        ],
        model: "llama-3.3-70b-versatile",
        response_format: { type: "json_object" },
        temperature: 0.2,
    });

    // 3. Obtenemos el texto resultante y lo parseamos como JSON
    const jsonText = completion.choices[0]?.message?.content || "{}";
    return JSON.parse(jsonText);
};

export const generateStandupReport = async (formattedTasksText) => {
    const prompt = `
        A continuación tienes el historial de tareas e interacciones de las últimas 24 horas:
        ${formattedTasksText}

        Instrucciones de formato:
        1. Divide el reporte en tres secciones principales:
        - 🚀 **Completado recientemente:** Tareas con estado COMPLETED o avances importantes.
        - 🛠️ **En progreso / Próximos pasos:** Tareas en estado IN_PROGRESS o TODO en las que se trabajó.
        - ⚠️ **Bloqueos o Atención Requerida:** Tareas con prioridad HIGH que siguen pendientes o sin terminar.
        2. Sé conciso y profesional en la redacción de cada punto.
        3. Si una sección no tiene tareas asociadas, no la omitas; escribe un comentario breve y positivo (ej: "Sin bloqueos reportados").
        `;

    // Realizamos la llamada a Llama 3.3 70B en Groq
    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: "Eres un desarrollador de software profesional y redactor técnico. Generas reportes de standup diario claros, concisos y estructurados únicamente en formato Markdown."
            },
            {
                role: "user",
                content: prompt
            }
        ],
        model: "llama-3.3-70b-versatile",
        response_format: { type: "markdown" },
        temperature: 0.2,
    });

    // Retornamos directamente el texto generado en Markdown
    return completion.choices[0]?.message?.content || "No se pudo generar el reporte de standup.";
}