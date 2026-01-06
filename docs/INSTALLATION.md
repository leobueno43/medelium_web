# 🔐 Guide d'Installation - Système d'Authentification Médélium

Ce guide vous aidera à mettre en place le système de connexion et le dashboard administrateur.

## 📋 Prérequis

- **Serveur Web** : Apache ou Nginx
- **PHP** : Version 7.4 ou supérieure
- **MySQL/MariaDB** : Version 5.7 ou supérieure
- **Extensions PHP requises** :
  - `php-pdo`
  - `php-mysqli`
  - `php-mbstring`
  - `php-json`

## 🚀 Installation

### 1. Configuration du serveur local

#### Avec XAMPP (Recommandé pour Windows)

1. **Télécharger XAMPP** : https://www.apachefriends.org/
2. **Installer XAMPP** dans `C:\xampp`
3. **Démarrer les services** :
   - Ouvrir XAMPP Control Panel
   - Démarrer **Apache** et **MySQL**

#### Avec WAMP (Alternative Windows)

1. **Télécharger WAMP** : https://www.wampserver.com/
2. **Installer et démarrer** les services

### 2. Copier les fichiers du site

1. Copier le dossier `medelium_web` dans :
   - XAMPP : `C:\xampp\htdocs\medelium_web`
   - WAMP : `C:\wamp64\www\medelium_web`

### 3. Créer la base de données

#### Option A : Via phpMyAdmin (Recommandé)

1. **Accéder à phpMyAdmin** :
   - URL : http://localhost/phpmyadmin
   - Utilisateur : `root`
   - Mot de passe : (vide par défaut)

2. **Créer la base de données** :
   - Cliquer sur "Nouvelle base de données"
   - Nom : `medelium`
   - Interclassement : `utf8mb4_unicode_ci`
   - Cliquer sur "Créer"

3. **Importer le fichier SQL** :
   - Sélectionner la base de données `medelium`
   - Onglet "Importer"
   - Choisir le fichier : `sql/database.sql`
   - Cliquer sur "Exécuter"

#### Option B : Via ligne de commande MySQL

```bash
# Ouvrir CMD/PowerShell
cd C:\xampp\mysql\bin

# Se connecter à MySQL
mysql -u root -p

# Créer la base de données
CREATE DATABASE medelium CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE medelium;

# Importer le fichier
source C:/xampp/htdocs/medelium_web/sql/database.sql;

# Quitter
exit;
```

### 4. Configuration PHP

Modifier le fichier `php/config.php` si nécessaire :

```php
// Paramètres par défaut (XAMPP/WAMP local)
define('DB_HOST', 'localhost');
define('DB_NAME', 'medelium');
define('DB_USER', 'root');
define('DB_PASS', ''); // Vide par défaut

// Clé secrète (IMPORTANT : Changer en production!)
define('SECRET_KEY', 'VOTRE_CLE_SECRETE_ALEATOIRE_UNIQUE');
```

**⚠️ IMPORTANT** : Pour un serveur de production, générez une clé secrète forte :
```php
// Exemple de clé forte
define('SECRET_KEY', 'k8mP9vL2qX7wR4nT6yJ5hF3gD1sA0zE');
```

### 5. Tester l'installation

1. **Accéder au site** :
   ```
   http://localhost/medelium_web/
   ```

2. **Tester la connexion** :
   - Compte admin par défaut :
     - Email : `admin@medelium.fr`
     - Mot de passe : `admin123`

3. **Accéder au dashboard** :
   ```
   http://localhost/medelium_web/dashboard.html
   ```

## 🔒 Sécurité

### Fichiers critiques à protéger

#### .htaccess pour le dossier php/

Créer un fichier `.htaccess` dans le dossier `php/` :

```apache
# Bloquer l'accès direct aux fichiers PHP sensibles
<Files "config.php">
    Order allow,deny
    Deny from all
</Files>

# Autoriser seulement les requêtes POST pour login/register
<Files "login.php">
    <LimitExcept POST>
        Order allow,deny
        Deny from all
    </LimitExcept>
</Files>

<Files "register.php">
    <LimitExcept POST>
        Order allow,deny
        Deny from all
    </LimitExcept>
</Files>
```

### Recommandations de sécurité

1. **Changer le mot de passe admin** :
   ```sql
   -- Via phpMyAdmin ou MySQL
   UPDATE users 
   SET password = '$2y$10$NOUVEAU_HASH' 
   WHERE email = 'admin@medelium.fr';
   ```

2. **Activer HTTPS en production** :
   - Obtenir un certificat SSL (Let's Encrypt gratuit)
   - Modifier `config.php` : `session.cookie_secure = 1`

3. **Limiter les tentatives de connexion** :
   - Ajouter un système de rate limiting (à implémenter)

## 📊 Structure de la base de données

### Tables créées

| Table | Description |
|-------|-------------|
| `users` | Utilisateurs (admin/user) |
| `chronicles` | Articles/chroniques du blog |
| `sessions` | Sessions utilisateurs actives |
| `server_settings` | Paramètres du serveur |

### Compte administrateur par défaut

- **Username** : `admin`
- **Email** : `admin@medelium.fr`
- **Password** : `admin123`
- **Rôle** : `admin`

**⚠️ CHANGEZ CE MOT DE PASSE IMMÉDIATEMENT APRÈS L'INSTALLATION !**

## 🛠️ Résolution des problèmes

### Erreur : "Connexion à la base de données impossible"

**Causes possibles** :
- MySQL n'est pas démarré
- Mauvais identifiants dans `config.php`
- Base de données non créée

**Solution** :
1. Vérifier que MySQL est actif dans XAMPP/WAMP
2. Vérifier les identifiants dans `config.php`
3. S'assurer que la base `medelium` existe

### Erreur : "Headers already sent"

**Cause** : Espace ou caractère avant `<?php`

**Solution** : Vérifier qu'il n'y a aucun espace avant `<?php` dans les fichiers PHP

### Erreur 404 sur les fichiers PHP

**Cause** : Mod rewrite ou chemin incorrect

**Solution** : Vérifier le chemin dans le navigateur :
- ✓ `http://localhost/medelium_web/login.html`
- ✗ `C:\xampp\htdocs\medelium_web\login.html`

### Session non persistante

**Solution** : Vérifier que les cookies sont activés dans le navigateur

## 🌐 Déploiement en production

### 1. Hébergement recommandé

- **OVH** (France) : https://www.ovh.com/
- **O2Switch** (France) : https://www.o2switch.fr/
- **Hostinger** : https://www.hostinger.fr/

### 2. Checklist avant mise en ligne

- [ ] Changer la clé secrète dans `config.php`
- [ ] Changer le mot de passe admin
- [ ] Activer HTTPS/SSL
- [ ] Modifier `session.cookie_secure` à `1`
- [ ] Configurer les sauvegardes automatiques
- [ ] Tester toutes les fonctionnalités
- [ ] Supprimer les fichiers de test

### 3. Configuration base de données production

```php
// config.php pour production
define('DB_HOST', 'nom_du_serveur_mysql.ovh.net');
define('DB_NAME', 'nom_base_donnees');
define('DB_USER', 'utilisateur_mysql');
define('DB_PASS', 'mot_de_passe_fort');
```

## 📝 Prochaines étapes

### Fonctionnalités à ajouter

1. **Récupération de mot de passe** :
   - Système d'envoi d'email
   - Tokens de réinitialisation temporaires

2. **Gestion complète des chroniques** :
   - CRUD (Create, Read, Update, Delete)
   - Éditeur WYSIWYG (TinyMCE/CKEditor)
   - Upload d'images

3. **Profil utilisateur** :
   - Page `profile.html`
   - Modification des informations
   - Avatar

4. **Protection anti-brute force** :
   - Limitation des tentatives de connexion
   - Captcha après 3 échecs

5. **Système de permissions** :
   - Modérateurs
   - Rédacteurs
   - Utilisateurs

## 📞 Support

Pour toute question ou problème :
1. Vérifier la console du navigateur (F12)
2. Consulter les logs PHP : `C:\xampp\apache\logs\error.log`
3. Tester avec le compte admin par défaut

---

**Version** : 1.0  
**Dernière mise à jour** : Décembre 2025  
**Auteur** : Médélium Dev Team
