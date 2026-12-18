import { Calle } from './calle'

export interface Barrio {
    id: number,
    nombre: string,
    descripcion: string,
    calles: Calle[]
}