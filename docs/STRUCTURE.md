# 🗂️ MÉDÉLIUM - Structure Organisée

```
medelium_web/
│
├── 📄 index.html                 # Page d'accueil
├── 📄 monde.html                 # Univers et lore
├── 📄 chroniques.html            # Histoires épiques
├── 📄 regles.html                # Règles du serveur
├── 📄 commencer.html             # Guide de démarrage
├── 📄 communaute.html            # Discord et réseaux
├── 📄 login.html                 # Connexion
├── 📄 register.html              # Inscription
├── 📄 dashboard.html             # Admin panel
│
├── 📄 README.md                  # Documentation principale
├── 📄 CHANGELOG.md               # Historique des changements
│
├── 📁 assets/
│   ├── 📁 images/
│   │   ├── logo_medelium.png          # Logo principal
│   │   └── logo_medelium_normv.png    # Logo variant
│   └── favicon.svg                    # Icône du site
│
├── 📁 css/
│   └── style.css                 # Styles complets (1434 lignes)
│                                   • Design System
│                                   • Variables CSS
│                                   • Gaming moderne
│                                   • Border-radius subtils (4-8px)
│
├── 📁 js/
│   └── main.js                   # JavaScript principal
│                                   • Navigation mobile
│                                   • Header auto-hide
│                                   • Copy IP function
│                                   • Scroll animations
│
├── 📁 php/
│   ├── config.php                # Configuration BDD
│   ├── auth.php                  # Système auth
│   ├── login.php                 # Traitement login
│   ├── register.php              # Traitement register
│   ├── logout.php                # Déconnexion
│   └── .htaccess                 # Config Apache
│
├── 📁 sql/
│   └── database.sql              # Structure BDD
│                                   • Table users
│                                   • Indexes
│
└── 📁 docs/                      # 📚 DOCUMENTATION
    ├── README.md                 # (Ancien, déplacé ici)
    ├── INSTALLATION.md           # Guide installation
    ├── HEADER_TEMPLATE.html      # Template navbar
    └── SITE_CONTENT.md          # Documentation complète
                                   • Toutes les pages
                                   • Composants UI
                                   • Fonctionnalités
                                   • Guide complet
```

---

## 📊 Statistiques du Projet

### Fichiers par Type

| Type | Nombre | Description |
|------|--------|-------------|
| **HTML** | 9 | Pages du site |
| **CSS** | 1 | Style complet (1434 lignes) |
| **JavaScript** | 1 | Interactions |
| **PHP** | 6 | Backend + auth |
| **SQL** | 1 | Base de données |
| **Markdown** | 4 | Documentation |
| **Images** | 2 | Logos |
| **Total** | **24 fichiers** | Projet organisé |

---

## 🎨 Contenu du CSS (style.css)

### Organisation (1434 lignes)

```
1. IMPORTS (8 lignes)
   └── Google Fonts (Cinzel, Almendra, IM Fell English)

2. VARIABLES CSS (50 lignes)
   ├── Couleurs (Bleu Mystique + Or Noble)
   ├── Typographie
   ├── Spacing
   ├── Border-radius (4-8px)
   └── Transitions

3. RESET & BASE (100 lignes)
   ├── Reset universel
   ├── Body styles
   └── Typographie de base

4. HEADER STYLE HYTALE (200 lignes)
   ├── Top bar (LOGIN)
   ├── Main nav (logo + links + CTA)
   ├── Mobile menu
   └── Auto-hide au scroll

5. COMPOSANTS UI (400 lignes)
   ├── Boutons (Primary, Secondary, CTA, Ghost)
   ├── Cards (Gaming modernes)
   ├── Hero Section
   ├── Status Bar
   └── Grid Layouts

6. FORMULAIRES & AUTH (300 lignes)
   ├── Login container
   ├── Form groups
   ├── Inputs modernes
   ├── Messages (success/error)
   └── Badges

7. DASHBOARD ADMIN (200 lignes)
   ├── Stats cards
   ├── Tables
   ├── Admin navigation
   └── Settings

8. ANIMATIONS (100 lignes)
   ├── Fade in
   ├── Scroll reveal
   ├── Hover effects
   └── Keyframes

9. RESPONSIVE (76 lignes)
   ├── Mobile (< 768px)
   ├── Tablet (768-1024px)
   └── Desktop (> 1024px)
```

---

## 🎯 Design System

### Variables CSS Principales

```css
/* Couleurs */
--abyss: #0A0E14
--mystic-blue: #1FB6E1
--ancient-gold: #E6C15A

/* Typographie */
--font-title: 'Cinzel'
--font-body: 'Almendra'

/* Border-Radius (Subtils) */
--radius-small: 3px    /* Scrollbar */
--radius-button: 4px   /* Boutons */
--radius-card: 6px     /* Cards */
--radius-large: 8px    /* Containers */

/* Transitions */
--transition-fast: 200ms
--transition-smooth: 350ms
```

---

## 📱 Pages HTML

### Structure Commune

Toutes les pages partagent:

✅ **Header Hytale**
- Top bar avec LOGIN
- Logo à gauche
- Nav centrée
- CTA REJOINDRE à droite
- Menu burger responsive

✅ **Footer**
- Liens navigation
- Réseaux sociaux
- Copyright

✅ **Meta Tags**
- Description SEO
- Viewport responsive
- Charset UTF-8

### Pages Spécifiques

**Index (267 lignes)**
- Hero avec logo
- Status bar serveur
- 3 sections présentation
- CTA finale

**Monde, Chroniques, Règles, Commencer, Communauté**
- Hero personnalisé
- Contenu spécifique
- Mise en page adaptée

**Login/Register**
- Formulaires centrés
- Validation
- Messages erreur/succès

**Dashboard**
- Navigation admin
- Stats cards
- Tables utilisateurs

---

## 🔧 Backend PHP

### Structure

```
php/
├── config.php        # Connexion MySQL
│                      └── Variables BDD
│
├── auth.php          # Session management
│                      ├── Vérification login
│                      ├── Protection pages
│                      └── CSRF protection
│
├── login.php         # POST handler
│                      ├── Validation
│                      ├── bcrypt check
│                      └── Session creation
│
├── register.php      # POST handler
│                      ├── Validation formulaire
│                      ├── Hash password
│                      └── Insert BDD
│
└── logout.php        # Déconnexion
                       └── Session destroy
```

---

## 📚 Documentation (docs/)

### Fichiers

**SITE_CONTENT.md** (300+ lignes)
- Vue d'ensemble complète
- Contenu de chaque page
- Composants UI détaillés
- Guide technique
- Roadmap

**INSTALLATION.md**
- Prérequis
- Étapes installation
- Configuration
- Troubleshooting

**HEADER_TEMPLATE.html**
- Template réutilisable
- Navbar style Hytale
- À copier/coller

**README.md** (ancien)
- Introduction projet
- Quick start
- Liens utiles

---

## 🚀 Améliorations Apportées

### ✅ Organisation

- [x] Dossier `docs/` créé
- [x] Documentation déplacée
- [x] Structure claire

### ✅ Style Gaming Moderne

- [x] Border-radius subtils (4-8px)
- [x] Backdrop-filter partout
- [x] Multi-layer shadows
- [x] Ripple effects boutons
- [x] Glass morphism
- [x] Glow effects améliorés

### ✅ Documentation

- [x] SITE_CONTENT.md complet
- [x] CHANGELOG.md détaillé
- [x] README.md moderne
- [x] Ce fichier (STRUCTURE.md)

---

## 🎮 Inspiration Gaming

### Hytale
✅ Navigation épurée  
✅ Top bar minimaliste  
✅ CTA bien visible  
✅ Layout moderne  

### Paladium
✅ Couleurs vibrantes  
✅ Cards élégantes  
✅ Animations fluides  

### Médélium (Unique)
✅ Thème médiéval-fantasy  
✅ Bleu mystique + Or noble  
✅ Textures anciennes  
✅ Typographie Cinzel  

---

## 📞 Informations Serveur

**IP**: `play.medelium.fr`  
**Version**: Minecraft 1.20.1  
**Discord**: discord.gg/medelium  
**Statut**: En ligne ✅  

---

**Dernière organisation**: Décembre 2025  
**Version**: 2.0 (Gaming Moderne Organisé)  

🏰 *Dossier propre, code propre, site moderne*
