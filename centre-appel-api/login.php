<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJSON(['error' => 'Méthode non autorisée'], 405);
}

$data = getRequestBody();
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if (empty($email) || empty($password)) {
    sendJSON(['error' => 'Email et mot de passe requis'], 400);
}

$pdo = getDB();

// Rechercher l'utilisateur
$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password'])) {
    sendJSON(['error' => 'Identifiants incorrects'], 401);
}

// Générer un token
$token = bin2hex(random_bytes(32));
$expiresAt = date('Y-m-d H:i:s', strtotime('+24 hours'));

// Supprimer les anciens tokens de cet utilisateur
$stmt = $pdo->prepare("DELETE FROM sessions WHERE user_id = ?");
$stmt->execute([$user['id']]);

// Créer une nouvelle session
$stmt = $pdo->prepare("INSERT INTO sessions (user_id, token, expires_at) VALUES (?, ?, ?)");
$stmt->execute([$user['id'], $token, $expiresAt]);

// Retourner les données utilisateur (sans le mot de passe)
unset($user['password']);

sendJSON([
    'user' => $user,
    'token' => $token
]);