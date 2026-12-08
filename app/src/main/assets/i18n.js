/* Harvest Plate translations. Order: ar|zh|fr|es|de|ja|ko|pt|ur. English is the key and the fallback.
   Machine-quality drafts by the developer: have native speakers review before publishing. */
const LANGS=[['en','English'],['ar','العربية'],['zh','中文（简体）'],['fr','Français'],['es','Español'],['de','Deutsch'],['ja','日本語'],['ko','한국어'],['pt','Português'],['ur','اردو']];
const LORDER=['ar','zh','fr','es','de','ja','ko','pt','ur'];
const RTL=['ar','ur'];
const _tbl=(txt,keyed)=>{const o={};txt.trim().split('\n').forEach(l=>{const p=l.split('|').map(x=>x.trim());o[p[0]]=p.slice(1)});return o};

const MONN={
 ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
 zh:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
 fr:['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],
 es:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],
 de:['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'],
 ja:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
 ko:['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'],
 pt:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],
 ur:['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر']};

const REGN=_tbl(`
me|الشرق الأوسط وشمال أفريقيا|中东和北非|Moyen-Orient et Afrique du Nord|Oriente Medio y norte de África|Naher Osten & Nordafrika|中東・北アフリカ|중동 및 북아프리카|Oriente Médio e Norte da África|مشرق وسطیٰ و شمالی افریقہ
pk|باكستان|巴基斯坦|Pakistan|Pakistán|Pakistan|パキスタン|파키스탄|Paquistão|پاکستان
sa|جنوب آسيا|南亚|Asie du Sud|Asia del Sur|Südasien|南アジア|남아시아|Sul da Ásia|جنوبی ایشیا
ea|شرق آسيا|东亚|Asie de l'Est|Asia oriental|Ostasien|東アジア|동아시아|Leste Asiático|مشرقی ایشیا
se|جنوب شرق آسيا|东南亚|Asie du Sud-Est|Sudeste asiático|Südostasien|東南アジア|동남아시아|Sudeste Asiático|جنوب مشرقی ایشیا
eu|أوروبا|欧洲|Europe|Europa|Europa|ヨーロッパ|유럽|Europa|یورپ
na|الولايات المتحدة وكندا|美国和加拿大|États-Unis et Canada|EE. UU. y Canadá|USA & Kanada|アメリカ・カナダ|미국 및 캐나다|EUA e Canadá|امریکہ و کینیڈا
ca|المكسيك وأمريكا الوسطى والكاريبي|墨西哥、中美洲和加勒比|Mexique, Amérique centrale et Caraïbes|México, Centroamérica y el Caribe|Mexiko, Mittelamerika & Karibik|メキシコ・中米・カリブ|멕시코, 중미 및 카리브|México, América Central e Caribe|میکسیکو، وسطی امریکہ و کیریبین
sm|أمريكا الجنوبية|南美洲|Amérique du Sud|Sudamérica|Südamerika|南アメリカ|남아메리카|América do Sul|جنوبی امریکہ
af|غرب وشرق ووسط أفريقيا|西非、东非和中非|Afrique de l'Ouest, de l'Est et centrale|África occidental, oriental y central|West-, Ost- & Zentralafrika|西・東・中部アフリカ|서·동·중앙아프리카|África Ocidental, Oriental e Central|مغربی، مشرقی و وسطی افریقہ
zs|جنوب القارة الأفريقية|南部非洲|Afrique australe|África austral|Südliches Afrika|南部アフリカ|남부 아프리카|África Austral|جنوبی افریقی خطہ
oc|أستراليا والمحيط الهادئ|澳大利亚和太平洋|Australie et Pacifique|Australia y Pacífico|Australien & Pazifik|オーストラリア・太平洋|호주 및 태평양|Austrália e Pacífico|آسٹریلیا و بحرالکاہل`);

const CATN=_tbl(`
Fruit|فواكه|水果|Fruits|Frutas|Obst|果物|과일|Frutas|پھل
Vegetables|خضروات|蔬菜|Légumes|Verduras|Gemüse|野菜|채소|Legumes e verduras|سبزیاں
Dried fruit|فواكه مجففة|果干|Fruits secs|Fruta deshidratada|Trockenfrüchte|ドライフルーツ|말린 과일|Frutas secas|خشک میوہ
Nuts & seeds|مكسرات وبذور|坚果和种子|Noix et graines|Frutos secos y semillas|Nüsse & Samen|ナッツ・種子|견과류·씨앗|Castanhas e sementes|گری دار میوے اور بیج
Legumes & grains|بقوليات وحبوب|豆类和谷物|Légumineuses et céréales|Legumbres y cereales|Hülsenfrüchte & Getreide|豆類・穀物|콩류·곡물|Leguminosas e grãos|دالیں اور اناج
Dairy & eggs|ألبان وبيض|乳制品和蛋|Laitages et œufs|Lácteos y huevos|Milchprodukte & Eier|乳製品・卵|유제품·달걀|Laticínios e ovos|ڈیری اور انڈے
Fish & meat|أسماك ولحوم|鱼和肉|Poisson et viande|Pescado y carne|Fisch & Fleisch|魚・肉|생선·육류|Peixe e carne|مچھلی اور گوشت
Spices & herbs|توابل وأعشاب|香料和香草|Épices et herbes|Especias y hierbas|Gewürze & Kräuter|スパイス・ハーブ|향신료·허브|Especiarias e ervas|مصالحے اور جڑی بوٹیاں
Oils & sweet|زيوت ومحليات|油和甜味|Huiles et douceurs|Aceites y endulzantes|Öle & Süßes|油・甘味料|기름·감미료|Óleos e adoçantes|تیل اور میٹھا`);

const NUN=_tbl(`
protein|بروتين|蛋白质|Protéines|Proteína|Eiweiß|たんぱく質|단백질|Proteína|پروٹین
fiber|ألياف|膳食纤维|Fibres|Fibra|Ballaststoffe|食物繊維|식이섬유|Fibras|فائبر (ریشہ)
o3|أوميغا 3|Omega-3|Oméga-3|Omega-3|Omega-3|オメガ3|오메가-3|Ômega-3|اومیگا 3
ca|كالسيوم|钙|Calcium|Calcio|Kalzium|カルシウム|칼슘|Cálcio|کیلشیم
fe|حديد|铁|Fer|Hierro|Eisen|鉄|철분|Ferro|آئرن (فولاد)
k|بوتاسيوم|钾|Potassium|Potasio|Kalium|カリウム|칼륨|Potássio|پوٹاشیم
mg|مغنيسيوم|镁|Magnésium|Magnesio|Magnesium|マグネシウム|마그네슘|Magnésio|میگنیشیم
vc|فيتامين C|维生素C|Vitamine C|Vitamina C|Vitamin C|ビタミンC|비타민 C|Vitamina C|وٹامن سی
fol|فولات|叶酸|Folates|Folato|Folat|葉酸|엽산|Folato|فولیٹ
b12|فيتامين B12|维生素B12|Vitamine B12|Vitamina B12|Vitamin B12|ビタミンB12|비타민 B12|Vitamina B12|وٹامن بی 12
vd|فيتامين D|维生素D|Vitamine D|Vitamina D|Vitamin D|ビタミンD|비타민 D|Vitamina D|وٹامن ڈی
va|فيتامين A|维生素A|Vitamine A|Vitamina A|Vitamin A|ビタミンA|비타민 A|Vitamina A|وٹامن اے
zn|زنك|锌|Zinc|Zinc|Zink|亜鉛|아연|Zinco|زنک
ve|فيتامين E|维生素E|Vitamine E|Vitamina E|Vitamin E|ビタミンE|비타민 E|Vitamina E|وٹامن ای
vk|فيتامين K|维生素K|Vitamine K|Vitamina K|Vitamin K|ビタミンK|비타민 K|Vitamina K|وٹامن کے`);

const FN=_tbl(`
dates|تمر|椰枣|Dattes|Dátiles|Datteln|デーツ|대추야자|Tâmaras|کھجور
fig|تين طازج|鲜无花果|Figues fraîches|Higos frescos|Frische Feigen|生イチジク|생무화과|Figos frescos|تازہ انجیر
dfig|تين مجفف|无花果干|Figues séchées|Higos secos|Getrocknete Feigen|干しイチジク|말린 무화과|Figos secos|خشک انجیر
olive|زيتون|橄榄|Olives|Aceitunas|Oliven|オリーブ|올리브|Azeitonas|زیتون
oil|زيت زيتون بكر ممتاز|特级初榨橄榄油|Huile d'olive vierge extra|Aceite de oliva virgen extra|Natives Olivenöl extra|エクストラバージンオリーブオイル|엑스트라 버진 올리브유|Azeite extravirgem|زیتون کا خالص تیل
loil|زيت الخردل|芥末油|Huile de moutarde|Aceite de mostaza|Senföl|マスタードオイル|겨자유|Óleo de mostarda|سرسوں کا تیل
goil|زيت الفول السوداني|花生油|Huile d'arachide|Aceite de cacahuete|Erdnussöl|落花生油|땅콩기름|Óleo de amendoim|مونگ پھلی کا تیل
feta|جبنة فيتا بيضاء|菲达奶酪|Feta / fromage blanc|Queso feta|Feta / Weißkäse|フェタチーズ|페타 치즈|Queijo feta|فیٹا / سفید پنیر
yog|لبن زبادي|原味酸奶|Yaourt nature|Yogur natural|Naturjoghurt|プレーンヨーグルト|플레인 요거트|Iogurte natural|دہی
egg|بيض|鸡蛋|Œufs|Huevos|Eier|卵|달걀|Ovos|انڈے
avo|أفوكادو|牛油果|Avocat|Aguacate|Avocado|アボカド|아보카도|Abacate|ایووکاڈو
walnut|جوز|核桃|Noix|Nueces|Walnüsse|クルミ|호두|Nozes|اخروٹ
almond|لوز|杏仁|Amandes|Almendras|Mandeln|アーモンド|아몬드|Amêndoas|بادام
pista|فستق حلبي|开心果|Pistaches|Pistachos|Pistazien|ピスタチオ|피스타치오|Pistácios|پستہ
cashew|كاجو|腰果|Noix de cajou|Anacardos|Cashewkerne|カシューナッツ|캐슈너트|Castanha-de-caju|کاجو
peanut|فول سوداني|花生|Cacahuètes|Cacahuetes|Erdnüsse|ピーナッツ|땅콩|Amendoim|مونگ پھلی
pumpk|بذور اليقطين|南瓜子|Graines de courge|Pipas de calabaza|Kürbiskerne|かぼちゃの種|호박씨|Sementes de abóbora|کدو کے بیج
flax|بذور الكتان المطحونة|亚麻籽粉|Graines de lin moulues|Linaza molida|Leinsamen (gemahlen)|フラックスシード（粉）|아마씨 (분쇄)|Linhaça moída|السی (پسی ہوئی)
chia|بذور الشيا|奇亚籽|Graines de chia|Semillas de chía|Chiasamen|チアシード|치아씨드|Sementes de chia|چیا کے بیج
sesame|سمسم|芝麻|Graines de sésame|Semillas de sésamo|Sesam|ごま|참깨|Gergelim|تل
sunfl|بذور دوار الشمس|葵花籽|Graines de tournesol|Pipas de girasol|Sonnenblumenkerne|ひまわりの種|해바라기씨|Sementes de girassol|سورج مکھی کے بیج
raisin|زبيب|葡萄干|Raisins secs|Pasas|Rosinen|レーズン|건포도|Uvas-passas|کشمش
apri|مشمش مجفف|杏干|Abricots secs|Orejones|Getrocknete Aprikosen|干しアンズ|말린 살구|Damascos secos|خشک خوبانی
pom|رمان|石榴|Grenade|Granada|Granatapfel|ザクロ|석류|Romã|انار
banana|موز|香蕉|Banane|Plátano|Banane|バナナ|바나나|Banana|کیلا
mango|مانجو|芒果|Mangue|Mango|Mango|マンゴー|망고|Manga|آم
guava|جوافة|番石榴|Goyave|Guayaba|Guave|グアバ|구아바|Goiaba|امرود
orange|برتقال|橙子|Orange|Naranja|Orange|オレンジ|오렌지|Laranja|مالٹا / سنگترہ
apple|تفاح|苹果|Pomme|Manzana|Apfel|リンゴ|사과|Maçã|سیب
papaya|بابايا|木瓜|Papaye|Papaya|Papaya|パパイヤ|파파야|Mamão|پپیتا
coco|جوز هند طازج|新鲜椰肉|Noix de coco fraîche|Coco fresco|Frische Kokosnuss|生ココナッツ|생코코넛|Coco fresco|تازہ ناریل
melon|بطيخ|西瓜|Pastèque|Sandía|Wassermelone|スイカ|수박|Melancia|تربوز
pine|أناناس|菠萝|Ananas|Piña|Ananas|パイナップル|파인애플|Abacaxi|انناس
grape|عنب|葡萄|Raisin|Uvas|Weintrauben|ブドウ|포도|Uvas|انگور
jack|جاك فروت|菠萝蜜|Fruit du jacquier|Yaca|Jackfrucht|ジャックフルーツ|잭프루트|Jaca|کٹہل
straw|فراولة|草莓|Fraises|Fresas|Erdbeeren|イチゴ|딸기|Morangos|اسٹرابیری
blue|توت أزرق|蓝莓|Myrtilles|Arándanos|Heidelbeeren|ブルーベリー|블루베리|Mirtilos|بلیو بیری
kiwi|كيوي|猕猴桃|Kiwi|Kiwi|Kiwi|キウイ|키위|Kiwi|کیوی
lemon|ليمون|柠檬|Citron|Limón|Zitrone|レモン|레몬|Limão|لیموں
amla|أملج (عنب الثعلب الهندي)|余甘子|Amla (groseille indienne)|Amla (grosella india)|Amla (Indische Stachelbeere)|アムラ|암라|Amla (groselha indiana)|آملہ
lentil|عدس أحمر|红扁豆|Lentilles corail|Lentejas rojas|Rote Linsen|レッドレンズ豆|붉은 렌틸콩|Lentilhas vermelhas|مسور کی دال
chick|حمص|鹰嘴豆|Pois chiches|Garbanzos|Kichererbsen|ひよこ豆|병아리콩|Grão-de-bico|چنے
bean|فاصوليا سوداء|黑豆|Haricots noirs|Frijoles negros|Schwarze Bohnen|黒いんげん豆|검은콩|Feijão-preto|کالی پھلیاں
oats|شوفان|燕麦|Flocons d'avoine|Avena|Haferflocken|オーツ麦|귀리|Aveia|جئی
millet|دخن (باجرا، راغي)|小米|Millet|Mijo|Hirse|雑穀（ミレット）|기장|Painço|باجرہ / راگی
quinoa|كينوا|藜麦|Quinoa|Quinoa|Quinoa|キヌア|퀴노아|Quinoa|کینوا
brice|أرز بني|糙米|Riz complet|Arroz integral|Vollkornreis|玄米|현미|Arroz integral|براؤن چاول
wheat|دقيق القمح الكامل|全麦面粉|Farine complète|Harina integral|Vollkornmehl|全粒粉|통밀가루|Farinha integral|گندم کا آٹا
tofu|توفو|豆腐|Tofu|Tofu|Tofu|豆腐|두부|Tofu|ٹوفو
spin|سبانخ|菠菜|Épinards|Espinacas|Spinat|ほうれん草|시금치|Espinafre|پالک
kale|كرنب أجعد|羽衣甘蓝|Chou kale|Col rizada|Grünkohl|ケール|케일|Couve|کیل (کرم ساگ)
broc|بروكلي|西兰花|Brocoli|Brócoli|Brokkoli|ブロッコリー|브로콜리|Brócolis|بروکلی
cauli|قرنبيط|花椰菜|Chou-fleur|Coliflor|Blumenkohl|カリフラワー|콜리플라워|Couve-flor|پھول گوبھی
cabbage|ملفوف|卷心菜|Chou|Repollo|Weißkohl|キャベツ|양배추|Repolho|بند گوبھی
tom|طماطم|番茄|Tomate|Tomate|Tomate|トマト|토마토|Tomate|ٹماٹر
cuc|خيار|黄瓜|Concombre|Pepino|Gurke|キュウリ|오이|Pepino|کھیرا
carrot|جزر|胡萝卜|Carotte|Zanahoria|Karotte|ニンジン|당근|Cenoura|گاجر
beet|شمندر|甜菜根|Betterave|Remolacha|Rote Bete|ビーツ|비트|Beterraba|چقندر
okra|بامية|秋葵|Gombo|Okra|Okra|オクラ|오크라|Quiabo|بھنڈی
karela|قرع مر|苦瓜|Margose|Melón amargo|Bittergurke|ゴーヤ|여주|Melão-de-são-caetano|کریلا
brinjal|باذنجان|茄子|Aubergine|Berenjena|Aubergine|ナス|가지|Berinjela|بینگن
pepper|فلفل حلو|甜椒|Poivron|Pimiento|Paprika|パプリカ|파프리카|Pimentão|شملہ مرچ
swpot|بطاطا حلوة|红薯|Patate douce|Batata|Süßkartoffel|サツマイモ|고구마|Batata-doce|شکرقندی
moringa|أوراق المورينجا|辣木叶|Feuilles de moringa|Hojas de moringa|Moringablätter|モリンガの葉|모링가 잎|Folhas de moringa|سہانجنا کے پتے
sardine|سردين|沙丁鱼|Sardines|Sardinas|Sardinen|イワシ|정어리|Sardinhas|سارڈین مچھلی
salmon|سلمون|三文鱼|Saumon|Salmón|Lachs|サーモン|연어|Salmão|سالمن مچھلی
mack|إسقمري|鲭鱼|Maquereau|Caballa|Makrele|サバ|고등어|Cavala|میکرل مچھلی
chicken|دجاج|鸡肉|Poulet|Pollo|Hähnchen|鶏肉|닭고기|Frango|مرغی
milk|حليب|牛奶|Lait|Leche|Milch|牛乳|우유|Leite|دودھ
honey|عسل|蜂蜜|Miel|Miel|Honig|はちみつ|꿀|Mel|شہد
turmeric|كركم|姜黄|Curcuma|Cúrcuma|Kurkuma|ターメリック|강황|Cúrcuma|ہلدی
ginger|زنجبيل|生姜|Gingembre|Jengibre|Ingwer|生姜|생강|Gengibre|ادرک
garlic|ثوم|大蒜|Ail|Ajo|Knoblauch|ニンニク|마늘|Alho|لہسن
cinn|قرفة|肉桂|Cannelle|Canela|Zimt|シナモン|계피|Canela|دار چینی
bpep|فلفل أسود|黑胡椒|Poivre noir|Pimienta negra|Schwarzer Pfeffer|黒胡椒|후추|Pimenta-do-reino|کالی مرچ
cumin|كمون|孜然|Cumin|Comino|Kreuzkümmel|クミン|커민|Cominho|زیرہ
methi|بذور الحلبة|葫芦巴籽|Graines de fenugrec|Semillas de fenogreco|Bockshornkleesamen|フェヌグリークシード|호로파 씨앗|Sementes de feno-grego|میتھی دانہ
mint|نعناع|薄荷|Menthe|Menta|Minze|ミント|민트|Hortelã|پودینہ
coriander|كزبرة خضراء|香菜|Coriandre fraîche|Cilantro|Koriandergrün|パクチー|고수|Coentro|ہرا دھنیا
kinnow|يوسفي (كينو)|金诺橘|Kinnow / mandarine|Kinnow / mandarina|Kinnow / Mandarine|キンノー（マンダリン）|킨노우 / 만다린|Kinnow / tangerina|کینو
jamun|جامبولان|乌墨（蒲桃）|Jamelonier (jamun)|Jambolán|Jambolanpflaume|ジャムン|자문 (자바 자두)|Jamelão|جامن
lychee|ليتشي|荔枝|Litchi|Lichi|Litschi|ライチ|리치|Lichia|لیچی
turnip|لفت|芜菁|Navet|Nabo|Speiserübe|カブ|순무|Nabo|شلجم
lauki|قرع الزجاجة|葫芦瓜|Gourde calebasse|Calabaza vinatera|Flaschenkürbis|ユウガオ|박|Cabaça|لوکی / گھیا
methil|أوراق الحلبة|葫芦巴叶|Feuilles de fenugrec|Hojas de fenogreco|Bockshornkleeblätter|フェヌグリークの葉|호로파 잎|Folhas de feno-grego|میتھی کا ساگ
prune|برقوق مجفف|西梅干|Pruneaux|Ciruelas pasas|Trockenpflaumen|プルーン|건자두|Ameixas secas|آلو بخارا
cranb|توت بري مجفف|蔓越莓干|Canneberges séchées|Arándanos rojos secos|Getrocknete Cranberrys|ドライクランベリー|말린 크랜베리|Cranberries secas|خشک کرین بیری
mulb|توت مجفف|桑葚干|Mûres blanches séchées|Moras secas|Getrocknete Maulbeeren|ドライマルベリー|말린 오디|Amoras secas|خشک شہتوت
barley|شعير|大麦|Orge|Cebada|Gerste|大麦|보리|Cevada|جو
jowar|ذرة رفيعة|高粱|Sorgho|Sorgo|Sorghum|ソルガム|수수|Sorgo|جوار
basmati|أرز بسمتي أبيض|白色印度香米|Riz basmati blanc|Arroz basmati blanco|Weißer Basmatireis|白いバスマティ米|흰 바스마티 쌀|Arroz basmati branco|سفید باسمتی چاول
moong|عدس الماش المقشور|绿豆瓣|Dal de haricot mungo|Dal de mungo|Mungbohnen-Dal|ムング豆のダール|녹두 달|Dal de feijão-mungo|مونگ کی دال
maash|عدس أسود (أورد)|黑吉豆|Dal d'urad|Dal de urad|Urdbohnen-Dal|ウラド豆のダール|우라드 달|Dal de urad|ماش کی دال
rajma|فاصوليا حمراء|红芸豆|Haricots rouges|Alubias rojas|Kidneybohnen|キドニービーンズ|강낭콩|Feijão-vermelho|راجما (لال لوبیا)
soy|فول الصويا|黄豆|Graines de soja|Soja en grano|Sojabohnen|大豆|대두|Soja|سویا بین
sprout|براعم الماش|绿豆芽|Pousses de mungo|Brotes de soja verde|Mungbohnensprossen|もやし|숙주나물|Broto de feijão|انکرت مونگ
paneer|بانير (جبن قريش)|印度奶酪|Paneer|Paneer|Paneer|パニール|파니르|Paneer|پنیر
kefir|كفير|开菲尔|Kéfir|Kéfir|Kefir|ケフィア|케피어|Kefir|کیفیر
ghee|سمن بلدي|印度酥油|Ghee|Ghee|Ghee|ギー|기 (정제 버터)|Ghee|دیسی گھی
rohu|سمك الروهو (شبوط)|南亚野鲮|Rohu / carpe|Rohu / carpa|Rohu / Karpfen|ロフ（コイ）|로후 / 잉어|Rohu / carpa|روہو مچھلی
sesoil|زيت السمسم|芝麻油|Huile de sésame|Aceite de sésamo|Sesamöl|ごま油|참기름|Óleo de gergelim|تل کا تیل
cocoil|زيت جوز الهند|椰子油|Huile de coco|Aceite de coco|Kokosöl|ココナッツオイル|코코넛 오일|Óleo de coco|ناریل کا تیل
sunoil|زيت دوار الشمس|葵花籽油|Huile de tournesol|Aceite de girasol|Sonnenblumenöl|ひまわり油|해바라기유|Óleo de girassol|سورج مکھی کا تیل
kalonji|حبة البركة|黑种草籽|Nigelle|Comino negro|Schwarzkümmel|ニゲラシード|니겔라 씨앗|Cominho-preto|کلونجی`);

const STR=_tbl(`
Home|الرئيسية|首页|Accueil|Inicio|Start|ホーム|홈|Início|ہوم
Explore|استكشاف|探索|Explorer|Explorar|Entdecken|探す|탐색|Explorar|دریافت
My plate|طبقي|我的餐盘|Mon assiette|Mi plato|Mein Teller|マイプレート|내 접시|Meu prato|میری پلیٹ
Learn|تعلّم|学习|Apprendre|Aprender|Lernen|学ぶ|배우기|Aprender|سیکھیں
Me|حسابي|我的|Moi|Yo|Ich|マイページ|나|Eu|میں
All|الكل|全部|Tout|Todo|Alle|すべて|전체|Todos|سب
Foods|الأطعمة|食物|Aliments|Alimentos|Lebensmittel|食品|식품|Alimentos|غذائیں
Nutrients|العناصر الغذائية|营养素|Nutriments|Nutrientes|Nährstoffe|栄養素|영양소|Nutrientes|غذائی اجزاء
Compare|قارن|比较|Comparer|Comparar|Vergleichen|比較|비교|Comparar|موازنہ
Calendar|التقويم|日历|Calendrier|Calendario|Kalender|カレンダー|달력|Calendário|کیلنڈر
In season|في موسمه|当季|De saison|De temporada|Saison|旬|제철|Da estação|موسم میں
Cheap|رخيص|便宜|Bon marché|Barato|Günstig|安い|저렴|Barato|سستا
Moderate|متوسط|中等|Moyen|Moderado|Mittel|普通|보통|Moderado|درمیانہ
Pricey|غالٍ|较贵|Cher|Caro|Teuer|高い|비쌈|Caro|مہنگا
Strong evidence|دليل قوي|证据充分|Preuves solides|Evidencia sólida|Starke Evidenz|強い根拠|강한 근거|Evidência forte|مضبوط ثبوت
Moderate evidence|دليل متوسط|证据中等|Preuves modérées|Evidencia moderada|Mittlere Evidenz|中程度の根拠|중간 근거|Evidência moderada|درمیانہ ثبوت
Early evidence|دليل أولي|初步证据|Preuves préliminaires|Evidencia preliminar|Erste Hinweise|初期の根拠|초기 근거|Evidência inicial|ابتدائی ثبوت
Traditional use|استخدام تقليدي|传统用法|Usage traditionnel|Uso tradicional|Traditionelle Nutzung|伝統的な利用|전통적 사용|Uso tradicional|روایتی استعمال
Food of the day|طعام اليوم|今日食物|Aliment du jour|Alimento del día|Lebensmittel des Tages|今日の食品|오늘의 식품|Alimento do dia|آج کی غذا
Nutrient of the day|عنصر اليوم الغذائي|今日营养素|Nutriment du jour|Nutriente del día|Nährstoff des Tages|今日の栄養素|오늘의 영양소|Nutriente do dia|آج کا غذائی جزو
Hello|مرحبًا|你好|Bonjour|Hola|Hallo|こんにちは|안녕하세요|Olá|السلام علیکم
Hello, {name}|مرحبًا يا {name}|你好，{name}|Bonjour {name}|Hola, {name}|Hallo {name}|こんにちは、{name}さん|안녕하세요, {name}님|Olá, {name}|السلام علیکم، {name}
{m} in {r}: {n} foods are in season and well priced.|{m} في {r}: {n} طعامًا في موسمه وبسعر جيد.|{r}的{m}：{n} 种食物当季且价格实惠。|{m} en {r} : {n} aliments de saison à bon prix.|{m} en {r}: {n} alimentos de temporada y a buen precio.|{m} in {r}: {n} Lebensmittel haben Saison und sind günstig.|{r}の{m}：{n}品目が旬で手頃な価格です。|{r}의 {m}: {n}가지 식품이 제철이고 가격이 좋습니다.|{m} em {r}: {n} alimentos da estação e com bom preço.|{r} میں {m}: {n} غذائیں موسم میں اور مناسب قیمت پر ہیں۔
Tropical|استوائي|热带|Tropical|Tropical|Tropisch|熱帯|열대|Tropical|استوائی
Summer|صيف|夏季|Été|Verano|Sommer|夏|여름|Verão|گرمی
Winter|شتاء|冬季|Hiver|Invierno|Winter|冬|겨울|Inverno|سردی
Mild|معتدل|温和|Doux|Templado|Mild|穏やか|온화|Ameno|معتدل
Hot weather: water-rich fruit (watermelon, cucumber, oranges), yogurt, coconut water and lighter meals.|طقس حار: فواكه غنية بالماء (بطيخ، خيار، برتقال)، لبن زبادي، ماء جوز الهند ووجبات أخف.|天气炎热：多吃含水量高的水果（西瓜、黄瓜、橙子）、酸奶、椰子水和清淡餐食。|Temps chaud : fruits riches en eau (pastèque, concombre, oranges), yaourt, eau de coco et repas légers.|Calor: fruta rica en agua (sandía, pepino, naranjas), yogur, agua de coco y comidas ligeras.|Heißes Wetter: wasserreiches Obst (Wassermelone, Gurke, Orangen), Joghurt, Kokoswasser und leichte Mahlzeiten.|暑い日：水分の多い果物（スイカ、キュウリ、オレンジ）、ヨーグルト、ココナッツウォーター、軽めの食事を。|더운 날씨: 수분 많은 과일(수박, 오이, 오렌지), 요거트, 코코넛 워터와 가벼운 식사.|Calor: frutas ricas em água (melancia, pepino, laranja), iogurte, água de coco e refeições leves.|گرم موسم: پانی والے پھل (تربوز، کھیرا، مالٹے)، دہی، ناریل پانی اور ہلکا کھانا۔
Cold weather: warming lentil soups, oats, dates, nuts, ginger and root vegetables. Get vitamin D from oily fish and eggs.|طقس بارد: شوربة العدس الدافئة، الشوفان، التمر، المكسرات، الزنجبيل والخضروات الجذرية. احصل على فيتامين D من الأسماك الدهنية والبيض.|天气寒冷：多吃温暖的扁豆汤、燕麦、椰枣、坚果、生姜和根茎类蔬菜。从多脂鱼和鸡蛋中获取维生素D。|Temps froid : soupes de lentilles, avoine, dattes, noix, gingembre et légumes racines. Vitamine D : poissons gras et œufs.|Frío: sopas de lentejas, avena, dátiles, frutos secos, jengibre y raíces. Vitamina D del pescado azul y los huevos.|Kaltes Wetter: wärmende Linsensuppen, Hafer, Datteln, Nüsse, Ingwer und Wurzelgemüse. Vitamin D aus fettem Fisch und Eiern.|寒い日：温かいレンズ豆のスープ、オーツ麦、デーツ、ナッツ、生姜、根菜を。ビタミンDは青魚と卵から。|추운 날씨: 따뜻한 렌틸 수프, 귀리, 대추야자, 견과류, 생강, 뿌리채소. 비타민 D는 등푸른 생선과 달걀에서.|Frio: sopas de lentilha, aveia, tâmaras, castanhas, gengibre e raízes. Vitamina D de peixes gordos e ovos.|سرد موسم: گرم دال کا سوپ، جئی، کھجور، گری دار میوے، ادرک اور جڑ والی سبزیاں۔ وٹامن ڈی کے لیے مچھلی اور انڈے۔
Mild weather: a great time for fresh greens, legumes and seasonal fruit.|طقس معتدل: وقت رائع للخضروات الورقية والبقوليات وفواكه الموسم.|天气温和：正是吃新鲜绿叶菜、豆类和时令水果的好时候。|Temps doux : idéal pour les légumes verts, les légumineuses et les fruits de saison.|Tiempo templado: ideal para verduras, legumbres y fruta de temporada.|Mildes Wetter: perfekt für frisches Grün, Hülsenfrüchte und Saisonobst.|穏やかな日：新鮮な青菜、豆類、旬の果物にぴったりです。|온화한 날씨: 신선한 채소, 콩류, 제철 과일을 먹기 좋은 때입니다.|Tempo ameno: ótimo para verduras, leguminosas e frutas da estação.|معتدل موسم: تازہ سبزیوں، دالوں اور موسمی پھلوں کا بہترین وقت۔
Make it yours|اجعله خاصًا بك|个性化设置|Personnalisez|Hazlo tuyo|Mach es persönlich|自分仕様に|나에게 맞추기|Personalize|اسے اپنا بنائیں
Add age, weight, height and health needs for personal targets and safety notes.|أضف العمر والوزن والطول واحتياجاتك الصحية لأهداف شخصية وملاحظات أمان.|添加年龄、体重、身高和健康需求，获取个人目标和安全提示。|Ajoutez âge, poids, taille et besoins de santé pour des objectifs et conseils personnalisés.|Añade edad, peso, altura y necesidades de salud para objetivos y avisos personales.|Alter, Gewicht, Größe und Gesundheit eingeben für persönliche Ziele und Hinweise.|年齢・体重・身長・健康状態を入力すると、個人の目標と注意点が表示されます。|나이, 체중, 키, 건강 상태를 입력하면 맞춤 목표와 안전 안내를 볼 수 있어요.|Adicione idade, peso, altura e saúde para metas e alertas pessoais.|ذاتی اہداف اور احتیاطی نوٹس کے لیے عمر، وزن، قد اور صحت کی ضروریات درج کریں۔
Set up my profile|إعداد ملفي|设置我的资料|Créer mon profil|Crear mi perfil|Profil einrichten|プロフィールを設定|프로필 설정|Criar meu perfil|میری پروفائل بنائیں
Today's quiz|اختبار اليوم|今日测验|Quiz du jour|Quiz de hoy|Quiz des Tages|今日のクイズ|오늘의 퀴즈|Quiz do dia|آج کا کوئز
Done: {s}/3. Back tomorrow!|تم: {s}/3. عد غدًا!|已完成：{s}/3。明天见！|Fait : {s}/3. À demain !|Hecho: {s}/3. ¡Vuelve mañana!|Erledigt: {s}/3. Bis morgen!|完了：{s}/3。また明日！|완료: {s}/3. 내일 또 만나요!|Feito: {s}/3. Volte amanhã!|مکمل: {s}/3۔ کل پھر آئیں!
3 quick questions about real food.|3 أسئلة سريعة عن الطعام الحقيقي.|3道关于真实食物的快问快答。|3 questions rapides sur de vrais aliments.|3 preguntas rápidas sobre comida real.|3 schnelle Fragen zu echten Lebensmitteln.|本物の食べ物についての3つのクイズ。|진짜 음식에 관한 3가지 퀴즈.|3 perguntas rápidas sobre comida de verdade.|اصلی غذا کے بارے میں 3 فوری سوالات۔
day streak|يوم متتالي|天连续|jours d'affilée|días seguidos|Tage in Folge|日連続|일 연속|dias seguidos|دن مسلسل
Energy|الطاقة|能量|Énergie|Energía|Energie|エネルギー|에너지|Energia|توانائی
kcal|سعرة|千卡|kcal|kcal|kcal|kcal|kcal|kcal|کیلوریز
Best to buy right now|الأفضل للشراء الآن|现在最值得买|À acheter maintenant|Lo mejor para comprar ahora|Jetzt am besten kaufen|今が買い時|지금 사기 좋은 것|Melhor comprar agora|ابھی خریدنے کے لیے بہترین
In season and usually cheap where you are.|في موسمها وعادة رخيصة حيث تعيش.|当季且在你所在地通常便宜。|De saison et souvent bon marché chez vous.|De temporada y normalmente baratos donde vives.|Saisonal und bei dir meist günstig.|旬で、お住まいの地域では通常安価です。|제철이고 사는 곳에서 보통 저렴해요.|Da estação e geralmente baratos onde você mora.|موسم میں اور آپ کے علاقے میں عموماً سستی۔
Nothing in season matches your filters this month.|لا شيء في الموسم يطابق اختياراتك هذا الشهر.|本月没有符合筛选条件的当季食物。|Rien de saison ne correspond à vos filtres ce mois-ci.|Nada de temporada coincide con tus filtros este mes.|Diesen Monat passt nichts Saisonales zu deinen Filtern.|今月は条件に合う旬の食品がありません。|이번 달 조건에 맞는 제철 식품이 없어요.|Nada da estação combina com seus filtros este mês.|اس مہینے آپ کے انتخاب کے مطابق کوئی موسمی غذا نہیں۔
Cheap staples all year|أساسيات رخيصة طوال العام|全年便宜的主食|Basiques bon marché toute l'année|Básicos baratos todo el año|Günstige Grundnahrungsmittel|一年中安い定番|일 년 내내 저렴한 기본 식품|Básicos baratos o ano todo|سارا سال سستی بنیادی غذائیں
Dried, stored or always available at a good local price.|مجففة أو مخزنة أو متوفرة دائمًا بسعر محلي جيد.|干货、储存品或常年有售，当地价格实惠。|Secs, stockés ou toujours disponibles à bon prix local.|Secos, almacenados o siempre disponibles a buen precio.|Getrocknet, gelagert oder immer günstig erhältlich.|乾物・保存食・常備品で、地元で手頃な価格。|말리거나 저장되어 늘 좋은 가격에 구할 수 있어요.|Secos, armazenados ou sempre disponíveis a bom preço.|خشک، ذخیرہ شدہ یا ہمیشہ دستیاب، مناسب مقامی قیمت پر۔
Smart pairing of the day|التركيبة الذكية لليوم|今日聪明搭配|Association du jour|Combinación del día|Kombi des Tages|今日の賢い組み合わせ|오늘의 똑똑한 조합|Combinação do dia|آج کا سمارٹ جوڑ
Recently explored|شوهد مؤخرًا|最近浏览|Vus récemment|Vistos recientemente|Zuletzt angesehen|最近見た食品|최근 본 식품|Vistos recentemente|حال ہی میں دیکھی گئیں
Focus for you|تركيزك|你的重点|Votre priorité|Tu enfoque|Dein Fokus|あなたへのポイント|나를 위한 포인트|Seu foco|آپ کے لیے توجہ
This preview cannot load web images, so food names are shown instead. Real photos appear in the Android app.|هذه المعاينة لا تعرض صور الويب، لذا تظهر الأسماء بدلًا منها. الصور الحقيقية تظهر في تطبيق أندرويد.|此预览无法加载网络图片，因此显示食物名称。真实照片会在安卓应用中显示。|Cet aperçu ne charge pas les images web : les noms s'affichent à la place. Les vraies photos apparaissent dans l'app Android.|Esta vista previa no carga imágenes web; se muestran los nombres. Las fotos reales aparecen en la app de Android.|Diese Vorschau lädt keine Webbilder, daher stehen hier Namen. Echte Fotos gibt es in der Android-App.|このプレビューではウェブ画像を表示できないため、名前を表示しています。実際の写真はAndroidアプリで表示されます。|이 미리보기에서는 웹 이미지를 불러올 수 없어 이름을 표시합니다. 실제 사진은 Android 앱에서 보입니다.|Esta prévia não carrega imagens da web; mostramos os nomes. As fotos reais aparecem no app Android.|یہ پیش منظر ویب تصاویر نہیں دکھا سکتا، اس لیے نام دکھائے گئے ہیں۔ اصلی تصاویر اینڈرائیڈ ایپ میں نظر آتی ہیں۔
Real food photos load from Wikimedia Commons when you are online, then stay saved for offline use.|تُحمّل صور الطعام الحقيقية من ويكيميديا كومنز عند الاتصال، ثم تُحفظ للاستخدام دون إنترنت.|在线时从维基共享资源加载真实食物照片，之后可离线查看。|Les photos se chargent depuis Wikimedia Commons en ligne, puis restent disponibles hors ligne.|Las fotos se cargan desde Wikimedia Commons con conexión y quedan guardadas sin conexión.|Fotos laden online von Wikimedia Commons und bleiben offline gespeichert.|オンライン時にウィキメディア・コモンズから写真を読み込み、オフラインでも見られるよう保存します。|온라인일 때 위키미디어 공용에서 사진을 불러와 오프라인용으로 저장합니다.|As fotos carregam do Wikimedia Commons online e ficam salvas para uso offline.|انٹرنیٹ پر ہونے پر تصاویر ویکی میڈیا کامنز سے آتی ہیں، پھر آف لائن کے لیے محفوظ رہتی ہیں۔
No foods match|لا توجد أطعمة مطابقة|没有匹配的食物|Aucun aliment trouvé|No hay coincidencias|Keine Treffer|該当する食品はありません|일치하는 식품이 없어요|Nenhum alimento encontrado|کوئی غذا نہیں ملی
Try another word, a different category, or "All foods".|جرّب كلمة أخرى أو فئة مختلفة أو "كل الأطعمة".|试试其他词、其他类别或"全部食物"。|Essayez un autre mot, une autre catégorie ou « Tous les aliments ».|Prueba otra palabra, otra categoría o «Todos los alimentos».|Probiere ein anderes Wort, eine andere Kategorie oder „Alle“.|別の言葉やカテゴリー、または「すべての食品」を試してください。|다른 단어나 카테고리, 또는 '모든 식품'을 선택해 보세요.|Tente outra palavra, outra categoria ou "Todos os alimentos".|کوئی اور لفظ، دوسری قسم یا "تمام غذائیں" آزمائیں۔
{a} of {b} foods|{a} من {b} طعامًا|{b} 种食物中的 {a} 种|{a} sur {b} aliments|{a} de {b} alimentos|{a} von {b} Lebensmitteln|{b}品目中{a}品目|{b}개 중 {a}개|{a} de {b} alimentos|{b} میں سے {a} غذائیں
sorted by {n}|مرتبة حسب {n}|按{n}排序|triés par {n}|ordenados por {n}|sortiert nach {n}|{n}順|{n} 순|ordenados por {n}|{n} کے لحاظ سے
You need about {v} a day|تحتاج نحو {v} يوميًا|你每天大约需要 {v}|Il vous faut environ {v} par jour|Necesitas unos {v} al día|Du brauchst etwa {v} pro Tag|1日に約{v}必要です|하루에 약 {v}가 필요해요|Você precisa de cerca de {v} por dia|آپ کو روزانہ تقریباً {v} چاہیے
{p}% of your need|{p}% من احتياجك|满足需求的 {p}%|{p} % de vos besoins|{p} % de lo que necesitas|{p} % deines Bedarfs|必要量の{p}%|필요량의 {p}%|{p}% da sua necessidade|آپ کی ضرورت کا {p}٪
% of your need|% من احتياجك|占需求的百分比|% de vos besoins|% de lo que necesitas|% deines Bedarfs|必要量に対する%|필요량 대비 %|% da sua necessidade|آپ کی ضرورت کا ٪
B12 comes only from animal foods. Vegans need a supplement or fortified foods.|يأتي B12 من الأطعمة الحيوانية فقط. يحتاج النباتيون الصرف إلى مكمل أو أطعمة مدعمة.|维生素B12只来自动物性食物。纯素者需要补充剂或强化食品。|La B12 ne vient que des aliments d'origine animale. Les véganes ont besoin d'un complément ou d'aliments enrichis.|La B12 solo viene de alimentos animales. Los veganos necesitan un suplemento o alimentos enriquecidos.|B12 gibt es nur in tierischen Lebensmitteln. Veganer brauchen ein Präparat oder angereicherte Lebensmittel.|B12は動物性食品にしか含まれません。ヴィーガンはサプリか強化食品が必要です。|B12는 동물성 식품에만 있어요. 비건은 보충제나 강화 식품이 필요합니다.|A B12 só vem de alimentos animais. Veganos precisam de suplemento ou alimentos fortificados.|وٹامن بی 12 صرف حیوانی غذاؤں سے ملتا ہے۔ ویگن افراد کو سپلیمنٹ یا فورٹیفائیڈ غذا چاہیے۔
Food alone rarely covers vitamin D. Safe sun and, where advised, a supplement make the difference.|نادرًا ما يغطي الطعام وحده فيتامين D. الشمس الآمنة ومكمل عند النصح يصنعان الفرق.|仅靠食物很难满足维生素D。适度晒太阳及遵医嘱补充才是关键。|L'alimentation couvre rarement la vitamine D. Le soleil et, si conseillé, un complément font la différence.|La comida rara vez cubre la vitamina D. El sol seguro y, si se aconseja, un suplemento marcan la diferencia.|Essen allein deckt Vitamin D selten. Sonne und ggf. ein Präparat machen den Unterschied.|食事だけでビタミンDを満たすのは困難です。適度な日光と、勧められた場合はサプリを。|음식만으로 비타민 D를 채우기는 어려워요. 안전한 햇빛과 필요 시 보충제가 도움이 됩니다.|A comida raramente cobre a vitamina D. Sol seguro e, se indicado, suplemento fazem a diferença.|صرف غذا سے وٹامن ڈی کم ہی پورا ہوتا ہے۔ محفوظ دھوپ اور مشورے پر سپلیمنٹ فرق ڈالتے ہیں۔
Quick comparisons|مقارنات سريعة|快速比较|Comparaisons rapides|Comparaciones rápidas|Schnellvergleiche|クイック比較|빠른 비교|Comparações rápidas|فوری موازنے
Add a food to compare|أضف طعامًا للمقارنة|添加要比较的食物|Ajouter un aliment à comparer|Añadir un alimento para comparar|Lebensmittel zum Vergleich hinzufügen|比較する食品を追加|비교할 식품 추가|Adicionar alimento para comparar|موازنے کے لیے غذا شامل کریں
Add a food to compare…|أضف طعامًا للمقارنة…|添加要比较的食物…|Ajouter un aliment à comparer…|Añadir un alimento para comparar…|Lebensmittel hinzufügen…|比較する食品を追加…|비교할 식품 추가…|Adicionar alimento para comparar…|موازنے کے لیے غذا شامل کریں…
Up to 3 foods|حتى 3 أطعمة|最多3种食物|Jusqu'à 3 aliments|Hasta 3 alimentos|Bis zu 3 Lebensmittel|最大3品目|최대 3개|Até 3 alimentos|زیادہ سے زیادہ 3 غذائیں
Compare foods side by side|قارن الأطعمة جنبًا إلى جنب|并排比较食物|Comparez les aliments côte à côte|Compara alimentos lado a lado|Lebensmittel nebeneinander vergleichen|食品を並べて比較|식품을 나란히 비교|Compare alimentos lado a lado|غذاؤں کا آمنے سامنے موازنہ
Pick two or three foods, or tap a quick comparison above.|اختر طعامين أو ثلاثة، أو اضغط على مقارنة سريعة أعلاه.|选择两到三种食物，或点击上方的快速比较。|Choisissez deux ou trois aliments, ou une comparaison rapide ci-dessus.|Elige dos o tres alimentos, o toca una comparación rápida arriba.|Wähle zwei oder drei Lebensmittel oder einen Schnellvergleich oben.|2〜3品目を選ぶか、上のクイック比較をタップ。|두세 가지 식품을 고르거나 위의 빠른 비교를 누르세요.|Escolha dois ou três alimentos ou toque numa comparação rápida acima.|دو یا تین غذائیں چنیں، یا اوپر فوری موازنہ دبائیں۔
Remove|إزالة|移除|Retirer|Quitar|Entfernen|削除|삭제|Remover|ہٹائیں
Per serving|لكل حصة|每份|Par portion|Por ración|Pro Portion|1食分あたり|1회 제공량당|Por porção|فی سرونگ
Per 100 g|لكل 100 غ|每100克|Pour 100 g|Por 100 g|Pro 100 g|100gあたり|100g당|Por 100 g|فی 100 گرام
Calories|السعرات|热量|Calories|Calorías|Kalorien|カロリー|칼로리|Calorias|کیلوریز
Carbs|كربوهيدرات|碳水化合物|Glucides|Carbohidratos|Kohlenhydrate|炭水化物|탄수화물|Carboidratos|کاربوہائیڈریٹ
Fat|دهون|脂肪|Lipides|Grasas|Fett|脂質|지방|Gorduras|چکنائی
Stored / dried|مخزن / مجفف|储存/干货|Stocké / sec|Almacenado / seco|Gelagert / getrocknet|保存・乾物|저장/건조|Armazenado / seco|ذخیرہ / خشک
Out of season|خارج الموسم|非当季|Hors saison|Fuera de temporada|Keine Saison|旬ではない|제철 아님|Fora de época|موسم سے باہر
Each food has its strengths: use the bars to see which covers more of your needs, not which is "good" or "bad".|لكل طعام نقاط قوته: استخدم الأشرطة لترى أيهما يغطي احتياجاتك أكثر، لا أيهما "جيد" أو "سيئ".|每种食物都有长处：用条形图看哪种更能满足你的需求，而不是谁"好"谁"坏"。|Chaque aliment a ses atouts : les barres montrent lequel couvre le plus vos besoins, pas lequel est « bon » ou « mauvais ».|Cada alimento tiene sus puntos fuertes: las barras muestran cuál cubre más tus necesidades, no cuál es «bueno» o «malo».|Jedes Lebensmittel hat Stärken: Die Balken zeigen, was mehr deines Bedarfs deckt, nicht was „gut“ oder „schlecht“ ist.|どの食品にも長所があります。棒グラフは必要量をどれだけ満たすかを示すもので、良し悪しではありません。|모든 식품에는 장점이 있어요. 막대는 필요량을 얼마나 채우는지 보여줄 뿐, 좋고 나쁨이 아닙니다.|Cada alimento tem seus pontos fortes: as barras mostram qual cobre mais suas necessidades, não qual é "bom" ou "ruim".|ہر غذا کی اپنی خوبیاں ہیں: بارز دکھاتی ہیں کہ کون آپ کی ضرورت زیادہ پوری کرتی ہے، نہ کہ کون "اچھی" یا "بری" ہے۔
Price here|السعر هنا|本地价格|Prix ici|Precio aquí|Preis hier|この地域の価格|이 지역 가격|Preço aqui|یہاں قیمت
In season now|في موسمه الآن|现在当季|De saison maintenant|De temporada ahora|Jetzt Saison|今が旬|지금 제철|Da estação agora|ابھی موسم میں
Yes|نعم|是|Oui|Sí|Ja|はい|예|Sim|ہاں
No|لا|否|Non|No|Nein|いいえ|아니요|Não|نہیں
Harvest calendar for {r}. Tap a month.|تقويم الحصاد لـ{r}. اضغط على شهر.|{r}的收获日历。点击月份。|Calendrier des récoltes pour {r}. Touchez un mois.|Calendario de cosecha de {r}. Toca un mes.|Erntekalender für {r}. Monat antippen.|{r}の収穫カレンダー。月をタップ。|{r}의 수확 달력. 월을 누르세요.|Calendário de colheita de {r}. Toque num mês.|{r} کا فصل کیلنڈر۔ مہینہ دبائیں۔
Fresh harvest in {m}|الحصاد الطازج في {m}|{m}的新鲜收获|Récolte fraîche en {m}|Cosecha fresca en {m}|Frische Ernte im {m}|{m}の旬の収穫|{m}의 신선한 수확|Colheita fresca em {m}|{m} کی تازہ فصل
Fruit and vegetables in their main local season: freshest and usually cheapest.|فواكه وخضروات في موسمها المحلي الرئيسي: الأطزج والأرخص عادة.|处于本地主要季节的蔬果：最新鲜，通常也最便宜。|Fruits et légumes en pleine saison locale : plus frais et souvent moins chers.|Frutas y verduras en su temporada local: más frescas y normalmente más baratas.|Obst und Gemüse in der Hauptsaison: am frischesten und meist am günstigsten.|地元の旬の果物と野菜：最も新鮮で、たいてい最も安い。|현지 제철 과일과 채소: 가장 신선하고 보통 가장 저렴해요.|Frutas e verduras na safra local: mais frescas e geralmente mais baratas.|مقامی موسم کے پھل اور سبزیاں: سب سے تازہ اور عموماً سب سے سستی۔
New this month|جديد هذا الشهر|本月新上市|Nouveau ce mois-ci|Nuevo este mes|Neu diesen Monat|今月から|이번 달 새로|Novo este mês|اس ماہ نیا
No harvest data for this month.|لا بيانات حصاد لهذا الشهر.|本月没有收获数据。|Pas de données de récolte ce mois-ci.|No hay datos de cosecha este mes.|Keine Erntedaten für diesen Monat.|今月の収穫データはありません。|이번 달 수확 정보가 없어요.|Sem dados de colheita este mês.|اس مہینے کی فصل کا ڈیٹا نہیں۔
Pantry staples all year|مؤونة طوال العام|全年常备食材|Basiques du placard toute l'année|Despensa todo el año|Vorrat das ganze Jahr|一年中の常備品|일 년 내내 저장 식품|Despensa o ano todo|سارا سال کا راشن
Dried, stored or always available; general availability, not a harvest season.|مجففة أو مخزنة أو متوفرة دائمًا؛ توفر عام وليس موسم حصاد.|干货、储存品或常年有售；表示普遍供应，而非收获季节。|Secs, stockés ou toujours disponibles : disponibilité générale, pas une saison de récolte.|Secos, almacenados o siempre disponibles; disponibilidad general, no temporada de cosecha.|Getrocknet, gelagert oder immer da: allgemein verfügbar, keine Erntesaison.|乾物・保存食・常備品。収穫期ではなく一般的な入手性です。|말리거나 저장되어 늘 구할 수 있음. 수확 시기가 아닌 일반적인 유통입니다.|Secos, armazenados ou sempre disponíveis; disponibilidade geral, não safra.|خشک، ذخیرہ شدہ یا ہمیشہ دستیاب؛ عام دستیابی، فصل کا موسم نہیں۔
In peak season near you|في ذروة موسمه قربك|你附近正值旺季|En pleine saison près de chez vous|En plena temporada cerca de ti|Bei dir in der Hochsaison|お住まいの地域で旬の盛り|내 지역에서 제철 절정|Na safra perto de você|آپ کے قریب عروج کے موسم میں
Available dried or stored all year|متوفر مجففًا أو مخزنًا طوال العام|全年有干货或储存品|Disponible sec ou stocké toute l'année|Disponible seco o almacenado todo el año|Getrocknet oder gelagert ganzjährig erhältlich|乾物・保存品として通年入手可|말리거나 저장된 형태로 연중 구입 가능|Disponível seco ou armazenado o ano todo|خشک یا ذخیرہ شدہ سارا سال دستیاب
Out of season now|خارج الموسم الآن|现在非当季|Hors saison actuellement|Fuera de temporada ahora|Gerade keine Saison|今は旬ではない|지금은 제철 아님|Fora de época agora|ابھی موسم سے باہر
Available all year|متوفر طوال العام|全年供应|Disponible toute l'année|Disponible todo el año|Ganzjährig erhältlich|通年入手可|연중 구입 가능|Disponível o ano todo|سارا سال دستیاب
Back|رجوع|返回|Retour|Atrás|Zurück|戻る|뒤로|Voltar|واپس
Try another photo|جرّب صورة أخرى|换一张照片|Autre photo|Probar otra foto|Anderes Foto|別の写真|다른 사진|Outra foto|دوسری تصویر
Wrong photo? Try another|صورة خاطئة؟ جرّب أخرى|照片不对？换一张|Mauvaise photo ? Essayez-en une autre|¿Foto equivocada? Prueba otra|Falsches Foto? Anderes probieren|写真が違う？別の写真へ|사진이 틀렸나요? 다른 사진 보기|Foto errada? Tente outra|غلط تصویر؟ دوسری آزمائیں
Detailed notes are in English for now.|الملاحظات التفصيلية بالإنجليزية حاليًا.|详细说明目前为英文。|Les notes détaillées sont en anglais pour l'instant.|Las notas detalladas están en inglés por ahora.|Ausführliche Hinweise sind vorerst auf Englisch.|詳しい解説は現在英語のみです。|자세한 설명은 현재 영어로만 제공돼요.|As notas detalhadas estão em inglês por enquanto.|تفصیلی نوٹس فی الحال انگریزی میں ہیں۔
On today's plate ({n})|في طبق اليوم ({n})|已在今日餐盘 ({n})|Dans l'assiette ({n})|En el plato de hoy ({n})|Heute auf dem Teller ({n})|今日のプレートに追加済み（{n}）|오늘 접시에 있음 ({n})|No prato de hoje ({n})|آج کی پلیٹ میں ({n})
+ Add to my plate|+ أضف إلى طبقي|+ 加入我的餐盘|+ Ajouter à mon assiette|+ Añadir a mi plato|+ Auf meinen Teller|+ プレートに追加|+ 내 접시에 추가|+ Adicionar ao prato|+ میری پلیٹ میں شامل کریں
On list ✓|في القائمة ✓|已在清单 ✓|Dans la liste ✓|En la lista ✓|Auf der Liste ✓|リスト済み ✓|목록에 있음 ✓|Na lista ✓|فہرست میں ✓
+ List|+ قائمة|+ 清单|+ Liste|+ Lista|+ Liste|+ リスト|+ 목록|+ Lista|+ فہرست
Comparing ✓|قيد المقارنة ✓|比较中 ✓|Comparé ✓|Comparando ✓|Im Vergleich ✓|比較中 ✓|비교 중 ✓|Comparando ✓|موازنے میں ✓
Vitamins & minerals|الفيتامينات والمعادن|维生素和矿物质|Vitamines et minéraux|Vitaminas y minerales|Vitamine & Mineralstoffe|ビタミン・ミネラル|비타민 및 미네랄|Vitaminas e minerais|وٹامنز اور معدنیات
Share of your daily need in one serving.|نسبة احتياجك اليومي في حصة واحدة.|一份所占你每日需求的比例。|Part de vos besoins quotidiens dans une portion.|Parte de tu necesidad diaria en una ración.|Anteil deines Tagesbedarfs pro Portion.|1食分で満たせる1日の必要量の割合。|1회 제공량이 채우는 하루 필요량 비율.|Parte da sua necessidade diária em uma porção.|ایک سرونگ میں آپ کی روزانہ ضرورت کا حصہ۔
Share of your daily need in 100 g.|نسبة احتياجك اليومي في 100 غ.|100克所占你每日需求的比例。|Part de vos besoins quotidiens dans 100 g.|Parte de tu necesidad diaria en 100 g.|Anteil deines Tagesbedarfs pro 100 g.|100gで満たせる1日の必要量の割合。|100g이 채우는 하루 필요량 비율.|Parte da sua necessidade diária em 100 g.|100 گرام میں آپ کی روزانہ ضرورت کا حصہ۔
Sodium|صوديوم|钠|Sodium|Sodio|Natrium|ナトリウム|나트륨|Sódio|سوڈیم
Values are approximate: no USDA entry for this food.|القيم تقريبية: لا يوجد إدخال في USDA لهذا الطعام.|数值为近似值：USDA中无此食物条目。|Valeurs approximatives : pas de fiche USDA pour cet aliment.|Valores aproximados: no hay ficha USDA para este alimento.|Ungefähre Werte: kein USDA-Eintrag für dieses Lebensmittel.|概算値です：この食品のUSDAデータはありません。|근사치입니다: 이 식품은 USDA 자료가 없어요.|Valores aproximados: sem registro USDA para este alimento.|اقدار تخمینی ہیں: اس غذا کا USDA اندراج نہیں۔
Pairs best with|يتناسب أكثر مع|最佳搭配|Se marie bien avec|Combina mejor con|Passt am besten zu|相性のよい組み合わせ|잘 어울리는 식품|Combina melhor com|بہترین جوڑ
Food science for absorbing more.|علم الغذاء لامتصاص أفضل.|帮助吸收更多的营养科学。|La science pour mieux absorber.|Ciencia para absorber más.|Ernährungswissen für bessere Aufnahme.|吸収を高める食の科学。|더 잘 흡수하는 식품 과학.|Ciência para absorver mais.|زیادہ جذب کے لیے غذائی سائنس۔
Tip|نصيحة|提示|Astuce|Consejo|Tipp|ヒント|팁|Dica|مشورہ
Pick, store & prepare|الاختيار والتخزين والتحضير|挑选、储存与准备|Choisir, conserver, préparer|Elegir, guardar y preparar|Auswählen, lagern, zubereiten|選び方・保存・下ごしらえ|고르기·보관·손질|Escolher, guardar e preparar|چناؤ، ذخیرہ اور تیاری
How to pick|كيف تختار|如何挑选|Comment choisir|Cómo elegir|Auswahl|選び方|고르는 법|Como escolher|کیسے چنیں
How to store|كيف تخزن|如何储存|Comment conserver|Cómo guardar|Lagerung|保存方法|보관법|Como guardar|کیسے رکھیں
Prep tip|نصيحة التحضير|准备技巧|Astuce de préparation|Consejo de preparación|Zubereitungstipp|下ごしらえのコツ|손질 팁|Dica de preparo|تیاری کا مشورہ
What the research says|ماذا يقول البحث|研究怎么说|Ce que dit la recherche|Lo que dice la investigación|Was die Forschung sagt|研究によると|연구 결과|O que diz a pesquisa|تحقیق کیا کہتی ہے
Sources|المصادر|来源|Sources|Fuentes|Quellen|出典|출처|Fontes|ذرائع
Best for|الأفضل لـ|最适合|Idéal pour|Ideal para|Gut für|おすすめの人|추천 대상|Ideal para|بہترین برائے
Take care|انتبه|注意事项|Précautions|Precauciones|Vorsicht|注意|주의|Cuidados|احتیاط
When it's fresh near you|متى يكون طازجًا قربك|你附近何时新鲜|Quand c'est frais près de chez vous|Cuándo está fresco cerca de ti|Wann es bei dir frisch ist|お住まいの地域での旬|내 지역에서 신선한 시기|Quando está fresco perto de você|آپ کے قریب کب تازہ ملتا ہے
Similar foods|أطعمة مشابهة|类似食物|Aliments similaires|Alimentos similares|Ähnliche Lebensmittel|似た食品|비슷한 식품|Alimentos semelhantes|ملتی جلتی غذائیں
Closest nutrition in the same group, available near you.|أقرب قيمة غذائية في المجموعة نفسها، متوفرة قربك.|同类中营养最接近、你附近能买到的食物。|Nutrition la plus proche dans le même groupe, disponible près de chez vous.|Nutrición más parecida del mismo grupo, disponible cerca.|Ähnlichste Nährwerte derselben Gruppe, bei dir erhältlich.|同じグループで栄養が最も近く、近くで手に入る食品。|같은 그룹에서 영양이 가장 비슷하고 근처에서 구할 수 있는 식품.|Nutrição mais próxima do mesmo grupo, disponível perto de você.|اسی گروپ میں قریب ترین غذائیت، آپ کے قریب دستیاب۔
Where it grows and what it costs|أين يُزرع وكم يكلف|产地与价格|Où ça pousse et combien ça coûte|Dónde crece y cuánto cuesta|Wo es wächst und was es kostet|産地と価格|재배지와 가격|Onde cresce e quanto custa|کہاں اگتی ہے اور کتنے کی ہے
Rough local market price tier. Real prices vary by city, season and year.|فئة سعر تقريبية في السوق المحلي. الأسعار الفعلية تختلف حسب المدينة والموسم والسنة.|当地市场价格的大致等级。实际价格因城市、季节和年份而异。|Niveau de prix approximatif sur le marché local. Les vrais prix varient selon la ville, la saison et l'année.|Nivel de precio aproximado en el mercado local. Los precios reales varían según ciudad, temporada y año.|Grobe Preisstufe auf dem lokalen Markt. Echte Preise variieren je nach Stadt, Saison und Jahr.|地元市場でのおおよその価格帯。実際の価格は都市・季節・年により異なります。|현지 시장의 대략적 가격대. 실제 가격은 도시, 계절, 연도에 따라 달라요.|Faixa de preço aproximada no mercado local. Preços reais variam por cidade, estação e ano.|مقامی بازار میں تقریبی قیمت کا درجہ۔ اصل قیمتیں شہر، موسم اور سال کے ساتھ بدلتی ہیں۔
you|أنت|你|vous|tú|du|あなた|나|você|آپ
Vegetables|خضروات|蔬菜|Légumes|Verduras|Gemüse|野菜|채소|Verduras|سبزیاں
Fruit|فواكه|水果|Fruits|Frutas|Obst|果物|과일|Frutas|پھل
Whole grains|حبوب كاملة|全谷物|Céréales complètes|Cereales integrales|Vollkorn|全粒穀物|통곡물|Grãos integrais|سالم اناج
Protein|بروتين|蛋白质|Protéines|Proteína|Eiweiß|たんぱく質|단백질|Proteína|پروٹین
Dairy|ألبان|乳制品|Laitages|Lácteos|Milchprodukte|乳製品|유제품|Laticínios|ڈیری
Healthy fats|دهون صحية|健康脂肪|Bonnes graisses|Grasas saludables|Gesunde Fette|良質な脂質|건강한 지방|Gorduras boas|صحت مند چکنائی
Balanced plate|طبق متوازن|均衡餐盘|Assiette équilibrée|Plato equilibrado|Ausgewogener Teller|バランスのよいプレート|균형 잡힌 접시|Prato equilibrado|متوازن پلیٹ
My plate today|طبقي اليوم|今天的餐盘|Mon assiette du jour|Mi plato de hoy|Mein Teller heute|今日のプレート|오늘의 내 접시|Meu prato de hoje|آج کی میری پلیٹ
Tap the foods you ate. No calorie obsession: aim for colour, variety and balance.|اضغط على الأطعمة التي أكلتها. لا هوس بالسعرات: اهدف إلى الألوان والتنوع والتوازن.|点选你吃过的食物。不必纠结热量：追求多彩、多样与均衡。|Touchez ce que vous avez mangé. Pas d'obsession des calories : visez couleur, variété et équilibre.|Toca lo que comiste. Sin obsesión por las calorías: busca color, variedad y equilibrio.|Tippe an, was du gegessen hast. Keine Kalorienjagd: Farbe, Vielfalt und Balance zählen.|食べたものをタップ。カロリーにとらわれず、彩り・多様性・バランスを。|먹은 음식을 누르세요. 칼로리 집착은 그만: 색깔, 다양성, 균형을 목표로.|Toque no que você comeu. Sem obsessão por calorias: busque cor, variedade e equilíbrio.|جو کھایا اسے دبائیں۔ کیلوریز کا جنون نہیں: رنگ، تنوع اور توازن کا ہدف رکھیں۔
Half your plate vegetables and fruit, a quarter whole grains, a quarter protein, plus dairy and a little healthy fat.|نصف طبقك خضروات وفواكه، وربعه حبوب كاملة، وربعه بروتين، مع ألبان وقليل من الدهون الصحية.|半盘蔬果，四分之一全谷物，四分之一蛋白质，再加乳制品和少量健康脂肪。|La moitié de l'assiette en légumes et fruits, un quart de céréales complètes, un quart de protéines, plus laitages et un peu de bonnes graisses.|Medio plato de verduras y fruta, un cuarto de cereales integrales, un cuarto de proteína, más lácteos y algo de grasa saludable.|Halber Teller Gemüse und Obst, ein Viertel Vollkorn, ein Viertel Eiweiß, dazu Milchprodukte und etwas gesundes Fett.|プレートの半分は野菜と果物、4分の1は全粒穀物、4分の1はたんぱく質。乳製品と少しの良質な脂質も。|접시의 절반은 채소와 과일, 4분의 1은 통곡물, 4분의 1은 단백질, 그리고 유제품과 약간의 건강한 지방.|Metade do prato com verduras e frutas, um quarto de grãos integrais, um quarto de proteína, mais laticínios e um pouco de gordura boa.|آدھی پلیٹ سبزیاں اور پھل، چوتھائی سالم اناج، چوتھائی پروٹین، ساتھ ڈیری اور تھوڑی صحت مند چکنائی۔
Variety score|درجة التنوع|多样性得分|Score de variété|Puntuación de variedad|Vielfalts-Score|多様性スコア|다양성 점수|Pontuação de variedade|تنوع اسکور
Missing today|ينقص اليوم|今天还缺|Manque aujourd'hui|Falta hoy|Fehlt heute|今日足りないもの|오늘 부족한 것|Falta hoje|آج کمی
Rough cost: {a} cheap, {b} moderate, {c} pricey items|تكلفة تقريبية: {a} رخيص، {b} متوسط، {c} غالٍ|大致花费：{a} 种便宜，{b} 种中等，{c} 种较贵|Coût approximatif : {a} bon marché, {b} moyens, {c} chers|Coste aproximado: {a} baratos, {b} moderados, {c} caros|Grobe Kosten: {a} günstig, {b} mittel, {c} teuer|おおよその費用：安い{a}品、普通{b}品、高い{c}品|대략적 비용: 저렴 {a}개, 보통 {b}개, 비쌈 {c}개|Custo aproximado: {a} baratos, {b} moderados, {c} caros|تقریبی لاگت: {a} سستی، {b} درمیانی، {c} مہنگی اشیاء
{a} of {b} vitamins & minerals fully covered|{a} من {b} فيتامينات ومعادن مغطاة بالكامل|{b} 种维生素和矿物质中有 {a} 种已满足|{a} sur {b} vitamines et minéraux couverts|{a} de {b} vitaminas y minerales cubiertos|{a} von {b} Vitaminen & Mineralstoffen gedeckt|ビタミン・ミネラル{b}種中{a}種を達成|비타민·미네랄 {b}개 중 {a}개 충족|{a} de {b} vitaminas e minerais cobertos|{b} میں سے {a} وٹامنز و معدنیات مکمل
Close my gaps|سدّ نقصي|补齐我的缺口|Combler mes manques|Cubrir mis carencias|Lücken schließen|不足を補う|부족분 채우기|Cobrir minhas lacunas|میری کمی پوری کریں
Your lowest is {n} ({p}%). Best cheap local fix:|أقل عنصر لديك هو {n} ({p}%). أفضل حل محلي رخيص:|你最缺的是{n}（{p}%）。最佳便宜本地方案：|Votre plus bas : {n} ({p} %). Meilleure solution locale bon marché :|Tu nivel más bajo: {n} ({p} %). Mejor solución local barata:|Am niedrigsten: {n} ({p} %). Beste günstige lokale Lösung:|最も不足：{n}（{p}%）。安くて身近なおすすめ：|가장 부족: {n} ({p}%). 저렴한 현지 해결책:|Seu mais baixo: {n} ({p}%). Melhor solução local barata:|سب سے کم: {n} ({p}٪)۔ بہترین سستا مقامی حل:
+ Add it|+ أضفه|+ 添加|+ Ajouter|+ Añadir|+ Hinzufügen|+ 追加|+ 추가|+ Adicionar|+ شامل کریں
Another idea|فكرة أخرى|换个建议|Autre idée|Otra idea|Andere Idee|別の案|다른 아이디어|Outra ideia|کوئی اور تجویز
Add food|أضف طعامًا|添加食物|Ajouter un aliment|Añadir alimento|Lebensmittel hinzufügen|食品を追加|식품 추가|Adicionar alimento|غذا شامل کریں
Search: daal, eggs, apple, palak…|ابحث: عدس، بيض، تفاح، سبانخ…|搜索：扁豆、鸡蛋、苹果、菠菜…|Rechercher : lentilles, œufs, pomme…|Buscar: lentejas, huevos, manzana…|Suchen: Linsen, Eier, Apfel…|検索：レンズ豆、卵、リンゴ…|검색: 렌틸, 달걀, 사과…|Buscar: lentilha, ovos, maçã…|تلاش: دال، انڈے، سیب، پالک…
Recent|الأخيرة|最近|Récents|Recientes|Zuletzt|最近|최근|Recentes|حالیہ
Eaten today|أُكل اليوم|今天已吃|Mangé aujourd'hui|Comido hoy|Heute gegessen|今日食べたもの|오늘 먹은 것|Comido hoje|آج کھایا
Nothing yet. Add your breakfast to start.|لا شيء بعد. أضف فطورك للبدء.|还没有记录。从添加早餐开始吧。|Rien pour l'instant. Ajoutez votre petit-déjeuner.|Nada aún. Añade tu desayuno para empezar.|Noch nichts. Starte mit deinem Frühstück.|まだありません。朝食から追加しましょう。|아직 없어요. 아침 식사부터 추가하세요.|Nada ainda. Adicione seu café da manhã.|ابھی کچھ نہیں۔ ناشتے سے شروع کریں۔
This week|هذا الأسبوع|本周|Cette semaine|Esta semana|Diese Woche|今週|이번 주|Esta semana|اس ہفتے
{n}-day logging streak.|{n} أيام متتالية من التسجيل.|已连续记录 {n} 天。|{n} jours de suite enregistrés.|{n} días seguidos registrando.|{n} Tage in Folge erfasst.|{n}日連続で記録中。|{n}일 연속 기록 중.|{n} dias seguidos registrando.|{n} دن مسلسل اندراج۔
Log something today to start a streak.|سجّل شيئًا اليوم لتبدأ سلسلة.|今天记录一下，开始连续打卡。|Enregistrez quelque chose aujourd'hui pour lancer une série.|Registra algo hoy para empezar una racha.|Erfasse heute etwas, um eine Serie zu starten.|今日記録して連続記録を始めましょう。|오늘 기록하고 연속 기록을 시작하세요.|Registre algo hoje para começar uma sequência.|آج کچھ درج کریں اور سلسلہ شروع کریں۔
Lowest this week: {a} ({p}%). Best: {b}.|الأقل هذا الأسبوع: {a} ({p}%). الأفضل: {b}.|本周最低：{a}（{p}%）。最佳：{b}。|Plus bas cette semaine : {a} ({p} %). Meilleur : {b}.|Más bajo esta semana: {a} ({p} %). Mejor: {b}.|Diese Woche am niedrigsten: {a} ({p} %). Am besten: {b}.|今週最も不足：{a}（{p}%）。最良：{b}。|이번 주 최저: {a} ({p}%). 최고: {b}.|Mais baixo na semana: {a} ({p}%). Melhor: {b}.|اس ہفتے سب سے کم: {a} ({p}٪)۔ بہترین: {b}۔
Which food is this?|ما هذا الطعام؟|这是什么食物？|Quel est cet aliment ?|¿Qué alimento es este?|Welches Lebensmittel ist das?|この食品は何？|이 식품은 무엇일까요?|Que alimento é este?|یہ کون سی غذا ہے؟
Which food is called "{a}" in Urdu/Hindi and "{b}" in Arabic?|أي طعام يسمى "{a}" بالأردية/الهندية و"{b}" بالعربية؟|哪种食物在乌尔都语/印地语中叫"{a}"，在阿拉伯语中叫"{b}"？|Quel aliment s'appelle « {a} » en ourdou/hindi et « {b} » en arabe ?|¿Qué alimento se llama «{a}» en urdu/hindi y «{b}» en árabe?|Welches Lebensmittel heißt „{a}“ auf Urdu/Hindi und „{b}“ auf Arabisch?|ウルドゥー語/ヒンディー語で「{a}」、アラビア語で「{b}」と呼ばれる食品は？|우르두어/힌디어로 '{a}', 아랍어로 '{b}'라고 부르는 식품은?|Qual alimento se chama "{a}" em urdu/hindi e "{b}" em árabe?|کس غذا کو اردو/ہندی میں "{a}" اور عربی میں "{b}" کہتے ہیں؟
Which gives the most {n} in one normal serving?|أيها يعطي أكبر كمية من {n} في حصة عادية؟|哪种食物一份中的{n}最多？|Lequel apporte le plus de {n} par portion ?|¿Cuál aporta más {n} en una ración normal?|Was liefert pro Portion am meisten {n}?|普通の1食分で{n}が最も多いのは？|1회 제공량에 {n}이 가장 많은 것은?|Qual tem mais {n} em uma porção normal?|ایک عام سرونگ میں سب سے زیادہ {n} کس میں ہے؟
Which of these is in season in {r} in {m}?|أي هذه في موسمه في {r} في {m}؟|在{r}的{m}，哪种是当季的？|Lequel est de saison en {r} en {m} ?|¿Cuál está de temporada en {r} en {m}?|Was hat in {r} im {m} Saison?|{r}で{m}に旬なのはどれ？|{r}에서 {m}에 제철인 것은?|Qual está na estação em {r} em {m}?|{r} میں {m} کے مہینے کون سی موسم میں ہے؟
{a} is in season now, so it is usually fresher and cheaper.|{a} في موسمه الآن، لذا هو عادة أطزج وأرخص.|{a}现在当季，通常更新鲜、更便宜。|{a} est de saison : souvent plus frais et moins cher.|{a} está de temporada: suele ser más fresco y barato.|{a} hat jetzt Saison und ist meist frischer und günstiger.|{a}は今が旬で、たいてい新鮮で安いです。|{a}는 지금 제철이라 보통 더 신선하고 저렴해요.|{a} está na estação: geralmente mais fresco e barato.|{a} ابھی موسم میں ہے، اس لیے عموماً تازہ اور سستی ہے۔
Myth or fact?|خرافة أم حقيقة؟|谣言还是事实？|Mythe ou réalité ?|¿Mito o realidad?|Mythos oder Fakt?|迷信？事実？|속설일까, 사실일까?|Mito ou fato?|افسانہ یا حقیقت؟
Fact|حقيقة|事实|Réalité|Realidad|Fakt|事実|사실|Fato|حقیقت
Myth|خرافة|谣言|Mythe|Mito|Mythos|迷信|속설|Mito|افسانہ
Mostly myth|خرافة غالبًا|基本是谣言|Plutôt un mythe|Mayormente mito|Meist Mythos|ほぼ迷信|대체로 속설|Quase mito|زیادہ تر افسانہ
Daily food quiz|اختبار الطعام اليومي|每日食物测验|Quiz quotidien|Quiz diario|Tägliches Quiz|毎日の食品クイズ|매일 식품 퀴즈|Quiz diário|روزانہ غذائی کوئز
{n}-day streak|{n} أيام متتالية|连续 {n} 天|{n} jours d'affilée|{n} días seguidos|{n} Tage in Folge|{n}日連続|{n}일 연속|{n} dias seguidos|{n} دن مسلسل
Today's score: {s}/3. Come back tomorrow to keep your streak.|نتيجة اليوم: {s}/3. عد غدًا للحفاظ على سلسلتك.|今日得分：{s}/3。明天再来保持连续记录。|Score du jour : {s}/3. Revenez demain pour garder votre série.|Puntuación de hoy: {s}/3. Vuelve mañana para mantener la racha.|Heute: {s}/3. Komm morgen wieder für deine Serie.|今日のスコア：{s}/3。明日も来て連続記録を続けましょう。|오늘 점수: {s}/3. 내일 다시 와서 연속 기록을 이어가세요.|Pontuação de hoje: {s}/3. Volte amanhã para manter a sequência.|آج کا اسکور: {s}/3۔ سلسلہ جاری رکھنے کے لیے کل آئیں۔
Three quick questions with real food. Takes 30 seconds.|ثلاثة أسئلة سريعة عن طعام حقيقي. تستغرق 30 ثانية.|三道真实食物快问快答，只需30秒。|Trois questions rapides sur de vrais aliments. 30 secondes.|Tres preguntas rápidas con comida real. 30 segundos.|Drei schnelle Fragen zu echtem Essen. 30 Sekunden.|本物の食べ物で3問。30秒で完了。|진짜 음식으로 3문제. 30초면 끝나요.|Três perguntas rápidas com comida de verdade. 30 segundos.|اصلی غذا پر تین فوری سوالات۔ 30 سیکنڈ۔
Practice round|جولة تدريب|练习轮|Entraînement|Ronda de práctica|Übungsrunde|練習ラウンド|연습 라운드|Rodada de treino|مشق راؤنڈ
Start today's quiz|ابدأ اختبار اليوم|开始今日测验|Commencer le quiz|Empezar el quiz de hoy|Quiz starten|今日のクイズを始める|오늘의 퀴즈 시작|Começar o quiz de hoje|آج کا کوئز شروع کریں
Best {b}/3 · {c} correct answers so far|الأفضل {b}/3 · {c} إجابات صحيحة حتى الآن|最佳 {b}/3 · 累计答对 {c} 题|Meilleur {b}/3 · {c} bonnes réponses|Mejor {b}/3 · {c} respuestas correctas|Bestes {b}/3 · {c} richtige Antworten|最高 {b}/3 · 正解数 {c}|최고 {b}/3 · 정답 {c}개|Melhor {b}/3 · {c} acertos|بہترین {b}/3 · اب تک {c} درست جوابات
Perfect score!|علامة كاملة!|满分！|Score parfait !|¡Puntuación perfecta!|Volle Punktzahl!|満点！|만점!|Nota máxima!|مکمل اسکور!
Great job!|عمل رائع!|做得好！|Bravo !|¡Muy bien!|Super!|よくできました！|잘했어요!|Muito bem!|بہت خوب!
Nice try!|محاولة جيدة!|不错的尝试！|Bien essayé !|¡Buen intento!|Guter Versuch!|惜しい！|좋은 시도예요!|Boa tentativa!|اچھی کوشش!
Practice round (streak unchanged).|جولة تدريب (السلسلة دون تغيير).|练习轮（连续记录不变）。|Entraînement (série inchangée).|Ronda de práctica (racha sin cambios).|Übungsrunde (Serie unverändert).|練習ラウンド（連続記録は変わりません）。|연습 라운드 (연속 기록 변동 없음).|Treino (sequência inalterada).|مشق راؤنڈ (سلسلہ نہیں بدلا)۔
Close|إغلاق|关闭|Fermer|Cerrar|Schließen|閉じる|닫기|Fechar|بند کریں
Practice again|تدرب مجددًا|再练一次|Recommencer|Practicar de nuevo|Nochmal üben|もう一度練習|다시 연습|Treinar de novo|دوبارہ مشق
Question {i} of 3|السؤال {i} من 3|第 {i} 题，共 3 题|Question {i} sur 3|Pregunta {i} de 3|Frage {i} von 3|第{i}問／全3問|3문제 중 {i}번|Pergunta {i} de 3|سوال {i} از 3
Score {s}|النتيجة {s}|得分 {s}|Score {s}|Puntos {s}|Punkte {s}|スコア {s}|점수 {s}|Pontos {s}|اسکور {s}
Correct!|صحيح!|答对了！|Correct !|¡Correcto!|Richtig!|正解！|정답!|Correto!|درست!
Not quite.|ليس تمامًا.|不太对。|Pas tout à fait.|No exactamente.|Nicht ganz.|惜しい。|아쉬워요.|Não exatamente.|بالکل نہیں۔
Learn more about {x}|اعرف المزيد عن {x}|进一步了解{x}|En savoir plus sur {x}|Más sobre {x}|Mehr über {x}|{x}について詳しく|{x}에 대해 더 알아보기|Saiba mais sobre {x}|{x} کے بارے میں مزید
Next question|السؤال التالي|下一题|Question suivante|Siguiente pregunta|Nächste Frage|次の問題|다음 문제|Próxima pergunta|اگلا سوال
See score|عرض النتيجة|查看得分|Voir le score|Ver puntuación|Ergebnis ansehen|スコアを見る|점수 보기|Ver pontuação|اسکور دیکھیں
First quiz|الاختبار الأول|首次测验|Premier quiz|Primer quiz|Erstes Quiz|初めてのクイズ|첫 퀴즈|Primeiro quiz|پہلا کوئز
Week of wisdom|أسبوع الحكمة|智慧一周|Semaine de sagesse|Semana sabia|Woche der Weisheit|知恵の1週間|지혜의 일주일|Semana sábia|دانائی کا ہفتہ
Market scout|كشاف السوق|市场侦察员|Éclaireur du marché|Explorador del mercado|Marktscout|市場探検家|시장 탐험가|Explorador da feira|بازار کا کھوجی
Seasonal sage|حكيم المواسم|时令达人|Sage des saisons|Sabio de temporada|Saison-Weiser|旬の達人|제철 달인|Sábio das estações|موسموں کا ماہر
Iron seeker|باحث الحديد|补铁达人|Chercheur de fer|Buscador de hierro|Eisen-Sucher|鉄分ハンター|철분 탐색가|Caçador de ferro|آئرن کا متلاشی
Full plate|طبق كامل|满分餐盘|Assiette complète|Plato completo|Voller Teller|完璧なプレート|꽉 찬 접시|Prato completo|مکمل پلیٹ
Myth buster|كاشف الخرافات|谣言粉碎者|Briseur de mythes|Cazamitos|Mythenjäger|迷信バスター|속설 파괴자|Caça-mitos|افسانہ شکن
Finish a daily quiz|أكمل اختبارًا يوميًا|完成一次每日测验|Terminer un quiz|Completa un quiz diario|Ein Tagesquiz beenden|毎日のクイズを1回完了|매일 퀴즈 1회 완료|Termine um quiz diário|ایک روزانہ کوئز مکمل کریں
7-day quiz streak|سلسلة 7 أيام|连续7天测验|Série de 7 jours|Racha de 7 días|7-Tage-Serie|7日連続クイズ|7일 연속 퀴즈|Sequência de 7 dias|7 دن مسلسل کوئز
100% iron in a day|100% حديد في يوم|一天铁达到100%|100 % de fer en un jour|100 % de hierro en un día|100 % Eisen an einem Tag|1日で鉄分100%|하루 철분 100%|100% de ferro em um dia|ایک دن میں 100٪ آئرن
10 vitamins & minerals in a day|10 فيتامينات ومعادن في يوم|一天满足10种维生素和矿物质|10 vitamines et minéraux en un jour|10 vitaminas y minerales en un día|10 Vitamine & Mineralstoffe an einem Tag|1日でビタミン・ミネラル10種|하루 비타민·미네랄 10개|10 vitaminas e minerais em um dia|ایک دن میں 10 وٹامنز و معدنیات
Earned|مكتسب|已获得|Obtenu|Conseguido|Erreicht|獲得|획득|Conquistado|حاصل
Learn & play|تعلّم والعب|学习与游戏|Apprendre et jouer|Aprende y juega|Lernen & spielen|学んで遊ぶ|배우고 놀기|Aprenda e jogue|سیکھیں اور کھیلیں
Badges|الشارات|徽章|Badges|Insignias|Abzeichen|バッジ|배지|Medalhas|بیجز
Tap a card to flip it and see what the evidence says.|اضغط على البطاقة لقلبها ومعرفة ما يقوله الدليل.|点击卡片翻面，看看证据怎么说。|Touchez une carte pour la retourner et voir ce que disent les preuves.|Toca una tarjeta para darle la vuelta y ver la evidencia.|Tippe auf eine Karte, um die Belege zu sehen.|カードをタップして根拠を確認。|카드를 눌러 뒤집고 근거를 확인하세요.|Toque num cartão para virar e ver as evidências.|کارڈ دبا کر پلٹیں اور ثبوت دیکھیں۔
Tap to reveal|اضغط للكشف|点击揭晓|Touchez pour voir|Toca para ver|Antippen zum Aufdecken|タップして答え|눌러서 확인|Toque para ver|دیکھنے کے لیے دبائیں
Smart food pairings|تركيبات غذائية ذكية|聪明的食物搭配|Associations malines|Combinaciones inteligentes|Clevere Kombinationen|賢い食べ合わせ|똑똑한 음식 조합|Combinações inteligentes|سمارٹ غذائی جوڑ
Eat these together to absorb more.|كُلها معًا لامتصاص أكثر.|一起吃，吸收更多。|Mangez-les ensemble pour mieux absorber.|Cómelos juntos para absorber más.|Zusammen essen für bessere Aufnahme.|一緒に食べて吸収アップ。|함께 먹으면 더 잘 흡수돼요.|Coma juntos para absorver mais.|زیادہ جذب کے لیے انہیں ساتھ کھائیں۔
Soak & sprout timers|مؤقتات النقع والإنبات|浸泡与发芽计时器|Minuteurs trempage et germination|Temporizadores de remojo y germinado|Einweich- & Keim-Timer|浸水・発芽タイマー|불리기·싹 틔우기 타이머|Timers de molho e germinação|بھگونے اور انکرانے کا ٹائمر
Soaking softens legumes, nuts and grains and shortens cooking. Timers keep running if you close the app.|النقع يليّن البقوليات والمكسرات والحبوب ويقصّر الطهي. تستمر المؤقتات حتى لو أغلقت التطبيق.|浸泡能让豆类、坚果和谷物变软并缩短烹饪时间。关闭应用后计时器仍会继续。|Le trempage attendrit légumineuses, noix et céréales et raccourcit la cuisson. Les minuteurs continuent même si vous fermez l'app.|El remojo ablanda legumbres, frutos secos y cereales y acorta la cocción. Los temporizadores siguen aunque cierres la app.|Einweichen macht Hülsenfrüchte, Nüsse und Getreide weicher und verkürzt das Kochen. Timer laufen weiter, auch wenn die App zu ist.|浸水で豆・ナッツ・穀物が柔らかくなり、調理時間が短くなります。アプリを閉じてもタイマーは続きます。|불리면 콩, 견과류, 곡물이 부드러워지고 조리 시간이 줄어요. 앱을 닫아도 타이머는 계속됩니다.|Deixar de molho amacia leguminosas, castanhas e grãos e encurta o cozimento. Os timers continuam mesmo com o app fechado.|بھگونے سے دالیں، میوے اور اناج نرم ہوتے ہیں اور پکانے کا وقت کم ہوتا ہے۔ ایپ بند کرنے پر بھی ٹائمر چلتا رہتا ہے۔
Starter diets|أنظمة غذائية للبداية|入门饮食方案|Régimes pour débuter|Dietas para empezar|Einstiegs-Ernährungsweisen|はじめての食事法|시작하기 좋은 식단|Dietas para começar|ابتدائی غذائی منصوبے
Traditional eating patterns with good research, adapted to {r}.|أنماط أكل تقليدية بأبحاث جيدة، مكيّفة لـ{r}.|有良好研究支持的传统饮食模式，已适配{r}。|Modèles alimentaires traditionnels bien étudiés, adaptés à {r}.|Patrones tradicionales bien estudiados, adaptados a {r}.|Gut erforschte traditionelle Ernährungsweisen, angepasst an {r}.|研究に裏付けられた伝統的な食習慣を{r}向けに調整。|연구가 뒷받침하는 전통 식단을 {r}에 맞게 조정.|Padrões tradicionais bem estudados, adaptados a {r}.|اچھی تحقیق والے روایتی غذائی طریقے، {r} کے مطابق۔
What matters at each life stage|ما المهم في كل مرحلة عمرية|每个人生阶段的重点|L'essentiel à chaque âge|Lo importante en cada etapa|Was in jeder Lebensphase zählt|ライフステージごとの大切なこと|생애 주기별 중요한 것|O que importa em cada fase|زندگی کے ہر مرحلے میں کیا اہم ہے
Nutrient guide|دليل العناصر الغذائية|营养素指南|Guide des nutriments|Guía de nutrientes|Nährstoff-Guide|栄養素ガイド|영양소 가이드|Guia de nutrientes|غذائی اجزاء کی رہنمائی
How we grade evidence|كيف نقيّم الأدلة|我们如何评估证据|Comment nous évaluons les preuves|Cómo valoramos la evidencia|Wie wir Belege bewerten|根拠の評価方法|근거 평가 방법|Como avaliamos as evidências|ہم ثبوت کو کیسے پرکھتے ہیں
Ready!|جاهز!|好了！|Prêt !|¡Listo!|Fertig!|完了！|완료!|Pronto!|تیار!
Done|تم|完成|Terminé|Hecho|Fertig|完了|완료|Concluído|ہو گیا
Stop|إيقاف|停止|Arrêter|Parar|Stopp|停止|중지|Parar|روکیں
Start|ابدأ|开始|Démarrer|Iniciar|Start|開始|시작|Iniciar|شروع
Breakfast|الفطور|早餐|Petit-déjeuner|Desayuno|Frühstück|朝食|아침|Café da manhã|ناشتہ
Lunch|الغداء|午餐|Déjeuner|Almuerzo|Mittagessen|昼食|점심|Almoço|دوپہر کا کھانا
Snack|وجبة خفيفة|加餐|Collation|Merienda|Snack|間食|간식|Lanche|ہلکا ناشتہ
Dinner|العشاء|晚餐|Dîner|Cena|Abendessen|夕食|저녁|Jantar|رات کا کھانا
local swap for {x}|بديل محلي لـ{x}|{x}的本地替代|alternative locale à {x}|alternativa local a {x}|lokaler Ersatz für {x}|{x}の地元代替|{x}의 현지 대체품|substituto local de {x}|{x} کا مقامی متبادل
pricey here, optional|غالٍ هنا، اختياري|此地较贵，可选|cher ici, facultatif|caro aquí, opcional|hier teuer, optional|この地域では高価、任意|이 지역에선 비쌈, 선택 사항|caro aqui, opcional|یہاں مہنگا، اختیاری
Simple rules|قواعد بسيطة|简单原则|Règles simples|Reglas sencillas|Einfache Regeln|シンプルなルール|간단한 원칙|Regras simples|آسان اصول
A sample day|يوم نموذجي|一日示例|Une journée type|Un día de ejemplo|Ein Beispieltag|1日の例|하루 예시|Um dia de exemplo|ایک نمونہ دن
Core foods: about {k} kcal, {p} g protein, {f} g fibre.|الأطعمة الأساسية: نحو {k} سعرة، {p} غ بروتين، {f} غ ألياف.|核心食物：约 {k} 千卡、{p} 克蛋白质、{f} 克膳食纤维。|Aliments de base : environ {k} kcal, {p} g de protéines, {f} g de fibres.|Alimentos base: unas {k} kcal, {p} g de proteína, {f} g de fibra.|Kernlebensmittel: etwa {k} kcal, {p} g Eiweiß, {f} g Ballaststoffe.|主な食品：約{k}kcal、たんぱく質{p}g、食物繊維{f}g。|핵심 식품: 약 {k} kcal, 단백질 {p} g, 식이섬유 {f} g.|Alimentos base: cerca de {k} kcal, {p} g de proteína, {f} g de fibras.|بنیادی غذائیں: تقریباً {k} کیلوریز، {p} گرام پروٹین، {f} گرام فائبر۔
Research|البحث|研究|Recherche|Investigación|Forschung|研究|연구|Pesquisa|تحقیق
Diabetes|السكري|糖尿病|Diabète|Diabetes|Diabetes|糖尿病|당뇨병|Diabetes|ذیابیطس (شوگر)
High blood pressure|ارتفاع ضغط الدم|高血压|Hypertension|Hipertensión|Bluthochdruck|高血圧|고혈압|Pressão alta|ہائی بلڈ پریشر
Kidney disease|أمراض الكلى|肾病|Maladie rénale|Enfermedad renal|Nierenerkrankung|腎臓病|신장 질환|Doença renal|گردوں کی بیماری
Anaemia / low iron|فقر الدم / نقص الحديد|贫血/缺铁|Anémie / manque de fer|Anemia / falta de hierro|Anämie / Eisenmangel|貧血・鉄不足|빈혈/철분 부족|Anemia / pouco ferro|خون کی کمی / آئرن کی کمی
High cholesterol|ارتفاع الكوليسترول|高胆固醇|Cholestérol élevé|Colesterol alto|Hoher Cholesterinspiegel|高コレステロール|고콜레스테롤|Colesterol alto|ہائی کولیسٹرول
Blood thinners (e.g. warfarin)|مميعات الدم (مثل الوارفارين)|抗凝药（如华法林）|Anticoagulants (ex. warfarine)|Anticoagulantes (p. ej., warfarina)|Blutverdünner (z. B. Warfarin)|抗凝固薬（ワルファリンなど）|항응고제 (예: 와파린)|Anticoagulantes (ex.: varfarina)|خون پتلا کرنے کی دوا (مثلاً وارفرین)
Nuts|مكسرات|坚果|Noix|Frutos secos|Nüsse|ナッツ|견과류|Castanhas|گری دار میوے
Eggs|بيض|鸡蛋|Œufs|Huevos|Eier|卵|달걀|Ovos|انڈے
Fish|سمك|鱼|Poisson|Pescado|Fisch|魚|생선|Peixe|مچھلی
Sesame|سمسم|芝麻|Sésame|Sésamo|Sesam|ごま|참깨|Gergelim|تل
Soy|صويا|大豆|Soja|Soja|Soja|大豆|대두|Soja|سویا
Gluten|غلوتين|麸质|Gluten|Gluten|Gluten|グルテン|글루텐|Glúten|گلوٹین
Not vegan|غير نباتي صرف|非纯素|Non végane|No vegano|Nicht vegan|ヴィーガン不可|비건 아님|Não vegano|ویگن نہیں
Not vegetarian|غير نباتي|非素食|Non végétarien|No vegetariano|Nicht vegetarisch|ベジタリアン不可|채식 아님|Não vegetariano|سبزی خور کے لیے نہیں
You avoid this|أنت تتجنب هذا|你避免食用此食物|Vous l'évitez|Lo evitas|Meidest du|避けている食品|피하는 식품|Você evita|آپ اس سے پرہیز کرتے ہیں
Your numbers|أرقامك|你的数据|Vos chiffres|Tus cifras|Deine Werte|あなたの数値|나의 수치|Seus números|آپ کے اعداد
Example numbers (no profile yet)|أرقام مثال (لا يوجد ملف بعد)|示例数据（尚未设置资料）|Exemple (pas encore de profil)|Cifras de ejemplo (sin perfil aún)|Beispielwerte (noch kein Profil)|例の数値（プロフィール未設定）|예시 수치 (프로필 없음)|Números de exemplo (sem perfil)|نمونہ اعداد (ابھی پروفائل نہیں)
kcal at rest|سعرات في الراحة|静息千卡|kcal au repos|kcal en reposo|kcal in Ruhe|安静時kcal|휴식 시 kcal|kcal em repouso|آرام میں کیلوریز
kcal per day|سعرات يوميًا|每日千卡|kcal par jour|kcal al día|kcal pro Tag|1日のkcal|하루 kcal|kcal por dia|روزانہ کیلوریز
For under-18s BMI is read on age charts; ask your health worker.|لمن هم دون 18 عامًا يُقرأ مؤشر كتلة الجسم على مخططات العمر؛ اسأل مقدم الرعاية الصحية.|18岁以下的BMI需按年龄图表判断，请咨询医护人员。|Avant 18 ans, l'IMC se lit sur des courbes par âge ; demandez à un soignant.|En menores de 18, el IMC se lee en tablas por edad; consulta a tu profesional de salud.|Unter 18 wird der BMI nach Alterskurven bewertet; frag medizinisches Personal.|18歳未満のBMIは年齢別の基準で判断します。医療者に相談してください。|18세 미만은 연령별 기준으로 BMI를 봐요. 의료진에게 문의하세요.|Para menores de 18, o IMC é lido em curvas por idade; consulte um profissional de saúde.|18 سال سے کم عمر میں BMI عمر کے چارٹ سے دیکھا جاتا ہے؛ ہیلتھ ورکر سے پوچھیں۔
Below the healthy range.|أقل من النطاق الصحي.|低于健康范围。|Sous la zone saine.|Por debajo del rango saludable.|Unter dem gesunden Bereich.|健康範囲を下回っています。|건강 범위보다 낮아요.|Abaixo da faixa saudável.|صحت مند حد سے کم۔
In the healthy range.|ضمن النطاق الصحي.|处于健康范围。|Dans la zone saine.|Dentro del rango saludable.|Im gesunden Bereich.|健康範囲内です。|건강 범위예요.|Na faixa saudável.|صحت مند حد میں۔
Above the healthy range (overweight).|فوق النطاق الصحي (زيادة وزن).|高于健康范围（超重）。|Au-dessus de la zone saine (surpoids).|Por encima del rango saludable (sobrepeso).|Über dem gesunden Bereich (Übergewicht).|健康範囲を上回っています（過体重）。|건강 범위보다 높아요 (과체중).|Acima da faixa saudável (sobrepeso).|صحت مند حد سے زیادہ (زیادہ وزن)۔
Well above the healthy range (obesity).|أعلى بكثير من النطاق الصحي (سمنة).|远高于健康范围（肥胖）。|Bien au-dessus de la zone saine (obésité).|Muy por encima del rango saludable (obesidad).|Deutlich über dem gesunden Bereich (Adipositas).|健康範囲を大きく上回っています（肥満）。|건강 범위보다 훨씬 높아요 (비만).|Bem acima da faixa saudável (obesidade).|صحت مند حد سے بہت زیادہ (موٹاپا)۔
Market list|قائمة السوق|购物清单|Liste de courses|Lista de compras|Einkaufsliste|買い物リスト|장보기 목록|Lista de compras|بازار کی فہرست
Fresh produce|منتجات طازجة|新鲜农产品|Produits frais|Frutas y verduras|Frische Produkte|生鮮品|신선 식품|Hortifrúti|تازہ پھل و سبزی
Dry fruits & nuts|فواكه مجففة ومكسرات|干果和坚果|Fruits secs et noix|Frutos secos|Trockenobst & Nüsse|ドライフルーツ・ナッツ|말린 과일·견과류|Frutas secas e castanhas|خشک میوہ جات
Pantry & grains|المؤونة والحبوب|粮油干货|Épicerie et céréales|Despensa y cereales|Vorrat & Getreide|乾物・穀物|곡물·저장 식품|Despensa e grãos|راشن اور اناج
Oils & spices|زيوت وتوابل|油和香料|Huiles et épices|Aceites y especias|Öle & Gewürze|油・スパイス|기름·향신료|Óleos e temperos|تیل اور مصالحے
Dairy & protein|ألبان وبروتين|乳制品和蛋白质|Laitages et protéines|Lácteos y proteína|Milchprodukte & Eiweiß|乳製品・たんぱく質|유제품·단백질|Laticínios e proteína|ڈیری اور پروٹین
Share list|مشاركة القائمة|分享清单|Partager la liste|Compartir lista|Liste teilen|リストを共有|목록 공유|Compartilhar lista|فہرست شیئر کریں
Clear|مسح|清空|Effacer|Borrar|Leeren|クリア|지우기|Limpar|صاف کریں
Tap "+ List" on any food page. Items are grouped by market section.|اضغط "+ قائمة" في صفحة أي طعام. تُجمع العناصر حسب قسم السوق.|在任意食物页点击"+ 清单"。物品会按市场区域分组。|Touchez « + Liste » sur une fiche. Les articles sont groupés par rayon.|Toca «+ Lista» en cualquier alimento. Se agrupan por sección del mercado.|Tippe auf „+ Liste“ bei einem Lebensmittel. Sortiert nach Marktbereich.|食品ページで「+ リスト」をタップ。売り場ごとにまとめます。|식품 페이지에서 '+ 목록'을 누르세요. 시장 구역별로 정리돼요.|Toque em "+ Lista" em qualquer alimento. Itens agrupados por seção.|کسی بھی غذا کے صفحے پر "+ فہرست" دبائیں۔ اشیاء بازار کے حصوں میں ترتیب پاتی ہیں۔
Settings|الإعدادات|设置|Réglages|Ajustes|Einstellungen|設定|설정|Configurações|ترتیبات
Language|اللغة|语言|Langue|Idioma|Sprache|言語|언어|Idioma|زبان
Food names and menus|أسماء الأطعمة والقوائم|食物名称和菜单|Noms des aliments et menus|Nombres de alimentos y menús|Lebensmittelnamen und Menüs|食品名とメニュー|식품 이름과 메뉴|Nomes dos alimentos e menus|غذاؤں کے نام اور مینو
Larger text|نص أكبر|大字体|Texte plus grand|Texto más grande|Größere Schrift|大きな文字|큰 글씨|Texto maior|بڑا متن
Easier reading|قراءة أسهل|更易阅读|Lecture plus facile|Lectura más fácil|Leichter lesbar|読みやすく|읽기 쉽게|Leitura mais fácil|آسان پڑھائی
Region & month|المنطقة والشهر|地区和月份|Région et mois|Región y mes|Region & Monat|地域と月|지역 및 월|Região e mês|علاقہ اور مہینہ
Change|تغيير|更改|Modifier|Cambiar|Ändern|変更|변경|Alterar|تبدیل کریں
Photos for offline|صور للاستخدام دون إنترنت|离线照片|Photos hors ligne|Fotos sin conexión|Fotos offline|オフライン用写真|오프라인 사진|Fotos offline|آف لائن تصاویر
{n} photos built into the app|{n} صورة مدمجة في التطبيق|应用内置 {n} 张照片|{n} photos intégrées à l'app|{n} fotos incluidas en la app|{n} Fotos in der App|アプリ内蔵の写真{n}枚|앱에 내장된 사진 {n}장|{n} fotos incluídas no app|ایپ میں {n} تصاویر شامل
Download all food photos now (use Wi-Fi)|نزّل كل صور الأطعمة الآن (استخدم Wi-Fi)|立即下载所有食物照片（请用Wi-Fi）|Télécharger toutes les photos (Wi-Fi conseillé)|Descargar todas las fotos ahora (usa wifi)|Alle Fotos jetzt laden (WLAN nutzen)|すべての写真を今ダウンロード（Wi-Fi推奨）|모든 사진 지금 다운로드 (Wi-Fi 권장)|Baixar todas as fotos agora (use Wi-Fi)|ابھی تمام تصاویر ڈاؤن لوڈ کریں (وائی فائی استعمال کریں)
Save|حفظ|保存|Enregistrer|Guardar|Speichern|保存|저장|Salvar|محفوظ کریں
Clear my data|امسح بياناتي|清除我的数据|Effacer mes données|Borrar mis datos|Meine Daten löschen|データを消去|내 데이터 삭제|Apagar meus dados|میرا ڈیٹا مٹائیں
Delete profile, plate, list and progress from this phone|احذف الملف والطبق والقائمة والتقدم من هذا الهاتف|从此手机删除资料、餐盘、清单和进度|Supprimer profil, assiette, liste et progrès de ce téléphone|Eliminar perfil, plato, lista y progreso de este teléfono|Profil, Teller, Liste und Fortschritt von diesem Handy löschen|この端末からプロフィール・プレート・リスト・進捗を削除|이 휴대폰에서 프로필, 접시, 목록, 진행 상황 삭제|Excluir perfil, prato, lista e progresso deste celular|اس فون سے پروفائل، پلیٹ، فہرست اور پیش رفت حذف کریں
Not medical advice|ليست نصيحة طبية|非医疗建议|Pas un avis médical|No es consejo médico|Keine medizinische Beratung|医療アドバイスではありません|의학적 조언이 아닙니다|Não é conselho médico|طبی مشورہ نہیں
General food education only. If you are pregnant, have a health condition or take medicines, check big diet changes with your doctor or a dietitian.|تثقيف غذائي عام فقط. إذا كنتِ حاملًا أو لديك حالة صحية أو تتناول أدوية، استشر طبيبك أو أخصائي التغذية قبل تغييرات كبيرة.|仅为一般饮食教育。如怀孕、有健康问题或正在服药，重大饮食调整前请咨询医生或营养师。|Information alimentaire générale. En cas de grossesse, de maladie ou de traitement, parlez des grands changements à votre médecin ou diététicien.|Solo educación alimentaria general. Si estás embarazada, tienes una enfermedad o tomas medicamentos, consulta los cambios grandes con tu médico o dietista.|Nur allgemeine Ernährungsinfo. Bei Schwangerschaft, Erkrankungen oder Medikamenten große Umstellungen mit Arzt oder Ernährungsfachkraft besprechen.|一般的な食育情報です。妊娠中、持病がある、薬を服用中の方は、大きな食事の変更を医師や栄養士に相談してください。|일반적인 식품 교육용입니다. 임신 중이거나 질환이 있거나 약을 복용 중이면 큰 식단 변화는 의사나 영양사와 상의하세요.|Apenas educação alimentar geral. Se estiver grávida, tiver uma condição de saúde ou tomar remédios, consulte seu médico ou nutricionista antes de grandes mudanças.|صرف عمومی غذائی معلومات۔ حمل، کسی بیماری یا دوا کی صورت میں بڑی تبدیلی سے پہلے ڈاکٹر یا ماہرِ غذائیت سے مشورہ کریں۔
List copied|تم نسخ القائمة|清单已复制|Liste copiée|Lista copiada|Liste kopiert|リストをコピーしました|목록이 복사됐어요|Lista copiada|فہرست کاپی ہو گئی
Sharing not allowed here|المشاركة غير مسموحة هنا|此处不允许分享|Partage impossible ici|No se permite compartir aquí|Teilen hier nicht möglich|ここでは共有できません|여기서는 공유할 수 없어요|Compartilhamento não permitido aqui|یہاں شیئر کی اجازت نہیں
Cancel|إلغاء|取消|Annuler|Cancelar|Abbrechen|キャンセル|취소|Cancelar|منسوخ
Delete my data|احذف بياناتي|删除我的数据|Supprimer mes données|Eliminar mis datos|Daten löschen|データを削除|데이터 삭제|Excluir meus dados|میرا ڈیٹا حذف کریں
Delete your profile, plate log, list, quiz progress and settings from this phone? This cannot be undone.|حذف ملفك وسجل الطبق والقائمة وتقدم الاختبارات والإعدادات من هذا الهاتف؟ لا يمكن التراجع.|要从此手机删除你的资料、餐盘记录、清单、测验进度和设置吗？此操作无法撤销。|Supprimer profil, journal, liste, progrès des quiz et réglages de ce téléphone ? Action irréversible.|¿Eliminar tu perfil, registro, lista, progreso y ajustes de este teléfono? No se puede deshacer.|Profil, Tellerprotokoll, Liste, Quiz-Fortschritt und Einstellungen löschen? Das ist endgültig.|この端末からプロフィール、記録、リスト、クイズの進捗、設定を削除しますか？元に戻せません。|이 휴대폰에서 프로필, 접시 기록, 목록, 퀴즈 진행, 설정을 삭제할까요? 되돌릴 수 없어요.|Excluir perfil, registro, lista, progresso e configurações deste celular? Não dá para desfazer.|اس فون سے پروفائل، پلیٹ ریکارڈ، فہرست، کوئز کی پیش رفت اور ترتیبات حذف کریں؟ یہ واپس نہیں ہو سکے گا۔
Welcome to Harvest Plate|مرحبًا بك في Harvest Plate|欢迎使用 Harvest Plate|Bienvenue sur Harvest Plate|Bienvenido a Harvest Plate|Willkommen bei Harvest Plate|Harvest Plateへようこそ|Harvest Plate에 오신 것을 환영합니다|Bem-vindo ao Harvest Plate|Harvest Plate میں خوش آمدید
Discover natural foods near you: what is in season, what it costs, and what it does for your body.|اكتشف الأطعمة الطبيعية قربك: ما في موسمه، وكم يكلف، وماذا يفعل لجسمك.|发现你身边的天然食物：什么当季、价格如何、对身体有何益处。|Découvrez les aliments naturels près de chez vous : de saison, leur prix et leurs bienfaits.|Descubre alimentos naturales cerca de ti: qué está de temporada, cuánto cuesta y qué hace por tu cuerpo.|Entdecke natürliche Lebensmittel in deiner Nähe: was Saison hat, was es kostet und was es dir bringt.|身近な自然の食べ物を発見：旬、価格、体への効果。|내 주변의 자연 식품을 알아보세요: 제철, 가격, 몸에 주는 효과.|Descubra alimentos naturais perto de você: o que é da estação, quanto custa e o que faz pelo seu corpo.|اپنے قریب قدرتی غذائیں دریافت کریں: کیا موسم میں ہے، کتنے کی ہے اور جسم کے لیے کیا کرتی ہے۔
Seasonal and local|موسمي ومحلي|时令与本地|De saison et local|De temporada y local|Saisonal und regional|旬と地元|제철과 현지|Da estação e local|موسمی اور مقامی
We pick foods that are in season and usually cheap in your region. Choose your region:|نختار الأطعمة التي في موسمها وعادة رخيصة في منطقتك. اختر منطقتك:|我们会挑选你所在地区当季且通常便宜的食物。选择你的地区：|Nous choisissons les aliments de saison et souvent bon marché chez vous. Votre région :|Elegimos alimentos de temporada y normalmente baratos en tu zona. Elige tu región:|Wir zeigen Lebensmittel, die bei dir Saison haben und günstig sind. Wähle deine Region:|地域で旬かつ手頃な食品を選びます。地域を選択：|지역에서 제철이고 저렴한 식품을 골라드려요. 지역을 선택하세요:|Escolhemos alimentos da estação e geralmente baratos na sua região. Escolha sua região:|ہم آپ کے علاقے میں موسمی اور عموماً سستی غذائیں چنتے ہیں۔ اپنا علاقہ منتخب کریں:
Made for you|مصمم لك|为你定制|Fait pour vous|Hecho para ti|Für dich gemacht|あなた専用|나를 위한 맞춤|Feito para você|آپ کے لیے
Add your age, weight and health needs in "Me" for personal targets and safety notes. Everything stays on your phone.|أضف عمرك ووزنك واحتياجاتك الصحية في "حسابي" لأهداف شخصية وملاحظات أمان. كل شيء يبقى على هاتفك.|在"我的"中添加年龄、体重和健康需求，获取个人目标和安全提示。所有数据都保存在你的手机上。|Ajoutez âge, poids et santé dans « Moi » pour des objectifs et conseils personnalisés. Tout reste sur votre téléphone.|Añade edad, peso y salud en «Yo» para objetivos y avisos personales. Todo se queda en tu teléfono.|Gib Alter, Gewicht und Gesundheit unter „Ich“ ein. Alles bleibt auf deinem Handy.|「マイページ」で年齢・体重・健康状態を入力すると個人の目標と注意点が表示されます。データは端末内だけに保存。|'나'에서 나이, 체중, 건강 상태를 입력하면 맞춤 목표와 안내를 볼 수 있어요. 모든 데이터는 휴대폰에만 저장돼요.|Adicione idade, peso e saúde em "Eu" para metas e alertas pessoais. Tudo fica no seu celular.|"میں" میں اپنی عمر، وزن اور صحت کی ضروریات درج کریں۔ سب کچھ آپ کے فون پر رہتا ہے۔
Skip|تخطٍّ|跳过|Passer|Omitir|Überspringen|スキップ|건너뛰기|Pular|چھوڑیں
Next|التالي|下一步|Suivant|Siguiente|Weiter|次へ|다음|Próximo|اگلا
Get started|ابدأ|开始使用|Commencer|Empezar|Los geht's|はじめる|시작하기|Começar|شروع کریں
You chose this region.|اخترت هذه المنطقة.|你选择了此地区。|Vous avez choisi cette région.|Elegiste esta región.|Du hast diese Region gewählt.|この地域を選択しました。|이 지역을 선택했어요.|Você escolheu esta região.|آپ نے یہ علاقہ منتخب کیا۔
Guessed from your phone's time zone. Allow location for a better match.|مُخمّنة من المنطقة الزمنية لهاتفك. اسمح بالموقع لنتيجة أدق.|根据手机时区推测。允许定位可更准确。|Déduite du fuseau horaire. Autorisez la localisation pour plus de précision.|Deducido de la zona horaria. Permite la ubicación para mayor precisión.|Aus der Zeitzone geschätzt. Standort erlauben für mehr Genauigkeit.|端末のタイムゾーンから推定。位置情報を許可すると精度が上がります。|휴대폰 시간대로 추정했어요. 위치를 허용하면 더 정확해요.|Estimado pelo fuso horário. Permita a localização para mais precisão.|فون کے ٹائم زون سے اندازہ۔ بہتر نتیجے کے لیے لوکیشن کی اجازت دیں۔
Detected from your location.|تم التحديد من موقعك.|已根据你的位置确定。|Détectée depuis votre position.|Detectado por tu ubicación.|Anhand deines Standorts erkannt.|位置情報から判定しました。|위치로 확인했어요.|Detectado pela sua localização.|آپ کی لوکیشن سے معلوم کیا گیا۔
Photo of {x}|صورة {x}|{x}的照片|Photo : {x}|Foto de {x}|Foto: {x}|{x}の写真|{x} 사진|Foto de {x}|{x} کی تصویر
Photo: Wikimedia Commons|الصورة: ويكيميديا كومنز|照片：维基共享资源|Photo : Wikimedia Commons|Foto: Wikimedia Commons|Foto: Wikimedia Commons|写真：ウィキメディア・コモンズ|사진: 위키미디어 공용|Foto: Wikimedia Commons|تصویر: ویکی میڈیا کامنز
license & author|الترخيص والمؤلف|许可与作者|licence et auteur|licencia y autor|Lizenz & Urheber|ライセンスと作者|라이선스·작가|licença e autor|لائسنس اور مصنف
Needs internet to find another photo|يحتاج إلى إنترنت للعثور على صورة أخرى|需要联网才能换照片|Connexion nécessaire pour une autre photo|Necesita internet para otra foto|Für ein anderes Foto wird Internet benötigt|別の写真を探すにはインターネットが必要です|다른 사진을 찾으려면 인터넷이 필요해요|Precisa de internet para outra foto|دوسری تصویر کے لیے انٹرنیٹ چاہیے
No other photos found|لم يُعثر على صور أخرى|没有找到其他照片|Aucune autre photo|No hay otras fotos|Keine anderen Fotos gefunden|他の写真は見つかりません|다른 사진이 없어요|Nenhuma outra foto|کوئی اور تصویر نہیں ملی
All photos are already built into the app|كل الصور مدمجة بالفعل في التطبيق|所有照片已内置于应用|Toutes les photos sont déjà intégrées|Todas las fotos ya están en la app|Alle Fotos sind schon in der App|すべての写真はアプリに内蔵済みです|모든 사진이 이미 앱에 들어 있어요|Todas as fotos já estão no app|تمام تصاویر پہلے ہی ایپ میں شامل ہیں
Photos need internet (and the Android app)|تحتاج الصور إلى إنترنت (وتطبيق أندرويد)|照片需要联网（及安卓应用）|Les photos nécessitent Internet (et l'app Android)|Las fotos necesitan internet (y la app de Android)|Fotos brauchen Internet (und die Android-App)|写真にはインターネット（とAndroidアプリ）が必要です|사진에는 인터넷(과 Android 앱)이 필요해요|As fotos precisam de internet (e do app Android)|تصاویر کے لیے انٹرنیٹ (اور اینڈرائیڈ ایپ) چاہیے
{n} photos saved|تم حفظ {n} صورة|已保存 {n} 张照片|{n} photos enregistrées|{n} fotos guardadas|{n} Fotos gespeichert|{n}枚の写真を保存|사진 {n}장 저장됨|{n} fotos salvas|{n} تصاویر محفوظ
Added {x} to today's plate|أُضيف {x} إلى طبق اليوم|已将{x}加入今日餐盘|{x} ajouté à l'assiette|{x} añadido al plato de hoy|{x} zum Teller hinzugefügt|{x}を今日のプレートに追加|{x}을(를) 오늘 접시에 추가했어요|{x} adicionado ao prato de hoje|{x} آج کی پلیٹ میں شامل
Open Explore → Compare to see them side by side|افتح استكشاف ← قارن لرؤيتها جنبًا إلى جنب|打开 探索 → 比较 并排查看|Ouvrez Explorer → Comparer pour les voir côte à côte|Abre Explorar → Comparar para verlos juntos|Öffne Entdecken → Vergleichen für den Vergleich|「探す」→「比較」で並べて表示|탐색 → 비교에서 나란히 보세요|Abra Explorar → Comparar para ver lado a lado|ساتھ ساتھ دیکھنے کے لیے دریافت ← موازنہ کھولیں
Profile saved. Targets and tips updated.|تم حفظ الملف. تم تحديث الأهداف والنصائح.|资料已保存，目标和提示已更新。|Profil enregistré. Objectifs et conseils mis à jour.|Perfil guardado. Objetivos y consejos actualizados.|Profil gespeichert. Ziele und Tipps aktualisiert.|プロフィールを保存しました。目標とヒントを更新しました。|프로필이 저장됐어요. 목표와 팁이 업데이트됐어요.|Perfil salvo. Metas e dicas atualizadas.|پروفائل محفوظ۔ اہداف اور مشورے اپ ڈیٹ ہو گئے۔
My profile|ملفي|我的资料|Mon profil|Mi perfil|Mein Profil|マイプロフィール|내 프로필|Meu perfil|میری پروفائل
Used to work out your daily needs. Stays on this phone.|يُستخدم لحساب احتياجاتك اليومية. يبقى على هذا الهاتف.|用于计算你的每日需求，仅保存在此手机上。|Sert à calculer vos besoins quotidiens. Reste sur ce téléphone.|Sirve para calcular tus necesidades diarias. Se queda en este teléfono.|Damit berechnen wir deinen Tagesbedarf. Bleibt auf diesem Handy.|1日の必要量の計算に使います。この端末内に保存されます。|하루 필요량 계산에 사용돼요. 이 휴대폰에만 저장돼요.|Usado para calcular suas necessidades diárias. Fica neste celular.|روزانہ ضروریات کے حساب کے لیے۔ اسی فون پر رہتا ہے۔
Name (optional)|الاسم (اختياري)|名字（可选）|Prénom (facultatif)|Nombre (opcional)|Name (optional)|名前（任意）|이름 (선택)|Nome (opcional)|نام (اختیاری)
Age|العمر|年龄|Âge|Edad|Alter|年齢|나이|Idade|عمر
Sex|الجنس|性别|Sexe|Sexo|Geschlecht|性別|성별|Sexo|جنس
Female|أنثى|女|Femme|Mujer|Weiblich|女性|여성|Feminino|خاتون
Male|ذكر|男|Homme|Hombre|Männlich|男性|남성|Masculino|مرد
Weight (kg)|الوزن (كغ)|体重（千克）|Poids (kg)|Peso (kg)|Gewicht (kg)|体重（kg）|체중 (kg)|Peso (kg)|وزن (کلوگرام)
Height (cm)|الطول (سم)|身高（厘米）|Taille (cm)|Altura (cm)|Größe (cm)|身長（cm）|키 (cm)|Altura (cm)|قد (سینٹی میٹر)
Daily activity|النشاط اليومي|日常活动量|Activité quotidienne|Actividad diaria|Tägliche Aktivität|日常の活動量|일상 활동량|Atividade diária|روزانہ سرگرمی
Mostly sitting|جلوس معظم الوقت|多数时间坐着|Surtout assis|Sobre todo sentado|Meist sitzend|ほぼ座っている|주로 앉아 있음|Maior parte sentado|زیادہ تر بیٹھے رہنا
Light (walks, housework)|خفيف (مشي، أعمال منزلية)|轻度（散步、家务）|Léger (marche, ménage)|Ligera (caminar, tareas)|Leicht (Spaziergänge, Hausarbeit)|軽い（散歩・家事）|가벼움 (산책, 집안일)|Leve (caminhadas, tarefas)|ہلکی (چہل قدمی، گھر کا کام)
Moderate (exercise 3–5 days)|متوسط (رياضة 3–5 أيام)|中度（每周运动3–5天）|Modéré (sport 3–5 jours)|Moderada (ejercicio 3–5 días)|Mäßig (Sport an 3–5 Tagen)|中程度（週3〜5日運動）|보통 (주 3–5일 운동)|Moderada (exercício 3–5 dias)|درمیانی (ہفتے میں 3–5 دن ورزش)
Very active (hard work or daily sport)|نشيط جدًا (عمل شاق أو رياضة يومية)|非常活跃（重体力劳动或每天运动）|Très actif (travail physique ou sport quotidien)|Muy activa (trabajo duro o deporte diario)|Sehr aktiv (harte Arbeit oder täglich Sport)|とても活発（重労働・毎日運動）|매우 활동적 (육체노동, 매일 운동)|Muito ativo (trabalho pesado ou esporte diário)|بہت سرگرم (سخت کام یا روزانہ کھیل)
Special stage (women)|مرحلة خاصة (للنساء)|特殊阶段（女性）|Période particulière (femmes)|Etapa especial (mujeres)|Besondere Phase (Frauen)|特別な時期（女性）|특별한 시기 (여성)|Fase especial (mulheres)|خاص مرحلہ (خواتین)
None|لا شيء|无|Aucune|Ninguna|Keine|なし|없음|Nenhuma|کوئی نہیں
Pregnant|حامل|怀孕|Enceinte|Embarazada|Schwanger|妊娠中|임신 중|Grávida|حاملہ
Breastfeeding|مرضعة|哺乳期|Allaitement|Lactancia|Stillend|授乳中|수유 중|Amamentando|دودھ پلانے والی
Health conditions & medicines|الحالات الصحية والأدوية|健康状况与药物|Santé et médicaments|Salud y medicamentos|Gesundheit & Medikamente|持病と服薬|건강 상태 및 약|Saúde e remédios|صحت کے مسائل اور ادویات
Diet|النظام الغذائي|饮食|Régime|Dieta|Ernährung|食事|식단|Dieta|غذا
I eat everything|آكل كل شيء|什么都吃|Je mange de tout|Como de todo|Ich esse alles|何でも食べる|모두 먹음|Como de tudo|میں سب کھاتا/کھاتی ہوں
Vegetarian (no fish or meat)|نباتي (بلا سمك أو لحم)|素食（不吃鱼和肉）|Végétarien (ni poisson ni viande)|Vegetariano (sin pescado ni carne)|Vegetarisch (kein Fisch, kein Fleisch)|ベジタリアン（魚・肉なし）|채식 (생선·고기 제외)|Vegetariano (sem peixe e carne)|سبزی خور (مچھلی یا گوشت نہیں)
Vegan (no animal foods)|نباتي صرف (بلا منتجات حيوانية)|纯素（不吃动物性食物）|Végane (aucun produit animal)|Vegano (sin alimentos animales)|Vegan (keine tierischen Produkte)|ヴィーガン（動物性食品なし）|비건 (동물성 식품 제외)|Vegano (sem alimentos animais)|ویگن (کوئی حیوانی غذا نہیں)
Allergies or avoid|حساسية أو تجنب|过敏或忌口|Allergies ou à éviter|Alergias o evitar|Allergien / meiden|アレルギー・避けたいもの|알레르기·피하는 식품|Alergias ou evitar|الرجی یا پرہیز
Save profile|احفظ الملف|保存资料|Enregistrer le profil|Guardar perfil|Profil speichern|プロフィールを保存|프로필 저장|Salvar perfil|پروفائل محفوظ کریں
Search: dates, khajoor, palak, iron…|ابحث: تمر، سبانخ، حديد…|搜索：椰枣、菠菜、铁…|Rechercher : dattes, épinards, fer…|Buscar: dátiles, espinacas, hierro…|Suchen: Datteln, Spinat, Eisen…|検索：デーツ、ほうれん草、鉄…|검색: 대추야자, 시금치, 철분…|Buscar: tâmaras, espinafre, ferro…|تلاش: کھجور، پالک، آئرن…
Best for my area|الأفضل لمنطقتي|最适合我所在地区|Le meilleur près de chez moi|Lo mejor para mi zona|Am besten für meine Region|私の地域におすすめ|내 지역 추천순|Melhor para minha região|میرے علاقے کے لیے بہترین
A to Z|أ إلى ي|按名称排序|De A à Z|De la A a la Z|A bis Z|名前順|이름순|De A a Z|حروفِ تہجی
Lowest calories|الأقل سعرات|热量最低|Moins caloriques|Menos calorías|Wenigste Kalorien|低カロリー順|칼로리 낮은 순|Menos calorias|کم ترین کیلوریز
Most protein|الأكثر بروتينًا|蛋白质最多|Plus de protéines|Más proteína|Meiste Eiweiß|たんぱく質が多い順|단백질 많은 순|Mais proteína|زیادہ پروٹین
Most fibre|الأكثر أليافًا|纤维最多|Plus de fibres|Más fibra|Meiste Ballaststoffe|食物繊維が多い順|식이섬유 많은 순|Mais fibras|زیادہ فائبر
All foods|كل الأطعمة|全部食物|Tous les aliments|Todos los alimentos|Alle Lebensmittel|すべての食品|모든 식품|Todos os alimentos|تمام غذائیں
Cheap near me|رخيص قربي|附近便宜的|Bon marché près de moi|Barato cerca de mí|Günstig bei mir|近くで安い|내 근처 저렴|Barato perto de mim|میرے قریب سستا
Safe for me|آمن لي|适合我|Adapté pour moi|Apto para mí|Passend für mich|自分に安全|나에게 안전|Seguro para mim|میرے لیے محفوظ
Where and when?|أين ومتى؟|地点和时间？|Où et quand ?|¿Dónde y cuándo?|Wo und wann?|場所と時期は？|어디서, 언제?|Onde e quando?|کہاں اور کب؟
My region|منطقتي|我的地区|Ma région|Mi región|Meine Region|私の地域|내 지역|Minha região|میرا علاقہ
Month|الشهر|月份|Mois|Mes|Monat|月|월|Mês|مہینہ
Use automatic|استخدم التلقائي|自动识别|Automatique|Usar automático|Automatisch|自動で設定|자동 설정|Usar automático|خودکار استعمال کریں
Change region and month|غيّر المنطقة والشهر|更改地区和月份|Changer de région et de mois|Cambiar región y mes|Region und Monat ändern|地域と月を変更|지역 및 월 변경|Alterar região e mês|علاقہ اور مہینہ تبدیل کریں
`);
