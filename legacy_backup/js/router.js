// router.js - Handles shared UI components injection (Header/Footer)
const UI = {
  headerTemplate: `
    <header class="header" id="main-header">
      <div class="container header-inner">
        <a href="index.html" style="display: flex; align-items: center; gap: 8px;">
          <div style="width: 32px; height: 32px; background: var(--color-primary); color: white; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 18px;">
            IM
          </div>
          <span class="text-xl font-bold text-primary">ImmoMarket</span>
        </a>
        
        <nav class="nav-links">
          <a href="index.html" class="nav-link">Accueil</a>
          <a href="properties.html" class="nav-link">Acheter</a>
          <a href="properties.html?type=A+Louer" class="nav-link">Louer</a>
          <a href="agents.html" class="nav-link">Agences</a>
          <a href="about.html" class="nav-link">À Propos</a>
        </nav>
        
        <div style="display: flex; gap: var(--space-2);">
          <a href="dashboard-agent.html" class="btn btn-outline" style="padding: 8px 16px;">Espace Pro</a>
          <a href="dashboard-admin.html" class="btn btn-primary" style="padding: 8px 16px;">Admin</a>
        </div>
      </div>
    </header>
  `,

  footerTemplate: `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: var(--space-4);">
              <div style="width: 32px; height: 32px; background: white; color: var(--color-primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 18px;">
                IM
              </div>
              <span class="text-xl font-bold" style="color: white;">ImmoMarket</span>
            </div>
            <p style="color: rgba(255,255,255,0.7); margin-bottom: var(--space-4); max-width: 300px;">
              La plateforme de référence pour trouver votre futur bien immobilier. Simple, rapide et sécurisée.
            </p>
          </div>
          
          <div>
            <h4 style="font-weight: 600; margin-bottom: var(--space-3); color: white;">Navigation</h4>
            <ul style="display: flex; flex-direction: column; gap: var(--space-2); color: rgba(255,255,255,0.7);">
              <li><a href="index.html">Accueil</a></li>
              <li><a href="properties.html">Biens immobiliers</a></li>
              <li><a href="agents.html">Nos agences</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style="font-weight: 600; margin-bottom: var(--space-3); color: white;">Catégories</h4>
            <ul style="display: flex; flex-direction: column; gap: var(--space-2); color: rgba(255,255,255,0.7);">
              <li><a href="properties.html?category=Appartement">Appartements</a></li>
              <li><a href="properties.html?category=Maison">Maisons & Villas</a></li>
              <li><a href="properties.html?category=Bureau">Bureaux</a></li>
              <li><a href="properties.html?category=Terrain">Terrains</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style="font-weight: 600; margin-bottom: var(--space-3); color: white;">Légal</h4>
            <ul style="display: flex; flex-direction: column; gap: var(--space-2); color: rgba(255,255,255,0.7);">
              <li><a href="#">Mentions légales</a></li>
              <li><a href="#">Politique de confidentialité</a></li>
              <li><a href="#">CGV / CGU</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} ImmoMarket. Tous droits réservés.</p>
          <div style="display: flex; gap: var(--space-3);">
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Twitter">TW</a>
            <a href="#" aria-label="LinkedIn">IN</a>
          </div>
        </div>
      </div>
    </footer>
  `,

  inject() {
    // Only inject if not on a dashboard page
    const isDashboard = window.location.pathname.includes('dashboard') || window.location.pathname.includes('form');
    
    if (!isDashboard) {
      if (!document.getElementById('main-header')) {
        document.body.insertAdjacentHTML('afterbegin', this.headerTemplate);
      }
      
      if (!document.querySelector('.footer')) {
        document.body.insertAdjacentHTML('beforeend', this.footerTemplate);
      }

      this.setupHeaderScroll();
      this.highlightActiveNav();
    }
  },

  setupHeaderScroll() {
    const header = document.getElementById('main-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  },

  highlightActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-link');
    
    links.forEach(link => {
      if (link.getAttribute('href').includes(path)) {
        link.classList.add('active');
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  UI.inject();
});
