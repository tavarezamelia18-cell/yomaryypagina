import { ArrowRight, CheckCircle2, Compass, Eye, HeartHandshake } from 'lucide-react';
import { IMAGEN_TRADICION_BON } from '../../data/catalogoBon';
import { SeccionActiva } from '../../types/heladeria';
import { ImagenResiliente } from '../ui/ImagenResiliente';

interface NosotrosSectionProps {
  alNavegar: (seccion: SeccionActiva) => void;
}

export function NosotrosSection({ alNavegar }: NosotrosSectionProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">
            Información y presentación del proyecto
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900">
            Tradición heladera dominicana llevada a una experiencia digital clara y funcional.
          </h1>
          <p className="text-base text-zinc-600 leading-relaxed">
            Desde su fundación en 1972, Helados Bon forma parte de la identidad gastronómica de
            la República Dominicana. Esta aplicación web nace para modernizar la consulta de
            su menú, facilitar pedidos personalizados y acercar los beneficios del Club Bon
            a cualquier dispositivo.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => alNavegar(SeccionActiva.CATALOGO)}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <span>Probar catálogo interactivo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => alNavegar(SeccionActiva.INICIO)}
              className="inline-flex items-center px-5 py-2.5 min-h-[40px] border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-900 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Volver al inicio
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-72 sm:h-96 lg:h-full min-h-[320px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
            <ImagenResiliente
              src={IMAGEN_TRADICION_BON}
              alt="Mostrador iluminado de heladería caribeña con barquillas recién hechas y cubetas de helado"
              titulo="Heladería Bon"
            />
          </div>
        </div>
      </section>

      <section className="space-y-8" aria-labelledby="titulo-identidad-bon">
        <div className="space-y-2 border-b border-zinc-200 pb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">
            Identidad institucional · Helados Bon
          </p>
          <h2
            id="titulo-identidad-bon"
            className="font-display text-2xl sm:text-3xl font-bold text-zinc-900"
          >
            Misión, Visión y Valores
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
            Desde su nacimiento en Santo Domingo en 1972, Helados Bon ha construido una cultura
            empresarial centrada en la alegría familiar, el aprovechamiento responsable de frutas
            tropicales dominicanas y el crecimiento compartido junto a colaboradores, franquiciados
            y comunidades rurales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="bg-white border border-zinc-200 rounded-xl p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-[#C8102E] shrink-0" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-zinc-900">
                Misión
              </h3>
            </div>
            <p className="text-sm sm:text-base font-medium text-zinc-900 leading-relaxed">
              “Con gente comprometida y talentosa, generamos felicidad, nutrición y
              experiencias memorables a clientes, consumidores e invitados, contribuyendo
              al desarrollo sostenible.”
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Este propósito se materializa cada día mediante la elaboración de helados,
              sorbetes y batidas con altos estándares de calidad e inocuidad alimentaria,
              impulsando el talento humano dominicano, apoyando a agricultores locales de
              macadamia, fresa, cacao y mango, y creando espacios acogedores para compartir
              en familia en todo el país.
            </p>
          </article>

          <article className="bg-white border border-zinc-200 rounded-xl p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <Eye className="w-5 h-5 text-[#C8102E] shrink-0" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-zinc-900">
                Visión al 2030
              </h3>
            </div>
            <p className="text-sm sm:text-base font-medium text-zinc-900 leading-relaxed">
              “Al 2030 seremos la marca líder de helados en la región Caribe, logrando la
              satisfacción de los clientes y creando prosperidad compartida para nuestra
              gente, aliados y sociedad; duplicando las ventas de nuestro negocio con base
              en las ventas de 2021.”
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Para alcanzar esta meta estratégica, Helados Bon fortalece su red de
              franquicias y canales digitales, innova continuamente con opciones bajas en
              azúcar y sabores autóctonos, y promueve prácticas ambientales responsables
              orientadas al bienestar económico y social de toda la región.
            </p>
          </article>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-7 space-y-6">
          <div className="flex items-center gap-2.5 border-b border-zinc-200 pb-4">
            <HeartHandshake className="w-5 h-5 text-[#C8102E] shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-display text-2xl font-bold text-zinc-900">
                Valores corporativos
              </h3>
              <p className="text-sm text-zinc-600 mt-0.5">
                Principios éticos y humanos que guían cada decisión, receta y atención al cliente.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h4 className="font-sans text-base font-bold text-zinc-900">
                01. Integridad
              </h4>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Actuamos con honestidad, coherencia y transparencia en cada proceso. Cumplimos
                nuestros compromisos con los consumidores ofreciendo información clara sobre
                ingredientes, precios y calidad, manteniendo relaciones justas con proveedores
                y aliados comerciales.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-sans text-base font-bold text-zinc-900">
                02. Gratitud
              </h4>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Reconocemos y agradecemos la confianza de generaciones de familias que nos
                eligen en sus celebraciones cotidianas. Retribuimos ese respaldo mediante
                programas comunitarios, alianzas educativas y cuidado del medioambiente en
                las zonas productoras del país.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-sans text-base font-bold text-zinc-900">
                03. Cercanía
              </h4>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Mantenemos un trato cálido, amable y humano en cada heladería y plataforma
                digital. Escuchamos activamente las preferencias de nuestros invitados para
                adaptar nuevos sabores, formatos familiares y experiencias personalizadas a
                sus necesidades reales.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <article className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3">
          <h2 className="font-display text-xl font-bold text-zinc-900">
            Propósito de la aplicación
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Centralizar en una plataforma web rápida e intuitiva el catálogo completo de sabores
            y potes de Helados Bon, permitiendo al usuario armar su combinación ideal y gestionar
            su orden sin fricciones.
          </p>
        </article>

        <article className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3">
          <h2 className="font-display text-xl font-bold text-zinc-900">
            Necesidad que resuelve
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Elimina la falta de información previa sobre precios en RD$, alérgenos, opciones sin
            azúcar añadida y combinaciones disponibles, reduciendo tiempos de espera en sucursal
            y mejorando la planificación de pedidos familiares.
          </p>
        </article>

        <article className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3">
          <h2 className="font-display text-xl font-bold text-zinc-900">
            Beneficios para los usuarios
          </h2>
          <ul className="space-y-2 text-sm text-zinc-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Búsqueda y filtrado instantáneo por categoría o preferencia nutricional.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Cálculo automático de precios al armar barquillas de 1 a 3 bolas.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Cuenta Club Bon con historial de pedidos y acumulación de puntos.</span>
            </li>
          </ul>
        </article>
      </section>

      <section className="bg-white border border-zinc-200 rounded-xl p-8 space-y-6">
        <div className="border-b border-zinc-200 pb-4">
          <h2 className="font-display text-2xl font-bold text-zinc-900">
            Ficha técnica del proyecto web
          </h2>
          <p className="text-sm text-zinc-600 mt-1">
            Resumen estructurado del alcance funcional y público al que está dirigida la solución.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-zinc-900">Usuarios a quienes está dirigida</h3>
              <p className="text-zinc-600 mt-1 leading-relaxed">
                Clientes habituales de Helados Bon, familias que encargan potes para el hogar,
                personas que buscan sabores sin azúcar añadida y organizadores de eventos sociales
                o corporativos.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900">Requisitos funcionales clave</h3>
              <ul className="mt-1 space-y-1 text-zinc-600 list-disc list-inside">
                <li>Catálogo filtrable con ficha de ingredientes y alérgenos.</li>
                <li>Armador interactivo de barquillas con vista previa y precio dinámico.</li>
                <li>Carrito de compras con validación de envío y número de confirmación.</li>
                <li>Registro, inicio de sesión en Club Bon y formulario de contacto validado.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-zinc-900">Requisitos no funcionales</h3>
              <ul className="mt-1 space-y-1 text-zinc-600 list-disc list-inside">
                <li>Diseño responsivo adaptado a teléfonos, tabletas y escritorio.</li>
                <li>Persistencia local de sesión, carrito, historial de órdenes y consultas.</li>
                <li>Contraste accesible (WCAG AA), validación clara de formularios y navegación sin enlaces rotos.</li>
                <li>Organización modular por componentes, tipos, datos y utilidades.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900">Compromiso de calidad</h3>
              <p className="text-zinc-600 mt-1 leading-relaxed">
                Cada producto muestra transparencia total sobre lácteos, frutos secos y calorías
                por porción para ofrecer una compra informada.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
