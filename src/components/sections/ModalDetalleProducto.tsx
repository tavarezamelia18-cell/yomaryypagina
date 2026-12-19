import { useState } from 'react';
import { X } from 'lucide-react';
import { ProductoHelado } from '../../types/heladeria';
import { ImagenResiliente } from '../ui/ImagenResiliente';

interface ModalDetalleProductoProps {
  producto: ProductoHelado | null;
  alCerrar: () => void;
  alAgregar: (producto: ProductoHelado, presentacionEtiqueta: string, precio: number) => void;
}

export function ModalDetalleProducto({
  producto,
  alCerrar,
  alAgregar,
}: ModalDetalleProductoProps) {
  const [indicePresentacion, setIndicePresentacion] = useState(0);

  if (!producto) {
    return null;
  }

  const presentacionActiva =
    producto.presentaciones[indicePresentacion] ?? producto.presentaciones[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-detalle-producto"
    >
      <div className="bg-white border border-zinc-200 rounded-xl max-w-2xl w-full overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-2">
        <div className="aspect-[4/3] md:aspect-auto md:h-full bg-zinc-100">
          <ImagenResiliente
            src={producto.imagenUrl}
            alt={producto.nombre}
            titulo={producto.nombre}
            colorBase={producto.colorSabor}
            colorAcento={producto.colorAcentoSabor}
          />
        </div>

        <div className="p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-zinc-500">
                  {producto.categoria}
                  {producto.sinAzucarAnadida ? ' · Sin azúcar añadida' : ''}
                </p>
                <h2
                  id="titulo-detalle-producto"
                  className="font-display text-2xl font-bold text-zinc-900 mt-1"
                >
                  {producto.nombre}
                </h2>
              </div>
              <button
                type="button"
                onClick={alCerrar}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer shrink-0"
                aria-label="Cerrar detalle del producto"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed">
              {producto.descripcion}
            </p>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-700">
                Elige tu presentación
              </p>
              <div className="grid grid-cols-1 gap-2">
                {producto.presentaciones.map((pres, idx) => {
                  const seleccionada = idx === indicePresentacion;
                  return (
                    <button
                      key={pres.etiqueta}
                      type="button"
                      onClick={() => setIndicePresentacion(idx)}
                      className={`flex items-center justify-between px-3.5 py-2.5 min-h-[40px] rounded-lg border text-sm transition-colors cursor-pointer ${
                        seleccionada
                          ? 'border-[#C8102E] bg-[#C8102E]/5 text-zinc-900 font-semibold'
                          : 'border-zinc-200 hover:border-zinc-300 text-zinc-700'
                      }`}
                    >
                      <span>{pres.etiqueta}</span>
                      <span className="tabular-nums font-semibold">
                        RD$ {pres.precio}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <dl className="pt-2 border-t border-zinc-100 space-y-1.5 text-xs text-zinc-600">
              <div>
                <dt className="inline font-semibold text-zinc-800">Ingredientes: </dt>
                <dd className="inline">{producto.ingredientes}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-zinc-800">Alérgenos: </dt>
                <dd className="inline">{producto.alergenos}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-zinc-800">Energía por porción: </dt>
                <dd className="inline tabular-nums">{producto.calorias} kcal</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => {
              alAgregar(
                producto,
                presentacionActiva.etiqueta,
                presentacionActiva.precio
              );
              alCerrar();
            }}
            className="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Agregar al pedido · RD$ {presentacionActiva.precio}
          </button>
        </div>
      </div>
    </div>
  );
}
