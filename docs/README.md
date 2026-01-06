# 🏰 Médélium - Site Web Officiel

Site web immersif pour le serveur Minecraft RP médiéval-fantasy **Médélium**.

## ✨ Fonctionnalités

### 🎨 Design & UX
- **Design médiéval-fantasy immersif** inspiré de WoW et Hytale
- **Palette bleue mystique** (#1FB6E1) avec accents dorés
- **Navigation auto-masquable** au scroll pour une expérience fluide
- **Responsive mobile-first** avec menu burger
- **Animations scroll reveal** et effets visuels
- **Bordures ornementales** et textures médiévales

### 🔐 Authentification & Administration
- **Système de connexion sécurisé** (sessions PHP + tokens)
- **Inscription utilisateurs** avec validation
- **Dashboard administrateur** pour gérer le contenu
- **Gestion des rôles** (admin/user)
- **Protection des routes** et fichiers sensibles

### 📝 Contenu
- **6 pages principales** (accueil, monde, chroniques, règles, commencer, communauté)
- **Système de blog** pour les chroniques/événements
- **Lore complet** des 5 nations
- **Documentation complète** pour les utilisateurs

## 📁 Structure du projet

```
medelium_web/
├── 📄 Pages principales
│   ├── index.html              # Page d'accueil
│   ├── monde.html             # Lore et nations
│   ├── chroniques.html        # Blog/événements
│   ├── regles.html            # Règles RP
│   ├── commencer.html         # Guide démarrage
│   └── communaute.html        # Communauté
│
├── 🔐 Authentification
│   ├── login.html             # Connexion
│   ├── register.html          # Inscription
│   └── dashboard.html         # Dashboard admin
│
├── 🎨 Styles & Scripts
│   ├── css/
│   │   └── style.css          # Design system (1400+ lignes)
│   └── js/
│       └── main.js            # Interactivité
│
├── ⚙️ Backend PHP
│   └── php/
│       ├── config.php         # Configuration BDD
│       ├── login.php          # Traitement connexion
│       ├── register.php       # Traitement inscription
│       ├── auth.php           # Vérification session
│       ├── logout.php         # Déconnexion
│       └── .htaccess          # Sécurité Apache
│
├── 🗄️ Base de données
│   └── sql/
│       └── database.sql       # Structure complète
│
├── 🖼️ Assets
│   └── assets/
│       ├── images/
│       │   └── logo_medelium.png
│       └── favicon.svg
│
└── 📚 Documentation
    ├── GUIDE.md               # Guide utilisateur
    ├── IMAGES_GUIDE.md        # Stratégie images
    └── INSTALLATION.md        # Installation backend
```

## 🚀 Installation

### Option 1 : Site statique (sans backend)

Pour tester le design et la navigation uniquement :

1. **Ouvrir** `index.html` dans un navigateur
2. C'est tout ! ✨

> ⚠️ Les fonctions de connexion ne fonctionneront pas sans backend

### Option 2 : Installation complète (avec backend)

#### Prérequis
- XAMPP/WAMP (Apache + MySQL + PHP)
- Navigateur moderne

#### Étapes rapides

```bash
# 1. Installer XAMPP
Télécharger : https://www.apachefriends.org/

# 2. Copier le projet
Copier medelium_web/ dans C:\xampp\htdocs\

# 3. Démarrer les services
Ouvrir XAMPP Control Panel
Démarrer Apache et MySQL

# 4. Créer la base de données
Accéder à : http://localhost/phpmyadmin
Créer une base "medelium"
Importer : sql/database.sql

# 5. Configurer (si nécessaire)
Éditer php/config.php si vos identifiants diffèrent

# 6. Accéder au site
http://localhost/medelium_web/
```

#### Compte admin par défaut

- **Email** : `admin@medelium.fr`
- **Mot de passe** : `admin123`

⚠️ **IMPORTANT** : Changez ce mot de passe après la première connexion !

### Installation détaillée

Consultez **[INSTALLATION.md](INSTALLATION.md)** pour :
- Configuration avancée
- Sécurisation
- Déploiement en production
- Résolution de problèmes

## 🎨 Charte graphique

### Palette de couleurs

#### Couleurs de base (fonds)
- **Abyss** : `#0A0E14` (fond principal)
- **Deep Navy** : `#0F1419` (sections)
- **Surface Navy** : `#151B26` (cartes)
- **Border Stroke** : `#1F2937` (bordures)

#### Couleurs signature
- **Mystic Blue** : `#1FB6E1` (accent principal)
- **Aether Blue** : `#7FE6FF` (hover/glow)
- **Ancient Gold** : `#E6C15A` (accents nobles)
- **Pale Gold** : `#F4E6A1` (highlights)

#### Texte
- **Primary** : `#E8EDF2` (titres)
- **Secondary** : `#9FB0C3` (corps)
- **Muted** : `#6F86A0` (hints)

### Typographie

- **Titres** : Cinzel (serif fantasy)
- **Corps** : Almendra, IM Fell English
- **UI** : Inter (fallback moderne)

### Règles d'usage

- **Bleu** = navigation, interactions, états
- **Or** = éléments sacrés/importants, CTA majeurs
- Maximum **2 accents** (bleu/or) dans la même zone

## 🛠️ Technologies

- **Frontend** : HTML5, CSS3, Vanilla JavaScript
- **Backend** : PHP 7.4+
- **Base de données** : MySQL 5.7+ / MariaDB
- **Serveur** : Apache (mod_rewrite)
- **Fonts** : Google Fonts (Cinzel, Almendra, IM Fell English)

## 📊 Base de données

### Tables principales

| Table | Description |
|-------|-------------|
| `users` | Utilisateurs (admin/user) avec authentification |
| `chronicles` | Articles/chroniques du blog |
| `sessions` | Sessions utilisateurs actives |
| `server_settings` | Paramètres du serveur Minecraft |

### Schéma utilisateurs

```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME
);
```

## 🔒 Sécurité

### Mesures implémentées

✅ **Hashing des mots de passe** (bcrypt)  
✅ **Sessions sécurisées** (httponly, tokens)  
✅ **Protection CSRF** (tokens de session)  
✅ **Requêtes préparées** (PDO, prévention SQL injection)  
✅ **Validation des entrées** (côté client et serveur)  
✅ **Headers de sécurité** (X-Frame-Options, X-XSS-Protection)  
✅ **Protection .htaccess** (blocage fichiers sensibles)

### À ajouter en production

- [ ] Certificat SSL/HTTPS
- [ ] Rate limiting (anti-brute force)
- [ ] Captcha après échecs de connexion
- [ ] Logs d'audit
- [ ] Sauvegardes automatiques

## 📖 Documentation

- **[GUIDE.md](GUIDE.md)** : Utilisation du site et personnalisation
- **[IMAGES_GUIDE.md](IMAGES_GUIDE.md)** : Stratégie d'intégration des images
- **[INSTALLATION.md](INSTALLATION.md)** : Installation complète du backend

## 🎯 Fonctionnalités du Dashboard

### Pour les administrateurs

- ✅ **Statistiques** : Aperçu des chroniques, utilisateurs, serveur
- ✅ **Gestion des chroniques** : Créer, éditer, supprimer articles
- ✅ **Gestion des utilisateurs** : Liste, modification, suppression
- ✅ **Paramètres serveur** : IP, version, configuration

### À venir

- [ ] Éditeur WYSIWYG pour chroniques
- [ ] Upload d'images
- [ ] Gestion des permissions avancées
- [ ] Modération commentaires
- [ ] Statistiques avancées

## 🌐 Déploiement en production

### Hébergeurs recommandés

- **OVH** (France) : https://www.ovh.com/
- **O2Switch** (France) : https://www.o2switch.fr/
- **Hostinger** : https://www.hostinger.fr/

### Checklist avant mise en ligne

- [ ] Changer la clé secrète dans `php/config.php`
- [ ] Modifier le mot de passe admin par défaut
- [ ] Activer HTTPS/SSL
- [ ] Configurer `session.cookie_secure = 1`
- [ ] Tester toutes les fonctionnalités
- [ ] Configurer les sauvegardes
- [ ] Vérifier les permissions fichiers (755/644)

## 🖼️ Ajout d'images

Le site est structuré pour recevoir des screenshots du serveur :

### Zones prévues

1. **Hero backgrounds** (1920x1080)
   - Page d'accueil : scène épique du serveur
   - Chaque section : ambiance thématique

2. **Cards images** (800x450)
   - Nations (Astralis, Sylvandis, etc.)
   - Chroniques/événements
   - Communauté/screenshots

3. **Favicon** (déjà inclus)

Consultez **[IMAGES_GUIDE.md](IMAGES_GUIDE.md)** pour :
- Dimensions recommandées
- Conseils de capture (shaders, lumière)
- Optimisation et formats

## 📝 To-Do

### Priorité haute
- [ ] Ajouter screenshots du serveur
- [ ] Créer système de récupération de mot de passe
- [ ] Implémenter éditeur de chroniques (CRUD)

### Priorité moyenne
- [ ] Page profil utilisateur
- [ ] Système de commentaires
- [ ] API REST pour le serveur Minecraft
- [ ] Statistiques en temps réel

### Priorité basse
- [ ] Mode sombre/clair (toggle)
- [ ] Multilingue (EN/FR)
- [ ] Intégration Discord
- [ ] Boutique (donations)

## 🤝 Contribution

Le projet est actuellement en développement interne pour Médélium.

## 📞 Support

Pour toute question :
1. Consulter la documentation (GUIDE.md, INSTALLATION.md)
2. Vérifier la console navigateur (F12)
3. Consulter les logs Apache : `C:\xampp\apache\logs\error.log`

## 📄 License

© 2025 Médélium. Tous droits réservés.

---

**Version** : 1.0  
**Dernière mise à jour** : Décembre 2025  
**Status** : En développement actif 🚧
