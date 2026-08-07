// agent.js - Agent dashboard logic
const AgentManager = {
  // Hardcoded agent ID for simulation
  currentAgentId: 1,

  init() {
    this.tableBody = document.getElementById('agent-properties-tbody');
    if (!this.tableBody) return;

    document.addEventListener('data-ready', () => {
      this.renderDashboard();
    });
  },

  renderDashboard() {
    this.updateStats();
    this.renderTable();
    this.renderProfile();
  },

  updateStats() {
    const properties = DataStore.properties.filter(p => p.agentId === this.currentAgentId);
    
    const approved = properties.filter(p => p.status === 'APPROVED').length;
    const pending = properties.filter(p => p.status === 'PENDING').length;
    const views = properties.length * 142; // Fake views data
    
    const setStat = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    
    setStat('stat-my-properties', properties.length);
    setStat('stat-my-approved', approved);
    setStat('stat-my-pending', pending);
    setStat('stat-my-views', views);
  },

  renderProfile() {
    const agent = DataStore.getAgentById(this.currentAgentId);
    if (!agent) return;
    
    const nameEl = document.getElementById('profile-name');
    const agencyEl = document.getElementById('profile-agency');
    const avatarEl = document.getElementById('profile-avatar');
    
    if (nameEl) nameEl.textContent = agent.name;
    if (agencyEl) agencyEl.textContent = agent.agency;
    if (avatarEl) avatarEl.src = agent.avatarUrl || `https://ui-avatars.com/api/?name=${agent.name}`;
  },

  renderTable() {
    if (!this.tableBody) return;
    
    let html = '';
    
    const myProperties = DataStore.properties.filter(p => p.agentId === this.currentAgentId);
    myProperties.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

    if (myProperties.length === 0) {
      this.tableBody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 32px;">Aucun bien trouvé. Commencez par ajouter une propriété.</td></tr>';
      return;
    }

    myProperties.forEach(property => {
      const image = property.images && property.images.length > 0 ? property.images[0] : 'https://picsum.photos/seed/placeholder/800/600';
      
      let statusClass = '';
      let statusLabel = '';
      
      switch (property.status) {
        case 'APPROVED': statusClass = 'status-approved'; statusLabel = 'En ligne'; break;
        case 'PENDING': statusClass = 'status-pending'; statusLabel = 'En modération'; break;
        case 'REJECTED': statusClass = 'status-rejected'; statusLabel = 'Rejeté'; break;
      }

      html += `
        <tr>
          <td><img src="${image}" class="table-image" alt="Aperçu"></td>
          <td class="font-semibold text-primary" style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${property.title}">${property.title}</td>
          <td>${property.category}</td>
          <td class="font-semibold">${Utils.formatPrice(property.price)}</td>
          <td><span class="status-badge ${statusClass}">${statusLabel}</span></td>
          <td>${Utils.formatDate(property.publishedAt)}</td>
          <td>
            <div style="display: flex; gap: 4px;">
              <a href="property-form.html?id=${property.id}" class="btn-icon" title="Modifier">
                <svg class="icon text-primary" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </a>
              <button class="btn-icon" title="Supprimer" onclick="AgentManager.deleteProperty(${property.id})">
                <svg class="icon text-error" viewBox="0 0 24 24"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    this.tableBody.innerHTML = html;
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
  AgentManager.init();
});
