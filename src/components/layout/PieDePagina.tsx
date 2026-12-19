import { SeccionActiva } from '../../types/heladeria';

interface PieDePaginaProps {
  alNavegar: (seccion: SeccionActiva) => void;
}

export function PieDePagina({ alNavegar }: PieDePaginaProps) {
  const irA = (seccion: SeccionActiva) => {
    alNavegar(seccion);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-900 text-zinc-300 border-t border-zinc-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-zinc-800">
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => irA(SeccionActiva.INICIO)}
              className="font-display text-2xl font-bold text-white hover:text-zinc-200 transition-colors cursor-pointer"
            >
              Helados Bon
            </button>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Helados Bon — Portal Web Interactivo. Sabores artesanales elaborados con frutas
              tropicales y lácteos frescos de República Dominicana desde 1972.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Navegación del sitio
            </h2>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => irA(SeccionActiva.INICIO)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  Página de Inicio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irA(SeccionActiva.NOSOTROS)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  Información y Propósito
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irA(SeccionActiva.CATALOGO)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  Catálogo y Armador
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irA(SeccionActiva.CLUB_BON)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  Club Bon (Usuarios)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irA(SeccionActiva.CONTACTO)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  Contacto y Atención
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Datos del proyecto
            </h2>
            <dl className="space-y-1.5 text-sm text-zinc-400">
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">Proyecto:</dt>
                <dd className="text-zinc-200 text-right">Aplicación Web Helados Bon</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">Autor:</dt>
                <dd className="text-zinc-200 text-right">Amelia Tavárez</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">Año de desarrollo:</dt>
                <dd className="text-zinc-200 tabular-nums text-right">2026</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">Atención al cliente:</dt>
                <dd className="text-zinc-200 tabular-nums text-right">(809) 555-0142</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © 2026 Helados Bon — Portal Web Interactivo. Desarrollado por Amelia Tavárez.
          </p>
          <button
            type="button"
            onClick={() => irA(SeccionActiva.INICIO)}
            className="text-zinc-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    </footer>
  );
}
