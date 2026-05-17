<?php

namespace App\Controller;

use App\Entity\UserAccount;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

class AuthController
{
    #[Route('/api/app/signup', methods: ['POST'])]
    public function signup(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $username = trim($data['username'] ?? '');
        $password = trim($data['password'] ?? '');
        $role = $data['role'] ?? UserAccount::ROLE_USER;

        if ($username === '' || $password === '') {
            return new JsonResponse(['error' => 'Nom utilisateur et mot de passe obligatoires'], 400);
        }

        $existingUser = $em->getRepository(UserAccount::class)->findOneBy([
            'username' => $username,
        ]);

        if ($existingUser) {
            return new JsonResponse(['error' => 'Ce nom utilisateur existe déjà'], 400);
        }

        if (!in_array($role, [UserAccount::ROLE_USER, UserAccount::ROLE_ADMIN], true)) {
            $role = UserAccount::ROLE_USER;
        }

        $user = new UserAccount();
        $user->setUsername($username);
        $user->setPassword($password);
        $user->setRole($role);

        $em->persist($user);
        $em->flush();

        return new JsonResponse([
            'id' => $user->getId(),
            'username' => $user->getUsername(),
            'role' => $user->getRole(),
        ], 201);
    }

    #[Route('/api/app/login', methods: ['POST'])]
    public function login(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $username = trim($data['username'] ?? '');
        $password = trim($data['password'] ?? '');

        $user = $em->getRepository(UserAccount::class)->findOneBy([
            'username' => $username,
            'password' => $password,
        ]);

        if (!$user) {
            return new JsonResponse(['error' => 'Identifiants incorrects'], 401);
        }

        return new JsonResponse([
            'id' => $user->getId(),
            'username' => $user->getUsername(),
            'role' => $user->getRole(),
        ]);
    }
}