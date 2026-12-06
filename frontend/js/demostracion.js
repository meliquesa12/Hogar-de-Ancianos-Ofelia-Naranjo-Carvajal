
(() => {
  const account = [
    ['MiPerfil', 'Mi perfil'], ['Notificaciones', 'Notificaciones']
  ];
  // Matriz de la demostración. El servidor debe comprobar los permisos reales.
  const publicPages = ['Index', 'InicioSesion', 'SolicitudCuenta', 'RecuperacionContrasena', 'RestablecimientoContrasena'];
  const consultation = [
    ['CalendarioActividades', 'Calendario de actividades'],
    ['ProximosCumpleanos', 'Próximos cumpleaños'],
    ['NecesidadesHogar', 'Necesidades del Hogar']
  ];
  const specialPermissions = {
    medicacion: {
      label: 'Permiso de medicación',
      group: 'Medicación',
      links: [
        ['IndicacionesMedicamentos', 'Indicaciones de medicamentos'],
        ['AdministracionMedicamentos', 'Administración de medicamentos']
      ]
    },
    vinculos: {
      label: 'Permiso de vínculos familiares',
      group: 'Residentes',
      links: [['VinculosFamiliares', 'Gestión de vínculos familiares']]
    }
  };
  const profiles = {
    familiar: {
      label: 'Familiar', home: 'MisVisitas', name: 'Lucía Brenes', email: 'lucia.brenes@example.test',
      groups: [
        ['Visitas y comunicación', [
          ['MisVisitas', 'Mis visitas'], ['Videollamadas', 'Videollamadas'],
          ['CartasMensajes', 'Cartas y mensajes'], ['EncuestaVisita', 'Evaluar una visita']
        ]],
        ['Bienestar', [
          ['HistorialBienestar', 'Historial de bienestar'], ['ProximosCumpleanos', 'Próximos cumpleaños'],
          ['MisVinculosFamiliares', 'Mis vínculos familiares'], ['Celebraciones', 'Celebraciones']
        ]],
        ['Incidencias', [
          ['MisIncidencias', 'Mis incidencias'], ['RegistroIncidenciasSugerencias', 'Registrar incidencia o sugerencia']
        ]]
      ],
      notice: ['MisVisitas', 'Visita confirmada', 'Consulte el horario de la próxima visita de Elena Vargas.']
    },
    voluntario: {
      label: 'Voluntariado', home: 'CalendarioActividades', name: 'Daniel Soto', email: 'daniel.soto@example.test',
      groups: [
        ['Voluntariado', [
          ['CalendarioActividades', 'Calendario de actividades'], ['DisponibilidadVoluntario', 'Mi disponibilidad'],
          ['InscripcionesVoluntario', 'Mis inscripciones'], ['Celebraciones', 'Celebraciones']
        ]]
      ],
      notice: ['CalendarioActividades', 'Próxima actividad', 'Consulte la fecha y los cupos del Taller de lectura.']
    },
    donante: {
      label: 'Donante', home: 'NecesidadesHogar', name: 'Sofía Ruiz', email: 'sofia.ruiz@example.test',
      groups: [
        ['Donaciones', [
          ['NecesidadesHogar', 'Necesidades del Hogar'], ['ProyectosInfraestructura', 'Proyectos de infraestructura'],
          ['MisAportes', 'Mis aportes'], ['Celebraciones', 'Celebraciones']
        ]]
      ],
      notice: ['NecesidadesHogar', 'Necesidad de higiene', 'El Hogar tiene una necesidad pendiente de toallas de baño.']
    },
    personal: {
      label: 'Personal del Hogar', home: 'GestionVisitas', name: 'María Mora', email: 'maria.mora@example.test',
      groups: [
        ['Visitas y comunicación', [
          ['GestionVisitas', 'Gestión de visitas'], ['Videollamadas', 'Videollamadas'], ['CartasMensajes', 'Cartas y mensajes']
        ]],
        ['Residentes', [
          ['Residentes', 'Listado de residentes'], ['ExpedienteResidente', 'Datos generales del residente'],
          ['ContactosEmergencia', 'Contactos de emergencia'], ['AutorizacionesResidente', 'Autorizaciones del residente'],
          ['SeguimientoResidente', 'Registro de seguimiento'], ['Incidencias', 'Gestión de incidencias']
        ]],
        ['Actividades', [
          ['GestionActividades', 'Gestión de actividades'], ['CalendarioActividades', 'Calendario de actividades'],
          ['ParticipacionVoluntariado', 'Participación y asistencia'], ['Celebraciones', 'Celebraciones'],
          ['ProximosCumpleanos', 'Próximos cumpleaños']
        ]],
        ['Donaciones', [
          ['RecepcionDonaciones', 'Recepción de donaciones'], ['ExistenciasDonaciones', 'Existencias de donaciones'],
          ['NecesidadesHogar', 'Necesidades del Hogar'], ['ProyectosInfraestructura', 'Proyectos de infraestructura']
        ]]
      ],
      notice: ['GestionVisitas', 'Nueva solicitud de visita', 'Lucía Brenes solicitó una visita para el 9 de diciembre.']
    },
    administracion: {
      label: 'Administración', home: 'PanelAdministrativo', name: 'Ana Rojas', email: 'ana.rojas@example.test',
      groups: [
        ['Gestión de acceso', [
          ['GestionUsuarios', 'Usuarios'], ['RegistroUsuariosInternos', 'Registrar usuario interno'],
          ['SolicitudesAcceso', 'Solicitudes de acceso'], ['RolesPermisos', 'Roles y permisos'],
          ['VinculosFamiliares', 'Gestión de vínculos familiares']
        ]],
        ['Gestión del Hogar', [
          ['Residentes', 'Listado de residentes'], ['ExpedienteResidente', 'Datos generales del residente'],
          ['ContactosEmergencia', 'Contactos de emergencia'], ['AutorizacionesResidente', 'Autorizaciones del residente'],
          ['GestionActividades', 'Gestión de actividades'], ['Celebraciones', 'Celebraciones'],
          ['NecesidadesHogar', 'Necesidades del Hogar'], ['ProyectosInfraestructura', 'Proyectos de infraestructura'],
          ['ExistenciasDonaciones', 'Existencias de donaciones'], ['Incidencias', 'Gestión de incidencias']
        ]],
        ['Panel y reportes', [
          ['PanelAdministrativo', 'Panel administrativo'], ['Reportes', 'Reportes'],
          ['ResultadosEncuestas', 'Resultados de encuestas'], ['Bitacora', 'Bitácora'],
          ['HorariosCuposVisita', 'Horarios y cupos de visita'], ['CategoriasParametros', 'Categorías y parámetros']
        ]]
      ],
      notice: ['SolicitudesAcceso', 'Solicitud de cuenta pendiente', 'Revise los datos de la solicitud antes de aprobar el acceso.']
    }
  };

  function pageName(url) {
    return decodeURIComponent(url.pathname.split('/').pop() || 'Index.html').replace(/\.html$/, '');
  }

  const url = new URL(location.href);
  const page = pageName(url);
  if (publicPages.includes(page)) return;

  const requested = url.searchParams.get('demo');
  const profileKey = requested === 'administrador' ? 'administracion' : requested;
  const permissions = Object.entries(specialPermissions);
  const found = Object.keys(profiles).find((key) =>
    profiles[key].groups.some(([, links]) => links.some(([destination]) => destination === page)));
  const isSpecial = permissions.some(([, permission]) =>
    permission.links.some(([destination]) => destination === page));
  const isShared = [...account, ...consultation].some(([destination]) => destination === page);
  const role = Object.hasOwn(profiles, profileKey) ? profileKey : found || (isSpecial ? 'personal' : isShared ? 'familiar' : '');
  if (!role) return;

  const profile = profiles[role];
  const grants = new Set(role === 'personal'
    ? permissions.filter(([key]) => url.searchParams.get(key) === '1').map(([key]) => key)
    : []);
  function navigationGroups(activeGrants) {
    const groups = new Map(profile.groups);
    for (const [key, permission] of permissions) {
      if (!activeGrants.has(key)) continue;
      groups.set(permission.group, [...(groups.get(permission.group) || []), ...permission.links]);
    }
    const listed = new Set([...groups.values()].flat().map(([destination]) => destination));
    const remaining = consultation.filter(([destination]) => !listed.has(destination));
    if (remaining.length) groups.set('Consultas', remaining);
    groups.set('Mi cuenta', account);
    return groups;
  }

  const groups = navigationGroups(grants);
  const allowed = new Set([...groups.values()].flat().map(([destination]) => destination));

  function demoPath(destination, key, activeGrants = grants) {
    const next = new URL(destination.includes('.html') ? destination : destination + '.html', location.href);
    next.searchParams.set('demo', key);
    for (const [permission] of permissions) {
      if (key === 'personal' && activeGrants.has(permission)) next.searchParams.set(permission, '1');
      else next.searchParams.delete(permission);
    }
    return next.href;
  }

  if (!allowed.has(page)) {
    location.replace(demoPath(profile.home, role));
    return;
  }

  const toolbar = document.querySelector('[data-demo-toolbar]');
  const picker = document.querySelector('#perfil-demostracion');
  for (const [key, item] of Object.entries(profiles)) {
    picker.add(new Option(item.label, key, false, key === role));
  }
  picker.addEventListener('change', () => {
    const nextRole = picker.value;
    location.assign(demoPath(profiles[nextRole].home, nextRole, new Set()));
  });
  toolbar.hidden = false;
  if (role === 'personal') {
    const controls = document.createElement('div');
    controls.className = 'demo-permissions';
    for (const [key, permission] of permissions) {
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = grants.has(key);
      label.append(checkbox, permission.label);
      checkbox.addEventListener('change', () => {
        const nextGrants = new Set(grants);
        if (checkbox.checked) nextGrants.add(key);
        else nextGrants.delete(key);
        const remainsAvailable = [...navigationGroups(nextGrants).values()].some((links) =>
          links.some(([destination]) => destination === page));
        location.assign(demoPath(remainsAvailable ? page : profile.home, role, nextGrants));
      });
      controls.append(label);
    }
    toolbar.querySelector('[data-demo-medication]').replaceWith(controls);
  }

  const nav = document.querySelector('#navegacion-general');
  nav.replaceChildren();
  for (const [label, links] of groups) {
    const group = document.createElement('details');
    const summary = document.createElement('summary');
    const list = document.createElement('ul');
    summary.textContent = label;
    for (const [destination, title] of links) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = demoPath(destination, role);
      link.textContent = title;
      if (destination === page) {
        link.setAttribute('aria-current', 'page');
        group.classList.add('is-section');
      }
      item.append(link);
      list.append(item);
    }
    group.append(summary, list);
    nav.append(group);
  }

  if (page === 'MiPerfil') {
    const values = { Nombre: profile.name, 'Correo electrónico': profile.email, Perfil: profile.label };
    document.querySelectorAll('tr[data-row]').forEach((row) => {
      const value = values[row.cells[0]?.textContent.trim()];
      if (value) row.cells[1].textContent = value;
    });
    document.querySelector('#campo-nombre').value = profile.name;
    document.querySelector('#campo-correo-electronico').value = profile.email;
  }

  if (page === 'Notificaciones') {
    const list = document.querySelector('.notifications');
    const template = list.firstElementChild;
    const [destination, title, body] = profile.notice;
    const link = template.querySelector('h2 a');
    link.href = demoPath(destination, role);
    link.textContent = title;
    template.querySelector('p').textContent = body;
    list.replaceChildren(template);
  }

  document.querySelectorAll('[data-demo-only]').forEach((element) => {
    if (element.dataset.demoOnly.split(/\s+/).includes(role)) {
      element.hidden = false;
      return;
    }
    if (element.matches('option')) element.remove();
    else {
      element.hidden = true;
      element.querySelectorAll('button, input, select, textarea').forEach((field) => { field.disabled = true; });
    }
  });
  if (page === 'Videollamadas') {
    const action = document.querySelector('#campo-accion');
    action.selectedIndex = 1;
    document.querySelector('#titulo-formulario').textContent = role === 'personal' ? 'Programar videollamada' : 'Solicitar videollamada';
    document.querySelector('.section-heading #titulo-formulario + p')?.remove();
    if (role === 'personal') {
      document.querySelector('.page-heading p').textContent = 'Coordine una videollamada y registre el horario y medio de conexión de la solicitud.';
      document.querySelector('#titulo-listado').textContent = 'Solicitudes de videollamada';
    }
  }
  if (page === 'CartasMensajes' && role === 'personal') {
    document.querySelector('.page-heading p').textContent = 'Consulte la correspondencia de los residentes y registre su entrega.';
  }

  const tour = document.querySelector('[data-tour-visit]');
  if (tour) {
    tour.addEventListener('submit', () => {
      document.querySelector('[data-visit-handoff]').hidden = false;
    });
  }

  for (const link of document.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');
    if (!href.endsWith('.html') && !href.includes('.html?') && !href.includes('.html#')) continue;
    if (nav.contains(link) || link.matches('.demo-exit, .brand') || link.closest('[data-visit-handoff]')) continue;
    const destination = new URL(href, location.href);
    const target = pageName(destination);
    if (allowed.has(target)) link.href = demoPath(href, role);
    else if (!publicPages.includes(target)) {
      if (link.closest('td')) link.replaceWith(document.createTextNode(link.textContent));
      else (link.closest('.general-navigation li') || link).hidden = true;
    }
  }
})();

