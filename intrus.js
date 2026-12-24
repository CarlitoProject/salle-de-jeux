/* Images de images/objets : photos d'objets et détails de tableaux du Metropolitan Museum (domaine public). Fabriquées par simples-source/obj.py. */
const F=s=>s.split(' ');
const NOMS={violon:'Violon',guitare:'Guitare',harpe:'Harpe',piano:'Piano',trompette:'Trompette',cor:'Cor',tambour:'Tambour',mandoline:'Mandoline',accordeon:'Petit accordéon',
fauteuil:'Fauteuil',chaisebleue:'Chaise bleue',chaisetapis:'Chaise',chaisehaute:'Chaise sculptée',canape:'Canapé',table:'Table',commode:'Commode',grandetable:'Grande table',horloge:'Horloge',pendule:'Horloge',sablier:'Sablier',
theiere:'Théière',theierecouleur:'Théière',tasse:'Tasse',assiette:'Assiette',bol:'Bol',verre:'Verre',vase:'Vase',
robejaune:'Robe jaune',robeverte:'Robe verte',robeolive:'Robe olive',roberose:'Robe rose',robebleue:'Robe bleue',bottinesbleues:'Bottines bleues',bottinesrouges:'Bottines rouges',chaussonsroses:'Chaussons roses',mules:'Escarpins',chaussonsrouges:'Chaussons rouges',souliers:'Vieux souliers',
hautdeforme:'Haut-de-forme',chapeaurouge:'Chapeau à fleur',chapeaupaille:'Chapeau de paille',tricorne:'Tricorne',eventailnoir:'Éventail',gants:'Gants',sac:'Sac à main',bourse:'Petit sac',
casqueplume:'Casque',casqueouvert:'Casque',heaume:'Heaume',casqueferme:'Casque fermé',morion:'Casque à visière',armure:'Armure',
iris:'Iris',roses:'Roses',chrysanthemes:'Chrysanthèmes',pensees:'Pensées',lauriers:'Lauriers-roses',tournesols:'Tournesols',fleursete:'Bouquet d’été',fraises:'Fraises',grenades:'Grenades et raisins',melon:'Melon',pommes:'Pommes',mangues:'Mangues',
barques:'Barque à voile',peniche:'Péniche',venise:'Bateaux à Venise',chevalblanc:'Cheval cabré',chevaux:'Chevaux',galop:'Cheval au galop',chien:'Chien',lapin:'Lapin',chats:'Chats',colibri:'Colibri',
homme:'Homme au chapeau',chapeaunoir:'Homme à la barbe',gentilhomme:'Gentilhomme',jeunefille:'Jeune fille',infante:'Princesse',pontrialto:'Pont de Venise',pontsuspendu:'Pont suspendu',pontmannen:'Pont en bois',
neigeferme:'Ferme en hiver',neigecabane:'Cabane en hiver',neigesumida:'Rivière en hiver',fuji:'Le mont Fuji',vague:'La Grande Vague',champ:'Champ de blé',moissonneurs:'La moisson',lune:'Clair de lune',cartes:'Joueurs de cartes'};
// Trois niveaux. Une question : [ce qui réunit les autres, images qui vont ensemble (on en tire trois), intrus possibles (on en tire un)].
// Règle d'écriture : une seule réponse doit se défendre. Aucune des trois images ne doit être seule de son genre (seul tableau, seul meuble, seule de sa couleur).
const N1=[['Les trois autres ont des cordes.','violon guitare harpe mandoline','trompette cor'],['On s’assoit sur les trois autres.','fauteuil canape chaisebleue chaisetapis chaisehaute','table commode grandetable'],
['Les trois autres se portent aux pieds.','bottinesrouges bottinesbleues chaussonsroses chaussonsrouges mules','gants'],['Les trois autres sont des fruits.','melon pommes fraises grenades mangues','chrysanthemes pensees'],
['Les trois autres sont des fleurs.','iris roses lauriers pensees chrysanthemes','pommes mangues'],['Les trois autres servent pour le thé.','tasse theiere theierecouleur','assiette'],
['Les trois autres donnent l’heure ou mesurent le temps.','horloge pendule sablier','vase'],['Les trois autres sont des chevaux.','chevalblanc chevaux galop','chien'],
['Les trois autres sont des ponts.','pontmannen pontrialto pontsuspendu','champ'],['C’est l’hiver sur les trois autres, il y a de la neige.','neigeferme neigecabane neigesumida','moissonneurs'],
['Les trois autres sont des robes.','robejaune robeverte roberose robebleue robeolive','bottinesrouges'],['Les trois autres sont des casques de chevalier.','heaume casqueferme casqueplume casqueouvert','hautdeforme tricorne'],
['Les trois autres sont des hommes avec un chapeau.','homme gentilhomme chapeaunoir','infante jeunefille'],
['Les trois autres ont quatre pattes.','chien lapin chevalblanc','colibri'],['On peut voyager sur l’eau avec les trois autres.','barques peniche venise','pontsuspendu'],['Les trois autres se mettent sur la tête.','hautdeforme tricorne chapeaupaille chapeaurouge','eventailnoir']];
const N2=[['Les trois autres ont un manche.','guitare violon mandoline','piano'],['Les trois autres n’ont pas d’accoudoirs.','chaisebleue chaisetapis chaisehaute','fauteuil'],
['Les trois autres sont des chaussures basses.','chaussonsroses chaussonsrouges mules','bottinesrouges bottinesbleues'],['Les trois autres sont des bouquets dans un vase.','iris lauriers chrysanthemes','pensees'],
['Les trois autres sont en porcelaine ou en terre cuite. Celui-ci est en verre.','theiere theierecouleur tasse','verre'],['Les trois autres ont une anse.','theiere theierecouleur tasse','bol'],
['Les trois autres sont des images du Japon.','vague barques fuji','venise'],['Les trois autres montrent un homme seul.','homme chapeaunoir gentilhomme','cartes'],
['On voit des arbres sur les trois autres.','neigeferme lune moissonneurs','vague'],['Les trois autres se tiennent à la main.','sac bourse eventailnoir','tricorne hautdeforme'],
['Les trois autres sont en bois.','violon pendule table','vase'],['Les trois autres sont en bois.','mandoline commode horloge','tasse'],['Les trois autres sont en bois.','chaisehaute guitare pendule','theiere'],
['Les trois autres sont d’un tissu uni, sans fleurs.','robejaune robeolive robeverte','roberose'],['On pose des choses sur les trois autres. Celle-ci sert à s’asseoir.','table grandetable commode','chaisetapis'],
['Les trois autres sont des chapeaux. Celui-ci est un casque.','hautdeforme tricorne chapeaupaille','casqueouvert'],['Les trois autres servent à table. Celui-ci sert à décorer.','assiette bol tasse','vase'],
['Il y a de l’eau sur les trois autres.','peniche venise vague','moissonneurs']];
// Niveau 3 : les noms restent cachés jusqu'à la réponse.
const N3=[['Les trois autres poussent sur des arbres.','pommes grenades mangues','fraises'],['On voit un bateau sur les trois autres.','neigesumida vague venise','neigeferme'],
['Les trois autres vont par deux.','gants bottinesbleues chaussonsroses','tricorne'],['Les trois autres vont par deux.','gants mules chaussonsrouges','sac'],
['Les trois autres sont rouges.','canape chaussonsrouges bottinesrouges','chaisebleue'],['Les trois autres sont bleues.','chaisebleue chaisehaute bottinesbleues','bottinesrouges'],['Les trois autres sont vertes.','robeverte robeolive mules','chaussonsroses'],
['Les trois autres sont en métal.','armure morion cor','tambour'],['Les trois autres sont en métal.','trompette cor casqueferme','chapeaupaille'],
['Les trois autres sont posés sur des pieds.','commode piano table','tambour'],['Les trois autres sont posés sur des pieds.','fauteuil piano grandetable','mandoline'],
['Les trois autres sont décorés de fleurs ou de feuilles.','assiette theiere bourse','sac'],
['Les trois autres sont des images du Japon.','neigesumida pontmannen barques','neigecabane'],['Les trois autres ont un talon. Ceux-ci sont tout plats.','bottinesbleues bottinesrouges mules','chaussonsroses'],
['Il y a un oiseau sur les trois autres. Regarde bien les poules devant la cabane.','chats colibri neigecabane','neigeferme'],['On voit une maison sur les trois autres.','neigecabane neigeferme fuji','vague'],
['On voit un cheval sur les trois autres. Près de la cabane, il est tout à gauche.','neigeferme neigecabane galop','lapin']];
