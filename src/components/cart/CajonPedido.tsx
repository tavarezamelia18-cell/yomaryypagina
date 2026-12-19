import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { SUCURSALES_BON } from '../../data/catalogoBon';
import { ItemCarrito, PedidoConfirmado, UsuarioClubBon } from '../../types/heladeria';

interface CajonPedidoProps {
  abierto: boolean;
  alCerrar: () => void;
  items: ItemCarrito[];
  alCambiarCantidad: (idItem: string, delta: number) => void;
  alEliminarItem: (idItem: string) => void;
  alConfirmarPedido: (pedido: PedidoConfirmado) => void;
  usuarioActivo: UsuarioClubBon | null;
  alIrAClubBon: () => void;
}

const UMBRAL_ENVIO_GRATIS = 800;
const COSTO_ENVIO = 120;

export function CajonPedido({
  abierto,
  alCerrar,
  items,
  alCambiarCantidad,
  alEliminarItem,
  alConfirmarPedido,
  usuarioActivo,
  alIrAClubBon,
}: CajonPedidoProps) {
  const [modalidad, setModalidad] = useState<'Entrega a domicilio' | 'Recoger en sucursal'>(
    'Entrega a domicilio'
  );
  const [nombreCliente, setNombreCliente] = useState(usuarioActivo?.nombre ?? '');
  const [telefono, setTelefono] = useState(usuarioActivo?.telefono ?? '');
  const [direccion, setDireccion] = useState('');
  const [sucursal, setSucursal] = useState(SUCURSALES_BON[0].nombre);
  const [errores, setErrores] = useState<string[]>([]);
  const [pedidoReciente, setPedidoReciente] = useState<PedidoConfirmado | null>(null);

  useEffect(() => {
    if (abierto && usuarioActivo) {
      setNombreCliente((prev) => prev || usuarioActivo.nombre);
      setTelefono((prev) => prev || usuarioActivo.telefono);
    }
  }, [abierto, usuarioActivo]);

  if (!abierto) {
    return null;
  }

  const subtotal = items.reduce(
    (acum, item) => acum + item.precioUnitario * item.cantidad,
    0
  );
  const envio =
    items.length === 0 ||
    modalidad === 'Recoger en sucursal' ||
    subtotal >= UMBRAL_ENVIO_GRATIS
      ? 0
      : COSTO_ENVIO;
  const total = subtotal + envio;
  const restanteEnvioGratis = Math.max(0, UMBRAL_ENVIO_GRATIS - subtotal);

  const manejarEnvioPedido = (e: FormEvent) => {
    e.preventDefault();
    const listaErrores: string[] = [];

    const nombreFinal = nombreCliente.trim();
    const telefonoFinal = telefono.trim();

    if (nombreFinal.length < 2) {
      listaErrores.push('El nombre completo es obligatorio.');
    }
    if (telefonoFinal.length < 7) {
      listaErrores.push('Ingresa un número de teléfono válido.');
    }
    if (modalidad === 'Entrega a domicilio' && direccion.trim().length < 6) {
      listaErrores.push('La dirección de entrega es obligatoria para envío a domicilio.');
    }

    if (listaErrores.length > 0) {
      setErrores(listaErrores);
      return;
    }

    setErrores([]);
    const puntosGanados = Math.max(10, Math.floor(total / 25));
    const nuevoPedido: PedidoConfirmado = {
      numeroOrden: `BON-${Math.floor(1000 + Math.random() * 9000)}`,
      fecha: new Date().toLocaleDateString('es-DO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      clienteNombre: nombreFinal,
      modalidad,
      destino: modalidad === 'Entrega a domicilio' ? direccion.trim() : sucursal,
      items: [...items],
      subtotal,
      envio,
      total,
      puntosGanados,
      estado: 'Confirmado · En preparación',
    };

    setPedidoReciente(nuevoPedido);
    alConfirmarPedido(nuevoPedido);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label="Resumen de mi pedido"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col border-l border-zinc-200 shadow-xl">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-zinc-900">
              Mi Pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setPedidoReciente(null);
              alCerrar();
            }}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
            aria-label="Cerrar panel de pedido"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {pedidoReciente ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Pedido recibido
                  </p>
                  <h3 className="font-display text-xl font-bold text-zinc-900 tabular-nums">
                    Orden #{pedidoReciente.numeroOrden}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-zinc-700 leading-relaxed">
                Gracias, <strong>{pedidoReciente.clienteNombre}</strong>. Tu pedido está{' '}
                <strong>{pedidoReciente.estado}</strong> ({pedidoReciente.modalidad}:{' '}
                {pedidoReciente.destino}).
              </p>

              <dl className="text-sm space-y-1.5 pt-3 border-t border-emerald-200">
                <div className="flex justify-between">
                  <dt className="text-zinc-600">Total pagado (contra entrega):</dt>
                  <dd className="font-bold text-zinc-900 tabular-nums">
                    RD$ {pedidoReciente.total}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-600">Puntos Club Bon generados:</dt>
                  <dd className="font-semibold text-[#C8102E] tabular-nums">
                    +{pedidoReciente.puntosGanados} pts
                  </dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPedidoReciente(null);
                    alCerrar();
                    alIrAClubBon();
                  }}
                  className="w-full py-2.5 px-4 min-h-[42px] bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Ver historial en Club Bon
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPedidoReciente(null);
                    alCerrar();
                  }}
                  className="w-full py-2.5 px-4 min-h-[42px] border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Seguir explorando
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <p className="font-display text-xl font-bold text-zinc-900">
                Tu pedido está vacío
              </p>
              <p className="text-sm text-zinc-600">
                Agrega sabores del catálogo o arma una barquilla personalizada para
                comenzar.
              </p>
            </div>
          ) : (
            <>
              {modalidad === 'Entrega a domicilio' && (
                <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 text-xs text-zinc-700">
                  {restanteEnvioGratis > 0 ? (
                    <p>
                      Te faltan{' '}
                      <strong className="tabular-nums text-[#C8102E]">
                        RD$ {restanteEnvioGratis}
                      </strong>{' '}
                      para obtener envío gratis a domicilio.
                    </p>
                  ) : (
                    <p className="font-semibold text-emerald-800">
                      Calificas para envío gratis a domicilio (desde RD$ 800).
                    </p>
                  )}
                </div>
              )}

              <ul className="divide-y divide-zinc-200">
                {items.map((item) => (
                  <li key={item.idItem} className="py-4 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-lg border border-zinc-200 shrink-0 mt-0.5"
                        style={{ backgroundColor: item.colorSabor }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-900">
                          {item.nombre}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {item.presentacion}
                        </p>
                        {item.detalleExtra && (
                          <p className="text-xs text-zinc-500">{item.detalleExtra}</p>
                        )}
                        <p className="text-sm font-bold text-zinc-900 tabular-nums mt-1.5">
                          RD$ {item.precioUnitario * item.cantidad}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="inline-flex items-center border border-zinc-200 rounded-lg bg-zinc-50">
                        <button
                          type="button"
                          onClick={() => alCambiarCantidad(item.idItem, -1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-zinc-700 hover:text-zinc-900 cursor-pointer"
                          aria-label={`Disminuir cantidad de ${item.nombre}`}
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.cantidad}
                        </span>
                        <button
                          type="button"
                          onClick={() => alCambiarCantidad(item.idItem, 1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-zinc-700 hover:text-zinc-900 cursor-pointer"
                          aria-label={`Aumentar cantidad de ${item.nombre}`}
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => alEliminarItem(item.idItem)}
                        className="text-xs text-zinc-400 hover:text-[#C8102E] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Quitar</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={manejarEnvioPedido} className="space-y-4 pt-4 border-t border-zinc-200">
                <h3 className="font-sans text-sm font-bold text-zinc-900">
                  Datos de entrega (pago contra entrega)
                </h3>

                <div className="grid grid-cols-2 gap-2">
                  {(['Entrega a domicilio', 'Recoger en sucursal'] as const).map((op) => (
                    <button
                      key={op}
                      type="button"
                      onClick={() => setModalidad(op)}
                      className={`py-2 px-3 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        modalidad === op
                          ? 'bg-zinc-900 text-white border-zinc-900'
                          : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                      }`}
                    >
                      {op}
                    </button>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="pedido-nombre"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Nombre completo <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="pedido-nombre"
                    type="text"
                    required
                    value={nombreCliente}
                    onChange={(e) => setNombreCliente(e.target.value)}
                    placeholder="Ej. Luis Martínez"
                    className="w-full px-3 py-2 min-h-[40px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pedido-telefono"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Teléfono de contacto <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="pedido-telefono"
                    type="tel"
                    required
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="Ej. 809-555-0142"
                    className="w-full px-3 py-2 min-h-[40px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                  />
                </div>

                {modalidad === 'Entrega a domicilio' ? (
                  <div>
                    <label
                      htmlFor="pedido-direccion"
                      className="block text-xs font-semibold text-zinc-700 mb-1"
                    >
                      Dirección exacta <span className="text-[#C8102E]">*</span>
                    </label>
                    <input
                      id="pedido-direccion"
                      type="text"
                      required
                      value={direccion}
                      onChange={(e) => setDireccion(e.target.value)}
                      placeholder="Calle, número, sector y ciudad"
                      className="w-full px-3 py-2 min-h-[40px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                    />
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="pedido-sucursal"
                      className="block text-xs font-semibold text-zinc-700 mb-1"
                    >
                      Sucursal para recoger <span className="text-[#C8102E]">*</span>
                    </label>
                    <select
                      id="pedido-sucursal"
                      value={sucursal}
                      onChange={(e) => setSucursal(e.target.value)}
                      className="w-full px-3 py-2 min-h-[40px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none"
                    >
                      {SUCURSALES_BON.map((suc) => (
                        <option key={suc.id} value={suc.nombre}>
                          {suc.nombre} ({suc.ciudad})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {errores.length > 0 && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-1"
                  >
                    {errores.map((err) => (
                      <p key={err}>{err}</p>
                    ))}
                  </div>
                )}

                <dl className="pt-3 border-t border-zinc-200 space-y-1.5 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums">RD$ {subtotal}</dd>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <dt>Envío</dt>
                    <dd className="tabular-nums">
                      {envio === 0 ? 'Gratis' : `RD$ ${envio}`}
                    </dd>
                  </div>
                  <div className="flex justify-between text-base font-bold text-zinc-900 pt-1">
                    <dt>Total a pagar</dt>
                    <dd className="tabular-nums text-[#C8102E]">RD$ {total}</dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  className="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Confirmar pedido · RD$ {total}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
