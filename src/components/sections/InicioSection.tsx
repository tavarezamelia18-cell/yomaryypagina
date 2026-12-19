import { ArrowRight, IceCreamCone, MapPin, UserCheck } from 'lucide-react';
import { IMAGEN_HERO_BON, PRODUCTOS_BON } from '../../data/catalogoBon';
import { ProductoHelado, SeccionActiva } from '../../types/heladeria';
import { ImagenResiliente } from '../ui/ImagenResiliente';

interface InicioSectionProps {
  alNavegar: (seccion: SeccionActiva) => void;
  alAbrirArmador: () => void;
  alAgregarRapido: (producto: ProductoHelado) => void;
  alVerProducto: (producto: ProductoHelado) => void;
}

export function InicioSection({
  alNavegar,
  alAbrirArmador,
  alAgregarRapido,
  alVerProducto,
}: InicioSectionProps) {
  const saboresDestacados = PRODUCTOS_BON.filter((p) => p.destacado).slice(0, 3);

  return (
    <div className="space-y-20">
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#C8102E]">
                República Dominicana · Tradición desde 1972
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.1]">
                Helados Bon: frescura artesanal caribeña en cada bola.
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                Aplicación web interactiva diseñada para consultar sabores disponibles,
                personalizar barquillas en tiempo real, acumular puntos en Club Bon y
                realizar pedidos rápidos a domicilio o en sucursal.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => alNavegar(SeccionActiva.CATALOGO)}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explorar catálogo y armar pedido</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => alNavegar(SeccionActiva.NOSOTROS)}
                  className="inline-flex items-center px-5 py-3 min-h-[44px] bg-white hover:bg-zinc-100 text-zinc-900 border border-zinc-300 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Conocer el proyecto
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                <ImagenResiliente
                  src={IMAGEN_HERO_BON}
                  alt="Barquilla artesanal de Helados Bon con bolas de fresa y macadamia junto a un tazón de sorbete de mango"
                  titulo="Helados Bon"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={alAbrirArmador}
              className="group text-left p-5 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <IceCreamCone className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
                <ArrowRight
                  className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-sans text-base font-semibold text-zinc-900">
                Armador de Barquillas
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Combina hasta 3 sabores, elige tu envase, sirope y topping con cálculo al instante.
              </p>
            </button>

            <button
              type="button"
              onClick={() => alNavegar(SeccionActiva.CLUB_BON)}
              className="group text-left p-5 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <UserCheck className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
                <ArrowRight
                  className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-sans text-base font-semibold text-zinc-900">
                Registro Club Bon
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Crea tu cuenta, consulta tu historial de pedidos y acumula puntos con cada compra.
              </p>
            </button>

            <button
              type="button"
              onClick={() => alNavegar(SeccionActiva.CONTACTO)}
              className="group text-left p-5 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <MapPin className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
                <ArrowRight
                  className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-sans text-base font-semibold text-zinc-900">
                Sucursales y Atención
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Ubica nuestras heladerías en el país o envía consultas para eventos y servicio.
              </p>
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Selección de la casa
            </p>
            <h2 className="font-display text-3xl font-bold text-zinc-900 mt-1">
              Sabores favoritos de temporada
            </h2>
          </div>
          <button
            type="button"
            onClick={() => alNavegar(SeccionActiva.CATALOGO)}
            className="text-sm font-semibold text-[#C8102E] hover:text-[#A50D25] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {saboresDestacados.map((producto) => (
            <article
              key={producto.id}
              className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => alVerProducto(producto)}
                className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 cursor-pointer block"
              >
                <ImagenResiliente
                  src={producto.imagenUrl}
                  alt={producto.nombre}
                  titulo={producto.nombre}
                  colorBase={producto.colorSabor}
                  colorAcento={producto.colorAcentoSabor}
                />
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>{producto.categoria}</span>
                    {producto.etiquetaSutil && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{producto.etiquetaSutil}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-sans text-lg font-semibold text-zinc-900 mt-1">
                    {producto.nombre}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1.5 line-clamp-2">
                    {producto.descripcion}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-zinc-500 block">Desde</span>
                    <span className="text-base font-bold text-zinc-900 tabular-nums">
                      RD$ {producto.precioBase}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => alAgregarRapido(producto)}
                    className="px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-zinc-900 hover:bg-[#C8102E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Agregar al pedido
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-zinc-200 rounded-xl p-8 sm:p-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-2">
            <h2 className="font-display text-2xl font-bold text-zinc-900">
              Hechos con fruta real del campo dominicano
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Trabajamos con cosechas de fresas en Constanza, mangos de Baní y cacao fino
              del nordeste para garantizar frescura y textura cremosa en cada presentación.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold text-[#C8102E] tabular-nums">
              +50 años
            </p>
            <p className="text-sm text-zinc-600">
              Endulzando familias dominicanas desde 1972.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold text-zinc-900 tabular-nums">
              RD$ 800
            </p>
            <p className="text-sm text-zinc-600">
              Envío gratis a domicilio en pedidos desde este monto.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
