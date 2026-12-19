import { useMemo, useState } from 'react';
import { Check, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import {
  ENVASES_ARMADOR,
  PRODUCTOS_BON,
  SIROPES_ARMADOR,
  TOPPINGS_ARMADOR,
} from '../../data/catalogoBon';
import { CategoriaSabor, ItemCarrito, ProductoHelado } from '../../types/heladeria';
import { ImagenResiliente } from '../ui/ImagenResiliente';

interface CatalogoSectionProps {
  alAgregarAlCarrito: (item: ItemCarrito) => void;
  alVerProducto: (producto: ProductoHelado) => void;
  modoInicial?: 'catalogo' | 'armador';
}

type ModoCatalogo = 'catalogo' | 'armador';
type OrdenPrecio = 'predeterminado' | 'menor-mayor' | 'mayor-menor';

const CATEGORIAS = Object.values(CategoriaSabor);

const PRECIO_POR_BOLAS: Record<number, number> = {
  1: 165,
  2: 275,
  3: 375,
};

export function CatalogoSection({
  alAgregarAlCarrito,
  alVerProducto,
  modoInicial = 'catalogo',
}: CatalogoSectionProps) {
  const [modo, setModo] = useState<ModoCatalogo>(modoInicial);

  // Estado del catálogo
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaSabor>(
    CategoriaSabor.TODOS
  );
  const [soloSinAzucar, setSoloSinAzucar] = useState(false);
  const [orden, setOrden] = useState<OrdenPrecio>('predeterminado');
  const [agregadoRecienteId, setAgregadoRecienteId] = useState<string | null>(null);

  // Estado del armador de barquillas
  const saboresIndividuales = useMemo(
    () => PRODUCTOS_BON.filter((p) => p.categoria !== CategoriaSabor.POSTRES),
    []
  );
  const [envaseId, setEnvaseId] = useState('barquilla');
  const [cantidadBolas, setCantidadBolas] = useState<1 | 2 | 3>(2);
  const [bolasSeleccionadas, setBolasSeleccionadas] = useState<ProductoHelado[]>([
    saboresIndividuales[0],
    saboresIndividuales[1],
  ]);
  const [siropeId, setSiropeId] = useState('ninguno');
  const [toppingId, setToppingId] = useState('ninguno');
  const [mensajeArmador, setMensajeArmador] = useState<string | null>(null);

  const productosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    const lista = PRODUCTOS_BON.filter((prod) => {
      const coincideCategoria =
        categoriaActiva === CategoriaSabor.TODOS ||
        prod.categoria === categoriaActiva;
      const coincideSinAzucar = !soloSinAzucar || prod.sinAzucarAnadida;
      const coincideTexto =
        termino.length === 0 ||
        prod.nombre.toLowerCase().includes(termino) ||
        prod.descripcion.toLowerCase().includes(termino) ||
        prod.ingredientes.toLowerCase().includes(termino);

      return coincideCategoria && coincideSinAzucar && coincideTexto;
    });

    if (orden === 'menor-mayor') {
      return [...lista].sort((a, b) => a.precioBase - b.precioBase);
    }
    if (orden === 'mayor-menor') {
      return [...lista].sort((a, b) => b.precioBase - a.precioBase);
    }
    return lista;
  }, [busqueda, categoriaActiva, soloSinAzucar, orden]);

  const manejarAgregarCatalogo = (producto: ProductoHelado) => {
    const primeraPres = producto.presentaciones[0];
    alAgregarAlCarrito({
      idItem: `${producto.id}-${primeraPres.etiqueta}`,
      productoId: producto.id,
      nombre: producto.nombre,
      presentacion: primeraPres.etiqueta,
      precioUnitario: primeraPres.precio,
      cantidad: 1,
      imagenUrl: producto.imagenUrl,
      colorSabor: producto.colorSabor,
    });
    setAgregadoRecienteId(producto.id);
    window.setTimeout(() => {
      setAgregadoRecienteId((actual) => (actual === producto.id ? null : actual));
    }, 1500);
  };

  // Lógica del Armador de Barquillas
  const envaseSeleccionado =
    ENVASES_ARMADOR.find((e) => e.id === envaseId) ?? ENVASES_ARMADOR[0];
  const siropeSeleccionado =
    SIROPES_ARMADOR.find((s) => s.id === siropeId) ?? SIROPES_ARMADOR[0];
  const toppingSeleccionado =
    TOPPINGS_ARMADOR.find((t) => t.id === toppingId) ?? TOPPINGS_ARMADOR[0];

  const cambiarCantidadBolas = (nuevaCantidad: 1 | 2 | 3) => {
    setCantidadBolas(nuevaCantidad);
    setBolasSeleccionadas((prev) => prev.slice(0, nuevaCantidad));
    setMensajeArmador(null);
  };

  const seleccionarSaborBola = (sabor: ProductoHelado) => {
    setMensajeArmador(null);
    setBolasSeleccionadas((prev) => {
      if (prev.length < cantidadBolas) {
        return [...prev, sabor];
      }
      // Reemplaza la última bola si ya se completó el límite
      return [...prev.slice(0, cantidadBolas - 1), sabor];
    });
  };

  const quitarBolaEnIndice = (idx: number) => {
    setBolasSeleccionadas((prev) => prev.filter((_, i) => i !== idx));
  };

  const precioTotalArmador =
    PRECIO_POR_BOLAS[cantidadBolas] +
    envaseSeleccionado.precioExtra +
    siropeSeleccionado.precioExtra +
    toppingSeleccionado.precioExtra;

  const armadorCompleto = bolasSeleccionadas.length === cantidadBolas;

  const agregarBarquillaPersonalizada = () => {
    if (!armadorCompleto) {
      setMensajeArmador(
        `Selecciona ${cantidadBolas} ${cantidadBolas === 1 ? 'sabor' : 'sabores'} para completar tu creación.`
      );
      return;
    }

    const nombresSabores = bolasSeleccionadas.map((b) => b.nombre).join(' + ');
    const extras = [
      siropeSeleccionado.id !== 'ninguno' ? siropeSeleccionado.nombre : null,
      toppingSeleccionado.id !== 'ninguno' ? toppingSeleccionado.nombre : null,
    ]
      .filter(Boolean)
      .join(', ');

    alAgregarAlCarrito({
      idItem: `custom-${Date.now()}`,
      productoId: 'barquilla-personalizada',
      nombre: `${envaseSeleccionado.nombre} (${cantidadBolas} ${cantidadBolas === 1 ? 'bola' : 'bolas'})`,
      presentacion: nombresSabores,
      detalleExtra: extras || 'Sin extras adicionales',
      precioUnitario: precioTotalArmador,
      cantidad: 1,
      colorSabor: bolasSeleccionadas[0].colorSabor,
    });

    setMensajeArmador('Tu creación personalizada se agregó al pedido.');
    window.setTimeout(() => setMensajeArmador(null), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-200 pb-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">
            Funcionalidad principal
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900">
            Menú de Helados Bon y Armador
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl">
            Explora nuestros sabores por categoría, consulta ingredientes y alérgenos o
            arma tu barquilla personalizada con cálculo inmediato en pesos dominicanos.
          </p>
        </div>

        <div
          className="inline-flex p-1 bg-zinc-200/70 rounded-lg self-start md:self-auto shrink-0"
          role="tablist"
          aria-label="Modo de catálogo"
        >
          <button
            type="button"
            role="tab"
            aria-selected={modo === 'catalogo'}
            onClick={() => setModo('catalogo')}
            className={`px-4 py-2 min-h-[40px] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              modo === 'catalogo'
                ? 'bg-white text-zinc-900 shadow-xs'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            Catálogo de Sabores
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modo === 'armador'}
            onClick={() => setModo('armador')}
            className={`px-4 py-2 min-h-[40px] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              modo === 'armador'
                ? 'bg-white text-zinc-900 shadow-xs'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            Armar mi Barquilla
          </button>
        </div>
      </div>

      {modo === 'catalogo' ? (
        <div className="space-y-8">
          <div className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-5 relative">
                <Search
                  className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="buscar-sabor" className="sr-only">
                  Buscar sabor o ingrediente
                </label>
                <input
                  id="buscar-sabor"
                  type="search"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar sabor o ingrediente (ej. macadamia, cacao)..."
                  className="w-full pl-10 pr-4 py-2.5 min-h-[42px] text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              <div className="md:col-span-4 flex items-center">
                <label className="inline-flex items-center gap-2.5 text-sm text-zinc-700 cursor-pointer select-none min-h-[40px]">
                  <input
                    type="checkbox"
                    checked={soloSinAzucar}
                    onChange={(e) => setSoloSinAzucar(e.target.checked)}
                    className="w-4 h-4 accent-[#C8102E] rounded cursor-pointer"
                  />
                  <span>Solo sin azúcar añadida / sorbetes</span>
                </label>
              </div>

              <div className="md:col-span-3">
                <label htmlFor="orden-catalogo" className="sr-only">
                  Ordenar por precio
                </label>
                <select
                  id="orden-catalogo"
                  value={orden}
                  onChange={(e) => setOrden(e.target.value as OrdenPrecio)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-800 focus:bg-white focus:border-[#C8102E] focus:outline-none cursor-pointer"
                >
                  <option value="predeterminado">Orden recomendado</option>
                  <option value="menor-mayor">Precio: menor a mayor</option>
                  <option value="mayor-menor">Precio: mayor a menor</option>
                </select>
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-100"
              role="group"
              aria-label="Filtrar por categoría"
            >
              {CATEGORIAS.map((cat) => {
                const activa = categoriaActiva === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoriaActiva(cat)}
                    className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activa
                        ? 'bg-[#C8102E] text-white'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {productosFiltrados.length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-xl p-12 text-center space-y-3">
              <p className="font-display text-xl font-bold text-zinc-900">
                No encontramos sabores con esos filtros
              </p>
              <p className="text-sm text-zinc-600">
                Prueba limpiar el término de búsqueda o cambiar la categoría seleccionada.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBusqueda('');
                  setCategoriaActiva(CategoriaSabor.TODOS);
                  setSoloSinAzucar(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-zinc-900 text-white text-sm font-semibold rounded-lg hover:bg-[#C8102E] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Restablecer filtros</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productosFiltrados.map((producto) => {
                const recienAgregado = agregadoRecienteId === producto.id;
                return (
                  <article
                    key={producto.id}
                    className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => alVerProducto(producto)}
                      className="aspect-[4/3] w-full bg-zinc-100 overflow-hidden cursor-pointer block"
                      aria-label={`Ver detalles de ${producto.nombre}`}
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
                        <p className="text-xs text-zinc-500">
                          {producto.categoria}
                          {producto.etiquetaSutil ? ` · ${producto.etiquetaSutil}` : ''}
                        </p>
                        <h2 className="font-sans text-lg font-semibold text-zinc-900 mt-1">
                          {producto.nombre}
                        </h2>
                        <p className="text-sm text-zinc-600 mt-1.5 line-clamp-2">
                          {producto.descripcion}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
                        <div>
                          <span className="text-xs text-zinc-500 block">
                            {producto.presentaciones[0].etiqueta}
                          </span>
                          <span className="text-base font-bold text-zinc-900 tabular-nums">
                            RD$ {producto.precioBase}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => alVerProducto(producto)}
                            className="px-3 py-2 min-h-[40px] text-xs font-semibold text-zinc-700 hover:text-zinc-900 border border-zinc-200 hover:bg-zinc-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Detalles
                          </button>
                          <button
                            type="button"
                            onClick={() => manejarAgregarCatalogo(producto)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              recienAgregado
                                ? 'bg-emerald-700 text-white'
                                : 'bg-[#C8102E] hover:bg-[#A50D25] text-white'
                            }`}
                          >
                            {recienAgregado ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Agregado</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Agregar</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-zinc-900">
                1. Selecciona tu envase y cantidad de bolas
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ENVASES_ARMADOR.map((envase) => {
                  const activo = envase.id === envaseId;
                  return (
                    <button
                      key={envase.id}
                      type="button"
                      onClick={() => setEnvaseId(envase.id)}
                      className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        activo
                          ? 'border-[#C8102E] bg-[#C8102E]/5'
                          : 'border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-zinc-900">
                          {envase.nombre}
                        </span>
                        <span className="text-xs font-semibold text-zinc-600 tabular-nums">
                          {envase.precioExtra === 0
                            ? 'Incluido'
                            : `+RD$ ${envase.precioExtra}`}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 mt-1">{envase.descripcion}</p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <p className="text-xs font-semibold text-zinc-700 mb-2">
                  Cantidad de bolas
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {([1, 2, 3] as const).map((n) => {
                    const activo = cantidadBolas === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => cambiarCantidadBolas(n)}
                        className={`py-2.5 px-3 min-h-[42px] rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                          activo
                            ? 'bg-zinc-900 text-white border-zinc-900'
                            : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                        }`}
                      >
                        {n} {n === 1 ? 'Bola' : 'Bolas'} ·{' '}
                        <span className="tabular-nums">RD$ {PRECIO_POR_BOLAS[n]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-zinc-900">
                  2. Elige tus sabores ({bolasSeleccionadas.length}/{cantidadBolas})
                </h2>
                <button
                  type="button"
                  onClick={() => setBolasSeleccionadas([])}
                  className="text-xs font-semibold text-zinc-500 hover:text-[#C8102E] transition-colors cursor-pointer"
                >
                  Limpiar bolas
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {saboresIndividuales.map((sabor) => {
                  const conteo = bolasSeleccionadas.filter(
                    (b) => b.id === sabor.id
                  ).length;
                  return (
                    <button
                      key={sabor.id}
                      type="button"
                      onClick={() => seleccionarSaborBola(sabor)}
                      className="flex items-center justify-between gap-3 p-3 rounded-lg border border-zinc-200 hover:border-zinc-400 bg-white text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-6 h-6 rounded-full border border-zinc-300 shrink-0"
                          style={{ backgroundColor: sabor.colorSabor }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-zinc-900 truncate">
                            {sabor.nombre}
                          </p>
                          <p className="text-xs text-zinc-500">{sabor.categoria}</p>
                        </div>
                      </div>
                      {conteo > 0 && (
                        <span className="text-xs font-bold text-[#C8102E] tabular-nums shrink-0">
                          ×{conteo}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="bg-white border border-zinc-200 rounded-xl p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-zinc-900">
                3. Sirope y topping opcional
              </h2>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-zinc-700">Sirope</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {SIROPES_ARMADOR.map((sir) => {
                    const activo = sir.id === siropeId;
                    return (
                      <button
                        key={sir.id}
                        type="button"
                        onClick={() => setSiropeId(sir.id)}
                        className={`p-2.5 min-h-[42px] rounded-lg border text-left transition-colors cursor-pointer ${
                          activo
                            ? 'border-[#C8102E] bg-[#C8102E]/5'
                            : 'border-zinc-200 hover:border-zinc-300'
                        }`}
                      >
                        <span className="text-xs font-semibold text-zinc-900 block">
                          {sir.nombre}
                        </span>
                        <span className="text-xs text-zinc-500 tabular-nums">
                          {sir.precioExtra === 0 ? 'RD$ 0' : `+RD$ ${sir.precioExtra}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-zinc-700">Topping</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TOPPINGS_ARMADOR.map((top) => {
                    const activo = top.id === toppingId;
                    return (
                      <button
                        key={top.id}
                        type="button"
                        onClick={() => setToppingId(top.id)}
                        className={`p-2.5 min-h-[42px] rounded-lg border text-left transition-colors cursor-pointer ${
                          activo
                            ? 'border-[#C8102E] bg-[#C8102E]/5'
                            : 'border-zinc-200 hover:border-zinc-300'
                        }`}
                      >
                        <span className="text-xs font-semibold text-zinc-900 block">
                          {top.nombre}
                        </span>
                        <span className="text-xs text-zinc-500 tabular-nums">
                          {top.precioExtra === 0 ? 'RD$ 0' : `+RD$ ${top.precioExtra}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Vista previa en tiempo real
              </p>
              <h2 className="font-display text-2xl font-bold text-zinc-900">
                Tu {envaseSeleccionado.nombre}
              </h2>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-xl py-6 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 180 210"
                className="w-40 h-48"
                aria-label="Ilustración dinámica de tu helado armado"
              >
                {bolasSeleccionadas[2] && (
                  <circle
                    cx="90"
                    cy="48"
                    r="26"
                    fill={bolasSeleccionadas[2].colorSabor}
                    stroke="#18181B"
                    strokeWidth="1.5"
                  />
                )}
                {bolasSeleccionadas[1] && (
                  <circle
                    cx="90"
                    cy={bolasSeleccionadas[2] ? 78 : 66}
                    r="28"
                    fill={bolasSeleccionadas[1].colorSabor}
                    stroke="#18181B"
                    strokeWidth="1.5"
                  />
                )}
                {bolasSeleccionadas[0] && (
                  <circle
                    cx="90"
                    cy={bolasSeleccionadas[2] ? 108 : bolasSeleccionadas[1] ? 98 : 95}
                    r="30"
                    fill={bolasSeleccionadas[0].colorSabor}
                    stroke="#18181B"
                    strokeWidth="1.5"
                  />
                )}

                {envaseId === 'vasito' ? (
                  <path
                    d="M55 122 L125 122 L114 185 L66 185 Z"
                    fill="#FFFFFF"
                    stroke="#18181B"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                ) : envaseId === 'waffle' ? (
                  <path
                    d="M48 122 L132 122 L118 175 L62 175 Z"
                    fill="#DFB16B"
                    stroke="#18181B"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                ) : (
                  <path
                    d="M58 120 L90 198 L122 120 Z"
                    fill="#E6C28B"
                    stroke="#18181B"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                )}
              </svg>
              <p className="text-xs text-zinc-500 mt-2">
                {bolasSeleccionadas.length} de {cantidadBolas}{' '}
                {cantidadBolas === 1 ? 'bola seleccionada' : 'bolas seleccionadas'}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-700">Sabores elegidos</p>
              {bolasSeleccionadas.length === 0 ? (
                <p className="text-xs text-zinc-500">
                  Haz clic en los sabores de la izquierda para agregar bolas.
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {bolasSeleccionadas.map((bola, idx) => (
                    <li
                      key={`${bola.id}-${idx}`}
                      className="flex items-center justify-between text-sm bg-zinc-50 px-3 py-2 rounded-lg border border-zinc-200"
                    >
                      <span className="truncate font-medium text-zinc-800">
                        Bola {idx + 1}: {bola.nombre}
                      </span>
                      <button
                        type="button"
                        onClick={() => quitarBolaEnIndice(idx)}
                        className="text-zinc-400 hover:text-[#C8102E] p-1 cursor-pointer"
                        aria-label={`Quitar bola ${idx + 1}: ${bola.nombre}`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <dl className="pt-3 border-t border-zinc-200 space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <dt>Base ({cantidadBolas} {cantidadBolas === 1 ? 'bola' : 'bolas'})</dt>
                <dd className="tabular-nums">RD$ {PRECIO_POR_BOLAS[cantidadBolas]}</dd>
              </div>
              <div className="flex justify-between text-zinc-600">
                <dt>{envaseSeleccionado.nombre}</dt>
                <dd className="tabular-nums">RD$ {envaseSeleccionado.precioExtra}</dd>
              </div>
              <div className="flex justify-between text-zinc-600">
                <dt>{siropeSeleccionado.nombre}</dt>
                <dd className="tabular-nums">RD$ {siropeSeleccionado.precioExtra}</dd>
              </div>
              <div className="flex justify-between text-zinc-600">
                <dt>{toppingSeleccionado.nombre}</dt>
                <dd className="tabular-nums">RD$ {toppingSeleccionado.precioExtra}</dd>
              </div>
              <div className="flex justify-between text-base font-bold text-zinc-900 pt-2 border-t border-zinc-200">
                <dt>Total de tu creación</dt>
                <dd className="tabular-nums text-[#C8102E]">
                  RD$ {precioTotalArmador}
                </dd>
              </div>
            </dl>

            {mensajeArmador && (
              <div
                role="status"
                className={`p-3 rounded-lg text-xs font-medium border ${
                  armadorCompleto
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {mensajeArmador}
              </div>
            )}

            <button
              type="button"
              onClick={agregarBarquillaPersonalizada}
              className="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Agregar al pedido · RD$ {precioTotalArmador}
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
