<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendJSON(['error' => 'Méthode non autorisée'], 405);
}

$user = authenticate();
$pdo = getDB();

// Si admin : toutes les demandes
// Si conseiller : uniquement ses demandes
if ($user['role'] === 'admin') {
    $stmt = $pdo->query("
        SELECT d.*, 
               u.name as conseiller_name, 
               u.email as conseiller_email
        FROM demandes d
        LEFT JOIN users u ON d.conseiller_id = u.id
        ORDER BY d.created_at DESC
    ");
} else {
    $stmt = $pdo->prepare("
        SELECT d.*, 
               u.name as conseiller_name, 
               u.email as conseiller_email
        FROM demandes d
        LEFT JOIN users u ON d.conseiller_id = u.id
        WHERE d.conseiller_id = ?
        ORDER BY d.created_at DESC
    ");
    $stmt->execute([$user['id']]);
}

$demandes = $stmt->fetchAll();

// Formatter les données pour inclure l'objet conseiller
$result = array_map(function($demande) {
    return [
        'id' => (int)$demande['id'],
        'sujet' => $demande['sujet'],
        'description' => $demande['description'],
        'client' => $demande['client'],
        'statut' => $demande['statut'],
        'conseiller_id' => $demande['conseiller_id'] ? (int)$demande['conseiller_id'] : null,
        'conseiller' => $demande['conseiller_id'] ? [
            'id' => (int)$demande['conseiller_id'],
            'name' => $demande['conseiller_name'],
            'email' => $demande['conseiller_email']
        ] : null,
        'created_at' => $demande['created_at'],
        'updated_at' => $demande['updated_at']
    ];
}, $demandes);

sendJSON($result);