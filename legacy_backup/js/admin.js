// admin.js - Admin dashboard logic
const AdminManager = {
  init() {
    this.tableBody = document.getElementById('admin-properties-tbody');
    if (!this.tableBody) return;

    document.addEventListener('data-ready', () => {
      this.renderDashboard();
    });
  },

  renderDashboard() {
    this.updateStats();
    this.renderTable();
  },

  updateStats() {
    const properties = DataStore.properties;
    const agents = DataStore.agents;
    
    const approved = properties.filter(p => p.status === 'APPROVED').length;
    const pending = properties.filter(p => p.status === 'PENDING').length;
    
    // Safely update DOM elements if they exist
    const setStat = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    
    setStat('stat-total-properties', properties.length);
    setStat('stat-approved', approved);
    setStat('stat-pending', pending);
    setStat('stat-agents', agents.length);
  },

  renderTable() {
    if (!this.tableBody) return;
    
    let html = '';
    
    // Sort pending first, then newest
    const sortedProperties = [...DataStore.properties].sort((a, b) => {
      if (a.status === 'PENDING' && b.status !== 'PENDING') return -1;
      if (b.status === 'PENDING' && a.status !== 'PENDING') return 1;
      return new Date(b.publishedAt) - new Date(a.publishedAt);
    });

    sortedProperties.forEach(property => {
      const agent = DataStore.getAgentById(property.agentId);
      const agentName = agent ? agent.name : 'Inconnu';
      const image = property.images && property.images.length > 0 ? property.images[0] : 'https://picsum.photos/seed/placeholder/800/600';
      
      let statusClass = '';
      let statusLabel = '';
      
      switch (property.status) {
        case 'APPROVED': statusClass = 'status-approved'; statusLabel = 'Approuvé'; break;
        case 'PENDING': statusClass = 'status-pending'; statusLabel = 'En attente'; break;
        case 'REJECTED': statusClass = 'status-rejected'; statusLabel = 'Rejeté'; break;
      }

      html += `
        <tr>
          <td><img src="${image}" class="table-image" alt="Aperçu"></td>
          <td class="font-semibold text-primary" style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${property.title}">${property.title}</td>
          <td>${agentName}</td>
          <td>${property.category}</td>
          <td class="font-semibold">${Utils.formatPrice(property.price)}</td>
          <td>${property.city}</td>
          <td><span class="status-badge ${statusClass}">${statusLabel}</span></td>
          <td>${Utils.formatDate(property.publishedAt)}</td>
          <td>
            <div style="display: flex; gap: 4px;">
              <button class="btn-icon" title="Approuver" onclick="AdminManager.changeStatus(${property.id}, 'APPROVED')" ${property.status === 'APPROVED' ? 'disabled style="opacity: 0.5;"' : ''}>
                <svg class="icon text-accent" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
              </button>
              <button class="btn-icon" title="Rejeter" onclick="AdminManager.changeStatus(${property.id}, 'REJECTED')" ${property.status === 'REJECTED' ? 'disabled style="opacity: 0.5;"' : ''}>
                <svg class="icon text-error" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
              <button class="btn-icon" title="Supprimer" onclick="AdminManager.deleteProperty(${property.id})">
                <svg class="icon" viewBox="0 0 24 24"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    this.tableBody.innerHTML = html;
  },

  changeStatus(id, newStatus) {
    if (confirm(`Voulez-vous vraiment changer le statut de ce bien en ${newStatus} ?`)) {
      if (DataStore.updatePropertyStatus(id, newStatus)) {
        this.renderDashboard();
      }
    }
  },

  deleteProperty(id) {
    if (confirm('Voulez-vous vraiment supprimer ce bien ? Cette action est irréversible.')) {
      if (DataStore.deleteProperty(id)) {
        this.renderDashboard();
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  AdminManager.init();
});
