
## Remarque sur la mise en place

On a commencé par cloner le dépôt de notre groupe puis on a téléchargé et décompressé le fichier ct2026.zip dans le projet.

On a utilisé Docker comme demandé. On a modifié le fichier compose.yml pour ajouter nos informations aux deux endroits nécessaires.

Comme indiqué dans le mail, on a ajouté dans le .gitignore les fichiers suivants pour éviter de les versionner :

compose.yml  
HELP.md  
Dockerfile_angular  
Dockerfile_symfony  

## Question 1 : Modélisation des parties

Pour programmer les informations d’une partie, on a transformé chaque information demandée dans le sujet en propriété dans l’entité Partie.

Certaines informations simples comme la date ou le nombre de joueurs sont directement représentées par un seul attribut.

Pour d’autres, on a fait des choix pour avoir quelque chose de plus propre et plus flexible.

Le lieu, par exemple, a été séparé en deux propriétés : une pour la ville et une autre pour le détail du lieu. Cela permet d’avoir des données plus précises et plus faciles à exploiter.

Le jeu joué n’est pas stocké comme un simple texte mais comme une relation vers l’entité Jeu, ce qui permet de relier chaque partie à un jeu existant dans la base.

Voici les propriétés choisies :

| Propriété | Type | Description |
| --- | --- | --- |
| startedAt | datetime | stocke la date et l’heure de début de la partie |
| ville | string | indique la ville |
| lieuDetail | string | précise le lieu exact |
| jeu | relation ManyToOne vers Jeu | référence le jeu joué |
| nbJoueurs | integer | nombre de joueurs |
| dureeEffective | integer | durée réelle en minutes |
| commentaire | text | permet d’ajouter une description libre |

## Question 2 : Backend API Platform

Le backend Symfony expose les entités `Jeu` et `Partie` comme ressources API Platform.

La base de données utilisée est SQLite avec le fichier `backend/var/data_dev.db`.

Points d'entrée de l'API :

| Ressource | Collection      | Élément               | créer               | supprimé                  | 
| ---       | ---             | ---                   |  ------             |   -------                 |
| Jeux      | `/api/jeux`     | `/api/jeux/{id}`      |   `/api/jeux`       |  `/api/jeux/{id}`         |
| Parties   | `/api/parties`  | `/api/parties/{id}`   |   `/api/parties`    |    `/api/parties/{id}`    |

L'interface de documentation API Platform est disponible sur `/api`.

## Commandes utilisées

```

docker compose up --build -d
docker exec -ti symfony_server bash
docker exec -ti angular_server bash

cd backend
composer install
symfony console make:entity Jeu
symfony console make:entity Partie
symfony console make:migration
symfony console doctrine:database:create
symfony console doctrine:migrations:migrate

```
## Question 3 : Fixtures

Des fixtures ont été ajoutées dans `backend/src/DataFixtures/AppFixtures.php`.

Elles créent 10 jeux réels.
Elles créent aussi 50 parties avec une répartition non équilibrée entre les jeux.

## Commandes utilisées
symfony console doctrine:migrations:migrate
symfony console doctrine:fixtures:load

## Question 4 : Composant About

cette question, nous avons créé un composant Angular nommé `about`.
Ce composant est accessible à l’adresse suivante :
http://localhost:8081/about

## Commandes utilisées:

docker exec -ti angular_server bash
ng generate component pages/about
npm install
ng serve --host 0.0.0.0

## Question 5 : Services Angular

Nous avons ajouté deux services Angular pour communiquer avec le backend Symfony/API Platform :

- JeuService
- PartieService

Ces services permettent de manipuler les données du backend depuis le frontend Angular.

Le service JeuService permet de :

- récupérer tous les jeux ;
- récupérer un jeu précis ;
- ajouter un jeu ;
- modifier un jeu ;
- supprimer un jeu.

Le service PartieService permet de :

- récupérer toutes les parties ;
- récupérer une partie précise ;
- ajouter une partie ;
- modifier une partie ;
- supprimer une partie.

URLs utilisés :

JeuService http://localhost:8082/api/jeux 
PartieService http://localhost:8082/api/parties 

Pour créer ou modifier une partie, le service transforme l’identifiant du jeu en IRI API Platform, par exemple /api/jeux/1.

## commandes utilisées :

ng generate service services/jeu
ng generate service services/partie

## Question 6 : Composants Angular pour les jeux

Nous avons ajouté les composants Angular permettant de gérer les jeux depuis le frontend.

Les composants créés sont :

- pages/jeux/jeu-list
- pages/jeux/jeu-detail
- pages/jeux/jeu-form

Ces composants permettent de :

- afficher la liste de tous les jeux ;
- afficher le détail d’un jeu ;
- ajouter un nouveau jeu ;
- modifier un jeu existant ;
- supprimer un jeu.

Les routes Angular ajoutées sont :

/jeux  affiche la liste des jeux 
/jeux/:id  affiche le détail d’un jeu 
/jeux/new  affiche le formulaire d’ajout d’un jeu 
/jeux/:id/edit  affiche le formulaire de modification d’un jeu 

Les composants utilisent le service JeuService créé à la question précédente pour communiquer avec l’API Symfony.

## Commandes utilisées

ng generate component pages/jeux/jeu-list 
ng generate component pages/jeux/jeu-detail 
ng generate component pages/jeux/jeu-form 

## Question 7 : Composants Angular pour les parties

Nous avons ajouté les composants Angular permettant de gérer les parties depuis le frontend.

Les composants créés sont :

- pages/parties/partie-list
- pages/parties/partie-detail
- pages/parties/partie-form

Ces composants permettent de :

- afficher la liste de toutes les parties ;
- afficher le détail d’une partie ;
- ajouter une nouvelle partie ;
- modifier une partie existante ;
- supprimer une partie.

Les routes Angular ajoutées sont :


/parties   affiche la liste des parties 
/parties/:id   affiche le détail d’une partie 
/parties/new   affiche le formulaire d’ajout d’une partie 
/parties/:id/edit   affiche le formulaire de modification d’une partie 

Le formulaire de partie utilise aussi JeuService pour récupérer la liste des jeux et associer une partie à un jeu existant.

## Commandes utilisées

ng generate component pages/parties/partie-list 
ng generate component pages/parties/partie-detail 
ng generate component pages/parties/partie-form 


## Question 8 : Barre de navigation et Material Design

Nous avons ajouté une barre de navigation globale à l’application Angular.

Cette barre permet de naviguer entre les pages principales de l’application :

- `/about` : page de présentation de l’application ;
- `/jeux` : liste des jeux ;
- `/parties` : liste des parties.

La barre de navigation est définie dans le composant racine de l’application :

- `frontend/src/app/app.component.ts`
- `frontend/src/app/app.component.html`
- `frontend/src/app/app.component.scss`

L’application utilise Angular Material pour la mise en forme.  
Les modules Material utilisés pour la barre de navigation sont :

- `MatToolbarModule`
- `MatButtonModule`

Nous avons aussi ajouté une mise en forme globale dans :

- `frontend/src/styles.scss`

Cette mise en forme améliore l’affichage général de l’application, notamment les pages, les tableaux, les formulaires et les boutons.

### Commandes utilisées

docker exec -ti angular_server bash
cd frontend
ng add @angular/material
ng serve --host 0.0.0.0 --port 4200

## Question 9 : Authentification et rôles

Nous avons mis en place un système d’authentification simple.

Un utilisateur peut :

- créer un compte ;
- choisir un rôle : `user` ou `admin` ;
- se connecter ;
- se déconnecter.

Lorsqu’un utilisateur est connecté, son nom utilisateur et son rôle sont affichés dans la barre de navigation.

Côté backend, nous avons ajouté :

- l’entité `UserAccount` ;
- le repository `UserAccountRepository` ;
- le contrôleur `AuthController`.

Points d’entrée ajoutés :

| Méthode | URL | Description |
|---|---|---|
| POST | `/api/app/signup` | Création d’un compte |
| POST | `/api/app/login` | Connexion |

Côté frontend, nous avons ajouté :

- `AuthService` ;
- le composant `LoginComponent` ;
- le composant `SignupComponent` ;
- les routes `/login` et `/signup`.

### Commandes utilisées :


ng generate component pages/login
ng generate component pages/signup


php bin/console make:migration
php bin/console doctrine:migrations:migrate

## Question 10 : Gestion des droits d’accès

Nous avons ajouté des restrictions d’accès côté Angular.

Règles mises en place :

- un utilisateur non connecté peut consulter la base des jeux ;
- un utilisateur non connecté est redirigé vers `/login` s’il tente d’accéder aux pages des parties ;
- un utilisateur connecté peut accéder aux pages des parties ;
- un utilisateur non administrateur ne peut pas accéder aux formulaires d’ajout et de modification des jeux ;
- seul un utilisateur avec le rôle `admin` peut accéder aux formulaires d’ajout et de modification des jeux.

Fichiers ajoutés :

- `frontend/src/app/guards/auth.guard.ts`
- `frontend/src/app/guards/admin.guard.ts`

Fichiers modifiés :

- `frontend/src/app/app.routes.ts`
- `frontend/src/app/app.component.html`
- `frontend/src/app/pages/jeux/jeu-list`
- `frontend/src/app/pages/jeux/jeu-form`
- `frontend/src/app/pages/parties`

Commandes utilisées :

```bash
mkdir -p src/app/guards
touch src/app/guards/auth.guard.ts
touch src/app/guards/admin.guard.ts
ng serve --host 0.0.0.0 --port 4200
```

## Question 11 Extension : gestion de ludothèque et prêts de jeux

### Description
Cette extension ajoute une fonctionnalité de gestion de ludothèque et de prêts de jeux à l’application. Elle permet de suivre l’état des copies physiques des jeux, de gérer les emprunts par des membres, de traiter les retours et de localiser les prêts par lieu. Ce n’est pas une simple consultation de jeux ou de parties : c’est une vraie gestion d’inventaire adaptée à un club ou une association de joueurs.

### Valeur ajoutée
- suivi des copies physiques des jeux (`disponible`, `emprunté`, `en retard`, `endommagé`)
- gestion des prêts et retours
- lien direct entre les jeux existants et leur disponibilité
- visualisation des prêts par lieu et par ville (réutilisant les données de lieu des parties)
- enrichissement des autres pages : disponibilité des jeux dans la liste, état des copies sur la fiche jeu, historique des prêts et vue par lieu
- fonctionnalité réaliste et utile pour un club de jeux de société

### Implémentation
- Backend Symfony
  - création de l’entité `Loan` (prêt)
  - chaque `Loan` contient :
    - partie empruntée (`Partie`) - réutilise le lieu et la date de la partie
    - membre emprunteur
    - statut (`emprunté`, `retourné`, `en retard`)
  - ajout d’une API REST :
    - `GET /api/loans`
    - `POST /api/loans`
    - `PATCH /api/loans/{id}`
    - `GET /api/loans/by-location/{ville}` pour voir les prêts par ville
  - ajout d’un endpoint `GET /api/library` pour lister les jeux et leur disponibilité

- Frontend Angular
  - création d’un service `LoanService` pour appeler l’API des prêts
  - création d’un composant `LibraryComponent` pour afficher la ludothèque et les états de copies
  - création d’un composant `LoansComponent` pour gérer les prêts et marquer les retours
  - création d’un composant `LoansByLocationComponent` pour afficher les prêts regroupés par ville
  - utilisation d’observables et du filtre `async` pour afficher les données
  - mise à jour des composants jeux existants pour afficher la disponibilité et permettre le prêt depuis une fiche jeu
  - mise à jour des composants parties pour permettre la réservation d’une partie

### Liens avec les autres composants
- la page de liste de jeux affiche maintenant la disponibilité des jeux
- la page détail d’un jeu montre les copies physiques et l’état des prêts
- la page de prêts permet de suivre les emprunteurs, les retours et les dates prévues
- la page des prêts par lieu permet de voir les réservations regroupées par ville (utilisant `Partie.ville`)
- l’extension modifie réellement l’application : elle crée un workflow nouveau, utile et intégré, et pas seulement une page supplémentaire

