// data.js - Data management module
const DataStore = {
  properties: [],
  agents: [],
  cities: [],
  
  async init() {
    try {
      // Simulate network request delays
      const fetchJson = async (url) => {
        const res = await fetch(url);
        return res.json();
      };

      const [propertiesData, agentsData, citiesData] = await Promise.all([
        fetchJson('../data/properties.json').catch(() => []),
        fetchJson('../data/agents.json').catch(() => []),
        fetchJson('../data/cities.json').catch(() => [])
      ]);

      this.properties = propertiesData;
      this.agents = agentsData;
      this.cities = citiesData;
      
      console.log('DataStore initialized:', { 
        properties: this.properties.length, 
        agents: this.agents.length, 
        cities: this.cities.length 
      });
      
      // Dispatch an event to notify that data is ready
      document.dispatchEvent(new CustomEvent('data-ready'));
    } catch (error) {
      console.error('Error initializing DataStore:', error);
    }
  },

  getProperties(filters = {}) {
    let result = [...this.properties];
    
    // Default to only approved properties for public listing
    if (!filters.includePending) {
      result = result.filter(p => p.status === 'APPROVED');
    }

    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(kw) || 
        p.address.toLowerCase().includes(kw)
      );
    }

    if (filters.city && filters.city !== '') {
      result = result.filter(p => p.city === filters.city);
    }

    if (filters.category && filters.category !== '') {
      result = result.filter(p => p.category === filters.category);
    }

    if (filters.type && filters.type !== '') {
      result = result.filter(p => p.type === filters.type);
    }

    if (filters.minPrice) {
      result = result.filter(p => p.price >= parseInt(filters.minPrice));
    }

    if (filters.maxPrice) {
      result = result.filter(p => p.price <= parseInt(filters.maxPrice));
    }
    
    if (filters.bedrooms) {
      result = result.filter(p => p.bedrooms >= parseInt(filters.bedrooms));
    }
    
    if (filters.agentId) {
      result = result.filter(p => p.agentId === parseInt(filters.agentId));
    }

    // Sort
    if (filters.sort) {
      switch (filters.sort) {
        case 'price-asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          result.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
          break;
        case 'oldest':
          result.sort((a, b) => new Date(a.publishedAt) - new Date(b.publishedAt));
          break;
      }
    } else {
      // Default sort by newest
      result.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    }

    return result;
  },

  getPropertyById(id) {
    return this.properties.find(p => p.id === parseInt(id));
  },

  getAgents() {
    return [...this.agents];
  },

  getAgentById(id) {
    return this.agents.find(a => a.id === parseInt(id));
  },

  getCities() {
    return [...this.cities];
  },
  
  // Dashboard / Admin operations (simulated)
  addProperty(property) {
    const newProperty = {
      ...property,
      id: Math.max(...this.properties.map(p => p.id)) + 1,
      status: 'PENDING',
      publishedAt: new Date().toISOString().split('T')[0]
    };
    this.properties.push(newProperty);
    return newProperty;
  },
  
  updatePropertyStatus(id, newStatus) {
    const property = this.getPropertyById(id);
    if (property) {
      property.status = newStatus;
      return true;
    }
    return false;
  },
  
  deleteProperty(id) {
    const index = this.properties.findIndex(p => p.id === parseInt(id));
    if (index !== -1) {
      this.properties.splice(index, 1);
      return true;
    }
    return false;
  }
};

// Start initialization when script loads
document.addEventListener('DOMContentLoaded', () => {
  // We'll initialize from the page that needs it, or globally
  DataStore.init();
});
