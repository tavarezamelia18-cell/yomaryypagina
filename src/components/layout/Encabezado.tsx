import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { SeccionActiva } from '../../types/heladeria';

interface EncabezadoProps {
  seccionActiva: SeccionActiva;
  alNavegar: (seccion: SeccionActiva) => void;
  totalItemsCarrito: number;
  alAbrirCarrito: () => void;
}

const ENLACES_NAV: { id: SeccionActiva; etiqueta: string }[] = [
  { id: SeccionActiva.INICIO, etiqueta: 'Inicio' },
  { id: SeccionActiva.NOSOTROS, etiqueta: 'Nosotros' },
  { id: SeccionActiva.CATALOGO, etiqueta: 'Catálogo' },
  { id: SeccionActiva.CLUB_BON, etiqueta: 'Club Bon' },
  { id: SeccionActiva.CONTACTO, etiqueta: 'Contacto' },
];

export function Encabezado({
  seccionActiva,
  alNavegar,
  totalItemsCarrito,
  alAbrirCarrito,
}: EncabezadoProps) {
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);

  const manejarClickNav = (seccion: SeccionActiva) => {
    alNavegar(seccion);
    setMenuMovilAbierto(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => manejarClickNav(SeccionActiva.INICIO)}
          className="font-display text-2xl font-bold tracking-tight text-[#C8102E] whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Helados Bon, ir a la página de inicio"
        >
          Helados Bon
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
          {ENLACES_NAV.map((enlace) => {
            const activo = seccionActiva === enlace.id;
            return (
              <button
                key={enlace.id}
                type="button"
                onClick={() => manejarClickNav(enlace.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  activo
                    ? 'text-[#C8102E]'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
                aria-current={activo ? 'page' : undefined}
              >
                {enlace.etiqueta}
                {activo && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C8102E]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={alAbrirCarrito}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A50D25] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`Abrir mi pedido, ${totalItemsCarrito} productos`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mi Pedido</span>
            <span className="tabular-nums font-semibold">({totalItemsCarrito})</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuMovilAbierto((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
            aria-expanded={menuMovilAbierto}
            aria-label={menuMovilAbierto ? 'Cerrar menú' : 'Abrir menú de navegación'}
          >
            {menuMovilAbierto ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuMovilAbierto && (
        <nav
          className="md:hidden border-t border-zinc-200 bg-white px-4 py-3 space-y-1"
          aria-label="Navegación móvil"
        >
          {ENLACES_NAV.map((enlace) => {
            const activo = seccionActiva === enlace.id;
            return (
              <button
                key={enlace.id}
                type="button"
                onClick={() => manejarClickNav(enlace.id)}
                className={`w-full text-left px-3 py-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activo
                    ? 'bg-zinc-100 text-[#C8102E]'
                    : 'text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900'
                }`}
                aria-current={activo ? 'page' : undefined}
              >
                {enlace.etiqueta}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
