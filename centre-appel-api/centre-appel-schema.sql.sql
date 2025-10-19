-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : dim. 19 oct. 2025 à 16:28
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `centre_appel`
--

-- --------------------------------------------------------

--
-- Structure de la table `demandes`
--

CREATE TABLE `demandes` (
  `id` int(11) NOT NULL,
  `sujet` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `client` varchar(255) NOT NULL,
  `statut` enum('en_cours','ouvert','ferme') DEFAULT 'en_cours',
  `conseiller_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `demandes`
--

INSERT INTO `demandes` (`id`, `sujet`, `description`, `client`, `statut`, `conseiller_id`, `created_at`, `updated_at`) VALUES
(27, 'Problème de connexion urgent', 'Impossible de me connecter depuis hier soir.', 'Alpha Logistique', 'ferme', 2, '2025-10-17 11:51:59', '2025-10-18 11:53:23'),
(28, 'Facture non reçue', 'Je n\'ai toujours pas reçu ma facture ce mois-ci.', 'Client A', 'ouvert', 3, '2025-10-17 11:51:59', '2025-10-18 11:51:59'),
(29, 'Demande de support technique', 'Mon appareil X ne démarre plus.', 'Client B', 'en_cours', 4, '2025-10-17 11:51:59', '2025-10-18 11:51:59'),
(30, 'Question sur l\'abonnement', 'Quelles sont les options pour changer de forfait ?', 'Client C', 'en_cours', 5, '2025-10-17 11:51:59', '2025-10-18 11:51:59'),
(31, 'Bug affichage profil', 'Mon nom s\'affiche incorrectement.', 'Client D', 'ouvert', 6, '2025-10-17 11:51:59', '2025-10-18 11:51:59'),
(32, 'Résiliation contrat Z', 'Je souhaite arrêter mon contrat Z.', 'Client E', 'ferme', 2, '2025-10-17 11:51:59', '2025-10-18 11:53:25'),
(33, 'Facture incorrecte - Octobre', 'Le montant de ma facture d\'octobre semble erroné.', 'BTP Maroc', 'en_cours', 3, '2025-10-16 11:51:59', '2025-10-18 11:51:59'),
(34, 'Demande de devis projet X', 'J\'aimerais obtenir un devis pour le projet X.', 'Innov Services', 'ouvert', 4, '2025-10-16 11:51:59', '2025-10-18 11:51:59'),
(35, 'Lenteurs sur la plateforme', 'L\'application est particulièrement lente aujourd\'hui.', 'Web Solutions', 'en_cours', 5, '2025-10-15 11:51:59', '2025-10-18 11:51:59'),
(36, 'Modification coordonnées', 'Mise à jour de mon numéro de téléphone.', 'Client F', 'ferme', 6, '2025-10-15 11:51:59', '2025-10-18 11:51:59'),
(37, 'Problème livraison commande 123', 'Je n\'ai pas reçu ma commande.', 'Client G', 'ferme', 2, '2025-10-15 11:51:59', '2025-10-18 11:53:26'),
(38, 'Demande documentation API', 'Où puis-je trouver la documentation technique ?', 'Client H', 'ouvert', 3, '2025-10-15 11:51:59', '2025-10-18 11:51:59'),
(39, 'Modifier les informations de contact', 'Je dois changer l\'adresse email associée à mon compte.', 'Pharma Plus', 'ferme', 4, '2025-10-14 11:51:59', '2025-10-18 11:51:59'),
(40, 'Question sur l\'API', 'Comment puis-je intégrer votre API avec mon système ?', 'Tech Advance', 'en_cours', 5, '2025-10-13 11:51:59', '2025-10-18 11:51:59'),
(41, 'Problème d\'affichage mobile', 'Le site s\'affiche mal sur mon téléphone.', 'Mode Chic', 'ouvert', 6, '2025-10-13 11:51:59', '2025-10-18 11:51:59'),
(42, 'Double facturation', 'J\'ai été facturé deux fois pour le même service.', 'Client I', 'ferme', 2, '2025-10-13 11:51:59', '2025-10-18 11:53:27'),
(43, 'Demande de partenariat', 'Nous souhaiterions discuter d\'un partenariat.', 'Client J', 'ouvert', 3, '2025-10-13 11:51:59', '2025-10-18 11:51:59'),
(44, 'Accès impossible au compte', 'Mot de passe oublié ne fonctionne pas.', 'Client K', 'en_cours', 4, '2025-10-13 11:51:59', '2025-10-18 11:51:59'),
(45, 'Résiliation de contrat', 'Je souhaite résilier mon abonnement.', 'Compta Expert', 'ferme', 5, '2025-10-12 11:51:59', '2025-10-18 11:51:59'),
(46, 'Option d\'export manquante', 'Impossible d\'exporter les données en CSV.', 'Data Vision', 'en_cours', 6, '2025-10-12 11:51:59', '2025-10-18 11:51:59'),
(47, 'Question générale', 'Pouvez-vous m\'expliquer le fonctionnement de X ?', 'Client L', 'ferme', 2, '2025-10-12 11:51:59', '2025-10-18 11:53:29'),
(48, 'Besoin d\'assistance technique', 'Mon appareil ne fonctionne plus correctement.', 'Electro Maroc', 'ouvert', 3, '2025-10-11 11:51:59', '2025-10-18 11:51:59'),
(49, 'Suggestion d\'amélioration', 'Il serait utile d\'avoir une fonction de recherche avancée.', 'Innov Services', 'ouvert', 4, '2025-10-10 11:51:59', '2025-10-18 11:51:59'),
(50, 'Problème de paiement CB', 'Mon paiement par carte a été refusé.', 'BTP Maroc', 'en_cours', 5, '2025-10-10 11:51:59', '2025-10-18 11:51:59'),
(51, 'Demande urgente : compte piraté ?', 'Activité suspecte sur mon compte.', 'Client M', 'en_cours', 6, '2025-10-10 11:51:59', '2025-10-18 11:51:59'),
(52, 'Nouvelle fonctionnalité souhaitée', 'Ajouter une option Y serait super.', 'Client N', 'ferme', 2, '2025-10-10 11:51:59', '2025-10-18 11:53:30'),
(53, 'Information RGPD', 'Comment supprimer mes données personnelles ?', 'Client O', 'ouvert', 3, '2025-10-10 11:51:59', '2025-10-18 11:51:59'),
(54, 'Erreur 500 sur page X', 'La page X renvoie une erreur serveur.', 'Client P', 'en_cours', 4, '2025-10-10 11:51:59', '2025-10-18 11:51:59'),
(55, 'Demande de formation', 'Organisez-vous des sessions de formation pour vos outils ?', 'Web Solutions', 'en_cours', 5, '2025-10-09 11:51:59', '2025-10-18 11:51:59'),
(56, 'Bug mineur interface', 'Un bouton est mal aligné dans mon profil.', 'Alpha Logistique', 'ferme', 6, '2025-10-09 11:51:59', '2025-10-18 11:51:59'),
(57, 'Question sur la sécurité', 'Quelles mesures de sécurité avez-vous mises en place ?', 'Tech Advance', 'ferme', 2, '2025-10-08 11:51:59', '2025-10-18 11:53:32'),
(58, 'Test', 'Test', 'Test', 'ferme', 2, '2025-10-18 13:30:25', '2025-10-18 13:31:38');

-- --------------------------------------------------------

--
-- Structure de la table `sessions`
--

CREATE TABLE `sessions` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `token` varchar(255) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `token`, `expires_at`, `created_at`) VALUES
(23, 2, '674f00eba279d20fa04fca002299fec132a78df75cc19db1f3e0e16f1d736a53', '2025-10-19 15:30:55', '2025-10-18 13:30:55'),
(25, 1, 'eede09a9a3e8b61c5517dbc25e2c39a8d212967c66803e8461da5e6f50bce3cd', '2025-10-20 16:19:48', '2025-10-19 14:19:48');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','conseiller') DEFAULT 'conseiller',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'Admin Principal', 'admin@test.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', '2025-10-18 11:47:16'),
(2, 'Amina Alami', 'amina.alami@test.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'conseiller', '2025-10-18 11:47:16'),
(3, 'Mehdi Bennani', 'mehdi.bennani@test.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'conseiller', '2025-10-18 11:47:16'),
(4, 'Fatima Cherkaoui', 'fatima.cherkaoui@test.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'conseiller', '2025-10-18 11:47:16'),
(5, 'Youssef El Amrani', 'youssef.elamrani@test.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'conseiller', '2025-10-18 11:47:16'),
(6, 'Salma Fassi', 'salma.fassi@test.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'conseiller', '2025-10-18 11:47:16');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `demandes`
--
ALTER TABLE `demandes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `conseiller_id` (`conseiller_id`);

--
-- Index pour la table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `token` (`token`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `demandes`
--
ALTER TABLE `demandes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=59;

--
-- AUTO_INCREMENT pour la table `sessions`
--
ALTER TABLE `sessions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `demandes`
--
ALTER TABLE `demandes`
  ADD CONSTRAINT `demandes_ibfk_1` FOREIGN KEY (`conseiller_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `sessions`
--
ALTER TABLE `sessions`
  ADD CONSTRAINT `sessions_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
