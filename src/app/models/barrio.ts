import { Calle } from './calle'
import { Persona } from './persona'
 
export interface Barrio {
    id: number,
    nombre: string,
    descripcion: string,
    calles: Calle[],
    personas: Persona[],
}