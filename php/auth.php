<?php
require_once 'config.php';

startSecureSession();

// Vérifier si l'utilisateur est connecté
$authenticated = isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true;

if ($authenticated) {
    echo json_encode([
        'authenticated' => true,
        'user_id' => $_SESSION['user_id'] ?? null,
        'username' => $_SESSION['username'] ?? null,
        'email' => $_SESSION['email'] ?? null,
        'role' => $_SESSION['role'] ?? 'user'
    ]);
} else {
    echo json_encode([
        'authenticated' => false,
        'message' => 'Non authentifié'
    ]);
}
?>
