<?php
require_once 'config.php';

// We expect a POST request now
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJSON(['error' => 'Méthode non autorisée, POST attendu'], 405);
}

$user = authenticate();
$data = getRequestBody();

// Check if we are faking a PUT request
if (!isset($data['_method']) || strtoupper($data['_method']) !== 'PUT') {
    sendJSON(['error' => 'Méthode PUT non spécifiée'], 400);
}

$demande_id = $data['id'] ?? null;
$statut = $data['statut'] ?? '';

if (!$demande_id) {
    sendJSON(['error' => 'ID de demande manquant dans le corps de la requête'], 400);
}

if (!in_array($statut, ['en_cours', 'ouvert', 'ferme'])) {
    sendJSON(['error' => 'Statut invalide envoyé: ' . $statut], 400);
}

$pdo = getDB();

// Verify the demand exists
$stmt = $pdo->prepare("SELECT * FROM demandes WHERE id = ?");
$stmt->execute([$demande_id]);
$demande = $stmt->fetch();

if (!$demande) {
    sendJSON(['error' => 'Demande introuvable'], 404);
}

// Admin can edit anything. Counselor can only edit their own demands.
if ($user['role'] === 'conseiller' && $demande['conseiller_id'] != $user['id']) {
    sendJSON(['error' => 'Non autorisé à modifier cette demande'], 403);
}

// Update the status
$stmt = $pdo->prepare("UPDATE demandes SET statut = ? WHERE id = ?");
$stmt->execute([$statut, $demande_id]);

sendJSON(['message' => 'Statut mis à jour avec succès']);