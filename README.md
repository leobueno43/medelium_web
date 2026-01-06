# 🏰 MÉDÉLIUM - Site Web Officiel

![Médélium](assets/images/logo_medelium.png)

> Un monde persistant où votre serment forge les chroniques

---

## 📋 À propos

**Médélium** est un serveur Minecraft MMO RP immersif situé dans un univers médiéval-fantasy mystique. Ce site web moderne présente l'univers, les règles et la communauté du serveur.

### ✨ Caractéristiques

- 🎮 **Design Gaming Moderne** - Inspiré de Hytale et Paladium
- 🌙 **Thème Sombre Mystique** - Bleu et or nobles
- 📱 **Entièrement Responsive** - Mobile, tablette, desktop
- ⚡ **Performance Optimisée** - Chargement rapide
- 🔐 **Système d'Authentification** - PHP + MySQL
- 🎨 **Animations Fluides** - Effets modernes et subtils

---

## 📁 Structure du Projet

```
medelium_web/
│
├── 📄 index.html              # Page d'accueil
├── 📄 monde.html              # Présentation de l'univers
├── 📄 chroniques.html         # Lore et histoires
├── 📄 regles.html             # Règles du serveur
├── 📄 commencer.html          # Guide de démarrage
├── 📄 communaute.html         # Discord et communauté
├── 📄 login.html              # Connexion
├── 📄 register.html           # Inscription
├── 📄 dashboard.html          # Panneau admin
│
├── 📁 assets/
│   ├── images/                # Logos et images
│   └── favicon.svg            # Icône du site
│
├── 📁 css/
│   └── style.css              # Feuille de styles complète
│
├── 📁 js/
│   └── main.js                # JavaScript principal
│
├── 📁 php/
│   ├── config.php             # Configuration BDD
│   ├── auth.php               # Authentification
│   ├── login.php              # Traitement connexion
│   ├── register.php           # Traitement inscription
│   └── logout.php             # Déconnexion
│
├── 📁 sql/
│   └── database.sql           # Structure base de données
│
└── 📁 docs/
    ├── SITE_CONTENT.md        # Documentation complète du contenu
    ├── INSTALLATION.md        # Guide d'installation
    └── HEADER_TEMPLATE.html   # Template navbar
```

---

## 🎨 Design System

### Palette de Couleurs

**Couleurs Sombres**
- `#0A0E14` - Abyss (fond principal)
- `#0F1419` - Deep Navy
- `#151B26` - Surface Navy

**Couleurs Signature**
- `#1FB6E1` - Mystic Blue (principal)
- `#3DB4E6` - Blue Accent
- `#7FE6FF` - Aether Blue

**Couleurs Nobles**
- `#E6C15A` - Ancient Gold
- `#C9A547` - Or Moyen

### Typographie

- **Titres**: Cinzel (élégant, médiéval)
- **Corps**: Almendra (lisible, raffiné)

### Border Radius

- **Cards**: 6px (subtil et moderne)
- **Buttons**: 4px (gaming propre)
- **Large**: 8px (hero sections)
- **Small**: 3px (scrollbar, badges)

---

## 🚀 Installation

### Prérequis

- **Serveur web**: Apache/Nginx
- **PHP**: Version 7.4+
- **MySQL**: Version 5.7+
- **Extensions PHP**: mysqli, PDO

### Étapes

1. **Cloner le projet**
   ```bash
   git clone https://github.com/votre-repo/medelium_web.git
   cd medelium_web
   ```

2. **Configuration de la base de données**
   ```bash
   mysql -u root -p < sql/database.sql
   ```

3. **Configurer PHP**
   - Éditer `php/config.php`
   - Définir vos identifiants MySQL

4. **Lancer le serveur**
   ```bash
   # Avec PHP Built-in Server
   php -S localhost:8000
   
   # Ou avec XAMPP/WAMP
   # Placer le dossier dans htdocs/
   ```

5. **Accéder au site**
   ```
   http://localhost:8000
   ```

> 📖 Guide détaillé: [docs/INSTALLATION.md](docs/INSTALLATION.md)

---

## 📖 Pages

### 🏠 Accueil (`index.html`)
- Hero avec logo et CTA
- Status serveur en temps réel
- Présentation des piliers
- Appel à l'action

### 🌍 Monde (`monde.html`)
- Histoire et lore
- Régions du royaume
- Factions disponibles
- Chronologie

### 📖 Chroniques (`chroniques.html`)
- Légendes fondatrices
- Chapitres principaux
- Récits épiques

### ⚔️ Le Serveur (`regles.html`)
- Règles de conduite
- Système de RP
- Économie et commerce
- PvP et constructions

### 🚀 Commencer (`commencer.html`)
- Guide étape par étape
- Configuration requise
- Création de personnage
- Premiers pas

### 👥 Communauté (`communaute.html`)
- Discord officiel
- Réseaux sociaux
- Staff et modération

### 🔐 Authentification
- **Login** (`login.html`) - Connexion
- **Register** (`register.html`) - Inscription
- **Dashboard** (`dashboard.html`) - Admin panel

---

## 🎯 Fonctionnalités

### Navigation Style Hytale

**Top Bar Minimaliste**
- LOGIN uniquement
- Position fixée en haut

**Main Navigation**
- Logo à gauche (55px)
- Links centrés
- CTA "REJOINDRE" à droite
- Auto-hide au scroll
- Menu burger responsive

### Composants UI Modernes

**Boutons**
- Primary: Dégradé doré noble
- Secondary: Bleu mystique avec border
- CTA: Border qui se remplit au hover
- Ghost: Transparent avec border

**Cards**
- Background dégradé subtil
- Border bleu lumineux
- Hover: Lift + glow effect
- Backdrop blur moderne

**Status Bar**
- Statut serveur (online/offline)
- Joueurs connectés
- Version Minecraft
- IP serveur (click to copy)

### Animations

- Fade in au chargement
- Scroll reveal
- Hover glow effects
- Ripple sur CTA button
- Smooth transitions

---

## 🛠️ Technologies

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne, variables CSS, gradients
- **Vanilla JavaScript** - Navigation, animations
- **PHP** - Backend, authentification
- **MySQL** - Base de données utilisateurs

---

## 📱 Responsive

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

### Adaptations

✅ Menu burger mobile  
✅ Stack vertical des cards  
✅ Touch-friendly (48px min)  
✅ Font-size adaptatif  
✅ Images optimisées  

---

## 🎮 Style Gaming Unique

### Inspirations

**Hytale**
- Navigation épurée
- Top bar minimaliste
- CTA bien visible
- Layout moderne

**Paladium**
- Couleurs vibrantes
- Cards élégantes
- Animations fluides

**Médélium (Unique)**
- Thème médiéval-fantasy
- Or et bleu nobles
- Border-radius subtils (4-8px)
- Effets de lumière
- Textures papier anciennes

---

## 📞 Contact

**IP Serveur**: `play.medelium.fr`  
**Discord**: discord.gg/medelium  
**Email**: contact@medelium.fr  
**Version**: Minecraft 1.20.1

---

## 📝 TODO

- [ ] Ajouter screenshots du serveur
- [ ] Intégrer Discord widget live
- [ ] Créer galerie de builds
- [ ] Système de vote récompensé
- [ ] Boutique en ligne
- [ ] Wiki interactif
- [ ] API status serveur temps réel

---

## 📄 Licence

© 2025 Médélium. Tous droits réservés.

---

## 🙏 Crédits

- **Design**: Style Hytale/Paladium moderne
- **Fonts**: Google Fonts (Cinzel, Almendra)
- **Icons**: SVG custom
- **Backend**: PHP + MySQL

---

**Dernière mise à jour**: Décembre 2025  
**Version**: 2.0 (Gaming Moderne)

🏰 *"Votre serment forge les chroniques"*
