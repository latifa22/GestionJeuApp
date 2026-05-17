<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\Delete;
use ApiPlatform\Metadata\Get;
use ApiPlatform\Metadata\GetCollection;
use ApiPlatform\Metadata\Patch;
use ApiPlatform\Metadata\Post;
use App\Repository\LoanRepository;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Serializer\Attribute\Groups;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: LoanRepository::class)]
#[ApiResource(
    operations: [
        new GetCollection(uriTemplate: '/loans'),
        new Post(uriTemplate: '/loans'),
        new Get(uriTemplate: '/loans/{id}'),
        new Patch(uriTemplate: '/loans/{id}'),
        new Delete(uriTemplate: '/loans/{id}'),
    ],
    normalizationContext: ['groups' => ['loan:read']],
    denormalizationContext: ['groups' => ['loan:write']],
    paginationEnabled: false
)]
class Loan
{
    public const STATUS_BORROWED = 'borrowed';
    public const STATUS_RETURNED = 'returned';
    public const STATUS_LATE = 'late';

    public const STATUSES = [
        self::STATUS_BORROWED,
        self::STATUS_RETURNED,
        self::STATUS_LATE,
    ];

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['loan:read'])]
    private ?int $id = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    #[Groups(['loan:read', 'loan:write'])]
    private ?Jeu $jeu = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    #[Groups(['loan:read', 'loan:write'])]
    private ?UserAccount $emprunteur = null;

    #[ORM\Column]
    #[Groups(['loan:read', 'loan:write'])]
    private ?\DateTimeImmutable $borrowedAt = null;

    #[ORM\Column]
    #[Groups(['loan:read', 'loan:write'])]
    private ?\DateTimeImmutable $dueAt = null;

    #[ORM\Column(nullable: true)]
    #[Groups(['loan:read', 'loan:write'])]
    private ?\DateTimeImmutable $returnedAt = null;

    #[ORM\Column(length: 255)]
    #[Groups(['loan:read', 'loan:write'])]
    private ?string $ville = null;

    #[ORM\Column(length: 20)]
    #[Assert\Choice(choices: self::STATUSES)]
    #[Groups(['loan:read', 'loan:write'])]
    private ?string $status = self::STATUS_BORROWED;

    public function getId(): ?int
    {
        return $this->id;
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

    public function getEmprunteur(): ?UserAccount
    {
        return $this->emprunteur;
    }

    public function setEmprunteur(?UserAccount $emprunteur): static
    {
        $this->emprunteur = $emprunteur;
        return $this;
    }

    public function getBorrowedAt(): ?\DateTimeImmutable
    {
        return $this->borrowedAt;
    }

    public function setBorrowedAt(\DateTimeImmutable $borrowedAt): static
    {
        $this->borrowedAt = $borrowedAt;
        return $this;
    }

    public function getDueAt(): ?\DateTimeImmutable
    {
        return $this->dueAt;
    }

    public function setDueAt(\DateTimeImmutable $dueAt): static
    {
        $this->dueAt = $dueAt;
        return $this;
    }

    public function getReturnedAt(): ?\DateTimeImmutable
    {
        return $this->returnedAt;
    }

    public function setReturnedAt(?\DateTimeImmutable $returnedAt): static
    {
        $this->returnedAt = $returnedAt;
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

    public function getStatus(): ?string
    {
        return $this->status;
    }

    public function setStatus(string $status): static
    {
        if (!in_array($status, self::STATUSES, true)) {
            $status = self::STATUS_BORROWED;
        }
        $this->status = $status;
        return $this;
    }
}