<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\Delete;
use ApiPlatform\Metadata\Get;
use ApiPlatform\Metadata\GetCollection;
use ApiPlatform\Metadata\Patch;
use ApiPlatform\Metadata\Post;
use ApiPlatform\Metadata\Put;

use App\Repository\JeuRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;
use Symfony\Component\Serializer\Attribute\Groups;

#[ORM\Entity(repositoryClass: JeuRepository::class)]
#[ApiResource(operations: [
    new GetCollection(uriTemplate: '/jeux'),
    new Post(uriTemplate: '/jeux'),
    new Get(uriTemplate: '/jeux/{id}'),
    new Patch(uriTemplate: '/jeux/{id}'),
    new Delete(uriTemplate: '/jeux/{id}'),
])]



class Jeu
{
    public const MECANIQUES = [
        'cooperation',
        'placement_ouvriers',
        'deck_building',
        'draft',
        'encheres',
        'gestion_ressources',
        'controle_territoire',
        'collection',
        'bluff',
        'majorite',
    ];

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    #[Groups(['loan:read'])]
    private ?string $nom = null;

    #[ORM\Column(length: 255)]
    private ?string $auteurPrincipal = null;

    #[ORM\Column(length: 255)]
    private ?string $editeur = null;

    #[ORM\Column]
    #[Assert\Positive]
    private ?int $anneePublication = null;

    #[ORM\Column]
    #[Assert\Positive]
    private ?int $nombreJoueursMin = null;

    #[ORM\Column]
    #[Assert\Positive]
    private ?int $nombreJoueursMax = null;

    #[ORM\Column]
    #[Assert\Positive]
    private ?int $dureeMin = null;

    #[ORM\Column]
    private ?int $dureeMax = null;

    #[ORM\Column(length: 50)]
    #[Assert\Choice(choices: self::MECANIQUES)]
    private ?string $mecaniquePrincipale = null;

    #[ORM\Column(type: Types::TEXT)]
    private ?string $description = null;

    /**
     * @var Collection<int, Partie>
     */
    #[ORM\OneToMany(targetEntity: Partie::class, mappedBy: 'jeu')]
    private Collection $parties;

    public function __construct()
    {
        $this->parties = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getNom(): ?string
    {
        return $this->nom;
    }

    public function setNom(string $nom): static
    {
        $this->nom = $nom;

        return $this;
    }

    public function getAuteurPrincipal(): ?string
    {
        return $this->auteurPrincipal;
    }

    public function setAuteurPrincipal(string $auteurPrincipal): static
    {
        $this->auteurPrincipal = $auteurPrincipal;

        return $this;
    }

    public function getEditeur(): ?string
    {
        return $this->editeur;
    }

    public function setEditeur(string $editeur): static
    {
        $this->editeur = $editeur;

        return $this;
    }

    public function getAnneePublication(): ?int
    {
        return $this->anneePublication;
    }

    public function setAnneePublication(int $anneePublication): static
    {
        $this->anneePublication = $anneePublication;

        return $this;
    }

    public function getNombreJoueursMin(): ?int
    {
        return $this->nombreJoueursMin;
    }

    public function setNombreJoueursMin(int $nombreJoueursMin): static
    {
        $this->nombreJoueursMin = $nombreJoueursMin;

        return $this;
    }

    public function getNombreJoueursMax(): ?int
    {
        return $this->nombreJoueursMax;
    }

    public function setNombreJoueursMax(int $nombreJoueursMax): static
    {
        $this->nombreJoueursMax = $nombreJoueursMax;

        return $this;
    }

    public function getDureeMin(): ?int
    {
        return $this->dureeMin;
    }

    public function setDureeMin(int $dureeMin): static
    {
        $this->dureeMin = $dureeMin;

        return $this;
    }

    public function getDureeMax(): ?int
    {
        return $this->dureeMax;
    }

    public function setDureeMax(int $dureeMax): static
    {
        $this->dureeMax = $dureeMax;

        return $this;
    }

    public function getMecaniquePrincipale(): ?string
    {
        return $this->mecaniquePrincipale;
    }

    public function setMecaniquePrincipale(string $mecaniquePrincipale): static
    {
        $this->mecaniquePrincipale = $mecaniquePrincipale;

        return $this;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(string $description): static
    {
        $this->description = $description;

        return $this;
    }

    /**
     * @return Collection<int, Partie>
     */
    public function getParties(): Collection
    {
        return $this->parties;
    }

    public function addPartie(Partie $partie): static
    {
        if (!$this->parties->contains($partie)) {
            $this->parties->add($partie);
            $partie->setJeu($this);
        }

        return $this;
    }

    public function removePartie(Partie $partie): static
    {
        if ($this->parties->removeElement($partie) && $partie->getJeu() === $this) {
            $partie->setJeu(null);
        }

        return $this;
    }
}
