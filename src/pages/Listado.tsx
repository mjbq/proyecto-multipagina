import { useEffect, useState } from "react";
import { obtenerUsuarios } from "../api/usuarioAPI";
import type { Usuario } from "../types/Usuario";
import Navbar from "../components/Navbar";

export default function Listados(){
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);

    useEffect(()=>{
        obtenerUsuarios()
        .then(setUsuarios)
        .catch((error)=>{
            console.error("Error al obtener usuarios", error);
        });
    },[]);
    return (
    <>
      <Navbar />
      <div>
        <h2>Usuarios</h2>
          <div>
          {usuarios.map((usuario) => (
            <div key={usuario.id}>
              <h3>Nombre: {usuario.name}</h3>
              <p>UserName: {usuario.username}</p>
              <p>
                <strong>Contacto:</strong> {usuario.email}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );


}