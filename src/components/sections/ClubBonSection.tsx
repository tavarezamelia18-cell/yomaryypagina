import { FormEvent, useState } from 'react';
import { Award, CheckCircle2, LogOut, User } from 'lucide-react';
import { PRODUCTOS_BON, SUCURSALES_BON } from '../../data/catalogoBon';
import {
  PedidoConfirmado,
  SeccionActiva,
  UsuarioClubBon,
  UsuarioRegistrado,
} from '../../types/heladeria';

interface ClubBonSectionProps {
  usuarioActivo: UsuarioClubBon | null;
  usuariosRegistrados: UsuarioRegistrado[];
  pedidos: PedidoConfirmado[];
  alIniciarSesion: (usuario: UsuarioClubBon) => void;
  alRegistrarUsuario: (nuevo: UsuarioRegistrado) => void;
  alActualizarPerfil: (actualizado: UsuarioClubBon) => void;
  alCerrarSesion: () => void;
  alNavegar: (seccion: SeccionActiva) => void;
}

export function ClubBonSection({
  usuarioActivo,
  usuariosRegistrados,
  pedidos,
  alIniciarSesion,
  alRegistrarUsuario,
  alActualizarPerfil,
  alCerrarSesion,
  alNavegar,
}: ClubBonSectionProps) {
  const [pestana, setPestana] = useState<'login' | 'registro'>('login');

  // Formulario Login
  const [loginCorreo, setLoginCorreo] = useState('');
  const [loginContrasena, setLoginContrasena] = useState('');
  const [errorLogin, setErrorLogin] = useState<string | null>(null);

  // Formulario Registro
  const [regNombre, setRegNombre] = useState('');
  const [regCorreo, setRegCorreo] = useState('');
  const [regTelefono, setRegTelefono] = useState('');
  const [regSabor, setRegSabor] = useState(PRODUCTOS_BON[0].nombre);
  const [regSucursal, setRegSucursal] = useState(SUCURSALES_BON[0].nombre);
  const [regContrasena, setRegContrasena] = useState('');
  const [erroresRegistro, setErroresRegistro] = useState<string[]>([]);

  // Edición de perfil autenticado
  const [editSabor, setEditSabor] = useState(
    usuarioActivo?.saborFavorito ?? PRODUCTOS_BON[0].nombre
  );
  const [editSucursal, setEditSucursal] = useState(
    usuarioActivo?.sucursalPreferida ?? SUCURSALES_BON[0].nombre
  );
  const [mensajePerfil, setMensajePerfil] = useState<string | null>(null);

  const manejarLogin = (e: FormEvent) => {
    e.preventDefault();
    const correoNorm = loginCorreo.trim().toLowerCase();
    const encontrado = usuariosRegistrados.find(
      (u) => u.correo.toLowerCase() === correoNorm && u.contrasena === loginContrasena
    );

    if (!encontrado) {
      setErrorLogin(
        'Correo o contraseña incorrectos. Verifica tus datos o usa la cuenta de demostración.'
      );
      return;
    }

    setErrorLogin(null);
    const { contrasena: _omitida, ...perfilPublico } = encontrado;
    alIniciarSesion(perfilPublico);
    setEditSabor(perfilPublico.saborFavorito);
    setEditSucursal(perfilPublico.sucursalPreferida);
  };

  const iniciarDemo = () => {
    const demo = usuariosRegistrados[0];
    if (!demo) return;
    const { contrasena: _omitida, ...perfilPublico } = demo;
    setErrorLogin(null);
    alIniciarSesion(perfilPublico);
    setEditSabor(perfilPublico.saborFavorito);
    setEditSucursal(perfilPublico.sucursalPreferida);
  };

  const manejarRegistro = (e: FormEvent) => {
    e.preventDefault();
    const errores: string[] = [];

    if (regNombre.trim().length < 2) {
      errores.push('El nombre completo es obligatorio.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regCorreo.trim())) {
      errores.push('Ingresa un correo electrónico válido.');
    }
    if (regTelefono.trim().length < 7) {
      errores.push('Ingresa un teléfono de al menos 7 dígitos.');
    }
    if (regContrasena.length < 6) {
      errores.push('La contraseña debe tener al menos 6 caracteres.');
    }
    if (
      usuariosRegistrados.some(
        (u) => u.correo.toLowerCase() === regCorreo.trim().toLowerCase()
      )
    ) {
      errores.push('Ya existe una cuenta registrada con ese correo.');
    }

    if (errores.length > 0) {
      setErroresRegistro(errores);
      return;
    }

    setErroresRegistro([]);
    const nuevoUsuario: UsuarioRegistrado = {
      id: `bon-${Date.now()}`,
      nombre: regNombre.trim(),
      correo: regCorreo.trim().toLowerCase(),
      telefono: regTelefono.trim(),
      saborFavorito: regSabor,
      sucursalPreferida: regSucursal,
      puntos: 100,
      fechaRegistro: new Date().toLocaleDateString('es-DO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      contrasena: regContrasena,
    };

    alRegistrarUsuario(nuevoUsuario);
    setEditSabor(nuevoUsuario.saborFavorito);
    setEditSucursal(nuevoUsuario.sucursalPreferida);
    setRegNombre('');
    setRegCorreo('');
    setRegTelefono('');
    setRegContrasena('');
  };

  const guardarPreferencias = (e: FormEvent) => {
    e.preventDefault();
    if (!usuarioActivo) return;
    alActualizarPerfil({
      ...usuarioActivo,
      saborFavorito: editSabor,
      sucursalPreferida: editSucursal,
    });
    setMensajePerfil('Tus preferencias del Club Bon han sido actualizadas.');
    window.setTimeout(() => setMensajePerfil(null), 3000);
  };

  if (usuarioActivo) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">
              Socio activo · Club Bon
            </p>
            <h1 className="font-display text-3xl font-bold text-zinc-900">
              Hola, {usuarioActivo.nombre}
            </h1>
            <p className="text-sm text-zinc-600">
              {usuarioActivo.correo} · Miembro desde {usuarioActivo.fechaRegistro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="px-5 py-3 bg-zinc-50 border border-zinc-200 rounded-xl flex items-center gap-3">
              <Award className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
              <div>
                <p className="text-xs text-zinc-500">Puntos acumulados</p>
                <p className="text-xl font-bold text-zinc-900 tabular-nums">
                  {usuarioActivo.puntos} pts
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={alCerrarSesion}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-800 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <User className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-zinc-900">
                Preferencias de socio
              </h2>
            </div>

            <form onSubmit={guardarPreferencias} className="space-y-4">
              <div>
                <label
                  htmlFor="perfil-sabor"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Sabor favorito
                </label>
                <select
                  id="perfil-sabor"
                  value={editSabor}
                  onChange={(e) => setEditSabor(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none"
                >
                  {PRODUCTOS_BON.map((prod) => (
                    <option key={prod.id} value={prod.nombre}>
                      {prod.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="perfil-sucursal"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Sucursal habitual
                </label>
                <select
                  id="perfil-sucursal"
                  value={editSucursal}
                  onChange={(e) => setEditSucursal(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none"
                >
                  {SUCURSALES_BON.map((suc) => (
                    <option key={suc.id} value={suc.nombre}>
                      {suc.nombre}
                    </option>
                  ))}
                </select>
              </div>

              {mensajePerfil && (
                <div
                  role="status"
                  className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{mensajePerfil}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 min-h-[42px] bg-zinc-900 hover:bg-[#C8102E] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Guardar preferencias
              </button>
            </form>
          </section>

          <section className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-zinc-900">
                Historial de pedidos
              </h2>
              <button
                type="button"
                onClick={() => alNavegar(SeccionActiva.CATALOGO)}
                className="text-xs font-semibold text-[#C8102E] hover:underline cursor-pointer"
              >
                Hacer nuevo pedido
              </button>
            </div>

            {pedidos.length === 0 ? (
              <div className="py-10 text-center space-y-2 border-t border-zinc-100">
                <p className="text-sm font-semibold text-zinc-800">
                  Aún no has realizado pedidos en esta sesión
                </p>
                <p className="text-xs text-zinc-500">
                  Cuando confirmes un pedido desde el catálogo, aparecerá aquí con los puntos
                  sumados a tu cuenta.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-200 text-xs text-zinc-500">
                      <th className="py-2.5 pr-4 font-semibold">Orden</th>
                      <th className="py-2.5 pr-4 font-semibold">Fecha</th>
                      <th className="py-2.5 pr-4 font-semibold">Modalidad</th>
                      <th className="py-2.5 pr-4 font-semibold text-right">Total</th>
                      <th className="py-2.5 font-semibold text-right">Puntos</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {pedidos.map((ped) => (
                      <tr key={ped.numeroOrden}>
                        <td className="py-3 pr-4 font-semibold text-zinc-900 tabular-nums whitespace-nowrap">
                          #{ped.numeroOrden}
                        </td>
                        <td className="py-3 pr-4 text-zinc-600 tabular-nums whitespace-nowrap">
                          {ped.fecha}
                        </td>
                        <td className="py-3 pr-4 text-zinc-600">
                          {ped.modalidad}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-zinc-900 tabular-nums text-right whitespace-nowrap">
                          RD$ {ped.total}
                        </td>
                        <td className="py-3 font-semibold text-[#C8102E] tabular-nums text-right whitespace-nowrap">
                          +{ped.puntosGanados}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C8102E]">
            Gestión de usuarios · Club Bon
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900">
            Únete al Club Bon y acumula puntos en cada pedido
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Al registrarte recibes 100 puntos de bienvenida, guardas tu sabor y sucursal
            preferida y mantienes un registro completo de tus órdenes realizadas.
          </p>

          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-3">
            <h2 className="text-sm font-semibold text-zinc-900">
              Acceso rápido para evaluación
            </h2>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Puedes crear una cuenta nueva en el formulario o probar inmediatamente la
              gestión de socio con nuestra cuenta precargada:
            </p>
            <div className="text-xs text-zinc-700 bg-zinc-50 border border-zinc-200 rounded-lg p-3 space-y-1">
              <p>
                <strong>Correo:</strong> camila@clubbon.do
              </p>
              <p>
                <strong>Contraseña:</strong> bon2026
              </p>
            </div>
            <button
              type="button"
              onClick={iniciarDemo}
              className="w-full py-2.5 px-4 min-h-[40px] bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Entrar con cuenta de demostración
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div
            className="grid grid-cols-2 gap-1 p-1 bg-zinc-100 rounded-lg"
            role="tablist"
            aria-label="Acceso de usuario"
          >
            <button
              type="button"
              role="tab"
              aria-selected={pestana === 'login'}
              onClick={() => setPestana('login')}
              className={`py-2.5 min-h-[40px] text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                pestana === 'login'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pestana === 'registro'}
              onClick={() => setPestana('registro')}
              className={`py-2.5 min-h-[40px] text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                pestana === 'registro'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Crear Cuenta
            </button>
          </div>

          {pestana === 'login' ? (
            <form onSubmit={manejarLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="login-correo"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Correo electrónico <span className="text-[#C8102E]">*</span>
                </label>
                <input
                  id="login-correo"
                  type="email"
                  required
                  value={loginCorreo}
                  onChange={(e) => setLoginCorreo(e.target.value)}
                  placeholder="nombre@correo.com"
                  className="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="login-contrasena"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Contraseña <span className="text-[#C8102E]">*</span>
                </label>
                <input
                  id="login-contrasena"
                  type="password"
                  required
                  value={loginContrasena}
                  onChange={(e) => setLoginContrasena(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              {errorLogin && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                >
                  {errorLogin}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Iniciar sesión en Club Bon
              </button>
            </form>
          ) : (
            <form onSubmit={manejarRegistro} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-nombre"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Nombre completo <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="reg-nombre"
                    type="text"
                    required
                    value={regNombre}
                    onChange={(e) => setRegNombre(e.target.value)}
                    placeholder="Ej. Carlos Pérez"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-telefono"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Teléfono <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="reg-telefono"
                    type="tel"
                    required
                    value={regTelefono}
                    onChange={(e) => setRegTelefono(e.target.value)}
                    placeholder="809-555-0100"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-correo"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Correo electrónico <span className="text-[#C8102E]">*</span>
                </label>
                <input
                  id="reg-correo"
                  type="email"
                  required
                  value={regCorreo}
                  onChange={(e) => setRegCorreo(e.target.value)}
                  placeholder="usuario@correo.com"
                  className="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-sabor"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Sabor favorito
                  </label>
                  <select
                    id="reg-sabor"
                    value={regSabor}
                    onChange={(e) => setRegSabor(e.target.value)}
                    className="w-full px-3 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg bg-white focus:border-[#C8102E] focus:outline-none"
                  >
                    {PRODUCTOS_BON.map((prod) => (
                      <option key={prod.id} value={prod.nombre}>
                        {prod.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-sucursal"
                    className="block text-xs font-semibold text-zinc-700 mb-1"
                  >
                    Sucursal habitual
                  </label>
                  <select
                    id="reg-sucursal"
                    value={regSucursal}
                    onChange={(e) => setRegSucursal(e.target.value)}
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
                  htmlFor="reg-contrasena"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Contraseña (mínimo 6 caracteres) <span className="text-[#C8102E]">*</span>
                </label>
                <input
                  id="reg-contrasena"
                  type="password"
                  required
                  minLength={6}
                  value={regContrasena}
                  onChange={(e) => setRegContrasena(e.target.value)}
                  placeholder="Crea una contraseña segura"
                  className="w-full px-3.5 py-2.5 min-h-[42px] text-sm border border-zinc-300 rounded-lg focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              {erroresRegistro.length > 0 && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-1"
                >
                  {erroresRegistro.map((err) => (
                    <p key={err}>{err}</p>
                  ))}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 min-h-[44px] bg-[#C8102E] hover:bg-[#A50D25] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Registrarme y recibir 100 puntos
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
