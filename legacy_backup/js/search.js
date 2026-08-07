// search.js - Handles search and filtering logic for properties page
const SearchManager = {
  init() {
    this.form = document.getElementById('search-form');
    this.resultsContainer = document.getElementById('properties-grid');
    this.resultsCount = document.getElementById('results-count');
    
    if (!this.form || !this.resultsContainer) return;

    // Listen for data ready
    document.addEventListener('data-ready', () => {
      this.populateFilters();
      this.handleSearch();
    });

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSearch();
    });

    // Auto-search on select change
    const selects = this.form.querySelectorAll('select');
    selects.forEach(select => {
      select.addEventListener('change', () => this.handleSearch());
    });
  },

  populateFilters() {
    // Populate cities
    const citySelect = document.getElementById('filter-city');
    if (citySelect) {
      DataStore.getCities().forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
      });
    }
  },

  getFilters() {
    const filters = {};
    const formData = new FormData(this.form);
    
    for (let [key, value] of formData.entries()) {
      if (value) filters[key] = value;
    }
    
    return filters;
  },

  handleSearch() {
    const filters = this.getFilters();
    const properties = DataStore.getProperties(filters);
    
    this.renderResults(properties);
  },

  renderResults(properties) {
    if (!this.resultsContainer) return;
    
    if (this.resultsCount) {
      this.resultsCount.textContent = `${properties.length} bien${properties.length > 1 ? 's' : ''} trouvé${properties.length > 1 ? 's' : ''}`;
    }

    if (properties.length === 0) {
      this.resultsContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px; background: var(--color-surface); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
          <svg class="icon text-muted" style="width: 48px; height: 48px; margin: 0 auto 16px;" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <h3 class="text-xl font-semibold mb-2">Aucun bien trouvé</h3>
          <p class="text-muted">Essayez de modifier vos critères de recherche.</p>
          <button type="button" class="btn btn-outline mt-4" onclick="document.getElementById('search-form').reset(); SearchManager.handleSearch();">Réinitialiser les filtres</button>
        </div>
      `;
      return;
    }

    // Add skeleton animation briefly for premium feel
    this.resultsContainer.style.opacity = '0.5';
    
    setTimeout(() => {
      let html = '';
      properties.forEach(property => {
        const agent = DataStore.getAgentById(property.agentId);
        html += Utils.createPropertyCard(property, agent);
      });
      
      this.resultsContainer.innerHTML = html;
      this.resultsContainer.style.opacity = '1';
    }, 300);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  SearchManager.init();
});
