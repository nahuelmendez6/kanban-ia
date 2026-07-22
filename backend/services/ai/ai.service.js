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