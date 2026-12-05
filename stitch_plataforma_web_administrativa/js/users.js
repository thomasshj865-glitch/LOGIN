const rolesMap = { 1: 'Administrador', 2: 'Coordinador Logístico', 3: 'Conductor', 4: 'Auditor' };
    let users = [
      { id: 101, tDoc: 'CC', nDoc: '1018452310', nombre: 'Carlos', apellido: 'Mendoza', direccion: 'Cra 15 # 93-40, Bogotá', correo: 'carlos.mendoza@crclogistica.com', telefono: '3102458891', estado: true, tipo: 'Interno', idRol: 1 },
      { id: 102, tDoc: 'CC', nDoc: '1020458912', nombre: 'Laura', apellido: 'Gómez', direccion: 'Calle 26 # 68-45, Bogotá', correo: 'laura.gomez@crclogistica.com', telefono: '3157891122', estado: true, tipo: 'Interno', idRol: 2 },
      { id: 103, tDoc: 'CC', nDoc: '79854120', nombre: 'Jairo', apellido: 'Patiño', direccion: 'Av. Boyacá # 12-30, Bogotá', correo: 'jairo.patino@crclogistica.com', telefono: '3209874411', estado: true, tipo: 'Conductor', idRol: 3 },
      { id: 104, tDoc: 'CE', nDoc: '458921', nombre: 'Ana María', apellido: 'Rojas', direccion: 'Calle 80 # 45-12, Medellín', correo: 'ana.rojas@crclogistica.com', telefono: '3006543210', estado: false, tipo: 'Interno', idRol: 4 }
    ];

    const tbody = document.getElementById('users-tbody');
    const searchInput = document.getElementById('search-users');
    const filterStatus = document.getElementById('filter-status');
    const userModal = document.getElementById('user-modal');
    const deleteModal = document.getElementById('delete-modal');
    let pendingDeleteId = null;

    function renderUsers() {
      const q = searchInput.value.toLowerCase();
      const statusVal = filterStatus.value;
      const filtered = users.filter(u => {
        const matchesQuery = `${u.nombre} ${u.apellido} ${u.nDoc} ${u.correo}`.toLowerCase().includes(q);
        const matchesStatus = statusVal === 'all' || String(u.estado) === statusVal;
        return matchesQuery && matchesStatus;
      });

      tbody.innerHTML = filtered.map(u => `
        <tr class="hover:bg-light-surface-container-low/60 transition-colors duration-state-change">
          <td class="px-4 py-3.5 tabular-nums"><span class="font-label text-label-md text-light-on-surface-variant">#${u.id}</span></td>
          <td class="px-4 py-3.5 tabular-nums"><span class="font-label text-label-md text-light-on-surface">${u.tDoc} ${u.nDoc}</span></td>
          <td class="px-4 py-3.5">
            <div class="flex flex-col">
              <span class="font-body text-body-md text-light-on-surface font-medium">${u.nombre} ${u.apellido}</span>
              <span class="font-body text-body-sm text-light-on-surface-variant">${u.direccion}</span>
            </div>
          </td>
          <td class="px-4 py-3.5">
            <div class="flex flex-col">
              <span class="font-body text-body-sm text-light-on-surface">${u.correo}</span>
              <span class="font-label text-label-sm text-light-on-surface-variant tabular-nums">${u.telefono}</span>
            </div>
          </td>
          <td class="px-4 py-3.5">
            <div class="flex flex-col">
              <span class="font-body text-body-sm text-light-on-surface">${rolesMap[u.idRol] || 'Rol ' + u.idRol}</span>
              <span class="font-body text-body-sm text-light-on-surface-variant">${u.tipo}</span>
            </div>
          </td>
          <td class="px-4 py-3.5">
            ${u.estado
              ? '<span role="status" class="inline-flex items-center gap-1.5 rounded-full bg-success-container text-on-success-container px-3 py-1"><span class="w-1.5 h-1.5 rounded-full bg-success-green"></span><span class="font-label text-label-sm">Activo</span></span>'
              : '<span role="status" class="inline-flex items-center gap-1.5 rounded-full bg-light-error-container text-light-on-error-container px-3 py-1"><span class="w-1.5 h-1.5 rounded-full bg-error-red"></span><span class="font-label text-label-sm">Inactivo</span></span>'}
          </td>
          <td class="px-4 py-3.5 text-right">
            <div class="inline-flex items-center gap-1">
              <button type="button" data-action="edit-user" data-id="${u.id}" aria-label="Editar usuario ${u.nombre}" class="inline-flex items-center justify-center w-8 h-8 rounded text-light-primary hover:bg-light-primary-tint">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">edit</span>
              </button>
              <button type="button" data-action="delete-user" data-id="${u.id}" aria-label="Eliminar usuario ${u.nombre}" class="inline-flex items-center justify-center w-8 h-8 rounded text-light-error hover:bg-light-error-container">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
              </button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="7" class="px-4 py-8 text-center font-body text-body-md text-light-on-surface-variant">No se encontraron usuarios con ese criterio.</td></tr>';
    }

    document.getElementById('btn-new-user').addEventListener('click', () => {
      document.getElementById('user-modal-title').textContent = 'Nuevo usuario';
      document.getElementById('user-form').reset();
      document.getElementById('field-id').value = '';
      userModal.showModal();
    });

    window.openEditUser = (id) => {
      const u = users.find(x => x.id === id);
      if (!u) return;
      document.getElementById('user-modal-title').textContent = `Editar usuario #${u.id}`;
      document.getElementById('field-id').value = u.id;
      document.getElementById('field-tdoc').value = u.tDoc;
      document.getElementById('field-ndoc').value = u.nDoc;
      document.getElementById('field-nombre').value = u.nombre;
      document.getElementById('field-apellido').value = u.apellido;
      document.getElementById('field-direccion').value = u.direccion;
      document.getElementById('field-correo').value = u.correo;
      document.getElementById('field-telefono').value = u.telefono;
      document.getElementById('field-tipo').value = u.tipo;
      document.getElementById('field-rol').value = String(u.idRol);
      document.getElementById('field-estado').value = String(u.estado);
      userModal.showModal();
    };

    window.openDeleteUser = (id) => {
      const u = users.find(x => x.id === id);
      if (!u) return;
      pendingDeleteId = id;
      document.getElementById('delete-modal-desc').textContent = `¿Está seguro de eliminar a ${u.nombre} ${u.apellido} (${u.tDoc} ${u.nDoc})?`;
      deleteModal.showModal();
    };

    document.getElementById('user-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const idVal = document.getElementById('field-id').value;
      const payload = {
        id: idVal ? Number(idVal) : Math.max(100, ...users.map(u => u.id)) + 1,
        tDoc: document.getElementById('field-tdoc').value,
        nDoc: document.getElementById('field-ndoc').value,
        nombre: document.getElementById('field-nombre').value,
        apellido: document.getElementById('field-apellido').value,
        direccion: document.getElementById('field-direccion').value,
        correo: document.getElementById('field-correo').value,
        telefono: document.getElementById('field-telefono').value,
        tipo: document.getElementById('field-tipo').value,
        idRol: Number(document.getElementById('field-rol').value),
        estado: document.getElementById('field-estado').value === 'true'
      };
      if (idVal) {
        users = users.map(u => u.id === payload.id ? payload : u);
      } else {
        users = [payload, ...users];
      }
      userModal.close();
      renderUsers();
    });

    document.getElementById('close-user-modal').addEventListener('click', () => userModal.close());
    document.getElementById('cancel-user-modal').addEventListener('click', () => userModal.close());
    document.getElementById('cancel-delete').addEventListener('click', () => deleteModal.close());
    document.getElementById('confirm-delete').addEventListener('click', () => {
      if (pendingDeleteId !== null) {
        users = users.filter(u => u.id !== pendingDeleteId);
        pendingDeleteId = null;
        renderUsers();
      }
      deleteModal.close();
    });

    searchInput.addEventListener('input', renderUsers);
    filterStatus.addEventListener('change', renderUsers);
    renderUsers();

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === 'edit-user') openEditUser(id);
  if (button.dataset.action === 'delete-user') openDeleteUser(id);
});
