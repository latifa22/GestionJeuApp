<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20260506210106 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE user_account (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, username VARCHAR(80) NOT NULL, password VARCHAR(255) NOT NULL, role VARCHAR(20) NOT NULL)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_253B48AEF85E0677 ON user_account (username)');
        $this->addSql('CREATE TEMPORARY TABLE __temp__partie AS SELECT id, started_at, ville, lieu_detail, nb_joueurs, duree_effective, commentaire, jeu_id FROM partie');
        $this->addSql('DROP TABLE partie');
        $this->addSql('CREATE TABLE partie (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, started_at DATETIME NOT NULL, ville VARCHAR(255) NOT NULL, lieu_detail VARCHAR(255) NOT NULL, nb_joueurs INTEGER NOT NULL, duree_effective INTEGER NOT NULL, commentaire CLOB NOT NULL, jeu_id INTEGER NOT NULL, user_account_id INTEGER DEFAULT NULL, CONSTRAINT FK_59B1F3D8C9E392E FOREIGN KEY (jeu_id) REFERENCES jeu (id) ON UPDATE NO ACTION ON DELETE NO ACTION NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_59B1F3D3C0C9956 FOREIGN KEY (user_account_id) REFERENCES user_account (id) ON DELETE SET NULL NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('INSERT INTO partie (id, started_at, ville, lieu_detail, nb_joueurs, duree_effective, commentaire, jeu_id) SELECT id, started_at, ville, lieu_detail, nb_joueurs, duree_effective, commentaire, jeu_id FROM __temp__partie');
        $this->addSql('DROP TABLE __temp__partie');
        $this->addSql('CREATE INDEX IDX_59B1F3D8C9E392E ON partie (jeu_id)');
        $this->addSql('CREATE INDEX IDX_59B1F3D3C0C9956 ON partie (user_account_id)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('DROP TABLE user_account');
        $this->addSql('CREATE TEMPORARY TABLE __temp__partie AS SELECT id, started_at, ville, lieu_detail, nb_joueurs, duree_effective, commentaire, jeu_id FROM partie');
        $this->addSql('DROP TABLE partie');
        $this->addSql('CREATE TABLE partie (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, started_at DATETIME NOT NULL, ville VARCHAR(255) NOT NULL, lieu_detail VARCHAR(255) NOT NULL, nb_joueurs INTEGER NOT NULL, duree_effective INTEGER NOT NULL, commentaire CLOB NOT NULL, jeu_id INTEGER NOT NULL, CONSTRAINT FK_59B1F3D8C9E392E FOREIGN KEY (jeu_id) REFERENCES jeu (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('INSERT INTO partie (id, started_at, ville, lieu_detail, nb_joueurs, duree_effective, commentaire, jeu_id) SELECT id, started_at, ville, lieu_detail, nb_joueurs, duree_effective, commentaire, jeu_id FROM __temp__partie');
        $this->addSql('DROP TABLE __temp__partie');
        $this->addSql('CREATE INDEX IDX_59B1F3D8C9E392E ON partie (jeu_id)');
    }
}
