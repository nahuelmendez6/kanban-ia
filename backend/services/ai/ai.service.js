/**
 * El objetivo del servicio de ia es recibir texto plano y 
 * comunicarse con gemini
 */
import { GoogleGenerativeAI } from "@google/generative-ai";

// Incializamos el cliente
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Esquema del contrato de datos
 */
const taskEnrichmentSchema = {
    type: "OBJECT",
    properties: {
        priority: {
            type: "STRING",
            description: "Prioridad estimada de la tarea basada en su urgencia y contexto.",
            enum: ["LOW", "MEDIUM", "HIGH"]
        },
    tags: {
        type: "ARRAY",
        description: "Etiquetas o categorías cortas en minúsculas relacionadas con la tarea (máximo 4).",
        irems: {
            type: "STRING"
        }
    },
    subtasks: {
        type: "ARRAY",
        description: "Pasos técnicos o acciones concretas y secuenciales necesarias para completar la tarea principal.",
        items: {
            type: "STRING"
        }
    }
    },
    required: ["priority", "tags", "subtasks"]
}


export const enrichWithAI = async (tasktTitle) => {
    // 1. Obtenemos el modelo rápido
    const model = await genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // 2. Redactamos las instrucciones del sistema y el contexto del prompt
    const prompt = `
        Actúa como un asistente de gestión de proyectos y productividad técnica avanzado.
        Analiza el siguiente título de tarea proporcionado por el usuario y determina su prioridad lógica, 
        genera hasta 3 o 4 etiquetas de desarrollo o categorías asociadas, y desglósala en una lista 
        de subtareas atómicas y claras para su ejecución.

        Título de la tarea: "${taskTitle}"
    `;

    // 3. Ejecutamos la llamada pasando la configuracion estricta
    const response = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }]}],
        generateConfig: {
            responseMimeType: "application/json", // obliga a responder en formato JSON
            responseSchema: taskEnrichmentSchema, // aplica elcontrato de datos
            temperature: 0.2,                     // baja temperatura = respuestas deterministas y menos crativas
        }
    });

    // 4. Gemini devuelve un string con formato JSON dentro del texto de la respuesta
    const jsonText = response.response.text();

    // 5. Convertimos ese string de texto a un objeto JS
    return JSON.parse(jsonText);

}