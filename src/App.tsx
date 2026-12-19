import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CajonPedido } from './components/cart/CajonPedido';
import { Encabezado } from './components/layout/Encabezado';
import { PieDePagina } from './components/layout/PieDePagina';
import { CatalogoSection } from './components/sections/CatalogoSection';
import { ClubBonSection } from './components/sections/ClubBonSection';
import { ContactoSection } from './components/sections/ContactoSection';
import { InicioSection } from './components/sections/InicioSection';
import { ModalDetalleProducto } from './components/sections/ModalDetalleProducto';
import { NosotrosSection } from './components/sections/NosotrosSection';
import {
  ConsultaContacto,
  ItemCarrito,
  PedidoConfirmado,
  ProductoHelado,
  SeccionActiva,
  UsuarioClubBon,
  UsuarioRegistrado,
} from './types/heladeria';
import {
  cargarCarrito,
  cargarConsultas,
  cargarPedidos,
  cargarSesionActual,
  cargarUsuariosRegistrados,
  guardarCarrito,
  guardarConsultas,
  guardarPedidos,
  guardarSesionActual,
  guardarUsuariosRegistrados,
} from './utils/storage';

export default function App() {
  const [seccionActiva, setSeccionActiva] = useState<SeccionActiva>(
    SeccionActiva.INICIO
  );
  const [modoCatalogoInicial, setModoCatalogoInicial] = useState<
    'catalogo' | 'armador'
  >('catalogo');
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] =
    useState<ProductoHelado | null>(null);
  const [avisoToast, setAvisoToast] = useState<string | null>(null);

  const [carrito, setCarrito] = useState<ItemCarrito[]>(() => cargarCarrito());
  const [usuariosRegistrados, setUsuariosRegistrados] = useState<
    UsuarioRegistrado[]
  >(() => cargarUsuariosRegistrados());
  const [usuarioActivo, setUsuarioActivo] = useState<UsuarioClubBon | null>(() =>
    cargarSesionActual()
  );
  const [pedidos, setPedidos] = useState<PedidoConfirmado[]>(() => cargarPedidos());
  const [consultas, setConsultas] = useState<ConsultaContacto[]>(() =>
    cargarConsultas()
  );

  useEffect(() => {
    guardarCarrito(carrito);
  }, [carrito]);

  useEffect(() => {
    guardarUsuariosRegistrados(usuariosRegistrados);
  }, [usuariosRegistrados]);

  useEffect(() => {
    guardarSesionActual(usuarioActivo);
  }, [usuarioActivo]);

  useEffect(() => {
    guardarPedidos(pedidos);
  }, [pedidos]);

  useEffect(() => {
    guardarConsultas(consultas);
  }, [consultas]);

  const mostrarAviso = (mensaje: string) => {
    setAvisoToast(mensaje);
    window.setTimeout(() => {
      setAvisoToast((actual) => (actual === mensaje ? null : actual));
    }, 2600);
  };

  const agregarAlCarrito = (nuevoItem: ItemCarrito) => {
    setCarrito((prev) => {
      const existente = prev.find((i) => i.idItem === nuevoItem.idItem);
      if (existente) {
        return prev.map((i) =>
          i.idItem === nuevoItem.idItem
            ? { ...i, cantidad: i.cantidad + nuevoItem.cantidad }
            : i
        );
      }
      return [...prev, nuevoItem];
    });
    mostrarAviso(`Se agregó "${nuevoItem.nombre}" a tu pedido.`);
  };

  const agregarProductoDesdeModal = (
    producto: ProductoHelado,
    presentacionEtiqueta: string,
    precio: number
  ) => {
    agregarAlCarrito({
      idItem: `${producto.id}-${presentacionEtiqueta}`,
      productoId: producto.id,
      nombre: producto.nombre,
      presentacion: presentacionEtiqueta,
      precioUnitario: precio,
      cantidad: 1,
      imagenUrl: producto.imagenUrl,
      colorSabor: producto.colorSabor,
    });
  };

  const agregarRapidoInicio = (producto: ProductoHelado) => {
    const primera = producto.presentaciones[0];
    agregarProductoDesdeModal(producto, primera.etiqueta, primera.precio);
  };

  const cambiarCantidadCarrito = (idItem: string, delta: number) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.idItem === idItem
            ? { ...item, cantidad: item.cantidad + delta }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarItemCarrito = (idItem: string) => {
    setCarrito((prev) => prev.filter((item) => item.idItem !== idItem));
  };

  const confirmarPedido = (nuevoPedido: PedidoConfirmado) => {
    setPedidos((prev) => [nuevoPedido, ...prev]);
    setCarrito([]);

    if (usuarioActivo) {
      const nuevosPuntos = usuarioActivo.puntos + nuevoPedido.puntosGanados;
      const actualizado: UsuarioClubBon = {
        ...usuarioActivo,
        puntos: nuevosPuntos,
      };
      setUsuarioActivo(actualizado);
      setUsuariosRegistrados((prev) =>
        prev.map((u) =>
          u.id === actualizado.id ? { ...u, puntos: nuevosPuntos } : u
        )
      );
    }
  };

  const registrarUsuario = (nuevo: UsuarioRegistrado) => {
    setUsuariosRegistrados((prev) => [...prev, nuevo]);
    const { contrasena: _omitida, ...perfilPublico } = nuevo;
    setUsuarioActivo(perfilPublico);
    mostrarAviso(`Bienvenido al Club Bon, ${nuevo.nombre}.`);
  };

  const actualizarPerfilUsuario = (actualizado: UsuarioClubBon) => {
    setUsuarioActivo(actualizado);
    setUsuariosRegistrados((prev) =>
      prev.map((u) =>
        u.id === actualizado.id
          ? {
              ...u,
              saborFavorito: actualizado.saborFavorito,
              sucursalPreferida: actualizado.sucursalPreferida,
            }
          : u
      )
    );
  };

  const agregarConsulta = (nueva: ConsultaContacto) => {
    setConsultas((prev) => [nueva, ...prev]);
  };

  const totalItemsCarrito = carrito.reduce(
    (suma, item) => suma + item.cantidad,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900">
      <Encabezado
        seccionActiva={seccionActiva}
        alNavegar={(seccion) => {
          if (seccion === SeccionActiva.CATALOGO) {
            setModoCatalogoInicial('catalogo');
          }
          setSeccionActiva(seccion);
        }}
        totalItemsCarrito={totalItemsCarrito}
        alAbrirCarrito={() => setCarritoAbierto(true)}
      />

      <main className="flex-1">
        {seccionActiva === SeccionActiva.INICIO && (
          <InicioSection
            alNavegar={(seccion) => {
              if (seccion === SeccionActiva.CATALOGO) {
                setModoCatalogoInicial('catalogo');
              }
              setSeccionActiva(seccion);
            }}
            alAbrirArmador={() => {
              setModoCatalogoInicial('armador');
              setSeccionActiva(SeccionActiva.CATALOGO);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            alAgregarRapido={agregarRapidoInicio}
            alVerProducto={setProductoSeleccionado}
          />
        )}

        {seccionActiva === SeccionActiva.NOSOTROS && (
          <NosotrosSection alNavegar={setSeccionActiva} />
        )}

        {seccionActiva === SeccionActiva.CATALOGO && (
          <CatalogoSection
            modoInicial={modoCatalogoInicial}
            alAgregarAlCarrito={agregarAlCarrito}
            alVerProducto={setProductoSeleccionado}
          />
        )}

        {seccionActiva === SeccionActiva.CLUB_BON && (
          <ClubBonSection
            usuarioActivo={usuarioActivo}
            usuariosRegistrados={usuariosRegistrados}
            pedidos={pedidos}
            alIniciarSesion={setUsuarioActivo}
            alRegistrarUsuario={registrarUsuario}
            alActualizarPerfil={actualizarPerfilUsuario}
            alCerrarSesion={() => setUsuarioActivo(null)}
            alNavegar={setSeccionActiva}
          />
        )}

        {seccionActiva === SeccionActiva.CONTACTO && (
          <ContactoSection
            consultas={consultas}
            alEnviarConsulta={agregarConsulta}
          />
        )}
      </main>

      <PieDePagina alNavegar={setSeccionActiva} />

      <ModalDetalleProducto
        producto={productoSeleccionado}
        alCerrar={() => setProductoSeleccionado(null)}
        alAgregar={agregarProductoDesdeModal}
      />

      <CajonPedido
        abierto={carritoAbierto}
        alCerrar={() => setCarritoAbierto(false)}
        items={carrito}
        alCambiarCantidad={cambiarCantidadCarrito}
        alEliminarItem={eliminarItemCarrito}
        alConfirmarPedido={confirmarPedido}
        usuarioActivo={usuarioActivo}
        alIrAClubBon={() => setSeccionActiva(SeccionActiva.CLUB_BON)}
      />

      {avisoToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-zinc-900 text-white px-4 py-3 rounded-lg shadow-lg border border-zinc-700 flex items-center gap-2.5 text-sm font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{avisoToast}</span>
        </div>
      )}
    </div>
  );
}
