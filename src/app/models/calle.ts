export interface Calle {
    id: number,
    nombre: string,
    descripcion: string,
    tipo: 'Calle' | 'Plaza' | 'Avenida'
    barrioId: number
}