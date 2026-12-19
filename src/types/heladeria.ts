export enum SeccionActiva {
  INICIO = 'inicio',
  NOSOTROS = 'nosotros',
  CATALOGO = 'catalogo',
  CLUB_BON = 'club-bon',
  CONTACTO = 'contacto',
}

export enum CategoriaSabor {
  TODOS = 'Todos',
  CLASICOS = 'Clásicos',
  TROPICALES = 'Tropicales',
  ESPECIALES = 'Especiales',
  POSTRES = 'Postres y Potes',
}

export interface PresentacionPrecio {
  etiqueta: string;
  precio: number;
}

export interface ProductoHelado {
  id: string;
  nombre: string;
  categoria: CategoriaSabor;
  descripcion: string;
  ingredientes: string;
  alergenos: string;
  calorias: number;
  precioBase: number;
  presentaciones: PresentacionPrecio[];
  sinAzucarAnadida: boolean;
  destacado?: boolean;
  etiquetaSutil?: string;
  imagenUrl?: string;
  colorSabor: string;
  colorAcentoSabor: string;
}

export interface ItemCarrito {
  idItem: string;
  productoId: string;
  nombre: string;
  presentacion: string;
  detalleExtra?: string;
  precioUnitario: number;
  cantidad: number;
  imagenUrl?: string;
  colorSabor: string;
}

export interface OpcionArmador {
  id: string;
  nombre: string;
  precioExtra: number;
  descripcion: string;
}

export interface SucursalBon {
  id: string;
  nombre: string;
  ciudad: string;
  direccion: string;
  horario: string;
  telefono: string;
}

export interface UsuarioClubBon {
  id: string;
  nombre: string;
  correo: string;
  telefono: string;
  saborFavorito: string;
  sucursalPreferida: string;
  puntos: number;
  fechaRegistro: string;
}

export interface UsuarioRegistrado extends UsuarioClubBon {
  contrasena: string;
}

export interface PedidoConfirmado {
  numeroOrden: string;
  fecha: string;
  clienteNombre: string;
  modalidad: 'Entrega a domicilio' | 'Recoger en sucursal';
  destino: string;
  items: ItemCarrito[];
  subtotal: number;
  envio: number;
  total: number;
  puntosGanados: number;
  estado: string;
}

export interface ConsultaContacto {
  idTicket: string;
  fecha: string;
  nombre: string;
  correo: string;
  motivo: string;
  sucursal: string;
  mensaje: string;
}
