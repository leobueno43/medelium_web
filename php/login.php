<?php
require_once 'config.php';

startSecureSession();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $remember = isset($_POST['remember']);
    
    // Validation
    if (empty($email) || empty($password)) {
        echo json_encode([
            'success' => false,
            'message' => 'Veuillez remplir tous les champs'
        ]);
        exit;
    }
    
    try {
        $pdo = getDB();
        
        // Rechercher l'utilisateur par email ou username
        $stmt = $pdo->prepare("
            SELECT id, username, email, password, role, created_at 
            FROM users 
            WHERE email = :email OR username = :email
            LIMIT 1
        ");
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch();
        
        if (!$user) {
            echo json_encode([
                'success' => false,
                'message' => 'Email ou mot de passe incorrect'
            ]);
            exit;
        }
        
        // Vérifier le mot de passe
        if (!password_verify($password, $user['password'])) {
            echo json_encode([
                'success' => false,
                'message' => 'Email ou mot de passe incorrect'
            ]);
            exit;
        }
        
        // Créer la session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['email'] = $user['email'];
        $_SESSION['role'] = $user['role'];
        $_SESSION['logged_in'] = true;
        
        // Générer un token de session
        $token = bin2hex(random_bytes(32));
        $_SESSION['token'] = $token;
        
        // Si "se souvenir de moi"
        if ($remember) {
            setcookie('remember_token', $token, time() + SESSION_LIFETIME, '/', '', false, true);
        }
        
        // Mettre à jour la dernière connexion
        $stmt = $pdo->prepare("UPDATE users SET last_login = NOW() WHERE id = :id");
        $stmt->execute(['id' => $user['id']]);
        
        echo json_encode([
            'success' => true,
            'message' => 'Connexion réussie !',
            'role' => $user['role'],
            'username' => $user['username']
        ]);
        
    } catch (PDOException $e) {
        echo json_encode([
            'success' => false,
            'message' => 'Erreur lors de la connexion'
        ]);
    }
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Méthode non autorisée'
    ]);
}
?>
