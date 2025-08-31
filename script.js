// Classe pour créer des cartes de prix réutilisables
class PricingCard {
    constructor(title, subtitle, price, period, features, buttonLabel, isFeatured = false, onClick) {
        this.title = title;
        this.subtitle = subtitle;
        this.price = price;
        this.period = period;
        this.features = features;
        this.buttonLabel = buttonLabel;
        this.isFeatured = isFeatured;
        this.onClick = onClick;
    }

    // Méthode pour créer l'élément HTML de la carte
    createCard() {
        const card = document.createElement('div');
        card.className = `pricing-card ${this.isFeatured ? 'featured' : ''}`;
        
        // Ajouter le badge "Recommandé" si c'est une carte mise en avant
        if (this.isFeatured) {
            const badge = document.createElement('div');
            badge.className = 'featured-badge';
            badge.textContent = 'Recommandé';
            card.appendChild(badge);
        }

        card.innerHTML = `
            <div class="card-header">
                <h3 class="card-title">${this.title}</h3>
                <p class="card-subtitle">${this.subtitle}</p>
                <div class="card-price">${this.price}</div>
                <div class="card-period">${this.period}</div>
            </div>
            
            <ul class="card-features">
                ${this.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            
            <button class="card-button" data-plan="${this.title}">
                ${this.buttonLabel}
            </button>
        `;

        // Ajouter l'événement click au bouton
        const button = card.querySelector('.card-button');
        button.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleClick();
        });

        return card;
    }

    // Méthode pour gérer le clic sur le bouton
    handleClick() {
        if (this.onClick) {
            this.onClick(this);
        } else {
            // Action par défaut
            this.showSuccessMessage(`Plan ${this.title} sélectionné !`);
        }
    }

    // Méthode pour afficher un message de succès
    showSuccessMessage(message) {
        const successMsg = document.getElementById('successMessage');
        successMsg.textContent = message;
        successMsg.classList.add('show');
        
        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 3000);
    }
}

// Fonction pour créer et afficher toutes les cartes
function initializePricingCards() {
    const container = document.getElementById('pricingContainer');
    
    // Configuration des cartes de prix
    const pricingData = [
        {
            title: "Forfait de base",
            subtitle: "Parfait pour commencer",
            price: "9,99 €",
            period: "/mois",
            features: [
                "1 Go de stockage",
                "Assistance de base",
                "Toutes les fonctionnalités principales",
                "Support par email"
            ],
            buttonLabel: "Démarrer l'essai",
            isFeatured: false,
            onClick: (card) => {
                card.showSuccessMessage(`Essai gratuit démarré pour ${card.title} !`);
                // Ici vous pouvez ajouter votre logique métier
                console.log(`Plan sélectionné: ${card.title}`);
            }
        },
        {
            title: "Forfait Pro",
            subtitle: "Pour les professionnels",
            price: "19,99 €",
            period: "/mois",
            features: [
                "10 Go de stockage",
                "Assistance prioritaire",
                "Fonctionnalités avancées",
                "Support par chat",
                "Sauvegarde automatique"
            ],
            buttonLabel: "Choisir Pro",
            isFeatured: false,
            onClick: (card) => {
                card.showSuccessMessage(`Plan ${card.title} activé avec succès !`);
                // Ici vous pouvez ajouter votre logique métier
                console.log(`Plan sélectionné: ${card.title}`);
            }
        },
        {
            title: "Forfait Entreprise",
            subtitle: "Pour les grandes équipes",
            price: "49,99 €",
            period: "/mois",
            features: [
                "100 Go de stockage",
                "Support dédié 24/7",
                "Toutes les fonctionnalités",
                "API personnalisée",
                "Formation sur mesure",
                "Intégrations avancées"
            ],
            buttonLabel: "Contacter les ventes",
            isFeatured: false,
            onClick: (card) => {
                card.showSuccessMessage(`Demande envoyée pour ${card.title} !`);
                // Ici vous pouvez ajouter votre logique métier
                console.log(`Plan sélectionné: ${card.title}`);
            }
        }
    ];

    // Créer et afficher chaque carte
    pricingData.forEach(data => {
        const card = new PricingCard(
            data.title,
            data.subtitle,
            data.price,
            data.period,
            data.features,
            data.buttonLabel,
            data.isFeatured,
            data.onClick
        );
        
        const cardElement = card.createCard();
        container.appendChild(cardElement);
    });
}

// Initialiser les cartes quand la page est chargée
document.addEventListener('DOMContentLoaded', initializePricingCards);

// Exemple d'utilisation pour créer une nouvelle carte dynamiquement
function addCustomCard() {
    const container = document.getElementById('pricingContainer');
    
    const customCard = new PricingCard(
        "Forfait Personnalisé",
        "Créez votre propre plan",
        "Sur mesure",
        "/mois",
        ["Fonctionnalités personnalisées", "Support dédié", "Prix négociable"],
        "Demander un devis",
        false,
        (card) => {
            card.showSuccessMessage("Demande de devis envoyée !");
        }
    );
    
    const cardElement = customCard.createCard();
    container.appendChild(cardElement);
}

// Exposer la fonction pour une utilisation externe
window.addCustomCard = addCustomCard;