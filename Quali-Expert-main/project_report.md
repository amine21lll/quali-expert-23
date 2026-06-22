# RAPPORT TECHNIQUE DE PROJET : QUALI-EXPERT
*Plateforme SaaS full-stack de Diagnostic & de Gestion de Prospects*

---

## 1. Introduction & Objectifs du Projet
**Quali-Expert** est une plateforme SaaS (Software as a Service) full-stack conçue pour les cabinets de conseil, de diagnostic industriel et d'audit de normes de qualité (ex: ISO). L'application s'articule autour de deux axes majeurs :
1. **Un portail public moderne (Landing Page)** : Une vitrine premium permettant d'exposer les services, les valeurs, les normes traitées et de collecter les demandes de diagnostic des clients via un formulaire interactif.
2. **Un Espace Administration sécurisé (Back-Office CRM)** : Une plateforme complète de type CRM permettant aux administrateurs de suivre les demandes (leads), d'analyser les indicateurs de performance, de gérer les équipes, de générer des clés d'intégration API et de piloter les configurations SaaS.

---

## 2. Architecture Générale du Système

La plateforme Quali-Expert repose sur une architecture découplée moderne de type **Serverless-Ready**. Le schéma suivant illustre l'interaction globale du système :

![Architecture Générale](file:///c:/project-annouka-stage/architecture_generale.png)

### Flux de données :
1. **Client (Browser)** : L'interface utilisateur construite en **React** et stylisée via **Tailwind CSS** interagit avec le serveur via des requêtes HTTP standards et des **Server Actions** sécurisées.
2. **Serveur Next.js** : Gère le routage applicatif, l'authentification (via un Middleware Edge) et expose des API REST.
3. **Prisma ORM** : Traduit les modèles d'objets applicatifs en requêtes SQL optimisées.
4. **Base de données** : SQLite (développement) ou PostgreSQL (production) stocke de manière persistante les relations applicatives.

---

## 3. Modélisation de la Base de Données (ERD)

La base de données stocke de manière relationnelle les informations d'authentification, les leads de prospection, les clés d'intégration tierces et les configurations SaaS. Le schéma entité-association (ERD) suivant décrit les tables et leurs clés :

![Entity-Relation Diagram](file:///c:/project-annouka-stage/erd_quali_expert.png)

### Description des tables principales :
*   **User & Role** : Gestion de l'identité et du contrôle d'accès basé sur les rôles (RBAC). Les rôles incluent `SUPER_ADMIN`, `ADMIN`, `MANAGER` et `VIEWER`, chacun avec des privilèges de lecture/écriture stricts.
*   **Lead** : Stocke les coordonnées des clients, leur entreprise, leur besoin et le niveau d'urgence.
*   **ApiKey** : Enregistre de manière chiffrée les clés cryptographiques autorisées pour le pontage d'API externe.
*   **Setting (Notification & Billing)** : Stocke les configurations générales sous format JSON structuré (toggles de notification, abonnement actif).

---

## 4. Maquette de l'Interface Publique (Wireframe Landing Page)

Le site public est architecturé de manière à guider l'utilisateur de la découverte des compétences jusqu'au formulaire de conversion finale :

![Landing Page Wireframe](file:///c:/project-annouka-stage/wireframe_landing.png)

### Sections majeures :
*   **Hero & Stats Section** : Une accroche percutante mettant en valeur la crédibilité du cabinet avec des chiffres clés.
*   **Services Grid** : Une présentation modulaire et interactive des blocs de compétences (Qualité, Environnement, Sécurité).
*   **Formulaire de Diagnostic** : Zone interactive de saisie pour soumettre instantanément un lead en base de données.

---

## 5. Maquette de l'Interface d'Administration (Wireframe Dashboard)

L'Espace Admin regroupe les outils de suivi dans une interface fluide et hautement visuelle :

![Admin Dashboard Wireframe](file:///c:/project-annouka-stage/wireframe_dashboard.png)

### Fonctionnalités de l'interface :
*   **Barre latérale (Sidebar)** : Navigation collapsible pour basculer entre le Dashboard, la gestion des prospects et les paramètres avancés.
*   **Cartes KPIs** : Visualisation instantanée de l'état de conversion en temps réel.
*   **Timeline Recharts** : Graphique d'analyse temporelle des demandes entrantes.
*   **Tableau de prospects (Data Table)** : Liste interactive avec pagination, filtres par urgence, changements rapides de statuts (Nouveau ➔ En Cours ➔ Traité), et modules d'exports de rapports Excel et fiches d'audit PDF.

---

## 6. Synthèse Technique du Projet
*   **Sécurité accrue** : Sessions cookies HTTP-only avec clés chiffrées JWT.
*   **Performance Edge** : Authentification et redirections instantanées opérées au plus proche de l'utilisateur grâce au middleware Next.js.
*   **Extensibilité SaaS** : Module API Key opérationnel pour pontage vers des CRMs comme Salesforce ou Zapier, et gestionnaire de facturation dynamique.
