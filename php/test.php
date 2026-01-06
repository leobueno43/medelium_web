<?php
$host = 'localhost';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host", $user, $pass);
    echo "✅ MySQL fonctionne !";
} catch (PDOException $e) {
    echo "❌ Erreur: " . $e->getMessage();
}
?>