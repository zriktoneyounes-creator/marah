// المنيو ديال مرح. كل سطر: "بالعربية | بالفرنساوية | الثمن" ولا بزاف ديال الأثمنة على حساب "sizes".
const MENU = [
 {id:'pizza',c:'#b3261e',i:'#fdf0d5',ar:'البيتزا',fr:'Pizza',sizes:{ar:['متوسطة','كبيرة'],fr:['Moyenne','Grande']},items:[
  'الطون | Thon | 25 40','مارغاريتا | Margarita | 25 35','كاربونارا | Carbonara | 30 40','بيبي | Dinde | 30 40','نص نص على حساب الاختيار | Moitié-moitié au choix | 35 45','الكفتة | Viande hachée | 35 45','أربعة الفصول | 4 saisons | 35 50','أربعة الأجبان | 4 fromages | 35 55','فواكه البحر | Fruits de mer | 35 55','كالزون على حساب الاختيار | Calzone au choix | 35 45']},
 {id:'tacos',c:'#e98a15',i:'#2c1d15',ar:'الطاكوس',fr:'Tacos',sizes:{ar:['Standard','XL','XXL'],fr:['Standard','XL','XXL']},items:[
  'الصوصيص | Saucisse | 30 40 55','بيبي | Dinde | 30 45 55','الكفتة | Viande hachée | 40 50 60','ناگيتس | Nuggets | 35 45 55','ميكست | Mixte | 40 55 65','كوردون بلو | Cordon bleu | 45 55 65','سبيسيال مرح | Spécial Marah | 50 60 70']},
 {id:'burgers',c:'#f3c62b',i:'#2c1d15',ar:'البرگر',fr:'Burgers',items:[
  'برگر سامپل | Burger simple | 35','تشيكن برگر | Chicken burger | 35','إيگ برگر | Egg burger | 40','تشيز برگر | Cheeseburger | 37','مرح برگر | Marah burger | 50']},
 {id:'plats',c:'#5f7137',i:'#fdf0d5',ar:'الأطباق',fr:'Les plats',items:[
  'ناگيتس | Nuggets | 45','إيمانسي ديال الدجاج | Émincé de poulet | 50','كريسبي دجاج | Crispy poulet | 50','گرياد مرح | Grillade Marah | 60','كوردون بلو | Cordon bleu | 60']},
 {id:'pates',c:'#e9d6a4',i:'#2c1d15',ar:'الباط',fr:'Pâtes',items:[
  'الدجاج | Poulet | 40','بولونيز | Bolognaise | 45','كاربونارا | Carbonara | 45','فواكه البحر | Fruits de mer | 55']},
 {id:'pasticio',c:'#b2461f',i:'#fdf0d5',ar:'الباستيشيو',fr:'Pasticio',items:[
  'بيبي | Dinde | 30','شاركوتري | Charcuterie | 30','الكفتة | Viande hachée | 40','ميكست | Mixte | 45','فواكه البحر | Fruits de mer | 50']},
 {id:'m9ilat',c:'#7c1f27',i:'#fdf0d5',ar:'المقيلات',fr:'M9ilat',items:[
  'بيبي | Dinde | 35','الكفتة | Viande hachée | 40','ميكست | Mixte | 45','فواكه البحر | Fruits de mer | 45','بيل بيل | Pilpil | 60']},
 {id:'bowls',c:'#d7e06a',i:'#2c1d15',ar:'مرح بولز',fr:'Marah Bowls',items:[
  'باط بالفرماج + فريت | Pâtes au fromage + frites | 30','بول نباتي | Végétarien bowl | 30','تشيكن بول | Chicken bowl | 40','ناگيتس + رينگز بول | Nuggets + rings bowl | 40','بول الكفتة | Viande hachée bowl | 45']},
 {id:'sandwich',c:'#4f7d1f',i:'#ffffff',ar:'الساندويتش',fr:'Sandwichs',items:[
  'الطون | Sandwich thon | 20','الصوصيص | Sandwich saucisse | 25','بيبي | Sandwich dinde | 25','الكفتة | Sandwich viande hachée | 35','ميكست | Sandwich mixte | 35','كريسبي | Sandwich crispy | 35']},
 {id:'baguito',c:'#8a4a1f',i:'#fdf0d5',ar:'الباگيتو',fr:'Baguito',items:[
  'بيبي | Dinde | 40','الكفتة | Viande hachée | 50','ميكست | Mixte | 60']},
 {id:'kids',c:'#d9125f',i:'#ffffff',ar:'منيو الدراري',fr:'Menu Kids',note:{ar:'مع كل منيو: فريت + مشروب + مفاجأة + ديسير',fr:'Avec chaque menu : frites + boisson + surprise + dessert'},items:[
  'ميني بيتزا | Mini pizza | 35','ناگيتس (6 حبات) | Nuggets (6 pièces) | 35','ميني باط بالفرماج | Mini portion pâtes au fromage | 35','ميني برگر | Mini burger | 35']},
 {id:'supplements',c:'#0f7192',i:'#ffffff',ar:'الإضافات',fr:'Suppléments',items:[
  'الفرماج | Fromage | 5','الشوكولا | Chocolat | 5','فريت صغيرة | Frites, petite portion | 10','فريت كبيرة | Frites, grande portion | 15','الباط | Pâtes | 15','ناگيتس (4 حبات) | Nuggets (4 pièces) | 15']},
 {id:'crepes',c:'#4a2a1c',i:'#fdf0d5',ar:'الكريب الحلو',fr:'Crêpes sucrées',items:[
  'نوتيلا | Nutella | 20','نوتيلا وبنان | Nutella banane | 25','لوتس كراميل | Lotus caramel | 40','كنافة بيستاش | Kunafa pistache | 45','رويال ميكست مرح | Royale mixte Marah | 50']},
 {id:'desserts',c:'#22377f',i:'#fdf0d5',ar:'الديسير',fr:'Desserts',items:[
  'پانا كوتا | Panna cotta | 15','تيراميسو | Tiramisu | 20','پانكيك | Pancake | 20','تشيزكيك | Cheesecake | 25','سلاطة ديال الفواكه | Salade de fruits | 30']},
 {id:'milkshakes',c:'#f0a3bd',i:'#2c1d15',ar:'الميلك شيك',fr:'Milkshakes',items:[
  'فانيلا | Vanille | 20','كراميل | Caramel | 20','شوكولا | Chocolat | 20','توت الأرض | Fraise | 20','بيستاش | Pistache | 20','أوريو | Oreo | 25']},
 {id:'jus',c:'#7ab929',i:'#1d2a10',ar:'العصير',fr:'Jus',sizes:{ar:['بالليمون','بالحليب'],fr:['Avec orange','Avec lait']},items:[
  'الخوخ | Pêche | 25 20','البنان | Banane | 25 20','التفاح | Pomme | 25 20','لافوكا | Avocat | 27 25','پاناشي | Panaché | 30 25','الليمون | Orange | 20','موخيتو | Mojito | 20','زعزع | Za3za3 | 30']},
 {id:'glace',c:'#2499d6',i:'#0d2230',ar:'لاگلاص',fr:'Glace',items:[
  'كوب جوج كويرات | Coupe 2 boules | 15','كوب ثلاثة ديال الكويرات | Coupe 3 boules | 20']},
 {id:'chaud',c:'#6b4226',i:'#fdf0d5',ar:'المشروبات السخونة',fr:'Boissons chaudes',items:[
  'قهوة كحلة | Café noir | 10','قهوة كريم | Café crème | 10','شوكولا سخون | Chocolat chaud | 10','كاپوتشينو | Cappuccino simple | 12','أمريكانو | Café americano | 13','كاپوتشينو شانتيي | Cappuccino chantilly | 17','شوكولا فوندو | Chocolat fondu | 17','أتاي | Thé | 10','حليب بالشوكولا | Lait au chocolat | 10','حليب باللويزة | Lait à la verveine | 10','سيپاري | Séparé | 12']},
 {id:'eau',c:'#cfe9f5',i:'#0d2230',ar:'الما والمشروبات',fr:'Eaux et sodas',items:[
  'الما 33 سنتيلتر | Eau 33 cl | 3','الما 50 سنتيلتر | Eau 50 cl | 5','الما 1 لتر | Eau 1 L | 8','أولماس | Oulmès | 8','مونادا | Soda | 10']}
];
