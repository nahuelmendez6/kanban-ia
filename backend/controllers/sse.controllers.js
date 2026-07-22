import { subscribeUser } from "../services/sse.service";


export const handleSSE = (req, res) => {
    subscribeUser(req, res);
};