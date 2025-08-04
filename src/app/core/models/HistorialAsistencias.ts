import { Reserva } from "./reserva.model";

export interface HistorialAsistencias{

    usuarioId : number;
    usuarioNombre : String;
    reservasAsistidas : Reserva[];
    cantidadTotalAsistencias : number;


}