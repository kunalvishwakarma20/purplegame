// Leverageb social Games - Main JavaScript with Polymer.js functionality

// Hash Routing System
class HashRouter {
  constructor() {
    this.routes = {
      '': this.loadHomePage.bind(this),
      'home': this.loadHomePage.bind(this),
      'contact': this.loadContactPage.bind(this),
      'privacy': this.loadPrivacyPage.bind(this),
      'terms': this.loadTermsPage.bind(this),
      'games': this.loadGamesSection.bind(this),
      'about': this.loadAboutSection.bind(this)
    };
    
    this.currentRoute = '';
    this.init();
  }
  
  init() {
    // Listen for hash changes
    window.addEventListener('hashchange', () => this.handleRoute());
    
    // Handle initial route
    this.handleRoute();
  }
  
  handleRoute() {
    const hash = window.location.hash.slice(1); // Remove #
    const route = hash.split('/')[0]; // Get first part of route
    
    if (this.routes[route]) {
      this.currentRoute = route;
      this.routes[route]();
    } else {
      // Default to home if route not found
      this.loadHomePage();
    }
  }
  
  navigateTo(route) {
    window.location.hash = `#/${route}`;
  }
  
  loadHomePage() {
    this.showPage('home');
    this.scrollToSection('');
  }
  
  loadContactPage() {
    this.showPage('contact');
  }
  
  loadPrivacyPage() {
    this.showPage('privacy');
  }
  
  loadTermsPage() {
    this.showPage('terms');
  }
  
  loadGamesSection() {
    this.showPage('home');
    setTimeout(() => this.scrollToSection('featured-games'), 100);
  }
  
  loadAboutSection() {
    this.showPage('home');
    setTimeout(() => this.scrollToSection('about'), 100);
  }
  
  showPage(pageName) {
    // Hide all page sections
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => section.style.display = 'none');
    
    // Show the requested page
    const targetSection = document.getElementById(`${pageName}-page`);
    if (targetSection) {
      targetSection.style.display = 'block';
    }
  }
  
  scrollToSection(sectionId) {
    if (sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}

// Initialize router
let router;

// Preloader functionality
function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }, 1000); // Show preloader for at least 1 second
  }
}

// Professional error handling and loading states
function showLoading(element) {
  if (element) {
    element.classList.add('loading');
  }
}

function hideLoading(element) {
  if (element) {
    element.classList.remove('loading');
  }
}

function showError(message, container = null) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error';
  errorDiv.textContent = message;
  
  if (container) {
    container.insertBefore(errorDiv, container.firstChild);
    setTimeout(() => {
      errorDiv.remove();
    }, 5000);
  } else {
    document.body.appendChild(errorDiv);
    setTimeout(() => {
      errorDiv.remove();
    }, 5000);
  }
}

function showSuccess(message, container = null) {
  const successDiv = document.createElement('div');
  successDiv.className = 'success';
  successDiv.textContent = message;
  
  if (container) {
    container.insertBefore(successDiv, container.firstChild);
    setTimeout(() => {
      successDiv.remove();
    }, 3000);
  } else {
    document.body.appendChild(successDiv);
    setTimeout(() => {
      successDiv.remove();
    }, 3000);
  }
}

// Game data
const games = [
  {
    id: 4,
    name: "Burning Wins: Classic 5 Lines",
    provider: "Playson",
    image: "https://www.playson.com/fmc/400-400/8349/ed61/7c27/burning_wins_5_lines.webp",
    iframe: "https://xplatformwl-lrs.box-int-54f2g.com/launch?key=TEST1100000&partner=playsonsite-prod&wl=pl_gate&gameName=burning_wins_mob&lang=en"
  },
  {
    id: 5,
    name: "Joker Expand: 5 Lines",
    provider: "Playson",
    image: "https://www.playson.com/fmc/400-400/af04/99bc/42b4/joker_expand_5_lines.webp",
    iframe: "https://xplatformwl-lrs.box-int-54f2g.com/launch?key=TEST1100000&partner=playsonsite-prod&wl=pl_gate&gameName=joker_expand_mob&lang=en"
  }
];

// Age verification state
let ageVerified = false;
let ageVerificationShown = false;

// Check if current page is homepage
function isHomePage() {
  const currentPath = window.location.pathname;
  return currentPath === '/' || currentPath === '/index.html' || currentPath.endsWith('/');
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Initialize hash router
  router = new HashRouter();
  
  // Initialize Polymer components
  initializePolymerComponents();
  
  // Show age verification modal only on homepage
  if (isHomePage()) {
    showAgeVerification();
  }
  
  // Initialize game modals
  initializeGameModals();
  
  // Initialize smooth scrolling
  initializeSmoothScrolling();
  
  // Initialize animations
  initializeAnimations();
  
  // Hide preloader when everything is loaded
  hidePreloader();
}

function initializePolymerComponents() {
  // Wait for custom elements to be defined
  customElements.whenDefined('game-card').then(() => {
    console.log('Game card component ready');
  });
  
  customElements.whenDefined('age-verification').then(() => {
    console.log('Age verification component ready');
  });
}

function showAgeVerification() {
  if (!ageVerificationShown) {
    const ageModal = document.getElementById('ageModal');
    if (ageModal) {
      ageModal.style.display = 'block';
      ageVerificationShown = true;
    }
  }
}

function confirmAge() {
  ageVerified = true;
  const ageModal = document.getElementById('ageModal');
  if (ageModal) {
    ageModal.style.display = 'none';
  }
  
  // Enable game interactions
  enableGameInteractions();
  
  // Open pending game modal if there is one
  if (window.pendingGameId) {
    const gameId = window.pendingGameId;
    window.pendingGameId = null;
    setTimeout(() => {
      openGameModal(gameId);
    }, 300); // Small delay for smooth transition
  }
}

function denyAge() {
  // Redirect to a safe page or show message
  document.body.innerHTML = `
    <div style="display: flex; justify-content: center; align-items: center; height: 100vh; background: #0a0a1a; color: #ff4444; text-align: center; font-family: 'Courier New', monospace;">
      <div>
        <h1 style="font-size: 3rem; margin-bottom: 2rem; text-shadow: 0 0 20px #ff4444;">Access Denied</h1>
        <p style="font-size: 1.5rem;">You must be 18 or older to access this site.</p>
        <p style="font-size: 1rem; margin-top: 2rem; color: #b0b0b0;">Please verify your age to continue.</p>
        <button onclick="location.reload()" style="margin-top: 2rem; padding: 1rem 2rem; background: linear-gradient(45deg, #ff4444, #cc0000); color: white; border: none; border-radius: 25px; font-weight: bold; cursor: pointer;">
          Try Again
        </button>
      </div>
    </div>
  `;
}

function enableGameInteractions() {
  // Enable all game buttons
  const playButtons = document.querySelectorAll('.play-button');
  playButtons.forEach(button => {
    button.disabled = false;
    button.style.opacity = '1';
  });
}

function initializeGameModals() {
  // Create game modals dynamically
  games.forEach(game => {
    createGameModal(game);
  });
}

function createGameModal(game) {
  const modalId = `gameModal${game.id}`;
  
  // Check if modal already exists
  if (document.getElementById(modalId)) {
    return;
  }
  
  const modalHTML = `
    <div id="${modalId}" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">${game.name}</h3>
          <button class="close-button" onclick="closeGameModal('${modalId}')">✕ Close</button>
        </div>
        <div class="modal-body">
          <iframe class="game-iframe" src="${game.iframe}" allowfullscreen></iframe>
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function openGameModal(gameId) {
  // Check if age verification is needed
  if (!ageVerified && isHomePage()) {
    showAgeVerification();
    // Store the gameId to open after age verification
    window.pendingGameId = gameId;
    return;
  }
  
  // Open the game modal
  const modalId = `gameModal${gameId}`;
  const modal = document.getElementById(modalId);
  
  if (modal) {
    // Show loading state
    const playButton = document.querySelector(`[data-game-id="${gameId}"] .play-button`);
    if (playButton) {
      showLoading(playButton);
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add loading effect
    const iframe = modal.querySelector('.game-iframe');
    if (iframe) {
      iframe.style.opacity = '0';
      setTimeout(() => {
        iframe.style.opacity = '1';
        iframe.style.transition = 'opacity 0.5s ease';
        
        // Hide loading state
        if (playButton) {
          hideLoading(playButton);
        }
        
        // Show success message
        showSuccess('Game loaded successfully!');
      }, 1000);
    }
  } else {
    showError('Game not found. Please try again.');
  }
}

function closeGameModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Stop iframe
    const iframe = modal.querySelector('.game-iframe');
    if (iframe) {
      iframe.src = iframe.src;
    }
  }
}

function initializeSmoothScrolling() {
  // Smooth scroll for CTA button
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
      e.preventDefault();
      const gamesSection = document.querySelector('.featured-games-section');
      if (gamesSection) {
        gamesSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  }
}

function initializeAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe elements for animation
  const animatedElements = document.querySelectorAll('.game-card, .feature-card, .about-content');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const openModals = document.querySelectorAll('.modal[style*="block"]');
    openModals.forEach(modal => {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    });
  }
});

// Handle form submission for contact page
function handleContactForm(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');
  
  // Basic validation
  if (!name || !email || !message) {
    showError('Please fill in all required fields.');
    return;
  }
  
  if (!isValidEmail(email)) {
    showError('Please enter a valid email address.');
    return;
  }
  
  // Simulate form submission
  const submitButton = event.target.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  
  submitButton.textContent = 'Sending Signal...';
  submitButton.disabled = true;
  showLoading(submitButton);
  
  setTimeout(() => {
    hideLoading(submitButton);
    submitButton.textContent = 'Signal Sent!';
    submitButton.style.background = 'linear-gradient(45deg, #00ff00, #00cc00)';
    showSuccess('Message sent successfully! We\'ll get back to you soon.');
    
    setTimeout(() => {
      submitButton.textContent = originalText;
      submitButton.disabled = false;
      submitButton.style.background = 'linear-gradient(45deg, #ff00ff, #00ffff)';
      event.target.reset();
    }, 2000);
  }, 1500);
}

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Utility function to generate game cards HTML using Polymer components
function generateGameCardsHTML() {
  return games.map(game => `
    <game-card 
      game-id="${game.id}" 
      game-name="${game.name}" 
      game-image="${game.image}" 
      game-iframe="${game.iframe}">
    </game-card>
  `).join('');
}

// Initialize neon effects
function initializeNeonEffects() {
  // Add random flicker to neon elements
  setInterval(() => {
    const neonElements = document.querySelectorAll('.neon-glow, .hero h1, .section-title');
    neonElements.forEach(el => {
      if (Math.random() < 0.1) {
        el.style.textShadow = 'none';
        setTimeout(() => {
          el.style.textShadow = '';
        }, 100);
      }
    });
  }, 2000);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  initializeNeonEffects();
  
  // Add event listeners for Polymer components
  document.addEventListener('game-selected', function(e) {
    const gameId = e.detail.gameId;
    openGameModal(gameId);
  });
  
  document.addEventListener('age-confirmed', function() {
    confirmAge();
  });
  
  document.addEventListener('age-denied', function() {
    denyAge();
  });
});

// Export functions for global access
window.openGameModal = openGameModal;
window.closeGameModal = closeGameModal;
window.confirmAge = confirmAge;
window.denyAge = denyAge;
window.handleContactForm = handleContactForm;
window.generateGameCardsHTML = generateGameCardsHTML;
