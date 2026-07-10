import { api } from "./axiosConfig";
import type { Usuario } from "../types/Usuario";

export const obtenerUsuarios = async ():
Promise<Usuario[]> => {
    const respuesta = await api.get("/users");
    return respuesta.data;
};