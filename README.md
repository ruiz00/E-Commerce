
# ✦ LUXE — Boutique E-Commerce Premium
LUXE est une vitrine e-commerce moderne et épurée, spécialisée dans la vente d'articles de mode haut de gamme : **Chaussures, Montres, Vêtements et Accessoires**. Ce projet met l'accent sur une expérience utilisateur fluide, un design minimaliste et une interface responsive.

##  Fonctionnalités

- **Catalogue Dynamique** : Affichage des produits via JavaScript avec gestion de stock et badges (Promo, Nouveau, Best-seller).
- **Filtrage Avancé** : Tri par catégories (Chaussures, Montres, etc.), recherche textuelle en temps réel et tri par prix.
- **Panier Interactif** : Ajout/suppression d'articles, gestion des quantités et calcul automatique du total avec persistance des données via `localStorage`.
- **Détails Produits (Modal)** : Fenêtre modale détaillée avec affichage en deux colonnes (Image à gauche, description et prix à droite).
- **Mode Sombre / Clair** : Basculement dynamique du thème avec adaptation automatique des contrastes et des couleurs.
- **Design Responsive** : Optimisé pour tous les écrans (Mobile, Tablette, Desktop).

##  Technologies Utilisées

- **HTML5** : Structure sémantique complète.
- **CSS3** : 
    - Variables CSS pour une gestion facile des thèmes.
    - Flexbox et CSS Grid pour le layout.
    - Animations fluides et design éditorial.
- **JavaScript (Vanilla JS)** : Logique métier, manipulation du DOM et gestion du panier 
- **Google Fonts** : Utilisation de *Cormorant Garamond* (Sérif) pour le luxe et *DM Sans* (Sans-Sérif) pour la lisibilité.

##  Structure du Projet

```text
├── index.html       # Structure principale et modales
├── styles.css       # Design, thèmes et media queries
├── script.js        # Données produits, gestion du panier et filtres
└── images/          # Répertoire pour les visuels produits
```

##  Installation Rapide

1.  **Cloner le projet** :
    ```bash
    git clone https://github.com/ruiz00/E-Commerce.git
    ```
2.  **Préparer les images** : Place tes photos de produits dans un dossier nommé `images/` à la racine. Mais dans ce projet les images sont utilise depuis internet
3.  **Lancer le projet** : Ouvre simplement le fichier `index.html` dans n'importe quel navigateur moderne ou utilise l'extension *Live Server* sur VS Code.

## ⚙️ Configuration des Produits

Pour ajouter ou modifier des produits, édite le tableau `PRODUCTS` au début du fichier `script.js` :

```javascript
{
  id: 1,
  name: "Nom du produit",
  category: "chaussures", // ou "montres", "vetements", "accessoires"
  price: 150,
  image: "images/votre-image.jpg",
  desc: "Description détaillée de l'article.",
  badge: "promo", // optionnel
  badgeLabel: "-20%"
}
```

