<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\Delete;
use ApiPlatform\Metadata\Get;
use ApiPlatform\Metadata\GetCollection;
use ApiPlatform\Metadata\Patch;
use ApiPlatform\Metadata\Post;
use ApiPlatform\Metadata\Put;
use App\Repository\PartieRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Serializer\Attribute\Groups;

#[ORM\Entity(repositoryClass: PartieRepository::class)]
#[ApiResource(
    operations: [
        new GetCollection(uriTemplate: '/parties'),
        new Post(uriTemplate: '/parties'),
        new Get(uriTemplate: '/parties/{id}'),
        new Patch(uriTemplate: '/parties/{id}'),
        new Delete(uriTemplate: '/parties/{id}'),
    ],
    normalizationContext: ['groups' => ['partie:read']],
    denormalizationContext: ['groups' => ['partie:write']],
    paginationEnabled: false
)]
class Partie
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['partie:read'])]
    private ?int $id = null;

    #[ORM\Column]
    #[Groups(['partie:read', 'partie:write'])]
    private ?\DateTimeImmutable $startedAt = null;

    #[ORM\Column(length: 255)]
    #[Groups(['partie:read', 'partie:write'])]
    private ?string $ville = null;

    #[ORM\Column(length: 255)]
    #[Groups(['partie:read', 'partie:write'])]
    private ?string $lieuDetail = null;

    #[ORM\ManyToOne(inversedBy: 'parties')]
    #[ORM\JoinColumn(nullable: false)]
    #[Groups(['partie:read', 'partie:write'])]
    private ?Jeu $jeu = null;

    #[ORM\Column]
    #[Groups(['partie:read', 'partie:write'])]
    private ?int $nbJoueurs = null;

    #[ORM\Column]
    #[Groups(['partie:read', 'partie:write'])]
    private ?int $dureeEffective = null;

    #[ORM\Column(type: Types::TEXT)]
    #[Groups(['partie:read', 'partie:write'])]
    private ?string $commentaire = null;

    #[ORM\ManyToOne(inversedBy: 'parties')]
    #[ORM\JoinColumn(nullable: true, onDelete: 'SET NULL')]
    #[Groups(['partie:read', 'partie:write'])]
    private ?UserAccount $userAccount = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getStartedAt(): ?\DateTimeImmutable
    {
        return $this->startedAt;
    }

    public function setStartedAt(\DateTimeImmutable $startedAt): static
    {
        $this->startedAt = $startedAt;

        return $this;
    }

    public function getVille(): ?string
    {
        return $this->ville;
    }

    public function setVille(string $ville): static
    {
        $this->ville = $ville;

        return $this;
    }

    public function getLieuDetail(): ?string
    {
        return $this->lieuDetail;
    }

    public function setLieuDetail(string $lieuDetail): static
    {
        $this->lieuDetail = $lieuDetail;

        return $this;
    }

    public function getJeu(): ?Jeu
    {
        return $this->jeu;
    }

    public function setJeu(?Jeu $jeu): static
    {
        $this->jeu = $jeu;

        return $this;
    }

    public function getNbJoueurs(): ?int
    {
        return $this->nbJoueurs;
    }

    public function setNbJoueurs(int $nbJoueurs): static
    {
        $this->nbJoueurs = $nbJoueurs;

        return $this;
    }

    public function getDureeEffective(): ?int
    {
        return $this->dureeEffective;
    }

    public function setDureeEffective(int $dureeEffective): static
    {
        $this->dureeEffective = $dureeEffective;

        return $this;
    }

    public function getCommentaire(): ?string
    {
        return $this->commentaire;
    }

    public function setCommentaire(string $commentaire): static
    {
        $this->commentaire = $commentaire;

        return $this;
    }

    public function getUserAccount(): ?UserAccount
    {
        return $this->userAccount;
    }

    public function setUserAccount(?UserAccount $userAccount): static
    {
        $this->userAccount = $userAccount;

        return $this;
    }
}