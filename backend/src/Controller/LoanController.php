<?php

namespace App\Controller;

use App\Entity\Jeu;
use App\Entity\Loan;
use App\Repository\JeuRepository;
use App\Repository\LoanRepository;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class LoanController
{
    /**
     * Liste des prêts dans une ville donnée.
     */
    #[Route('/api/loans/by-location/{ville}', methods: ['GET'])]
    public function byLocation(string $ville, LoanRepository $repo): JsonResponse
    {
        $loans = $repo->findBy(['ville' => $ville]);

        $result = array_map(static function ($loan) {
            $jeu = $loan->getJeu();
            $emprunteur = $loan->getEmprunteur();

            return [
                'id' => $loan->getId(),
                'ville' => $loan->getVille(),
                'status' => $loan->getStatus(),
                'borrowedAt' => $loan->getBorrowedAt()?->format(\DateTimeInterface::ATOM),
                'dueAt' => $loan->getDueAt()?->format(\DateTimeInterface::ATOM),
                'returnedAt' => $loan->getReturnedAt()?->format(\DateTimeInterface::ATOM),
                'jeu' => $jeu ? [
                    'id' => $jeu->getId(),
                    'nom' => $jeu->getNom(),
                ] : null,
                'emprunteur' => $emprunteur ? [
                    'id' => $emprunteur->getId(),
                    'username' => $emprunteur->getUsername(),
                ] : null,
            ];
        }, $loans);

        return new JsonResponse($result);
    }

    /**
     * Disponibilité d'un jeu, agrégée par ville.
     * Endpoint public : pas d'information sur les emprunteurs.
     *
     * Réponse :
     * {
     *   "jeuId": 1, "jeuNom": "Catan",
     *   "villes": [
     *     { "ville": "Orléans", "enCours": 2, "retournes": 1, "disponible": false },
     *     { "ville": "Tours",   "enCours": 0, "retournes": 3, "disponible": true  }
     *   ]
     * }
     */
    #[Route('/api/jeux/{id}/availability', methods: ['GET'])]
    public function availability(int $id, JeuRepository $jeuRepo, LoanRepository $loanRepo): JsonResponse
    {
        $jeu = $jeuRepo->find($id);

        if (!$jeu) {
            return new JsonResponse(['error' => 'Jeu introuvable'], 404);
        }

        $loans = $loanRepo->findBy(['jeu' => $jeu]);

        // Agrégation par ville
        $aggregate = [];
        foreach ($loans as $loan) {
            $ville = $loan->getVille();
            if (!isset($aggregate[$ville])) {
                $aggregate[$ville] = ['ville' => $ville, 'enCours' => 0, 'retournes' => 0];
            }

            if ($loan->getStatus() === Loan::STATUS_RETURNED) {
                $aggregate[$ville]['retournes']++;
            } else {
                // borrowed ou late : encore sorti
                $aggregate[$ville]['enCours']++;
            }
        }

        // Calcul du flag "disponible" : aucune copie en cours dans cette ville
        // mais on a déjà vu passer un prêt (donc le jeu est connu localement)
        $villes = array_map(static function (array $row) {
            $row['disponible'] = $row['enCours'] === 0;
            return $row;
        }, array_values($aggregate));

        // Tri alphabétique pour un affichage stable
        usort($villes, fn($a, $b) => strcmp($a['ville'], $b['ville']));

        return new JsonResponse([
            'jeuId' => $jeu->getId(),
            'jeuNom' => $jeu->getNom(),
            'villes' => $villes,
        ]);
    }
}