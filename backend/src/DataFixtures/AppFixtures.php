<?php

namespace App\DataFixtures;

use App\Entity\Jeu;
use App\Entity\Partie;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use App\Entity\Loan;
use App\Entity\UserAccount;

class AppFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $jeuxData = [
            ['Catan', 'Klaus Teuber', 'Kosmos', 1995, 3, 4, 60, 120, 'gestion_ressources', 'Jeu de développement et de commerce de ressources.'],
            ['Carcassonne', 'Klaus-Jürgen Wrede', 'Hans im Glück', 2000, 2, 5, 35, 45, 'placement_ouvriers', 'Jeu de pose de tuiles et de placement de partisans.'],
            ['7 Wonders', 'Antoine Bauza', 'Repos Production', 2010, 3, 7, 30, 45, 'draft', 'Jeu de civilisation basé sur le draft de cartes.'],
            ['Azul', 'Michael Kiesling', 'Plan B Games', 2017, 2, 4, 30, 45, 'collection', 'Jeu abstrait de collection et placement de tuiles.'],
            ['Ticket to Ride', 'Alan R. Moon', 'Days of Wonder', 2004, 2, 5, 30, 60, 'collection', 'Jeu familial de construction de lignes ferroviaires.'],
            ['Pandemic', 'Matt Leacock', 'Z-Man Games', 2008, 2, 4, 45, 60, 'cooperation', 'Jeu coopératif dans lequel les joueurs luttent contre des maladies.'],
            ['Codenames', 'Vlaada Chvátil', 'Czech Games Edition', 2015, 2, 8, 15, 30, 'cooperation', 'Jeu d’association d’idées par équipes.'],
            ['Splendor', 'Marc André', 'Space Cowboys', 2014, 2, 4, 30, 45, 'gestion_ressources', 'Jeu de développement avec jetons et cartes.'],
            ['Terraforming Mars', 'Jacob Fryxelius', 'FryxGames', 2016, 1, 5, 90, 180, 'gestion_ressources', 'Jeu stratégique de développement de Mars.'],
            ['Dixit', 'Jean-Louis Roubira', 'Libellud', 2008, 3, 8, 30, 45, 'bluff', 'Jeu d’imagination et d’interprétation d’images.'],
        ];

        $jeux = [];

        foreach ($jeuxData as $data) {
            $jeu = new Jeu();
            $jeu->setNom($data[0]);
            $jeu->setAuteurPrincipal($data[1]);
            $jeu->setEditeur($data[2]);
            $jeu->setAnneePublication($data[3]);
            $jeu->setNombreJoueursMin($data[4]);
            $jeu->setNombreJoueursMax($data[5]);
            $jeu->setDureeMin($data[6]);
            $jeu->setDureeMax($data[7]);
            $jeu->setMecaniquePrincipale($data[8]);
            $jeu->setDescription($data[9]);

            $manager->persist($jeu);
            $jeux[] = $jeu;
        }

        $villes = ['Orléans', 'Tours', 'Blois', 'Paris', 'Nantes'];
        $lieux = ['Université', 'Maison', 'Bar à jeux', 'Médiathèque', 'Salle associative'];
        $commentaires = [
            'Partie découverte.',
            'Partie très serrée.',
            'Bonne ambiance.',
            'Partie rapide.',
            'Partie longue mais intéressante.',
        ];
        $usersData = [
            ['admin', 'admin', UserAccount::ROLE_ADMIN],
            ['alice', 'alice', UserAccount::ROLE_USER],
            ['bob', 'bob', UserAccount::ROLE_USER],
        ];
 
        $users = [];
        foreach ($usersData as $data) {
            $user = new UserAccount();
            $user->setUsername($data[0]);
            $user->setPassword($data[1]);
            $user->setRole($data[2]);
            $manager->persist($user);
            $users[] = $user;
        }
        // Répartition non équilibrée : total = 50 parties
        $repartition = [12, 9, 7, 6, 5, 4, 3, 2, 1, 1];

        $numero = 0;

        foreach ($repartition as $indexJeu => $nombreParties) {
            for ($i = 0; $i < $nombreParties; $i++) {
                $jeu = $jeux[$indexJeu];

                $partie = new Partie();

                $date = (new \DateTimeImmutable('2026-01-01 18:00:00'))
                    ->modify('+' . $numero . ' days');

                $partie->setStartedAt($date);
                $partie->setVille($villes[$numero % count($villes)]);
                $partie->setLieuDetail($lieux[$numero % count($lieux)]);
                $partie->setJeu($jeu);
                $partie->setNbJoueurs(
                    rand($jeu->getNombreJoueursMin(), $jeu->getNombreJoueursMax())
                );
                $partie->setDureeEffective(
                    rand($jeu->getDureeMin(), $jeu->getDureeMax())
                );
                $partie->setCommentaire($commentaires[$numero % count($commentaires)]);
                $partie->setUserAccount($users[1 + ($numero % 2)]);
                $manager->persist($partie);
                $numero++;
            }
        }
        
        $loansData = [
            // [indexJeu, indexUser (1 ou 2), ville, joursDepuis, dureePrevue, status]
            [0, 1, 'Orléans',  -3, 14, Loan::STATUS_BORROWED],
            [1, 2, 'Tours',    -1, 7,  Loan::STATUS_BORROWED],
            [2, 1, 'Orléans',  -10, 7, Loan::STATUS_LATE],
            [3, 2, 'Blois',    -20, 7, Loan::STATUS_RETURNED],
            [4, 1, 'Paris',    -2, 14, Loan::STATUS_BORROWED],
            [5, 2, 'Orléans',  -15, 7, Loan::STATUS_RETURNED],
            [6, 1, 'Tours',    -5, 14, Loan::STATUS_BORROWED],
            [7, 2, 'Nantes',   -8, 7, Loan::STATUS_LATE],
        ];
 
        $today = new \DateTimeImmutable('today');
 
        foreach ($loansData as $data) {
            $loan = new Loan();
            $loan->setJeu($jeux[$data[0]]);
            $loan->setEmprunteur($users[$data[1]]);
            $loan->setVille($data[2]);
 
            $borrowed = $today->modify($data[3] . ' days');
            $due = $borrowed->modify('+' . $data[4] . ' days');
 
            $loan->setBorrowedAt($borrowed);
            $loan->setDueAt($due);
            $loan->setStatus($data[5]);
 
            if ($data[5] === Loan::STATUS_RETURNED) {
                $loan->setReturnedAt($borrowed->modify('+' . max(1, $data[4] - 1) . ' days'));
            }
 
            $manager->persist($loan);
        }
 

        $manager->flush();
    }
}