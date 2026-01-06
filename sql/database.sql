-- ========================================
-- MÉDÉLIUM - Structure de la base de données
-- ========================================

-- Créer la base de données
CREATE DATABASE IF NOT EXISTS medelium CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE medelium;

-- ========================================
-- Table: users (Utilisateurs)
-- ========================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME NULL,
    INDEX idx_email (email),
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Table: chronicles (Chroniques/Blog)
-- ========================================
CREATE TABLE IF NOT EXISTS chronicles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    content TEXT NOT NULL,
    excerpt TEXT,
    image_url VARCHAR(255),
    author_id INT NOT NULL,
    category VARCHAR(50) DEFAULT 'general',
    status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
    views INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    published_at DATETIME NULL,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_slug (slug),
    INDEX idx_status (status),
    INDEX idx_published_at (published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Table: sessions (Sessions utilisateurs)
-- ========================================
CREATE TABLE IF NOT EXISTS sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token VARCHAR(64) NOT NULL UNIQUE,
    ip_address VARCHAR(45),
    user_agent VARCHAR(255),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_token (token),
    INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Table: server_settings (Paramètres serveur)
-- ========================================
CREATE TABLE IF NOT EXISTS server_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(50) NOT NULL UNIQUE,
    setting_value TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_key (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Données initiales
-- ========================================

-- Créer un compte admin par défaut (mot de passe: admin123)
INSERT INTO users (username, email, password, role, created_at) VALUES 
('admin', 'admin@medelium.fr', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', NOW());

-- Insérer paramètres serveur par défaut
INSERT INTO server_settings (setting_key, setting_value) VALUES 
('server_ip', 'play.medelium.fr'),
('server_version', '1.20.1'),
('max_players', '100'),
('server_status', 'online');

-- Insérer chroniques exemple
INSERT INTO chronicles (title, slug, content, excerpt, author_id, status, published_at) VALUES 
(
    'Le Traité de Luminis',
    'le-traite-de-luminis',
    'Après trois décennies de tensions frontalières et de petits conflits, l\'Empire d\'Astralis et le Royaume de Sylvandis ont finalement trouvé un terrain d\'entente...',
    'Les émissaires se sont réunis au Sanctuaire Éternel pour signer un accord historique.',
    1,
    'published',
    '2025-12-15 10:00:00'
),
(
    'Découverte du Sanctuaire Oublié',
    'decouverte-du-sanctuaire-oublie',
    'Une expédition menée par l\'Ordre des Chercheurs de Vérité a fait une découverte majeure dans les Monts Brumeux...',
    'Un temple ancien datant de l\'Ère des Fondateurs a été mis au jour.',
    1,
    'published',
    '2025-12-08 14:30:00'
);

-- ========================================
-- Vues utiles
-- ========================================

-- Vue des chroniques publiées
CREATE OR REPLACE VIEW published_chronicles AS
SELECT 
    c.id,
    c.title,
    c.slug,
    c.excerpt,
    c.image_url,
    c.published_at,
    c.views,
    u.username as author_name
FROM chronicles c
INNER JOIN users u ON c.author_id = u.id
WHERE c.status = 'published'
ORDER BY c.published_at DESC;

-- Vue des statistiques
CREATE OR REPLACE VIEW stats_overview AS
SELECT 
    (SELECT COUNT(*) FROM users) as total_users,
    (SELECT COUNT(*) FROM chronicles WHERE status = 'published') as total_chronicles,
    (SELECT COUNT(*) FROM chronicles WHERE status = 'draft') as draft_chronicles;

-- ========================================
-- Procédures stockées
-- ========================================

DELIMITER //

-- Procédure pour nettoyer les sessions expirées
CREATE PROCEDURE clean_expired_sessions()
BEGIN
    DELETE FROM sessions WHERE expires_at < NOW();
END//

-- Procédure pour obtenir les stats du dashboard
CREATE PROCEDURE get_dashboard_stats()
BEGIN
    SELECT * FROM stats_overview;
END//

DELIMITER ;

-- ========================================
-- Événements planifiés
-- ========================================

-- Nettoyer les sessions expirées toutes les heures
CREATE EVENT IF NOT EXISTS clean_sessions_event
ON SCHEDULE EVERY 1 HOUR
DO CALL clean_expired_sessions();

-- ========================================
-- FIN
-- ========================================
