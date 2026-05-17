#!/bin/bash
# Script d'installation de l'extension : gestion de ludothèque et prêts de jeux.
# À exécuter une seule fois après avoir récupéré le code de l'extension.
#
# Usage : ./extension.sh
#
# L'extension n'utilise QUE des dépendances déjà présentes dans le projet
# (API Platform, Angular Material, Angular Forms). Ce script se contente
# donc de générer la migration Doctrine pour la nouvelle table `loan` et
# de recharger les fixtures.

set -e

echo "=== Installation de l'extension : ludothèque et prêts ==="

docker exec -i symfony_server bash -c "
  cd /var/www/html &&
  symfony console make:migration --no-interaction &&
  symfony console doctrine:migrations:migrate --no-interaction &&
  symfony console doctrine:fixtures:load --no-interaction
"

echo ""
echo "=== Extension installée. ==="
echo ""
echo "Comptes de démonstration :"
echo "  - admin / admin (administrateur)"
echo "  - alice / alice (utilisateur)"
echo "  - bob   / bob   (utilisateur)"