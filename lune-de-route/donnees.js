// Planche des decors : x, y, largeur, hauteur, ancrage x, ancrage y (46 px par unite 3D)
const PLANCHE={"auckland":[0,0,376,319,177,204],"christchurch":[378,0,354,297,175,183],"queenstown":[734,0,425,292,206,139],"bambous":[1161,0,330,279,157,135],"aoraki":[1493,0,390,264,197,153],"plage":[0,321,372,263,174,147],"riziere":[374,321,361,262,180,170],"pagode":[737,321,286,251,129,146],"tekapo":[1025,321,294,245,148,135],"wellington":[1321,321,354,239,176,121],"taupo":[1677,321,360,237,177,124],"candi":[0,586,349,234,165,115],"hotel":[351,586,363,234,174,132],"volcan":[716,586,320,224,159,118],"hobbiton":[1038,586,306,220,153,109],"phare":[1346,586,285,216,142,139],"otemanu":[1633,586,359,209,179,110],"bungalow":[0,822,344,207,173,115],"caldeira":[346,822,332,193,166,102],"torii":[680,822,345,191,168,105],"mt1":[1027,822,245,189,132,101],"cyclades":[1274,822,291,188,152,107],"pukaki":[1567,822,264,186,144,100],"palmier":[1833,822,203,183,76,116],"restaurant":[0,1031,250,182,126,106],"kaikoura":[252,1031,259,178,93,90],"marche":[513,1031,297,165,139,86],"mt2":[812,1031,265,164,127,87],"pine2":[1079,1031,189,162,98,95],"pier":[1270,1031,310,159,163,95],"sakura":[1582,1031,181,156,89,86],"fern":[1765,1031,198,154,96,92],"tree":[0,1215,165,146,79,80],"mt3":[167,1215,222,143,126,71],"pine":[391,1215,159,141,74,87],"rotorua":[552,1215,342,138,167,69],"bambou":[896,1215,195,136,76,95],"cypres":[1093,1215,151,124,69,79],"sheep2":[1246,1215,95,105,46,62],"tuss":[1343,1215,137,100,62,51],"sheep7":[1482,1215,113,99,52,46],"sheep3":[1597,1215,112,98,57,54],"sheep1":[1711,1215,106,95,45,54],"sheep6":[1819,1215,95,95,46,51],"sheep4":[1916,1215,122,91,66,47],"sheep5":[0,1363,106,89,57,49],"sheep0":[108,1363,125,86,53,44],"buisson":[235,1363,81,68,36,33],"rock":[318,1363,74,52,35,27]};
// Decors proposes au choix, par famille
const DECORS={
 lieu:[['plage','Plage'],['otemanu','Lagon'],['aoraki','Montagne'],['volcan','Volcan'],['taupo','Cascade'],['rotorua','Source chaude'],['riziere','Rizières'],['bambous','Bambous'],['pukaki','Fleurs'],['kaikoura','Baleines'],['caldeira','Falaise'],['phare','Phare'],['auckland','Grande ville'],['wellington','Village coloré'],['cyclades','Village blanc'],['marche','Marché'],['torii','Torii'],['pagode','Pagode'],['candi','Porte de temple'],['tekapo','Chapelle'],['christchurch','Cathédrale'],['hobbiton','Maison colline'],['queenstown','Téléphérique'],['pier','Embarcadère']],
 hotel:[['hotel','Hôtel'],['bungalow','Bungalow'],['cyclades','Maison blanche'],['pagode','Auberge japonaise'],['wellington','Maison d’hôtes'],['tekapo','Refuge']],
 resto:[['restaurant','Restaurant'],['marche','Marché'],['plage','Table de plage'],['bungalow','Table sur l’eau']]};
const TYPES={lieu:'Lieu',hotel:'Hôtel',resto:'Restaurant'};
// Ambiances : couleurs de la carte et vegetation
const AMB={
 montagne:{n:'Montagnes',mer:'#135767',bas:'#3f9aa6',sable:'#e6d6a4',a:'#8fae58',b:'#d6b66c',large:19,veg:['tree','pine2','tuss','fern','pine','rock'],loin:['mt1','mt2','mt3'],radio:0},
 lagon:{n:'Lagon',mer:'#1391a6',bas:'#5fdcd9',sable:'#f6e3ae',a:'#8dc25a',b:'#b9d673',large:11.5,veg:['palmier','palmier','buisson','rock'],loin:[],radio:2},
 sakura:{n:'Cerisiers',mer:'#2c7f9e',bas:'#76c3d2',sable:'#ecdcb4',a:'#8fbd5c',b:'#b8cf7b',large:18,veg:['sakura','sakura','bambou','pine','buisson'],loin:['mt3','mt1'],radio:4},
 mediterranee:{n:'Méditerranée',mer:'#1c66a8',bas:'#5db4dd',sable:'#f0ddb8',a:'#c9b984',b:'#b1b56c',large:13.5,veg:['cypres','buisson','rock','tuss','cypres'],loin:['mt3'],radio:1},
 tropical:{n:'Jungle',mer:'#12808a',bas:'#5fd0c4',sable:'#f1dca6',a:'#63ab48',b:'#8cc45a',large:19,veg:['palmier','fern','bambou','tree','buisson'],loin:['mt3'],radio:2}};
const RADIOS=[['route','Grande Route','Folk rock',8*240/116,48*240/116],['surf','La Vague','Surf rock',4*240/152,36*240/152],['pacifique','Pacifique','Reggae des îles',4*240/152,52*240/152],['nuit','Nuit étoilée','Synthé de nuit',4*240/104,36*240/104],['miel','Lune de miel','Guitare douce',8*2.4,40*2.4]];
const AV=(peau,chev,coif,coul,tenue,acc,barbe)=>({peau,chev,coif,coul,tenue,acc,barbe:barbe?1:0});
const E=(n,ou,type,decor,note,url,ph)=>({n,ou,type,decor,note,url,ph:ph?[ph]:[]});
// Voyages exemples : aucun visage, seulement des paysages ou des decors. Adresses verifiees en ligne en decembre 2026.
const EXEMPLES=[
{id:'nz',titre:'Nouvelle-Zélande',phrase:'Volcans, lacs turquoise et longues routes vides.',amb:'montagne',noms:['',''],a:AV(1,1,3,2,4,0),b:AV(2,1,1,3,4,1),pet:0,veh:{v:0,c1:'#52bd27',c2:'#5a2a8c',txt:'Just Married'},etapes:[
 E('Hobbiton','Matamata','lieu','hobbiton','Les maisons rondes de la Comté, au milieu des collines.','https://www.hobbitontours.com','2728'),
 E('Wai-O-Tapu','Rotorua','lieu','rotorua','Un bassin fumant bordé d’orange vif.','https://www.waiotapu.co.nz','2802'),
 E('Marlborough Sounds','Entre les deux îles','lieu','pier','Le ferry glisse entre les collines avant Picton.','','3054'),
 E('The Hermitage Hotel','Aoraki / Mont Cook','hotel','hotel','Un hôtel dans le parc national, tourné vers l’Aoraki.','https://www.hermitage.co.nz','3119'),
 E('Lac Tekapo','Canterbury','lieu','tekapo','Eau laiteuse, galets et deux grands pins.','','3179'),
 E('Fergburger','Queenstown','resto','restaurant','Le burger dont tout le monde parle. Prévoyez la file.','https://fergburger.com'),
 E('Lac Wakatipu','Queenstown','lieu','queenstown','La fin de la route, face aux montagnes.','','3187')]},
{id:'polynesie',titre:'Polynésie',phrase:'De Tahiti à Bora Bora, les pieds dans le lagon.',amb:'lagon',noms:['',''],a:AV(4,0,3,5,1,4),b:AV(3,0,2,3,5,2),pet:0,veh:{v:1,c1:'#ff6f59',c2:'#2f7fc4',txt:''},etapes:[
 E('Marché de Papeete','Tahiti','lieu','marche','Fruits, fleurs et colliers dès le matin.',''),
 E('Phare de la pointe Vénus','Mahina, Tahiti','lieu','phare','Un phare blanc au bord d’une plage de sable noir.',''),
 E('Mont Otemanu','Bora Bora','lieu','otemanu','La silhouette que l’on reconnaît depuis l’avion.',''),
 E('Four Seasons Bora Bora','Bora Bora','hotel','bungalow','Des bungalows sur pilotis au-dessus du lagon.','https://www.fourseasons.com/borabora/'),
 E('La Villa Mahana','Bora Bora','resto','restaurant','Une petite table française, à réserver longtemps à l’avance.','https://tahititourisme.pf/en-pf/vacation/eating-out-in-the-islands-of-tahiti/dining-out/la-villa-mahana-bora-bora-en-en-pf-3363218'),
 E('Plage de Matira','Bora Bora','lieu','plage','Sable clair, eau peu profonde, coucher de soleil.','')]},
{id:'japon',titre:'Japon',phrase:'Temples, bambous et un volcan pour horizon.',amb:'sakura',noms:['',''],a:AV(1,0,8,0,1,0),b:AV(1,0,1,7,0,1),pet:0,veh:{v:2,c1:'#f7a8c4',c2:'#5a2a8c',txt:''},etapes:[
 E('Sensō-ji','Asakusa, Tokyo','lieu','pagode','Le grand temple d’Asakusa et sa rue de petites boutiques.',''),
 E('Mont Fuji','Lac Kawaguchi','lieu','volcan','À voir tôt le matin, avant les nuages.',''),
 E('Fushimi Inari','Kyoto','lieu','torii','Un sentier couvert de portiques vermillon.',''),
 E('Bambouseraie d’Arashiyama','Kyoto','lieu','bambous','Une allée verte, plus calme à l’aube.',''),
 E('Hoshinoya Kyoto','Arashiyama, Kyoto','hotel','pagode','Une auberge au bord de la rivière, rejointe en bateau.','https://hoshinoresorts.com/en/hotels/hoshinoyakyoto/'),
 E('Kikunoi Honten','Higashiyama, Kyoto','resto','restaurant','Cuisine kaiseki, trois étoiles au guide Michelin 2026.','https://kikunoi.jp/en')]},
{id:'grece',titre:'Santorin',phrase:'Murs blancs, dômes bleus et falaises volcaniques.',amb:'mediterranee',noms:['',''],a:AV(2,2,5,1,1,3),b:AV(3,1,2,6,0,2),pet:0,veh:{v:1,c1:'#ffc93c',c2:'#2f7fc4',txt:''},etapes:[
 E('Oia','Santorin','lieu','cyclades','Le village aux dômes bleus, accroché à la falaise.',''),
 E('Canaves Oia Suites','Oia','hotel','cyclades','Des suites blanches creusées dans la roche, face à la caldeira.','https://guide.michelin.com/be/fr/hotels-stays/santorini/canaves-oia-hotel-14405'),
 E('La caldeira','Fira','lieu','caldeira','La marche de Fira à Oia suit la crête.',''),
 E('Selene','Fira','resto','restaurant','Cuisine des Cyclades dans un ancien monastère.','https://www.theworlds50best.com/discovery/Establishments/Greece/Fira/Selene.html'),
 E('Plage Rouge','Akrotiri','lieu','plage','Une crique entre des parois couleur brique.',''),
 E('Phare d’Akrotiri','Akrotiri','lieu','phare','Le bout de l’île, pour le dernier soir.','')]},
{id:'bali',titre:'Bali',phrase:'Rizières en terrasses, temples et cascades.',amb:'tropical',noms:['',''],a:AV(3,0,4,2,1,4),b:AV(2,3,1,0,5,0),pet:0,veh:{v:3,c1:'#ff6f59',c2:'#ffc93c',txt:''},etapes:[
 E('Rizières de Tegallalang','Près d’Ubud','lieu','riziere','Des terrasses vertes découpées dans la vallée.',''),
 E('COMO Shambhala Estate','Près d’Ubud','hotel','hotel','Un domaine de bien-être au bord de la rivière Ayung.','https://www.comohotels.com/bali/como-shambhala-estate'),
 E('Cascade de Tegenungan','Gianyar','lieu','taupo','Une large chute d’eau au milieu de la forêt.',''),
 E('Locavore NXT','Lodtunduh, Ubud','resto','restaurant','Menu très local, 44e des Asia’s 50 Best Restaurants 2026.','https://locavorenxt.com/'),
 E('Pura Lempuyang','Karangasem','lieu','candi','La porte fendue, ouverte sur le ciel.',''),
 E('Plage de Padang Padang','Uluwatu','lieu','plage','On y descend par un passage dans la roche.','')]}];
