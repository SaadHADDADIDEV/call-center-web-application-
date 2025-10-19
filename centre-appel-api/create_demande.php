<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJSON(['error' => 'Méthode non autorisée'], 405);
}

$user = authenticate();

// Seul l'admin peut créer des demandes
if ($user['role'] !== 'admin') {
    sendJSON(['error' => 'Non autorisé'], 403);
}

$data = getRequestBody();
$sujet = $data['sujet'] ?? '';
$description = $data['description'] ?? '';
$client = $data['client'] ?? '';

if (empty($sujet) || empty($description) || empty($client)) {
    sendJSON(['error' => 'Tous les champs sont requis'], 400);
}

$pdo = getDB();

// Trouver le conseiller avec le moins de demandes en cours
$stmt = $pdo->query("
    SELECT u.id, COUNT(d.id) as demandes_count
    FROM users u
    LEFT JOIN demandes d ON u.id = d.conseiller_id AND d.statut = 'en_cours'
    WHERE u.role = 'conseiller'
    GROUP BY u.id
    ORDER BY demandes_count ASC
    LIMIT 1
");
$conseiller = $stmt->fetch();

$conseiller_id = $conseiller ? $conseiller['id'] : null;

// Créer la demande
$stmt = $pdo->prepare("
    INSERT INTO demandes (sujet, description, client, statut, conseiller_id)
    VALUES (?, ?, ?, 'en_cours', ?)
");
$stmt->execute([$sujet, $description, $client, $conseiller_id]);

$demande_id = $pdo->lastInsertId();

// Récupérer la demande créée avec les infos du conseiller
$stmt = $pdo->prepare("
    SELECT d.*, 
           u.name as conseiller_name, 
           u.email as conseiller_email
    FROM demandes d
    LEFT JOIN users u ON d.conseiller_id = u.id
    WHERE d.id = ?
");
$stmt->execute([$demande_id]);
$demande = $stmt->fetch();

// Formatter la réponse
$result = [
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

sendJSON($result, 201);