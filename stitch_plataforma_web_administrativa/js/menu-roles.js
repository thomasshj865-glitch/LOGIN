const rolesMap = { 1: 'Administrador', 2: 'Coordinador Logístico', 3: 'Conductor', 4: 'Auditor' };
    let menus = [
      { id: 1, nombre: 'Panel Principal', idRol: 1, estado: true },
      { id: 2, nombre: 'Gestión de Usuarios', idRol: 1, estado: true },
      { id: 3, nombre: 'Gestión de Roles', idRol: 1, estado: true },
      { id: 4, nombre: 'Despachos y Rutas', idRol: 2, estado: true },
      { id: 5, nombre: 'Manifiesto de Carga', idRol: 3, estado: true },
      { id: 6, nombre: 'Reportes de Auditoría', idRol: 4, estado: false }
    ];

    const tbody = document.getElementById('menus-tbody');
    const searchInput = document.getElementById('search-menus');
    const filterRole = document.getElementById('filter-role');
    const menuModal = document.getElementById('menu-modal');
    const deleteModal = document.getElementById('delete-menu-modal');
    let pendingDeleteId = null;

    function renderMenus() {
      const q = searchInput.value.toLowerCase();
      const roleVal = filterRole.value;
      const filtered = menus.filter(m => {
        const matchesQuery = m.nombre.toLowerCase().includes(q);
        const matchesRole = roleVal === 'all' || String(m.idRol) === roleVal;
        return matchesQuery && matchesRole;
      });

      tbody.innerHTML = filtered.map(m => `
        <tr class="hover:bg-light-surface-container-low/60 transition-colors duration-state-change">
          <td class="px-4 py-3.5 tabular-nums"><span class="font-label text-label-md text-light-on-surface-variant">#${m.id}</span></td>
          <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface font-medium">${m.nombre}</span></td>
          <td class="px-4 py-3.5"><span class="font-body text-body-sm text-light-on-surface-variant">${m.idRol} — ${rolesMap[m.idRol] || 'Rol ' + m.idRol}</span></td>
          <td class="px-4 py-3.5">
            ${m.estado
              ? '<span role="status" class="inline-flex items-center gap-1.5 rounded-full bg-success-container text-on-success-container px-3 py-1"><span class="w-1.5 h-1.5 rounded-full bg-success-green"></span><span class="font-label text-label-sm">Activo</span></span>'
              : '<span role="status" class="inline-flex items-center gap-1.5 rounded-full bg-light-error-container text-light-on-error-container px-3 py-1"><span class="w-1.5 h-1.5 rounded-full bg-error-red"></span><span class="font-label text-label-sm">Inactivo</span></span>'}
          </td>
          <td class="px-4 py-3.5 text-right">
            <div class="inline-flex items-center gap-1">
              <button type="button" data-action="edit-menu" data-id="${m.id}" aria-label="Editar menú ${m.nombre}" class="inline-flex items-center justify-center w-8 h-8 rounded text-light-primary hover:bg-light-primary-tint">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">edit</span>
              </button>
              <button type="button" data-action="delete-menu" data-id="${m.id}" aria-label="Eliminar menú ${m.nombre}" class="inline-flex items-center justify-center w-8 h-8 rounded text-light-error hover:bg-light-error-container">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
              </button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="5" class="px-4 py-8 text-center font-body text-body-md text-light-on-surface-variant">No se encontraron menús con ese criterio.</td></tr>';
    }

    document.getElementById('btn-new-menu').addEventListener('click', () => {
      document.getElementById('menu-modal-title').textContent = 'Nuevo menú por rol';
      document.getElementById('menu-form').reset();
      document.getElementById('menu-id').value = '';
      menuModal.showModal();
    });

    window.openEditMenu = (id) => {
      const m = menus.find(x => x.id === id);
      if (!m) return;
      document.getElementById('menu-modal-title').textContent = `Editar menú #${m.id}`;
      document.getElementById('menu-id').value = m.id;
      document.getElementById('menu-nombre').value = m.nombre;
      document.getElementById('menu-rol').value = String(m.idRol);
      document.getElementById('menu-estado').value = String(m.estado);
      menuModal.showModal();
    };

    window.openDeleteMenu = (id) => {
      const m = menus.find(x => x.id === id);
      if (!m) return;
      pendingDeleteId = id;
      document.getElementById('delete-menu-desc').textContent = `¿Está seguro de eliminar el menú "${m.nombre}" del rol ${rolesMap[m.idRol]}?`;
      deleteModal.showModal();
    };

    document.getElementById('menu-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const idVal = document.getElementById('menu-id').value;
      const payload = {
        id: idVal ? Number(idVal) : Math.max(0, ...menus.map(m => m.id)) + 1,
        nombre: document.getElementById('menu-nombre').value,
        idRol: Number(document.getElementById('menu-rol').value),
        estado: document.getElementById('menu-estado').value === 'true'
      };
      if (idVal) {
        menus = menus.map(m => m.id === payload.id ? payload : m);
      } else {
        menus = [...menus, payload];
      }
      menuModal.close();
      renderMenus();
    });

    document.getElementById('close-menu-modal').addEventListener('click', () => menuModal.close());
    document.getElementById('cancel-menu-modal').addEventListener('click', () => menuModal.close());
    document.getElementById('cancel-delete-menu').addEventListener('click', () => deleteModal.close());
    document.getElementById('confirm-delete-menu').addEventListener('click', () => {
      if (pendingDeleteId !== null) {
        menus = menus.filter(m => m.id !== pendingDeleteId);
        pendingDeleteId = null;
        renderMenus();
      }
      deleteModal.close();
    });

    searchInput.addEventListener('input', renderMenus);
    filterRole.addEventListener('change', renderMenus);
    renderMenus();

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === 'edit-menu') openEditMenu(id);
  if (button.dataset.action === 'delete-menu') openDeleteMenu(id);
});
