// utils.js - Utility functions and common UI components
const Utils = {
  formatPrice(price) {
    return new Intl.NumberFormat('fr-MA', {
      maximumFractionDigits: 0
    }).format(price) + ' DH';
  },

  formatDate(dateString) {
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(dateString));
  },

  // Favorites Management
  toggleFavorite(propertyId) {
    let favorites = this.getFavorites();
    const index = favorites.indexOf(propertyId);
    
    if (index === -1) {
      favorites.push(propertyId);
    } else {
      favorites.splice(index, 1);
    }
    
    localStorage.setItem('immo_favorites', JSON.stringify(favorites));
    
    // Dispatch event so UI can update
    document.dispatchEvent(new CustomEvent('favorites-updated', { detail: { favorites, propertyId } }));
    return index === -1; // true if added, false if removed
  },

  getFavorites() {
    const favs = localStorage.getItem('immo_favorites');
    return favs ? JSON.parse(favs) : [];
  },
  
  isFavorite(propertyId) {
    return this.getFavorites().includes(propertyId);
  },

  // UI Components generation
  createPropertyCard(property, agent = null) {
    const isFav = this.isFavorite(property.id);
    const agentName = agent ? agent.name : 'Agent Immobilier';
    const image = property.images && property.images.length > 0 ? property.images[0] : 'https://picsum.photos/seed/placeholder/800/600';
    
    return `
      <div class="card property-card" data-id="${property.id}">
        <div class="card-image-wrapper">
          <img src="${image}" alt="${property.title}" class="card-image" loading="lazy">
          <div class="card-badges">
            <span class="badge badge-blue">${property.category}</span>
            <span class="badge badge-green">${property.type}</span>
          </div>
          <button class="btn-icon btn-favorite ${isFav ? 'active' : ''}" style="position: absolute; top: 8px; right: 8px; z-index: 10;" onclick="Utils.handleFavoriteClick(event, ${property.id})" title="Ajouter aux favoris">
            <svg class="icon" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          </button>
        </div>
        <div class="card-content">
          <div class="card-price">${this.formatPrice(property.price)}</div>
          <h3 class="card-title" title="${property.title}">${property.title}</h3>
          <div class="card-address">
            <svg class="icon" style="width: 16px; height: 16px;" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            ${property.city}, ${property.address}
          </div>
          <div class="card-features">
            <div class="card-feature" title="Surface">
              <svg class="icon" style="width: 16px; height: 16px;" viewBox="0 0 24 24"><path d="M4 4h16v16H4z"></path><path d="M4 12h16"></path><path d="M12 4v16"></path></svg>
              ${property.surface} m²
            </div>
            <div class="card-feature" title="Chambres">
              <svg class="icon" style="width: 16px; height: 16px;" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
              ${property.bedrooms} ch
            </div>
            <div class="card-feature" title="Salles de bain">
              <svg class="icon" style="width: 16px; height: 16px;" viewBox="0 0 24 24"><path d="M2 12h20"></path><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><path d="M10 8V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2"></path></svg>
              ${property.bathrooms} sdb
            </div>
          </div>
          <div style="margin-top: 16px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-border); padding-top: 12px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              ${agent && agent.logoUrl ? `<img src="${agent.logoUrl}" alt="${agent.agency}" style="width: 24px; height: 24px; border-radius: 4px; object-fit: contain; background: white; border: 1px solid var(--color-border);">` : `<svg class="icon text-muted" style="width: 20px; height: 20px;" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`}
              <div style="display: flex; flex-direction: column; line-height: 1.2;">
                <span class="text-xs text-primary font-medium">${agentName}</span>
                ${agent ? `<span class="text-xs text-muted" style="font-size: 10px;">${agent.agency}</span>` : ''}
              </div>
            </div>
            <a href="property-details.html?id=${property.id}" class="btn btn-primary" style="padding: 6px 12px; font-size: 12px;">Voir détails</a>
          </div>
        </div>
      </div>
    `;
  },
  
  createAgentCard(agent) {
    return `
      <div class="card" style="text-align: center; padding: var(--space-4);">
        <img src="${agent.avatarUrl || 'https://ui-avatars.com/api/?name='+agent.name}" alt="${agent.name}" style="width: 80px; height: 80px; border-radius: var(--radius-full); margin: 0 auto var(--space-3); object-fit: cover; border: 2px solid var(--color-border);">
        <h3 class="text-lg font-semibold">${agent.name}</h3>
        <p class="text-sm text-muted mb-3">${agent.agency}</p>
        <div style="display: flex; justify-content: center; gap: var(--space-4); margin-bottom: var(--space-4);">
          <div style="text-align: center;">
            <div class="text-lg font-bold text-primary">${agent.propertiesCount}</div>
            <div class="text-xs text-muted">Biens</div>
          </div>
          <div style="text-align: center;">
            <div class="text-lg font-bold ${agent.status === 'Actif' ? 'text-accent' : 'text-error'}">${agent.status}</div>
            <div class="text-xs text-muted">Statut</div>
          </div>
        </div>
        <div style="display: flex; justify-content: center; gap: var(--space-2);">
          <a href="mailto:${agent.email}" class="btn-icon" title="Email"><svg class="icon" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></a>
          <a href="tel:${agent.phone}" class="btn-icon" title="Téléphone"><svg class="icon" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></a>
        </div>
      </div>
    `;
  },

  handleFavoriteClick(event, propertyId) {
    event.preventDefault();
    event.stopPropagation();
    
    const btn = event.currentTarget;
    const isAdded = this.toggleFavorite(propertyId);
    
    if (isAdded) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  },

  // Form validation helper
  validateForm(formElement) {
    let isValid = true;
    const requiredInputs = formElement.querySelectorAll('[required]');
    
    requiredInputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--color-error)';
        // Optional: Add error message element
      } else {
        input.style.borderColor = '';
      }
    });
    
    return isValid;
  },
  
  // URL Params helper
  getURLParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  }
};
