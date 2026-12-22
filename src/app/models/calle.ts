export interface Calle {
    id: number,
    nombre: string,
    descripcion: string,
    tipo: 'Calle' | 'Plaza' | 'Avenida' | 'Paseo',
    foto: string,
    frame: string,
    barrioId: number
}