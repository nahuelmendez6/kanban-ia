/**
 * Este archivo implementa un servicio de Server-Sent Events
 * Su funcion es mantener conexiones HTTP abiertas con los clientes
 * para poder enviarles eventos en tiempo real desde el servidor
 * 
 * El frontend no necesia preguntar continuamente si la tarea ya fue
 * enriquecida; el servidor le avisa cuando termina
 */
// Map para almacenar userId -> Set<Response> (soporta múltiples pestalas por usuario)

const clients = new Map();

/**
 * Suscribe un cliente HTTP al canal de eventos SSE
 */
export const subscribeUser = (req, res) => {
    const userId = req.user.id_user; // Viene inyectado por validateToken

    // 1. Configuración de encabezados Estándar para SSE
    res.setHeader('Content-Type', 'text/event-stream'); // indica al navegadro que se enviara un flujo continuo de eventos
    res.setHeader('Cache-Control', 'no-cache'); // evita que algun proxy o el navegador almacene los eventos
    res.setHeader('Connection', 'keep-alive'); // la conexion no debe cerrarse despues de la primera respuesta
    // Desactiva el buffering si se usa un proxy inverso como NGINX
    res.setHeader('X-Accel-Buffering', 'no');

    // Envia encabeados inmediatamente
    res.flushHeaders?.();

    // 2. Registrar la conexión en el Map de Clientes
    if (!clients.has(userId)) {
        clients.set(userId, new Set());
    }

    const userConnections = clients.get(userId);
    userConnections.add(res);

    console.log(`[SSE] Usuario ${userId} conectado. Conexiones activas: ${userConnections.size}`);

    // 3. Keep-Alive / Heartbeet (cada 25s) para evitar que Proxies o Browsers cierren el socket
    const keepAlive = setInterval(() => {
        res.write(': keep-alive\n\n');
    }, 25000);

    // 4. Limpieza cuando el cliente cierra la pestaña o pierde la conexión
    req.on('close', () => {
        clearInterval(keepAlive);
        userConnections.delete(res);

        if (userConnections.size === 0) {
            clients.delete(userId);
        }
        console.log(`[SSE] Conexión cerrada para usuario ${userId}.`);
    })

}

/**
 * Envía una notificación en tiempo real a todas las pestañas de un usuario
 */
export const sendNotificationToUser = (userId, data) => {
    const userConnections = clients.get(userId);

    if (userConnections && userConnections.size > 0) {
        // Formato obligatorio de SSE: "data: <string_json>\n\n"
        const payload = `data: ${JSON.stringify(data)}\n\n`;
    
        userConnections.forEach((res) => {
            res.write(payload);
        })
        console.log(`[SSE] Notificación encriptada enviada a usuario ${userId}`);
    } else {
        console.log(`[SSE] Usuario ${userId} no está conectado en tiempo real. La tarea igual quedó guardada en BD.`);
    }
}