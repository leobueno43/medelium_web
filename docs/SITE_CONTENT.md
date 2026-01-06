# 📚 MÉDÉLIUM - Documentation Complète du Site Web

## 🎮 Vue d'ensemble

**Médélium** est un site web pour un serveur Minecraft MMO RP immersif dans un univers médiéval-fantasy mystique. Le site présente un monde persistant où les joueurs forgent leur propre légende à travers des serments et des chroniques.

---

## 📁 Structure du Projet

```
medelium_web/
├── 📄 Pages HTML (9 fichiers)
│   ├── index.html          # Page d'accueil
│   ├── monde.html          # Présentation de l'univers
│   ├── chroniques.html     # Lore et histoires
│   ├── regles.html         # Règles du serveur
│   ├── commencer.html      # Guide de démarrage
│   ├── communaute.html     # Discord et communauté
│   ├── login.html          # Connexion
│   ├── register.html       # Inscription
│   └── dashboard.html      # Panneau admin
│
├── 📁 assets/
│   ├── images/
│   │   ├── logo_medelium.png
│   │   └── logo_medelium_normv.png
│   └── favicon.svg
│
├── 📁 css/
│   └── style.css           # Feuille de styles complète (1434 lignes)
│
├── 📁 js/
│   └── main.js             # JavaScript principal
│
├── 📁 php/
│   ├── config.php          # Configuration base de données
│   ├── auth.php            # Système d'authentification
│   ├── login.php           # Traitement connexion
│   ├── register.php        # Traitement inscription
│   ├── logout.php          # Déconnexion
│   └── .htaccess           # Configuration Apache
│
├── 📁 sql/
│   └── database.sql        # Structure base de données
│
└── 📄 Documentation
    ├── README.md
    ├── INSTALLATION.md
    ├── HEADER_TEMPLATE.html
    └── SITE_CONTENT.md     # Ce fichier

```

---

## 🎨 Identité Visuelle

### Palette de Couleurs

**Couleurs Sombres (Background)**
- `#0A0E14` - Abyss (fond principal)
- `#0F1419` - Deep Navy
- `#151B26` - Surface Navy
- `#1F2937` - Border Stroke

**Couleurs Signature (Bleu Mystique)**
- `#1FB6E1` - Mystic Blue (principal)
- `#3DB4E6` - Blue accent
- `#7FE6FF` - Aether Blue (clair)

**Couleurs Nobles (Or)**
- `#E6C15A` - Ancient Gold
- `#C9A547` - Or moyen
- `#F4E6A1` - Pale Gold

**Texte**
- `#E8EDF2` - Texte primaire
- `#9FB0C3` - Texte secondaire
- `#6F86A0` - Texte atténué

### Typographie

- **Titres**: Cinzel (serif élégant, médiéval)
- **Corps**: Almendra (serif lisible)
- **Décoratif**: IM Fell English

---

## 📄 Contenu des Pages

### 🏠 INDEX.HTML - Page d'Accueil

**Hero Section**
- Logo Médélium
- Titre: "Médélium"
- Tagline: "Un monde persistant où votre serment forge les chroniques"
- 2 CTA: "Rejoindre l'Aventure" + "Découvrir le Monde"
- Status bar: Statut serveur | Joueurs en ligne | Version | IP

**Section Présentation**
- "Forgez Votre Légende à Médélium"
- 3 piliers:
  1. **Un Monde Vivant** - Environnement persistant
  2. **Économie Réelle** - Marchés, guildes, diplomatie
  3. **Chroniques Épiques** - Votre histoire compte

**Section Caractéristiques**
- Gameplay immersif
- Communauté active
- Personnalisation totale
- Événements réguliers

**Section CTA**
- Appel à rejoindre: "Rejoignez Médélium Dès Aujourd'hui"
- Bouton "Commencer Votre Aventure"

---

### 🌍 MONDE.HTML - L'Univers

**Hero**
- "Le Monde de Médélium"
- "Un royaume où la magie ancienne rencontre la noblesse"

**Sections Monde**
1. **Histoire & Lore**
   - Origines mystiques du royaume
   - Magie ancienne
   - Lignées nobles

2. **Régions**
   - Capitale dorée
   - Forêts enchantées
   - Montagnes éternelles
   - Mers profondes

3. **Factions**
   - Ordres de chevalerie
   - Guildes marchandes
   - Cercles magiques

4. **Chronologie**
   - Âge des Fondateurs
   - Grande Alliance
   - Ère actuelle

---

### 📖 CHRONIQUES.HTML - Lore et Histoires

**Hero**
- "Les Chroniques de Médélium"
- "Découvrez les légendes qui façonnent notre monde"

**Chapitres**
1. **Le Premier Serment** - Fondation du royaume
2. **L'Alliance des Cinq** - Union des maisons nobles
3. **La Garde Éternelle** - Protecteurs du royaume
4. **Le Pacte Mystique** - Magie et responsabilité

---

### ⚔️ REGLES.HTML - Le Serveur

**Hero**
- "Les Règles de Médélium"
- "Un code d'honneur pour tous les aventuriers"

**Règles**
1. **Respect de la Communauté**
   - Courtoisie obligatoire
   - Pas de toxicité

2. **Roleplay**
   - Immersion requise
   - Cohérence des personnages
   - Pas de métagaming

3. **Économie & Commerce**
   - Interdiction de triche
   - Commerce équitable

4. **PvP & Conflits**
   - Consentement mutuel
   - Zones désignées
   - Pas de grief

5. **Construction**
   - Thème médiéval-fantasy
   - Respect de l'esthétique
   - Zones autorisées

---

### 🚀 COMMENCER.HTML - Guide de Démarrage

**Hero**
- "Commencer sur Médélium"
- "Votre voyage commence ici"

**Étapes**
1. **Créer un Compte**
   - Inscription sur le site
   - Validation email

2. **Rejoindre le Serveur**
   - IP: `play.medelium.fr`
   - Version: 1.20.1
   - Mods requis (liste)

3. **Créer Votre Personnage**
   - Background story
   - Choisir une faction
   - Définir vos compétences

4. **Premier Pas**
   - Zone de spawn
   - Tutoriel interactif
   - Rencontrer la communauté

5. **Ressources**
   - Wiki complet
   - Discord actif
   - Support 24/7

---

### 👥 COMMUNAUTE.HTML - Discord & Réseaux

**Hero**
- "Rejoignez la Communauté"
- "Des milliers d'aventuriers vous attendent"

**Sections**
1. **Discord Officiel**
   - 5000+ membres
   - Salons RP
   - Support technique
   - Événements

2. **Réseaux Sociaux**
   - YouTube: Trailers & guides
   - TikTok: Highlights
   - Instagram: Screenshots

3. **Forums**
   - Discussions RP
   - Suggestions
   - Rapports de bugs

4. **Staff**
   - Équipe de modération
   - Game Masters
   - Développeurs

---

### 🔐 LOGIN.HTML - Connexion

**Formulaire de Connexion**
- Champ: Nom d'utilisateur
- Champ: Mot de passe
- Checkbox: Se souvenir de moi
- Bouton: "Se Connecter"
- Lien: "Mot de passe oublié ?"
- Lien: "Pas encore de compte ? S'inscrire"

---

### ✍️ REGISTER.HTML - Inscription

**Formulaire d'Inscription**
- Champ: Nom d'utilisateur (unique)
- Champ: Email
- Champ: Mot de passe
- Champ: Confirmer mot de passe
- Checkbox: "J'accepte les CGU"
- Bouton: "Créer mon Compte"
- Lien: "Déjà un compte ? Se connecter"

---

### 👑 DASHBOARD.HTML - Panneau Admin

**Navigation Admin**
- Vue d'ensemble
- Gestion utilisateurs
- Modération
- Statistiques
- Paramètres

**Fonctionnalités**
- Liste des joueurs en ligne
- Logs serveur
- Gestion des bannissements
- Système de tickets
- Analytics

---

## 🎯 Composants UI

### Navigation (Style Hytale)

**Top Bar**
- LOGIN (lien)
- Position: Fixed top
- Background: Semi-transparent blur

**Main Nav**
- Logo (gauche)
- Links centrés: HOME | CHRONIQUES | MONDE | LE SERVEUR | COMMUNAUTÉ
- CTA "REJOINDRE" (droite)
- Hauteur: 70px

### Boutons

**Primary (btn-primary)**
- Background: Dégradé bleu mystique
- Border: 2px bleu lumineux
- Hover: Glow effect

**Secondary (btn-secondary)**
- Background: Transparent
- Border: 2px or ancien
- Hover: Fill doré

**CTA (btn-cta)**
- Border: 2px #3DB4E6
- Transparent background
- Hover: Fill bleu

### Cards

**Feature Card**
- Background: Navy gradient
- Border: 1px subtle
- Padding: 2rem
- Hover: Lift + glow

**Character Card**
- Background: Dark avec texture
- Border: Or décoratif
- Avatar circulaire
- Stats affichées

### Status Bar

- Affichage: Flex row
- Items: Statut | Joueurs | Version | IP
- Style: Semi-transparent, border subtle
- Indicateur: Point vert si online

---

## 🔧 Fonctionnalités Techniques

### JavaScript (main.js)

**Navigation Mobile**
- Menu burger toggle
- Overlay responsive
- Animation smooth

**Header Auto-hide**
- Cache au scroll down
- Réapparaît au scroll up
- Transition fluide

**Copy IP**
- Click sur IP serveur
- Copie dans clipboard
- Notification toast

**Animations**
- Fade in au chargement
- Scroll reveal
- Hover effects

### PHP Backend

**config.php**
- Connexion MySQL
- Variables d'environnement
- Sécurité

**auth.php**
- Session management
- Vérification droits
- Protection CSRF

**login.php**
- Validation credentials
- Hash password (bcrypt)
- Redirection dashboard

**register.php**
- Validation formulaire
- Création compte
- Email confirmation

**logout.php**
- Destruction session
- Redirection accueil

### Base de Données (database.sql)

**Table: users**
- id (PRIMARY KEY)
- username (UNIQUE)
- email (UNIQUE)
- password (HASH)
- role (user/admin)
- created_at
- last_login

---

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Adaptations

**Mobile**
- Menu burger
- Stack vertical
- Touch-friendly
- Font-size réduit

**Tablet**
- Grid 2 colonnes
- Navigation complète
- Espacement optimisé

**Desktop**
- Grid 3-4 colonnes
- Effets hover riches
- Parallax subtil

---

## 🚀 Performance

### Optimisations

- Images optimisées (WebP)
- CSS minifié
- Lazy loading images
- Font display: swap
- Preload critical assets

### SEO

- Meta descriptions
- Open Graph tags
- Sitemap.xml
- Robots.txt
- Structured data

---

## 🎮 Style Gaming Moderne

### Inspirations

**Hytale**
- Navigation épurée et moderne
- Top bar minimaliste
- CTA bien visible
- Typographie clean

**Paladium**
- Couleurs vibrantes
- Cards modernes
- Animations fluides
- Interface intuitive

**Unique à Médélium**
- Thème médiéval-fantasy
- Or et bleu mystique
- Textures subtiles
- Typographie serif noble

### Éléments Distinctifs

- Border-radius subtil (4-8px)
- Glow effects bleu/or
- Backdrop blur
- Gradients sophistiqués
- Ombres profondes
- Particules de lumière (CSS)

---

## 📞 Contact & Support

**Email**: contact@medelium.fr  
**Discord**: discord.gg/medelium  
**IP Serveur**: play.medelium.fr  
**Version**: Minecraft 1.20.1

---

## 📝 Notes de Développement

### Prochaines Étapes

- [ ] Ajouter screenshots du serveur
- [ ] Intégrer Discord widget
- [ ] Créer galerie de builds
- [ ] Système de vote
- [ ] Boutique en ligne
- [ ] Wiki interactif

### Maintenance

- Mise à jour régulière du lore
- Nouveaux événements
- Optimisation performances
- Sécurité renforcée

---

**Dernière mise à jour**: Décembre 2025  
**Version du site**: 2.0 (Style Hytale)
