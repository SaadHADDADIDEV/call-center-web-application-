<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJSON(['error' => 'Méthode non autorisée'], 405);
}

$user = authenticate();
$pdo = getDB();

// Supprimer toutes les sessions de cet utilisateur
$stmt = $pdo->prepare("DELETE FROM sessions WHERE user_id = ?");
$stmt->execute([$user['id']]);

sendJSON(['message' => 'Déconnexion réussie']);