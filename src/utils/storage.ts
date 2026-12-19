import {
  ConsultaContacto,
  ItemCarrito,
  PedidoConfirmado,
  UsuarioClubBon,
  UsuarioRegistrado,
} from '../types/heladeria';

const KEYS = {
  CARRITO: 'helados_bon_carrito_v1',
  USUARIOS: 'helados_bon_usuarios_v1',
  SESION: 'helados_bon_sesion_v1',
  PEDIDOS: 'helados_bon_pedidos_v1',
  CONSULTAS: 'helados_bon_consultas_v1',
};

function leerJSON<T>(clave: string, valorInicial: T): T {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? (JSON.parse(raw) as T) : valorInicial;
  } catch {
    return valorInicial;
  }
}

function guardarJSON<T>(clave: string, valor: T): void {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // Ignorar errores de cuota de almacenamiento local
  }
}

export function cargarCarrito(): ItemCarrito[] {
  return leerJSON<ItemCarrito[]>(KEYS.CARRITO, []);
}

export function guardarCarrito(items: ItemCarrito[]): void {
  guardarJSON(KEYS.CARRITO, items);
}

export function cargarUsuariosRegistrados(): UsuarioRegistrado[] {
  const usuarios = leerJSON<UsuarioRegistrado[]>(KEYS.USUARIOS, []);
  if (usuarios.length === 0) {
    const demoUser: UsuarioRegistrado = {
      id: 'bon-demo-01',
      nombre: 'Camila Rodríguez',
      correo: 'camila@clubbon.do',
      telefono: '809-555-0190',
      saborFavorito: 'Macadamia Tostada',
      sucursalPreferida: 'Helados Bon — Plaza Naco',
      puntos: 240,
      fechaRegistro: '15 Dic 2026',
      contrasena: 'bon2026',
    };
    guardarJSON(KEYS.USUARIOS, [demoUser]);
    return [demoUser];
  }
  return usuarios;
}

export function guardarUsuariosRegistrados(usuarios: UsuarioRegistrado[]): void {
  guardarJSON(KEYS.USUARIOS, usuarios);
}

export function cargarSesionActual(): UsuarioClubBon | null {
  return leerJSON<UsuarioClubBon | null>(KEYS.SESION, null);
}

export function guardarSesionActual(usuario: UsuarioClubBon | null): void {
  guardarJSON(KEYS.SESION, usuario);
}

export function cargarPedidos(): PedidoConfirmado[] {
  return leerJSON<PedidoConfirmado[]>(KEYS.PEDIDOS, []);
}

export function guardarPedidos(pedidos: PedidoConfirmado[]): void {
  guardarJSON(KEYS.PEDIDOS, pedidos);
}

export function cargarConsultas(): ConsultaContacto[] {
  return leerJSON<ConsultaContacto[]>(KEYS.CONSULTAS, []);
}

export function guardarConsultas(consultas: ConsultaContacto[]): void {
  guardarJSON(KEYS.CONSULTAS, consultas);
}
