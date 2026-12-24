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
neigeferme:'Ferme en hiver',neigecabane:'Cabane en hiver',neigesumida:'Rivière en hiver',fuji:'Le mont Fuji',vague:'La Grande Vague',champ:'Champ de blé',moissonneurs:'La moisson'};
const GR={musique:['des instruments de musique',F('violon guitare harpe piano trompette cor tambour mandoline accordeon')],meubles:['des meubles',F('fauteuil chaisebleue chaisetapis chaisehaute canape table commode grandetable')],
vaisselle:['de la vaisselle',F('theiere theierecouleur tasse assiette bol verre')],robes:['des robes',F('robejaune robeverte robeolive roberose robebleue')],chaussures:['des chaussures',F('bottinesbleues bottinesrouges chaussonsroses mules chaussonsrouges souliers')],
chapeaux:['des chapeaux',F('hautdeforme chapeaurouge chapeaupaille tricorne')],casques:['des casques de chevalier',F('casqueplume casqueouvert heaume casqueferme morion')],fleurs:['des fleurs',F('iris roses chrysanthemes pensees lauriers tournesols fleursete')],
fruits:['des fruits',F('fraises grenades melon pommes mangues')],bateaux:['des bateaux',F('barques peniche venise')],chevaux:['des chevaux',F('chevalblanc chevaux galop')],animaux:['des animaux',F('chien lapin chats colibri')],
portraits:['des portraits',F('homme chapeaunoir gentilhomme jeunefille infante')],ponts:['des ponts',F('pontrialto pontsuspendu pontmannen')]};
// Niveau 1 : familles éloignées (une ligne = familles proches, jamais opposées). Niveau 2 : familles voisines [les trois, l'intrus].
const LOIN=[F('musique'),F('meubles vaisselle'),F('robes chaussures chapeaux casques'),F('fleurs fruits'),F('chevaux animaux'),F('portraits'),F('bateaux')];
const PRES=[['chapeaux','casques'],['casques','chapeaux'],['robes','chaussures'],['chaussures','robes'],['chaussures','chapeaux'],['musique','meubles'],['meubles','musique'],['vaisselle','meubles'],['meubles','vaisselle'],['fleurs','fruits'],['fruits','fleurs'],['chevaux','animaux'],['animaux','chevaux'],['ponts','bateaux'],['robes','portraits'],['portraits','robes']];
// Niveau 3 : [ce que font les autres, trois images, l'intrus]
const FIN=[['ont des cordes','violon harpe guitare','trompette'],['se portent aux pieds','chaussonsroses mules bottinesrouges','gants'],['servent à s’asseoir','chaisebleue fauteuil canape','table'],['servent à mesurer le temps','horloge pendule sablier','vase'],
['servent pour boire','theiere tasse verre','assiette'],['se mettent sur la tête','hautdeforme tricorne casqueouvert','gants'],['montrent la neige','neigeferme neigecabane neigesumida','moissonneurs'],['viennent du Japon','fuji vague pontmannen','champ'],
['montrent des fleurs dans un vase','iris chrysanthemes lauriers','tournesols'],['ont quatre pattes','chien lapin chevalblanc','colibri'],['portent un chapeau','homme chapeaunoir gentilhomme','jeunefille'],['protègent un chevalier','armure heaume morion','eventailnoir'],
['se tiennent à la main','sac bourse eventailnoir','hautdeforme'],['sont rouges','canape chaussonsrouges fraises','robeverte']];
