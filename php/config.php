<?php
/**
 * Configuration de la base de données - Médélium
 */

// Configuration de la base de données
define('DB_HOST', 'localhost');
define('DB_NAME', 'medelium');
define('DB_USER', 'root');  // À changer selon votre configuration
define('DB_PASS', '');      // À changer selon votre configuration
define('DB_CHARSET', 'utf8mb4');

// Configuration de sécurité
define('SECRET_KEY', 'votre_cle_secrete_tres_longue_et_aleatoire_a_changer');
define('SESSION_LIFETIME', 3600 * 24 * 7); // 7 jours

// Connexion à la base de données avec PDO
function getDB() {
    static $pdo = null;
    
    if ($pdo === null) {
        try {
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];
            
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            die(json_encode([
                'success' => false,
                'message' => 'Erreur de connexion à la base de données'
            ]));
        }
    }
    
    return $pdo;
}

// Démarrer la session de manière sécurisée
function startSecureSession() {
    if (session_status() === PHP_SESSION_NONE) {
        ini_set('session.cookie_httponly', 1);
        ini_set('session.use_only_cookies', 1);
        ini_set('session.cookie_secure', 0); // Mettre à 1 si HTTPS
        session_start();
    }
}

// Headers CORS et JSON
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');
?>
