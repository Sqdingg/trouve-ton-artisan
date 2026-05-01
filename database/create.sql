CREATE DATABASE IF NOT EXISTS trouve_ton_artisan
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE trouve_ton_artisan;

CREATE TABLE categorie (
  id  INT NOT NULL AUTO_INCREMENT,
  nom VARCHAR(100) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE specialite (
  id           INT NOT NULL AUTO_INCREMENT,
  nom          VARCHAR(100) NOT NULL,
  id_categorie INT NOT NULL,
  PRIMARY KEY (id),
  FOREIGN KEY (id_categorie) REFERENCES categorie(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE artisan (
  id            INT NOT NULL AUTO_INCREMENT,
  nom           VARCHAR(200) NOT NULL,
  note          DECIMAL(3,1),
  ville         VARCHAR(100),
  a_propos      TEXT,
  email         VARCHAR(255),
  site_web      VARCHAR(255),
  top           TINYINT(1) NOT NULL DEFAULT 0,
  id_specialite INT NOT NULL,
  PRIMARY KEY (id),
  FOREIGN KEY (id_specialite) REFERENCES specialite(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;