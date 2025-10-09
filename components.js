// Leverageb Polymer.js Components - Production Optimized
// Game Card Component with Shadow DOM
class GameCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._gameId = null;
    this._gameName = null;
    this._gameImage = null;
  }

  static get observedAttributes() {
    return ['game-id', 'game-name', 'game-image', 'game-iframe'];
  }

  connectedCallback() {
    this.render();
    this.addEventListeners();
  }

  disconnectedCallback() {
    this.removeEventListeners();
  }

  render() {
    const gameId = this.getAttribute('game-id');
    const gameName = this.getAttribute('game-name');
    const gameImage = this.getAttribute('game-image');
    
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 1.5rem;
          text-align: center;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          will-change: transform;
        }

        :host(:hover) {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 255, 255, 0.3);
          border-color: #00ffff;
        }

        :host::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.1), transparent);
          transition: left 0.5s ease;
        }

        :host(:hover)::before {
          left: 100%;
        }

        .game-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 1rem;
          transition: all 0.3s ease;
          loading: lazy;
        }

        :host(:hover) .game-image {
          filter: brightness(1.2) drop-shadow(0 0 20px #0080ff);
        }

        .game-name {
          font-size: 1.3rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #ff00ff;
          text-shadow: 0 0 10px #ff00ff;
          font-family: 'Courier New', monospace;
        }

        .play-button {
          background: linear-gradient(45deg, #40e0d0, #0080ff);
          color: #ffffff;
          border: none;
          padding: 0.8rem 1.5rem;
          border-radius: 25px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          animation: buttonFlicker 3s infinite;
          font-family: 'Courier New', monospace;
          will-change: transform;
        }

        @keyframes buttonFlicker {
          0%, 90%, 100% { opacity: 1; }
          95% { opacity: 0.8; }
        }

        .play-button:hover {
          transform: scale(1.1);
          box-shadow: 0 0 25px #40e0d0;
        }

        .play-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .play-button:focus {
          outline: 2px solid #00ffff;
          outline-offset: 2px;
        }
      </style>
      
      <img src="${gameImage}" alt="${gameName}" class="game-image" loading="lazy" decoding="async">
      <h3 class="game-name">${gameName}</h3>
      <button class="play-button" data-game-id="${gameId}" aria-label="Play ${gameName}">Play Now</button>
    `;
  }

  addEventListeners() {
    const playButton = this.shadowRoot.querySelector('.play-button');
    if (playButton) {
      this._playButtonHandler = (e) => {
        e.stopPropagation();
        const gameId = e.target.getAttribute('data-game-id');
        this.dispatchEvent(new CustomEvent('game-selected', {
          detail: { gameId },
          bubbles: true,
          composed: true
        }));
      };
      playButton.addEventListener('click', this._playButtonHandler);
    }
  }

  removeEventListeners() {
    const playButton = this.shadowRoot.querySelector('.play-button');
    if (playButton && this._playButtonHandler) {
      playButton.removeEventListener('click', this._playButtonHandler);
    }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
      this.addEventListeners();
    }
  }
}

// Age Verification Component with Shadow DOM
class AgeVerification extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.addEventListeners();
  }

  disconnectedCallback() {
    this.removeEventListeners();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.95);
          z-index: 3000;
          backdrop-filter: blur(10px);
        }

        .age-modal-content {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: #1a1a2e;
          border: 3px solid #ff00ff;
          border-radius: 25px;
          padding: 3rem;
          text-align: center;
          max-width: 500px;
          width: 90%;
          box-shadow: 0 0 50px rgba(255, 0, 255, 0.5);
          font-family: 'Courier New', monospace;
        }

        h2 {
          color: #ff00ff;
          font-size: 2rem;
          margin-bottom: 1rem;
          text-shadow: 0 0 15px #ff00ff;
        }

        p {
          color: #b0b0b0;
          margin-bottom: 2rem;
          font-size: 1.1rem;
        }

        .age-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .age-button {
          padding: 1rem 2rem;
          border: none;
          border-radius: 25px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.1rem;
          font-family: 'Courier New', monospace;
          will-change: transform;
        }

        .age-confirm {
          background: linear-gradient(45deg, #00ffff, #0080ff);
          color: #ffffff;
        }

        .age-confirm:hover {
          box-shadow: 0 0 25px #00ffff;
          transform: scale(1.05);
        }

        .age-confirm:focus {
          outline: 2px solid #00ffff;
          outline-offset: 2px;
        }

        .age-deny {
          background: linear-gradient(45deg, #ff4444, #cc0000);
          color: #ffffff;
        }

        .age-deny:hover {
          box-shadow: 0 0 25px #ff4444;
          transform: scale(1.05);
        }

        .age-deny:focus {
          outline: 2px solid #ff4444;
          outline-offset: 2px;
        }

        @media (max-width: 768px) {
          .age-modal-content {
            padding: 2rem;
            margin: 1rem;
          }
          
          .age-buttons {
            flex-direction: column;
          }
          
          .age-button {
            width: 100%;
          }
        }
      </style>
      
      <div class="age-modal-content" role="dialog" aria-labelledby="age-title" aria-describedby="age-desc">
        <h2 id="age-title">🔞 Age Verification Required</h2>
        <p id="age-desc">You must be 18 or older to access this cyber social. This site contains simulated gambling content for entertainment purposes only.</p>
        <div class="age-buttons">
          <button class="age-button age-confirm" aria-label="Confirm I am 18 or older">I am 18+</button>
          <button class="age-button age-deny" aria-label="I am under 18 years old">I am under 18</button>
        </div>
      </div>
    `;
  }

  addEventListeners() {
    const confirmButton = this.shadowRoot.querySelector('.age-confirm');
    const denyButton = this.shadowRoot.querySelector('.age-deny');

    if (confirmButton) {
      this._confirmHandler = () => {
        this.dispatchEvent(new CustomEvent('age-confirmed', {
          bubbles: true,
          composed: true
        }));
      };
      confirmButton.addEventListener('click', this._confirmHandler);
    }

    if (denyButton) {
      this._denyHandler = () => {
        this.dispatchEvent(new CustomEvent('age-denied', {
          bubbles: true,
          composed: true
        }));
      };
      denyButton.addEventListener('click', this._denyHandler);
    }
  }

  removeEventListeners() {
    const confirmButton = this.shadowRoot.querySelector('.age-confirm');
    const denyButton = this.shadowRoot.querySelector('.age-deny');

    if (confirmButton && this._confirmHandler) {
      confirmButton.removeEventListener('click', this._confirmHandler);
    }

    if (denyButton && this._denyHandler) {
      denyButton.removeEventListener('click', this._denyHandler);
    }
  }

  show() {
    this.style.display = 'block';
    this.setAttribute('aria-hidden', 'false');
  }

  hide() {
    this.style.display = 'none';
    this.setAttribute('aria-hidden', 'true');
  }
}

// Register custom elements with error handling
try {
  customElements.define('game-card', GameCard);
  customElements.define('age-verification', AgeVerification);
} catch (error) {
  console.error('Failed to register custom elements:', error);
}

// Export for testing and external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GameCard, AgeVerification };
}
