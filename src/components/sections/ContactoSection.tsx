import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { SUCURSALES_BON } from '../../data/catalogoBon';
import { ConsultaContacto } from '../../types/heladeria';

interface ContactoSectionProps {
  consultas: ConsultaContacto[];
  alEnviarConsulta: (consulta: ConsultaContacto) => void;
}

const MOTIVOS_CONSULTA = [
  'Consulta sobre sabores o alérgenos',
  'Cotización para eventos y cumpleaños',
  'Estado de pedido o envío',
  'Sugerencia o comentario de servicio',
];

export function ContactoSection({
  consultas,
  alEnviarConsulta,
}: ContactoSectionProps) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [motivo, setMotivo] = useState(MOTIVOS_CONSULTA[0]);
  const [sucursal, setSucursal] = useState(SUCURSALES_BON[0].nombre);
  const [mensaje, setMensaje] = useState('');
  const [errores, setErrores] = useState<string[]>([]);
  const [ticketConfirmado, setTicketConfirmado] = useState<string | null>(null);

  const manejarEnvio = (e: FormEvent) => {
    e.preventDefault();
    const listaErrores: string[] = [];

    if (nombre.trim().length < 2) {
      listaErrores.push('Por favor ingresa tu nombre completo.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      listaErrores.push('Ingresa un correo electrónico válido.');
    }
    if (mensaje.trim().length < 10) {
      listaErrores.push('Escribe un mensaje de al menos 10 caracteres.');
    }

    if (listaErrores.length > 0) {
      setErrores(listaErrores);
      setTicketConfirmado(null);
      return;
    }

    setErrores([]);
    const idTicket = `ATN-${Math.floor(1000 + Math.random() * 9000)}`;
    const nuevaConsulta: ConsultaContacto = {
      idTicket,
      fecha: new Date().toLocaleDateString('es-DO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      nombre: nombre.trim(),
      correo: correo.trim(),
      motivo,
      sucursal,
      mensaje: mensaje.trim(),
    };

    alEnviarConsulta(nuevaConsulta);
    setTicketConfirmado(idTicket);
    setNombre('');
    setCorreo('');
    setMensaje('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="space-y-2 border-b border-zinc-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">
          Atención al usuario
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900">
          Contacto y Sucursales Helados Bon
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 max-w-2xl">
          Comunícate con nuestro equipo de servicio al cliente para resolver dudas sobre
          productos, coordinar eventos o ubicar la heladería más cercana.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-zinc-900">
              Canales directos
            </h2>
            <div className="space-y-3 text-sm text-zinc-700">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-zinc-900">Línea de atención</p>
                  <p className="tabular-nums text-zinc-600">(809) 555-0142</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-zinc-900">Correo electrónico</p>
                  <p className="text-zinc-600">servicio@heladosbon.do</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-zinc-900">
              Sucursales principales
            </h2>
            <ul className="divide-y divide-zinc-100">
              {SUCURSALES_BON.map((suc) => (
                <li key={suc.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                    <p className="text-sm font-semibold text-zinc-900">
                      {suc.nombre}
                    </p>
                  </div>
                  <p className="text-xs text-zinc-600 pl-6">{suc.direccion}</p>
                  <p className="text-xs text-zinc-500 pl-6">
                    {suc.horario} · <span className="tabular-nums">{suc.telefono}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-zinc-900">
                Envíanos tu consulta
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Los campos marcados con <span className="text-[#C8102E]">*</span> son
                obligatorios.
              </p>
            </div>

            {ticketConfirmado && (
              <div
                role="status"
                className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">
                    Consulta registrada correctamente · Ticket{' '}
                    <span className="tabular-nums">#{ticketConfirmado}</span>
                  </p>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Nuestro equipo responderá a tu correo en un plazo máximo de 24 horas
                    laborables.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={manejarEnvio} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contacto-nombre"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Nombre completo <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="contacto-nombre"
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. María Gómez"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contacto-correo"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Correo electrónico <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="contacto-correo"
                    type="email"
                    required
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    placeholder="maria@correo.com"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contacto-motivo"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Motivo de consulta <span className="text-[#C8102E]">*</span>
                  </label>
                  <select
                    id="contacto-motivo"
                    value={motivo}
                    onChange={(e) => setMotivo(e.target.value)}
                    className="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none"
                  >
                    {MOTIVOS_CONSULTA.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contacto-sucursal"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Sucursal relacionada
                  </label>
                  <select
                    id="contacto-sucursal"
                    value={sucursal}
                    onChange={(e) => setSucursal(e.target.value)}
                    className="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none"
                  >
                    {SUCURSALES_BON.map((suc) => (
                      <option key={suc.id} value={suc.nombre}>
                        {suc.nombre}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contacto-mensaje"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Mensaje o detalle <span className="text-[#C8102E]">*</span>
                </label>
                <textarea
                  id="contacto-mensaje"
                  required
                  rows={4}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Cuéntanos cómo podemos ayudarte (mínimo 10 caracteres)..."
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none resize-y"
                />
              </div>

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

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Enviar consulta
              </button>
            </form>
          </div>

          {consultas.length > 0 && (
            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-zinc-900">
                Consultas enviadas recientemente
              </h2>
              <ul className="divide-y divide-zinc-100">
                {consultas.map((c) => (
                  <li key={c.idTicket} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-zinc-900 tabular-nums">
                        #{c.idTicket} · {c.motivo}
                      </span>
                      <span className="text-zinc-500 tabular-nums">{c.fecha}</span>
                    </div>
                    <p className="text-xs text-zinc-600">{c.mensaje}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
