let roles = [
      { id: 1, nombre: 'Administrador', descripcion: 'Acceso total al sistema, creación de usuarios, roles y menús por rol.' },
      { id: 2, nombre: 'Coordinador Logístico', descripcion: 'Gestión operativa de despachos, rutas nacionales y seguimiento de entregas.' },
      { id: 3, nombre: 'Conductor', descripcion: 'Consulta de manifiestos asignados y reporte de novedades en carretera.' },
      { id: 4, nombre: 'Auditor', descripcion: 'Acceso de solo lectura a reportes de cumplimiento y trazabilidad documental.' }
    ];

    let roleUsers = [
      { id: 101, idRol: 1, nombre: 'Carlos Mendoza', documento: 'CC 1018452310', correo: 'carlos.mendoza@crclogistica.com', habilitado: true },
      { id: 105, idRol: 1, nombre: 'Andrés Felipe Ramírez', documento: 'CC 1019334120', correo: 'andres.ramirez@crclogistica.com', habilitado: true },
      { id: 102, idRol: 2, nombre: 'Laura Gómez', documento: 'CC 1020458912', correo: 'laura.gomez@crclogistica.com', habilitado: true },
      { id: 106, idRol: 2, nombre: 'Sebastián Vargas', documento: 'CC 1032441890', correo: 'sebastian.vargas@crclogistica.com', habilitado: true },
      { id: 107, idRol: 2, nombre: 'María Fernanda Rojas', documento: 'CC 52987123', correo: 'maria.rojas@crclogistica.com', habilitado: false },
      { id: 103, idRol: 3, nombre: 'Jairo Patiño', documento: 'CC 79854120', correo: 'jairo.patino@crclogistica.com', habilitado: true },
      { id: 108, idRol: 3, nombre: 'Héctor Julio Ospina', documento: 'CC 80112456', correo: 'hector.ospina@crclogistica.com', habilitado: true },
      { id: 104, idRol: 4, nombre: 'Ana María Rojas', documento: 'CE 458921', correo: 'ana.rojas@crclogistica.com', habilitado: false }
    ];

    const tbody = document.getElementById('roles-tbody');
    const searchInput = document.getElementById('search-roles');
    const roleModal = document.getElementById('role-modal');
    const deleteModal = document.getElementById('delete-role-modal');
    const roleUsersModal = document.getElementById('role-users-modal');
    const roleUsersTbody = document.getElementById('role-users-tbody');
    let pendingDeleteId = null;
    let activeRoleIdForUsers = null;

    function getRoleCounts(roleId) {
      const assigned = roleUsers.filter(u => u.idRol === roleId);
      const activeCount = assigned.filter(u => u.habilitado).length;
      return { total: assigned.length, active: activeCount };
    }

    function renderRoles() {
      const q = searchInput.value.toLowerCase();
      const filtered = roles.filter(r => `${r.nombre} ${r.descripcion}`.toLowerCase().includes(q));

      tbody.innerHTML = filtered.map(r => {
        const counts = getRoleCounts(r.id);
        return `
        <tr class="hover:bg-light-surface-container-low/60 transition-colors duration-state-change">
          <td class="px-4 py-3.5 tabular-nums"><span class="font-label text-label-md text-light-on-surface-variant">#${r.id}</span></td>
          <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface font-medium">${r.nombre}</span></td>
          <td class="px-4 py-3.5 max-w-md"><span class="font-body text-body-sm text-light-on-surface-variant">${r.descripcion}</span></td>
          <td class="px-4 py-3.5 tabular-nums">
            <button type="button" data-action="role-users" data-id="${r.id}" class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-light-primary-tint text-light-on-primary-tint px-3 py-1 font-label text-label-sm hover:bg-light-secondary-container transition-colors duration-state-change">
              <span class="material-symbols-outlined text-[15px]" aria-hidden="true">group</span>
              <span>${counts.active}/${counts.total} activos</span>
            </button>
          </td>
          <td class="px-4 py-3.5 text-right">
            <div class="inline-flex items-center gap-1">
              <button type="button" data-action="role-users" data-id="${r.id}" aria-label="Ver usuarios del rol ${r.nombre}" title="Ver y gestionar usuarios del rol" class="inline-flex items-center justify-center w-8 h-8 rounded text-light-primary hover:bg-light-primary-tint">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">manage_accounts</span>
              </button>
              <button type="button" data-action="edit-role" data-id="${r.id}" aria-label="Editar rol ${r.nombre}" class="inline-flex items-center justify-center w-8 h-8 rounded text-light-primary hover:bg-light-primary-tint">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">edit</span>
              </button>
              <button type="button" data-action="delete-role" data-id="${r.id}" aria-label="Eliminar rol ${r.nombre}" class="inline-flex items-center justify-center w-8 h-8 rounded text-light-error hover:bg-light-error-container">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
              </button>
            </div>
          </td>
        </tr>
      `;
      }).join('') || '<tr><td colspan="5" class="px-4 py-8 text-center font-body text-body-md text-light-on-surface-variant">No se encontraron roles con ese criterio.</td></tr>';
    }

    function renderRoleUsersModal() {
      const r = roles.find(x => x.id === activeRoleIdForUsers);
      if (!r) return;
      const assigned = roleUsers.filter(u => u.idRol === r.id);
      const activeCount = assigned.filter(u => u.habilitado).length;
      document.getElementById('role-users-title').textContent = `Usuarios con rol: ${r.nombre}`;
      document.getElementById('role-users-subtitle').textContent = `${activeCount} habilitados de ${assigned.length} asignados. Puedes habilitar o deshabilitar el rol por persona.`;

      roleUsersTbody.innerHTML = assigned.map(u => `
        <tr class="hover:bg-light-surface-container-low/60">
          <td class="px-4 py-3">
            <div class="flex flex-col">
              <span class="font-body text-body-md text-light-on-surface font-medium">${u.nombre}</span>
              <span class="font-body text-body-sm text-light-on-surface-variant">${u.correo}</span>
            </div>
          </td>
          <td class="px-4 py-3 tabular-nums"><span class="font-label text-label-sm text-light-on-surface-variant">${u.documento}</span></td>
          <td class="px-4 py-3">
            ${u.habilitado
              ? '<span role="status" class="inline-flex items-center gap-1.5 rounded-full bg-success-container text-on-success-container px-2.5 py-0.5"><span class="w-1.5 h-1.5 rounded-full bg-success-green"></span><span class="font-label text-label-sm">Habilitado</span></span>'
              : '<span role="status" class="inline-flex items-center gap-1.5 rounded-full bg-light-error-container text-light-on-error-container px-2.5 py-0.5"><span class="w-1.5 h-1.5 rounded-full bg-error-red"></span><span class="font-label text-label-sm">Deshabilitado</span></span>'}
          </td>
          <td class="px-4 py-3 text-right">
            <button type="button" data-action="toggle-user-role" data-id="${u.id}" class="rounded border px-3 py-1.5 font-body text-label-sm transition-colors duration-state-change ${u.habilitado ? 'border-light-error/40 text-light-error hover:bg-light-error-container' : 'border-verde-principal text-on-success-container bg-success-container hover:bg-verde-claro/30'}">
              ${u.habilitado ? 'Deshabilitar rol' : 'Habilitar rol'}
            </button>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="4" class="px-4 py-6 text-center font-body text-body-md text-light-on-surface-variant">No hay usuarios asignados a este rol todavía.</td></tr>';
    }

    window.openRoleUsers = (roleId) => {
      activeRoleIdForUsers = roleId;
      renderRoleUsersModal();
      roleUsersModal.showModal();
    };

    window.toggleUserRole = (userId) => {
      roleUsers = roleUsers.map(u => u.id === userId ? { ...u, habilitado: !u.habilitado } : u);
      renderRoleUsersModal();
      renderRoles();
    };

    document.getElementById('btn-new-role').addEventListener('click', () => {
      document.getElementById('role-modal-title').textContent = 'Nuevo rol';
      document.getElementById('role-form').reset();
      document.getElementById('role-id').value = '';
      roleModal.showModal();
    });

    window.openEditRole = (id) => {
      const r = roles.find(x => x.id === id);
      if (!r) return;
      document.getElementById('role-modal-title').textContent = `Editar rol #${r.id}`;
      document.getElementById('role-id').value = r.id;
      document.getElementById('role-nombre').value = r.nombre;
      document.getElementById('role-descripcion').value = r.descripcion;
      roleModal.showModal();
    };

    window.openDeleteRole = (id) => {
      const r = roles.find(x => x.id === id);
      if (!r) return;
      pendingDeleteId = id;
      document.getElementById('delete-role-desc').textContent = `¿Está seguro de eliminar el rol "${r.nombre}"?`;
      deleteModal.showModal();
    };

    document.getElementById('role-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const idVal = document.getElementById('role-id').value;
      const payload = {
        id: idVal ? Number(idVal) : Math.max(0, ...roles.map(r => r.id)) + 1,
        nombre: document.getElementById('role-nombre').value,
        descripcion: document.getElementById('role-descripcion').value
      };
      if (idVal) {
        roles = roles.map(r => r.id === payload.id ? payload : r);
      } else {
        roles = [...roles, payload];
      }
      roleModal.close();
      renderRoles();
    });

    document.getElementById('close-role-modal').addEventListener('click', () => roleModal.close());
    document.getElementById('cancel-role-modal').addEventListener('click', () => roleModal.close());
    document.getElementById('close-role-users-modal').addEventListener('click', () => roleUsersModal.close());
    document.getElementById('done-role-users-modal').addEventListener('click', () => roleUsersModal.close());
    document.getElementById('cancel-delete-role').addEventListener('click', () => deleteModal.close());
    document.getElementById('confirm-delete-role').addEventListener('click', () => {
      if (pendingDeleteId !== null) {
        roles = roles.filter(r => r.id !== pendingDeleteId);
        pendingDeleteId = null;
        renderRoles();
      }
      deleteModal.close();
    });

    searchInput.addEventListener('input', renderRoles);
    renderRoles();

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const id = Number(button.dataset.id);
  switch (button.dataset.action) {
    case 'role-users': openRoleUsers(id); break;
    case 'edit-role': openEditRole(id); break;
    case 'delete-role': openDeleteRole(id); break;
    case 'toggle-user-role': toggleUserRole(id); break;
  }
});
