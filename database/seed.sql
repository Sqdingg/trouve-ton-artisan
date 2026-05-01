USE trouve_ton_artisan;

INSERT INTO categorie (nom) VALUES
('Alimentation'), ('Bâtiment'), ('Fabrication'), ('Services');

INSERT INTO specialite (nom, id_categorie) VALUES
('Boucher',1),('Boulanger',1),('Chocolatier',1),('Traiteur',1),
('Chauffagiste',2),('Electricien',2),('Menuisier',2),('Plombier',2),
('Bijoutier',3),('Couturier',3),('Ferronier',3),
('Coiffeur',4),('Fleuriste',4),('Toiletteur',4),('Webdesign',4);

INSERT INTO artisan (nom,note,ville,a_propos,email,site_web,top,id_specialite) VALUES
('Boucherie Dumont',4.5,'Lyon','Lorem ipsum.','boucherie.dumond@gmail.com',NULL,0,1),
('Au pain chaud',4.8,'Montélimar','Lorem ipsum.','aupainchaud@hotmail.com',NULL,1,2),
('Chocolaterie Labbé',4.9,'Lyon','Lorem ipsum.','chocolaterie-labbe@gmail.com','https://chocolaterie-labbe.fr',1,3),
('Traiteur Truchon',4.1,'Lyon','Lorem ipsum.','contact@truchon-traiteur.fr','https://truchon-traiteur.fr',0,4),
('Orville Salmons',5.0,'Evian','Lorem ipsum.','o-salmons@live.com',NULL,1,5),
('Mont Blanc Electricite',4.5,'Chamonix','Lorem ipsum.','contact@mont-blanc-electricite.com','https://mont-blanc-electricite.com',0,6),
('Boutot et fils',4.7,'Bourg-en-bresse','Lorem ipsum.','boutot-menuiserie@gmail.com','https://boutot-menuiserie.com',0,7),
('Vallis Bellemare',4.0,'Vienne','Lorem ipsum.','v.bellemare@gmail.com','https://plomberie-bellemare.com',0,8),
('Claude Quinn',4.2,'Aix-les-bains','Lorem ipsum.','claude.quinn@gmail.com',NULL,0,9),
('Amitee Lecuyer',4.5,'Annecy','Lorem ipsum.','a.amitee@hotmail.com','https://lecuyer-couture.com',0,10),
('Ernest Carignan',5.0,'Le Puy-en-Velay','Lorem ipsum.','e-carigan@hotmail.com',NULL,0,11),
('Royden Charbonneau',3.8,'Saint-Priest','Lorem ipsum.','r.charbonneau@gmail.com',NULL,0,12),
('Leala Dennis',3.8,'Chambery','Lorem ipsum.','l.dennos@hotmail.fr','https://coiffure-leala-chambery.fr',0,12),
('Cest suphair',4.1,'Romans-sur-Isere','Lorem ipsum.','sup-hair@gmail.com','https://sup-hair.fr',0,12),
('Le monde des fleurs',4.6,'Annonay','Lorem ipsum.','contact@le-monde-des-fleurs-annonay.fr','https://le-monde-des-fleurs-annonay.fr',0,13),
('Valerie Laderoute',4.5,'Valence','Lorem ipsum.','v-laredoute@gmail.com',NULL,0,14),
('CM Graphisme',4.4,'Valence','Lorem ipsum.','contact@cm-graphisme.com','https://cm-graphisme.com',0,15);