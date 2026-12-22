/* Lovec pokladu – katalog skutecnych sberatelskych predmetu */
window.LOVEC_CATALOG = {
  rarity: {
    common: { label: "Common", xp: 10 },
    rare: { label: "Rare", xp: 40 },
    epic: { label: "Epic", xp: 120 },
    legendary: { label: "Legendary", xp: 500 }
  },
  rarityWeights: { common: 65, rare: 25, epic: 9, legendary: 1 },
  hexTreasureWeights: [60, 30, 10],
  collections: [
    { id:"ferrari", name:"Ferrari", items:[
      ["250 GTO","legendary",900],["F40","legendary",850],["F50","legendary",800],["Enzo Ferrari","legendary",950],["LaFerrari","legendary",1000]
    ]},
    { id:"lamborghini", name:"Lamborghini", items:[
      ["Miura","legendary",900],["Countach","legendary",850],["Diablo","legendary",800],["Murciélago","legendary",850],["Aventador","legendary",900]
    ]},
    { id:"porsche", name:"Porsche", items:[
      ["356","epic",180],["911 Carrera RS 2.7","legendary",650],["959","epic",200],["911 GT3 RS","epic",190],["918 Spyder","legendary",700],["Taycan Turbo S","rare",65]
    ]},
    { id:"supercars", name:"Supersportovní auta", items:[
      ["McLaren F1","legendary",700],["Bugatti Veyron","epic",200],["Bugatti Chiron","legendary",750],["Pagani Zonda","epic",190],["Koenigsegg Agera","epic",200],["Ford GT","rare",65],["Aston Martin Valkyrie","epic",190]
    ]},
    { id:"classic-cars", name:"Klasická auta", items:[
      ["Volkswagen Beetle","common",15],["Citroën 2CV","common",15],["Mini Cooper 1960s","common",15],["Škoda 1000 MB","common",20],["Tatra 603","rare",50],["Jaguar E-Type","rare",55],["Mercedes-Benz 300 SL","epic",140],["Ford Mustang 1967","rare",50],["Chevrolet Corvette C2","rare",55],["BMW 2002 Turbo","epic",130]
    ]},
    { id:"motorcycles", name:"Motocykly", items:[
      ["Jawa 250 Pérák","rare",50],["ČZ 175","common",20],["Honda CB750 Four","rare",55],["Ducati 916","epic",140],["Ducati Panigale V4","rare",65],["BMW R 80 GS","rare",50],["Harley-Davidson Knucklehead","epic",150],["Kawasaki Ninja H2R","epic",160]
    ]},
    { id:"hockey", name:"Hokejové kartičky", items:[
      ["Jaromír Jágr","common",20],["Dominik Hašek","rare",50],["Wayne Gretzky","epic",140],["Mario Lemieux","rare",55],["Sidney Crosby","common",20],["Alex Ovečkin","common",20],["Connor McDavid","rare",60],["David Pastrňák","common",20],["Nathan MacKinnon","common",20],["Bobby Orr","epic",150],["Patrik Eliáš","common",20],["Martin Nečas","common",20]
    ]},
    { id:"football", name:"Fotbalové kartičky", items:[
      ["Lionel Messi","epic",150],["Cristiano Ronaldo","epic",150],["Kylian Mbappé","rare",60],["Erling Haaland","rare",60],["Jude Bellingham","common",20],["Lamine Yamal","rare",55],["Pavel Nedvěd","rare",55],["Petr Čech","common",20],["Tomáš Rosický","common",20],["Pelé","legendary",600],["Diego Maradona","legendary",600],["Zinedine Zidane","epic",150]
    ]},
    { id:"watches", name:"Luxusní hodinky", items:[
      ["Rolex Submariner","rare",65],["Omega Speedmaster","rare",60],["TAG Heuer Monaco","rare",60],["Cartier Tank","epic",140],["Patek Philippe Nautilus","legendary",750],["Audemars Piguet Royal Oak","epic",190],["Rolex Daytona","epic",180],["Richard Mille RM 11-03","legendary",800]
    ]},
    { id:"stamps", name:"Poštovní známky", items:[
      ["Československo – Hradčany 1918","rare",50],["Britská Penny Black","epic",150],["Modrý Mauritius","legendary",900],["Českáznámka s prezidentem","common",10],["Rakousko-Uhersko – císařskáznámka","common",15],["známka OSN","common",10],["známka s lokomotivou","common",10],["známka s olympijským motivem","common",10],["známka s motýlem","common",10],["známka s českou památkou","common",10]
    ]},
    { id:"coins", name:"Mince", items:[
      ["Česká 1 Kč","common",10],["Česká 2 Kč","common",10],["Česká 5 Kč","common",10],["Československá 1 Kčs","common",15],["Rakousko-uherská koruna","rare",45],["Americký Morgan Dollar","rare",55],["Britský zlatý sovereign","epic",150],["Římský denár","epic",170],["Maria Terezie – tolar","epic",160],["Krugerrand","rare",65]
    ]},
    { id:"mammals", name:"Volně žijící savci", items:[
      ["Ježek západní","common",10],["Liška obecná","common",10],["Vydra říční","rare",45],["Rys ostrovid","rare",50],["Vlk obecný","rare",50],["Medvěd hnědý","rare",55],["Tygr ussurijský","epic",130],["Lev africký","epic",130],["Slon africký","epic",140],["Nosorožec tuponosý","epic",150]
    ]},
    { id:"birds", name:"Ptáci", items:[
      ["Sýkora koňadra","common",10],["Kos černý","common",10],["Čáp bílý","common",15],["Ledňáček říční","rare",45],["Sokol stěhovavý","rare",50],["Orel mořský","rare",55],["Výr velký","rare",45],["Plameňák růžový","epic",120],["Kondor andský","epic",140],["Albatros stěhovavý","epic",130]
    ]},
    { id:"dogs", name:"Psí plemena", items:[
      ["Český fousek","common",15],["Český teriér","rare",45],["Německý ovčák","common",10],["Labrador retrívr","common",10],["Border kolie","common",15],["Jezevčík","common",10],["Shiba inu","rare",45],["Sibiřský husky","rare",45],["Leonberger","rare",50],["Irský vlkodav","epic",120]
    ]},
    { id:"cats", name:"Kočičí plemena", items:[
      ["Britská krátkosrstá","common",10],["Mainská mývalí","rare",45],["Ragdoll","rare",45],["Siamská kočka","common",15],["Bengálská kočka","rare",50],["Perská kočka","common",15],["Sphynx","rare",50],["Norská lesní kočka","rare",45]
    ]},
    { id:"minerals", name:"Minerály a drahokamy", items:[
      ["Křemen","common",10],["Ametyst","common",15],["Achát","common",15],["Citrín","rare",45],["Granát","rare",45],["Akvamarín","rare",50],["Safír","epic",130],["Rubín","epic",140],["Smaragd","epic",150],["Diamant","legendary",600]
    ]},
    { id:"trains", name:"Lokomotivy a vlaky", items:[
      ["Parní lokomotiva 434.2","rare",50],["Lokomotiva 475.1 Šlechtična","rare",55],["Lokomotiva 498.0 Albatros","epic",130],["TGV Duplex","rare",50],["Shinkansen řady 0","rare",55],["ČD řada 680 Pendolino","common",20],["Elektrická lokomotiva 363","common",20],["Mallard A4","epic",140]
    ]},
    { id:"aircraft", name:"Letadla", items:[
      ["Supermarine Spitfire","epic",140],["North American P-51 Mustang","rare",60],["Douglas DC-3","rare",55],["Concorde","legendary",550],["Boeing 747","epic",130],["Airbus A380","epic",140],["Lockheed SR-71 Blackbird","legendary",600],["Aero L-39 Albatros","rare",50]
    ]},
    { id:"ships", name:"Lodě", items:[
      ["Titanic","epic",150],["Cutty Sark","rare",55],["USS Constitution","rare",50],["Queen Mary 2","rare",50],["Bismarck","epic",140],["Vasa","epic",150],["Mayflower","rare",55],["Česká plachetnice La Grace","common",20]
    ]},
    { id:"sneakers", name:"Tenisky", items:[
      ["Nike Air Jordan 1","rare",60],["Adidas Superstar","common",20],["Nike Air Max 1","common",20],["Nike Dunk Low","common",20],["Nike MAG","legendary",700],["Adidas Yeezy 350","rare",55],["Converse Chuck Taylor","common",15],["New Balance 990","rare",45]
    ]},
    { id:"cameras", name:"Fotoaparáty", items:[
      ["Leica M3","epic",150],["Nikon F","rare",55],["Canon AE-1","common",20],["Hasselblad 500C/M","epic",160],["Polaroid SX-70","rare",50],["Kodak Brownie","common",15],["Leica M6","epic",150],["Sony Mavica","rare",45]
    ]},
    { id:"instruments", name:"Hudební nástroje", items:[
      ["Stradivariho housle","legendary",900],["Fender Stratocaster","epic",150],["Gibson Les Paul","epic",160],["Steinway koncertní klavír","epic",150],["České housle","common",20],["Yamaha saxofon","common",20],["Harfa","rare",45],["Akordeon","common",15]
    ]},
    { id:"vinyl", name:"Vinylové desky", items:[
      ["The Beatles – Abbey Road","rare",55],["Pink Floyd – The Dark Side of the Moon","rare",60],["Queen – A Night at the Opera","common",20],["David Bowie – The Rise and Fall of Ziggy Stardust","rare",50],["Michael Jackson – Thriller","common",20],["Karel Gott – Lady Carneval","common",15],["Nirvana – Nevermind","rare",50],["The Rolling Stones – Sticky Fingers","epic",130]
    ]},
    { id:"spacecraft", name:"Kosmické sondy a lodě", items:[
      ["Sputnik 1","rare",60],["Apollo 11 – lunární modul Eagle","legendary",650],["Voyager 1","epic",160],["Voyager 2","epic",150],["Hubbleův teleskop","epic",140],["Mezinárodní vesmírná stanice","rare",60],["Space Shuttle Discovery","epic",150],["Mars rover Perseverance","rare",55]
    ]},
    { id:"technology", name:"Technologické legendy", items:[
      ["Nintendo Game Boy","rare",55],["PlayStation 2","rare",50],["Commodore 64","epic",130],["Apple Macintosh 128K","epic",140],["Nokia 3310","common",20],["Tamagotchi","common",15],["Atari 2600","rare",55],["Rubikova kostka","common",15],["Nintendo Game Boy Advance","rare",50],["První iPhone","epic",150],["IBM PC 5150","epic",130],["LEGO minifigurka – astronaut","rare",60]
    ]},
    { id:"presidents", name:"Prezidenti", items:[
      ["Tomáš Garrigue Masaryk","epic",150],["Václav Havel","rare",60],["Edvard Beneš","rare",50],["Ronald Reagan","rare",55],["John F. Kennedy","epic",150],["Nelson Mandela","legendary",550],["Winston Churchill","epic",140],["Abraham Lincoln","epic",150],["Charles de Gaulle","rare",55],["Barack Obama","rare",60],["Franklin D. Roosevelt","epic",140],["Mahatma Gandhi","legendary",500]
    ]},
    { id:"singers", name:"Zpěváci a zpěvačky", items:[
      ["Karel Gott","epic",150],["Freddie Mercury","legendary",550],["Elvis Presley","legendary",550],["Michael Jackson","legendary",600],["Madonna","epic",150],["David Bowie","epic",140],["Adele","rare",60],["Beyoncé","epic",150],["Taylor Swift","rare",60],["Lucie Bílá","rare",55],["Václav Neckář","common",20],["Aretha Franklin","epic",150],["Whitney Houston","epic",150],["Kurt Cobain","epic",140]
    ]},
    { id:"actors", name:"Herci a herečky", items:[
      ["Charlie Chaplin","legendary",500],["Marilyn Monroe","legendary",500],["Audrey Hepburn","epic",150],["Marlon Brando","epic",150],["Robert De Niro","epic",140],["Meryl Streep","epic",150],["Leonardo DiCaprio","rare",60],["Tom Hanks","rare",55],["Jackie Chan","epic",140],["Arnold Schwarzenegger","epic",150],["Jiří Menzel","rare",55],["Ivan Trojan","common",20],["Anthony Hopkins","epic",140],["Keanu Reeves","rare",60]
    ]}
  ]
};
let catalogNumber=1;

const usdPriceOverrides={"250 GTO":52000000,"F40":3200000,"F50":6500000,"Enzo Ferrari":4500000,"LaFerrari":4200000,"Miura":1800000,"Countach":650000,"Diablo":250000,"Murciélago":180000,"Aventador":250000,"356":85000,"911 Carrera RS 2.7":1200000,"959":1200000,"911 GT3 RS":250000,"918 Spyder":1400000,"McLaren F1":20000000,"Bugatti Veyron":1800000,"Bugatti Chiron":3500000,"Pagani Zonda":2500000,"Koenigsegg Agera":1800000,"Ford GT":650000,"Aston Martin Valkyrie":3500000,"Volkswagen Beetle":12000,"Citroën 2CV":9000,"Mini Cooper 1960s":18000,"Škoda 1000 MB":9000,"Tatra 603":65000,"Jaguar E-Type":110000,"Mercedes-Benz 300 SL":1400000,"Ford Mustang 1967":35000,"Chevrolet Corvette C2":85000,"BMW 2002 Turbo":90000,"Jawa 250 Pérák":4500,"ČZ 175":1800,"Honda CB750 Four":14000,"Ducati 916":18000,"Ducati Panigale V4":30000,"BMW R 80 GS":10000,"Harley-Davidson Knucklehead":45000,"Kawasaki Ninja H2R":56000,"Wayne Gretzky":100,"Mario Lemieux":35,"Bobby Orr":75,"Dominik Hašek":30,"Jaromír Jágr":15,"Sidney Crosby":8,"Connor McDavid":15,"David Pastrňák":5,"Lionel Messi":25,"Cristiano Ronaldo":25,"Pelé":250,"Diego Maradona":250,"Rolex Submariner":10000,"Omega Speedmaster":6500,"TAG Heuer Monaco":6500,"Cartier Tank":5000,"Patek Philippe Nautilus":120000,"Audemars Piguet Royal Oak":45000,"Rolex Daytona":30000,"Richard Mille RM 11-03":250000,"Britská Penny Black":3000,"Modrý Mauritius":1000000,"Československo – Hradčany 1918":50,"Americký Morgan Dollar":45,"Britský zlatý sovereign":700,"Římský denár":150,"Maria Terezie – tolar":90,"Krugerrand":2500,"Diamant":12000,"Stradivariho housle":15000000,"Fender Stratocaster":2500,"Gibson Les Paul":3500,"Steinway koncertní klavír":150000,"Concorde":100000000,"Lockheed SR-71 Blackbird":250000000,"Titanic":100000000};
const usdCategoryBase={ferrari:[5000,25000,150000,500000],lamborghini:[5000,25000,150000,500000],porsche:[5000,20000,80000,250000],supercars:[5000,25000,150000,500000],"classic-cars":[5000,15000,50000,150000],motorcycles:[1000,4000,12000,30000],hockey:[1,10,40,100],football:[1,8,30,100],watches:[500,5000,20000,80000],stamps:[1,10,50,200],coins:[1,10,50,250],mammals:[1,5,20,75],birds:[1,5,20,75],dogs:[1,5,20,75],cats:[1,5,20,75],minerals:[2,10,50,250],trains:[1000,5000,25000,100000],aircraft:[10000,50000,250000,1000000],ships:[10000,50000,250000,1000000],sneakers:[30,100,500,3000],cameras:[20,100,500,2500],instruments:[100,500,2500,15000],vinyl:[5,20,100,500],spacecraft:[100000,500000,5000000,25000000],technology:[5,25,150,1000],presidents:[1,5,25,100],singers:[1,5,25,100],actors:[1,5,25,100]};
function estimatedUsdPrice(collectionId,name,rarity){if(Object.prototype.hasOwnProperty.call(usdPriceOverrides,name))return usdPriceOverrides[name];const tier={common:0,rare:1,epic:2,legendary:3}[rarity]??0;return (usdCategoryBase[collectionId]||[1,5,25,100])[tier];}


// Kratke vzdelavaci popisy a presnejsi fotograficke dotazy ke kazdemu pokladu.
const treasureFacts = {
 "250 GTO":"Závodní legenda z 60. let. Ferrari vyrobilo jen 36 kusů; dnes patří k nejcennějším automobilům světa.",
 "F40":"Poslední model Ferrari schválený Enzem Ferrari. Lehká konstrukce a dvojitě přeplňovaný osmiválec z něj udělaly ikonu.",
 "F50":"Silniční supersport s atmosférickým motorem V12 odvozeným od závodní techniky Formule 1.",
 "Enzo Ferrari":"Supersport pojmenovaný po zakladateli značky. Jeho karbonová konstrukce vycházela ze zkušeností F1.",
 "LaFerrari":"První hybridní vlajkový supersport Ferrari kombinující motor V12 a elektromotor.",
 "Miura":"Průkopnický supersport s motorem V12 uloženým napříč za sedadly; pomohl definovat moderní kategorii superaut.",
 "Countach":"Slavný klínovitý supersport s nůžkovými dveřmi, který se stal symbolem designu 70. a 80. let.",
 "Diablo":"Supersport Lamborghini, který v 90. letech překonal hranici 320 km/h.",
 "Murciélago":"Vlajkový model Lamborghini s atmosférickým motorem V12 a pohonem všech kol.",
 "Aventador":"Moderní vlajkový model Lamborghini s atmosférickým dvanáctiválcem.",
 "356":"První sériový automobil značky Porsche. Lehký sportovní vůz položil základy slavné značky.",
 "911 Carrera RS 2.7":"Lehká homologovaná verze 911 z roku 1973; její charakteristické zadní křídlo dostalo přezdívku ducktail.",
 "959":"Technologicky pokročilý supersport 80. let s pohonem všech kol a aktivním podvozkem.",
 "911 GT3 RS":"Okruhově zaměřená silniční 911 s velkým přítlakem a atmosférickým plochým šestiválcem.",
 "918 Spyder":"Plug-in hybridní supersport Porsche, který spojil benzinový V8 se dvěma elektromotory.",
 "Taycan Turbo S":"Výkonný elektromobil Porsche s dvoustupňovou převodovkou na zadní nápravě.",
 "McLaren F1":"Třímístný supersport s řidičem uprostřed. V 90. letech se stal nejrychlejším sériovým autem světa.",
 "Bugatti Veyron":"Supersport s motorem W16 a čtyřmi turbodmychadly; překonal hranici 400 km/h.",
 "Bugatti Chiron":"Nástupce Veyronu s motorem W16 o objemu 8 litrů a čtyřmi turbodmychadly.",
 "Pagani Zonda":"Ručně stavěný italský supersport s výrazným designem a motory V12 od Mercedes-AMG.",
 "Koenigsegg Agera":"Švédský supersport s karbonovým monokokem a přeplňovaným motorem V8.",
 "Ford GT":"Moderní pocta závodnímu GT40, které porazilo Ferrari v závodě 24 hodin Le Mans.",
 "Aston Martin Valkyrie":"Extrémní silniční hypercar vyvinutý s poznatky z Formule 1 a s atmosférickým motorem V12.",
 "Volkswagen Beetle":"Legendární Brouk se stal jedním z nejvyráběnějších automobilových modelů historie.",
 "Citroën 2CV":"Lehký francouzský vůz navržený tak, aby levně převezl lidi i košík vajec po venkovských cestách.",
 "Mini Cooper 1960s":"Malé Mini proslulo skvělým ovládáním a vítězstvími v Rallye Monte Carlo.",
 "Škoda 1000 MB":"První sériová Škoda se samonosnou karoserií a motorem vzadu; vyráběla se v Mladé Boleslavi.",
 "Tatra 603":"Československá luxusní limuzína s vzadu uloženým vzduchem chlazeným motorem V8.",
 "Jaguar E-Type":"Sportovní Jaguar, jehož elegantní tvar obdivoval i Enzo Ferrari.",
 "Mercedes-Benz 300 SL":"Ikonické kupé s dveřmi otevíranými vzhůru a přímým vstřikováním paliva.",
 "Ford Mustang 1967":"Americká ikona kategorie pony car; dlouhá kapota a krátká záď se staly jejím poznávacím znakem.",
 "Chevrolet Corvette C2":"Druhá generace Corvette známá jako Sting Ray měla nezaměnitelnou dělenou zadní část střechy u kupé z roku 1963.",
 "BMW 2002 Turbo":"Jeden z prvních evropských sériových sportovních vozů s turbodmychadlem.",
 "Jawa 250 Pérák":"Poválečný československý motocykl s odpružením zadního kola; přezdívku získal podle pružinového odpružení.",
 "ČZ 175":"Československý lehký motocykl značky Česká zbrojovka ze Strakonic.",
 "Honda CB750 Four":"Průlomový japonský motocykl z roku 1969 se čtyřválcovým motorem a kotoučovou přední brzdou.",
 "Ducati 916":"Designová legenda s jednostrannou kyvnou vidlicí; slavila úspěchy v superbicích.",
 "Ducati Panigale V4":"Moderní superbike s vidlicovým čtyřválcem odvozeným od závodní techniky Ducati.",
 "BMW R 80 GS":"Motocykl, který pomohl založit kategorii cestovních endur a proslavil se na Rallye Dakar.",
 "Harley-Davidson Knucklehead":"Klasický americký motor V-twin, pojmenovaný podle tvaru vík ventilových vahadel.",
 "Kawasaki Ninja H2R":"Okruhový motocykl s mechanicky přeplňovaným motorem; není určen pro běžný silniční provoz.",
 "Jaromír Jágr":"Český hokejista, dvojnásobný vítěz Stanley Cupu a olympijský vítěz z Nagana 1998.",
 "Dominik Hašek":"Legendární český brankář přezdívaný Dominátor; získal dvě Hartovy trofeje pro nejužitečnějšího hráče NHL.",
 "Wayne Gretzky":"Kanadský hokejista přezdívaný The Great One; drží řadu historických rekordů NHL včetně bodů v kariéře.",
 "Mario Lemieux":"Kanadský útočník, který překonal vážné zdravotní potíže a dovedl Pittsburgh k ziskům Stanley Cupu.",
 "Sidney Crosby":"Kapitán Pittsburgh Penguins a trojnásobný vítěz Stanley Cupu.",
 "Alex Ovečkin":"Ruský kanonýr NHL známý mimořádně tvrdou střelou a rekordními střeleckými výkony.",
 "Connor McDavid":"Kanadský centr proslulý rychlostí a vedením puku; opakovaně získal Hart Trophy.",
 "David Pastrňák":"Český útočník Boston Bruins, který v sezoně 2022/23 nastřílel 61 gólů.",
 "Nathan MacKinnon":"Kanadský útočník Colorado Avalanche a vítěz Stanley Cupu 2022.",
 "Bobby Orr":"Revoluční obránce Boston Bruins, který změnil způsob, jakým se obránci zapojují do útoku.",
 "Patrik Eliáš":"Nejproduktivnější český hráč v historii New Jersey Devils a dvojnásobný vítěz Stanley Cupu.",
 "Martin Nečas":"Český útočník NHL známý rychlostí, technikou a tvořivou hrou.",
 "Lionel Messi":"Argentinský fotbalista, mistr světa 2022 a rekordní držitel osmi Zlatých míčů.",
 "Cristiano Ronaldo":"Portugalský útočník a mistr Evropy 2016; patří k nejlepším střelcům reprezentačního i klubového fotbalu.",
 "Kylian Mbappé":"Francouzský útočník, mistr světa 2018 a autor hattricku ve finále mistrovství světa 2022.",
 "Erling Haaland":"Norský kanonýr, který v debutové sezoně Premier League nastřílel rekordních 36 gólů.",
 "Jude Bellingham":"Anglický záložník známý všestranností a pozdními náběhy do pokutového území; s Realem Madrid vyhrál Ligu mistrů 2024.",
 "Lamine Yamal":"Španělský křídelník, který pomohl Španělsku vyhrát EURO 2024 a stal se nejmladším střelcem v historii turnaje.",
 "Pavel Nedvěd":"Český záložník, vítěz Zlatého míče 2003 a finalista Ligy mistrů s Juventusem.",
 "Petr Čech":"Český brankář, vítěz Ligy mistrů 2012 s Chelsea a držitel rekordu čistých kont v Premier League.",
 "Tomáš Rosický":"Český záložník přezdívaný Malý Mozart pro techniku a cit pro přihrávku; hrál za Arsenal i Dortmund.",
 "Pelé":"Brazilská fotbalová legenda, jediný hráč, který získal tři tituly mistra světa jako hráč.",
 "Diego Maradona":"Argentinský mistr světa z roku 1986, proslulý technikou a gólem známým jako Boží ruka.",
 "Zinedine Zidane":"Francouzský mistr světa 1998 a mistr Evropy 2000; proslul elegantní technikou a přehledem.",
 "Rolex Submariner":"Potápěčské hodinky představené v roce 1953; otočná luneta pomáhá měřit čas pod vodou.",
 "Omega Speedmaster":"Hodinky známé jako Moonwatch; v roce 1969 se dostaly na zápěstí astronautů při přistání na Měsíci.",
 "TAG Heuer Monaco":"Hranaté chronografy proslavené Stevem McQueenem ve filmu Le Mans.",
 "Cartier Tank":"Elegantní hodinky inspirované tvarem tanků z první světové války; poprvé se objevily v roce 1917.",
 "Patek Philippe Nautilus":"Luxusní sportovní hodinky s charakteristickým tvarem pouzdra inspirovaným lodním okénkem.",
 "Audemars Piguet Royal Oak":"Model z roku 1972, který pomohl vytvořit kategorii luxusních sportovních hodinek z oceli.",
 "Rolex Daytona":"Chronograf pojmenovaný po americkém závodním okruhu Daytona; oblíbený mezi automobilovými závodníky.",
 "Richard Mille RM 11-03":"Technicky složitý sportovní chronograf s lehkým pouzdrem z moderních kompozitních materiálů.",
 "Československo – Hradčany 1918":"První československá poštovní známka z roku 1918, navržená Alfonsom Muchou.",
 "Britská Penny Black":"První poštovní známka světa, vydaná ve Velké Británii v roce 1840 s portrétem královny Viktorie.",
 "Modrý Mauritius":"Slavná známka z roku 1847; její vzácnost a historický význam z ní udělaly filatelistickou legendu.",
 "Českáznámka s prezidentem":"Portrétní známky připomínají prezidenty a významné osobnosti českých dějin.",
 "Rakousko-Uhersko – císařskáznámka":"Známky monarchie nesly portréty panovníků a pomáhaly spojovat rozsáhlou říši poštovní sítí.",
 "známka OSN":"Známky OSN propagují mezinárodní spolupráci, mír a činnost organizace.",
 "známka s lokomotivou":"Železniční motivy patří mezi oblíbená filatelistická témata a zachycují vývoj dopravy.",
 "známka s olympijským motivem":"Olympijské známky připomínají pořadatelská města, sportovce a významné okamžiky her.",
 "známka s motýlem":"Přírodovědné známky často zobrazují druhy motýlů a pomáhají popularizovat biodiverzitu.",
 "známka s českou památkou":"Známky s památkami představují architekturu a kulturní dědictví jednotlivých regionů.",
 "Česká 1 Kč":"Česká oběžná mince s hodnotou jedné koruny; její rub nese českého lva.",
 "Česká 2 Kč":"Dvoukorunová mince patří do české korunové měnové soustavy zavedené v roce 1993.",
 "Česká 5 Kč":"Pětikoruna zobrazuje stylizovaný Karlův most a motiv Vltavy.",
 "Československá 1 Kčs":"Korunová mince Československa připomíná měnu společného státu Čechů a Slováků.",
 "Rakousko-uherská koruna":"Koruna se stala měnou Rakouska-Uherska v roce 1892 a nahradila zlatý.",
 "Americký Morgan Dollar":"Stříbrný dolar ražený v letech 1878–1904 a znovu v roce 1921; nese portrét Svobody.",
 "Britský zlatý sovereign":"Zlatá mince s dlouhou tradicí, na jejímž rubu bývá svatý Jiří bojující s drakem.",
 "Římský denár":"Stříbrná mince starověkého Říma, která po staletí sloužila obchodu i výplatám vojáků.",
 "Maria Terezie – tolar":"Stříbrný tolar Marie Terezie se díky oblibě v obchodě razil v mnoha zemích ještě dlouho po její smrti.",
 "Krugerrand":"Jihoafrická zlatá investiční mince uvedená v roce 1967; patřila k prvním moderním bullion mincím.",
 "Ježek západní":"Noční hmyzožravec, který se při ohrožení stočí do klubíčka. Zimu přečkává v hibernaci.",
 "Liška obecná":"Velmi přizpůsobivá šelma s huňatým ocasem; žije v lesích, na polích i ve městech.",
 "Vydra říční":"Skvěle plave díky plovací bláně a husté srsti; živí se hlavně rybami a potřebuje čisté vodní prostředí.",
 "Rys ostrovid":"Největší evropská kočkovitá šelma; poznáš ho podle štětiček na uších a krátkého ocasu.",
 "Vlk obecný":"Žije ve smečkách založených na rodinných vazbách a dorozumívá se také vytím.",
 "Medvěd hnědý":"Všežravec s výborným čichem; v zimě přečkává období nedostatku potravy v brlohu.",
 "Tygr ussurijský":"Největší poddruh tygra, přizpůsobený chladným lesům ruského Dálného východu.",
 "Lev africký":"Jediná kočkovitá šelma, která běžně žije ve skupinách zvaných smečky.",
 "Slon africký":"Největší suchozemský savec; chobot používá k dýchání, čichání, pití i uchopování potravy.",
 "Nosorožec tuponosý":"Mohutný býložravec, který spásá trávu a patří mezi ohrožené druhy kvůli pytláctví.",
 "Sýkora koňadra":"Častý návštěvník zahradních krmítek; poznáš ji podle žlutého břicha s černým pruhem.",
 "Kos černý":"Samec je černý se žlutým zobákem a zpívá melodickou píseň hlavně za svítání.",
 "Čáp bílý":"Dálkový migrant, který se vrací hnízdit na stejná místa a často staví hnízda na střechách.",
 "Ledňáček říční":"Barevný rybář našich vod; loví tak, že střemhlav skočí pod hladinu za rybkou.",
 "Sokol stěhovavý":"Nejrychlejší živočich při střemhlavém letu; při lovu může překročit rychlost 300 km/h.",
 "Orel mořský":"Jeden z největších evropských dravců, který loví ryby a vodní ptáky.",
 "Výr velký":"Největší evropská sova; poznáš ho podle výrazných péřových oušek a oranžových očí.",
 "Plameňák růžový":"Růžové zbarvení získává z karotenoidů v potravě, kterou filtruje zobákem z vody.",
 "Kondor andský":"Jeden z největších létajících ptáků podle rozpětí křídel; využívá vzdušné proudy nad horami.",
 "Albatros stěhovavý":"Mořský pták s mimořádně dlouhými křídly; dokáže plachtit nad oceánem celé hodiny s minimem mávání.",
 "Český fousek":"Všestranné české lovecké plemeno, které zvládá práci na poli, v lese i ve vodě.",
 "Český teriér":"Národní české plemeno vyšlechtěné kynologem Františkem Horákem; má klidnější povahu než řada teriérů.",
 "Německý ovčák":"Pracovní plemeno ceněné pro učenlivost; často slouží u policie, záchranářů i jako průvodce.",
 "Labrador retrívr":"Přátelský aportér s plovacími blánami, původně vyšlechtěný k práci ve vodě.",
 "Border kolie":"Velmi učenlivý pastevecký pes, který vyniká při ovládání stáda a psích sportech.",
 "Jezevčík":"Krátkonohé plemeno vyšlechtěné k práci v norách; jeho protáhlé tělo mu pomáhá dostat se za kořistí.",
 "Shiba inu":"Japonské plemeno známé nezávislou povahou a zatočeným ocasem.",
 "Sibiřský husky":"Vytrvalý saňový pes vyšlechtěný pro práci v mrazivých podmínkách.",
 "Leonberger":"Velké německé plemeno vyšlechtěné jako společenský a pracovní pes; připomíná lva.",
 "Irský vlkodav":"Jedno z nejvyšších psích plemen; historicky se používal k lovu vlků.",
 "Britská krátkosrstá":"Klidná kočka s hustou plyšovou srstí a kulatou hlavou.",
 "Mainská mývalí":"Jedno z největších domácích kočičích plemen; má hustou srst a často štětičky na uších.",
 "Ragdoll":"Přátelské dlouhosrsté plemeno s modrýma očima; název odkazuje na uvolnění v náručí.",
 "Siamská kočka":"Štíhlé plemeno s modrýma očima a tmavšími znaky na obličeji, uších, tlapkách a ocasu.",
 "Bengálská kočka":"Domácí plemeno s výraznou skvrnitou nebo mramorovanou kresbou připomínající divokou kočku.",
 "Perská kočka":"Dlouhosrsté plemeno s kulatou hlavou a klidnější povahou; vyžaduje pravidelnou péči o srst.",
 "Sphynx":"Bezsrstá kočka, která přesto potřebuje péči o kůži a ochranu před chladem i sluncem.",
 "Norská lesní kočka":"Odolné dlouhosrsté plemeno přizpůsobené chladnému severskému klimatu.",
 "Křemen":"Jeden z nejběžnějších minerálů zemské kůry; má tvrdost 7 podle Mohsovy stupnice.",
 "Ametyst":"Fialová odrůda křemene, jejíž barvu způsobují příměsi železa a přírodní záření.",
 "Achát":"Pruhovaná odrůda chalcedonu, která vzniká vyplňováním dutin v horninách.",
 "Citrín":"Žlutá až zlatavá odrůda křemene; přírodní citrín je poměrně vzácný.",
 "Granát":"Skupina minerálů různých barev, známá z brusných materiálů i šperkařství.",
 "Akvamarín":"Modrozelená odrůda berylu; název pochází z latinského označení mořské vody.",
 "Safír":"Drahokamová odrůda korundu; kromě modré se vyskytuje i v dalších barvách.",
 "Rubín":"Červená odrůda korundu; červené zbarvení způsobuje chrom.",
 "Smaragd":"Zelená odrůda berylu, jejíž barvu způsobuje chrom nebo vanad; často obsahuje drobné inkluze.",
 "Diamant":"Nejtvrdší přírodní minerál; tvoří ho uhlík uspořádaný do mimořádně pevné krystalové mřížky.",
 "Parní lokomotiva 434.2":"Československá parní lokomotiva přezdívaná Čtyřkolák, používaná hlavně pro nákladní dopravu.",
 "Lokomotiva 475.1 Šlechtična":"Elegantní československá rychlíková parní lokomotiva přezdívaná Šlechtična.",
 "Lokomotiva 498.0 Albatros":"Výkonná československá rychlíková parní lokomotiva; jeden exemplář dosáhl rychlosti 162 km/h.",
 "TGV Duplex":"Francouzská vysokorychlostní dvoupodlažní souprava, která přepraví více cestujících.",
 "Shinkansen řady 0":"První generace japonského rychlovlaku, která zahájila provoz v roce 1964.",
 "ČD řada 680 Pendolino":"Naklápěcí elektrická jednotka, která díky naklánění skříně projíždí oblouky rychleji.",
 "Elektrická lokomotiva 363":"Československá univerzální elektrická lokomotiva přezdívaná Eso, určená pro osobní i nákladní vlaky.",
 "Mallard A4":"Britská parní lokomotiva, která v roce 1938 dosáhla rychlosti 203 km/h – dodnes uznávaného rekordu pro parní lokomotivy.",
 "Supermarine Spitfire":"Britská stíhačka, která sehrála významnou roli v bitvě o Británii během druhé světové války.",
 "North American P-51 Mustang":"Americký stíhací letoun s dlouhým doletem, který doprovázel bombardéry nad Evropou.",
 "Douglas DC-3":"Robustní dopravní letoun, který zásadně změnil civilní letectví i přepravu nákladu.",
 "Concorde":"Nadzvukové dopravní letadlo, které létalo rychlostí přes Mach 2 a překonávalo Atlantik přibližně za tři a půl hodiny.",
 "Boeing 747":"Jumbo Jet s charakteristickým hrbem na horní palubě; dlouho patřil k největším dopravním letadlům světa.",
 "Airbus A380":"Největší sériově vyráběné dopravní letadlo pro cestující; má dvě plnohodnotné paluby po celé délce.",
 "Lockheed SR-71 Blackbird":"Průzkumný letoun schopný letu rychlostí přes Mach 3 ve velkých výškách.",
 "Aero L-39 Albatros":"Československý proudový cvičný letoun, který se rozšířil do desítek zemí.",
 "Titanic":"Britský zaoceánský parník, který se potopil při své první plavbě v roce 1912.",
 "Cutty Sark":"Rychlá britská plachetnice typu clipper, která přepravovala čaj a vlnu.",
 "USS Constitution":"Americká fregata spuštěná na vodu v roce 1797; díky odolnému trupu získala přezdívku Old Ironsides.",
 "Queen Mary 2":"Velký zaoceánský parník navržený pro pravidelné transatlantické plavby.",
 "Bismarck":"Německá bitevní loď z druhé světové války, jedna z nejznámějších lodí své doby.",
 "Vasa":"Švédská válečná loď, která se potopila při první plavbě v roce 1628 a po staletích byla vyzvednuta.",
 "Mayflower":"Loď, která v roce 1620 přepravila anglické osadníky do Severní Ameriky.",
 "Česká plachetnice La Grace":"Replika historické brigy, která připomíná českého mořeplavce Augustina Heřmana.",
 "Nike Air Jordan 1":"Basketbalová obuv uvedená v roce 1985 ve spolupráci s Michaelem Jordanem; ovlivnila sneaker kulturu.",
 "Adidas Superstar":"Původně basketbalová bota z roku 1969, proslavená také hip-hopovou skupinou Run-D.M.C.",
 "Nike Air Max 1":"Model z roku 1987, který jako první ukázal viditelnou vzduchovou jednotku v podrážce.",
 "Nike Dunk Low":"Původně basketbalová bota z 80. let, později oblíbená ve skateboardové a streetwearové kultuře.",
 "Nike MAG":"Futuristická bota inspirovaná filmem Návrat do budoucnosti II; některé pozdější verze měly samošněrování.",
 "Adidas Yeezy 350":"Teniska z kolaborace Adidas a Kanye Westa, známá pleteným svrškem Primeknit.",
 "Converse Chuck Taylor":"Plátěná basketbalová obuv z počátku 20. století, která se stala celosvětovou módní klasikou.",
 "New Balance 990":"Běžecká obuv uvedená v roce 1982; značka ji propagovala jako spojení výkonu a pohodlí.",
 "Leica M3":"Legendární dálkoměrný fotoaparát uvedený v roce 1954, který ovlivnil profesionální reportážní fotografii.",
 "Nikon F":"Zrcadlovka z roku 1959, která pomohla prosadit systém jednookých zrcadlovek mezi profesionály.",
 "Canon AE-1":"Populární zrcadlovka z roku 1976 s elektronicky řízenou závěrkou a automatickou expozicí.",
 "Hasselblad 500C/M":"Středoformátový fotoaparát používaný i při misích Apollo; jeho snímky dokumentovaly přistání na Měsíci.",
 "Polaroid SX-70":"Skládací instantní fotoaparát, který po stisku spouště sám vysunul fotografii.",
 "Kodak Brownie":"Jednoduchý a levný fotoaparát z roku 1900, který zpřístupnil fotografování široké veřejnosti.",
 "Leica M6":"Mechanický dálkoměrný fotoaparát s vestavěným měřením expozice, oblíbený mezi dokumentárními fotografy.",
 "Sony Mavica":"Průkopnický elektronický fotoaparát, který ukládal fotografie na disk místo klasického filmu.",
 "Stradivariho housle":"Housle z dílny Antonia Stradivariho z Cremony patří k nejproslulejším a nejcennějším nástrojům světa.",
 "Fender Stratocaster":"Elektrická kytara představená v roce 1954; její tvar a zvuk ovlivnily rock, blues i pop.",
 "Gibson Les Paul":"Elektrická kytara vyvinutá ve spolupráci s kytaristou Les Paulem, známá hutným sustainem.",
 "Steinway koncertní klavír":"Koncertní klavíry Steinway patří mezi standardy světových koncertních síní.",
 "České housle":"České houslařství má dlouhou tradici, zejména v oblasti Luby u Chebu.",
 "Yamaha saxofon":"Saxofon je dechový nástroj s plátkem; používá se v jazzu, klasice i populární hudbě.",
 "Harfa":"Strunný nástroj, jehož tóny vznikají drnkáním na napnuté struny; koncertní harfa má pedály pro změnu výšky tónu.",
 "Akordeon":"Měchový nástroj, ve kterém proud vzduchu rozeznívá kovové jazýčky; oblíbený je v lidové i taneční hudbě.",
 "The Beatles – Abbey Road":"Album z roku 1969 proslavila fotografie čtyř členů kapely přecházejících přes londýnský přechod Abbey Road.",
 "Pink Floyd – The Dark Side of the Moon":"Album z roku 1973 strávilo mimořádně dlouhou dobu v americkém žebříčku Billboard 200.",
 "Queen – A Night at the Opera":"Album z roku 1975 obsahuje Bohemian Rhapsody, skladbu proslulou neobvyklou strukturou a vícehlasými vokály.",
 "David Bowie – The Rise and Fall of Ziggy Stardust":"Konceptuální album z roku 1972 představilo Bowieho alter ego mimozemské rockové hvězdy Ziggyho Stardusta.",
 "Michael Jackson – Thriller":"Album z roku 1982 se stalo jedním z nejprodávanějších alb historie a proslavilo krátké filmové videoklipy.",
 "Karel Gott – Lady Carneval":"Píseň Lady Carneval patří k nejznámějším nahrávkám Karla Gotta a uspěla i v zahraničí.",
 "Nirvana – Nevermind":"Album z roku 1991 pomohlo dostat grunge a alternativní rock do hlavního proudu.",
 "The Rolling Stones – Sticky Fingers":"Album z roku 1971 má obal navržený Andy Warholem s funkčním zipem na džínách.",
 "Sputnik 1":"První umělá družice Země, vypuštěná Sovětským svazem 4. října 1957; její signál zahájil kosmický věk.",
 "Apollo 11 – lunární modul Eagle":"Modul Eagle dopravil Neila Armstronga a Buzze Aldrina na povrch Měsíce v červenci 1969.",
 "Voyager 1":"Sonda NASA vypuštěná v roce 1977; jako první lidský výtvor vstoupila do mezihvězdného prostoru.",
 "Voyager 2":"Jediná sonda, která navštívila Uran a Neptun zblízka; stále vysílá data z hlubokého vesmíru.",
 "Hubbleův teleskop":"Vesmírný dalekohled vypuštěný v roce 1990, který pořídil ikonické snímky vzdálených galaxií a mlhovin.",
 "Mezinárodní vesmírná stanice":"Obydlená výzkumná laboratoř na oběžné dráze, na jejíž stavbě spolupracují kosmické agentury mnoha zemí.",
 "Space Shuttle Discovery":"Raketoplán NASA, který absolvoval nejvíce kosmických misí ze všech raketoplánů flotily.",
 "Mars rover Perseverance":"Robotické vozítko NASA, které od roku 2021 zkoumá kráter Jezero a hledá známky dávného života.",
 "Nintendo Game Boy":"Přenosná herní konzole z roku 1989, která proslavila hry Tetris a Pokémon.",
 "PlayStation 2":"Konzole Sony uvedená v roce 2000; stala se nejprodávanější domácí herní konzolí historie.",
 "Commodore 64":"Domácí počítač z roku 1982, který se stal jedním z nejprodávanějších počítačů všech dob.",
 "Apple Macintosh 128K":"První Macintosh z roku 1984 popularizoval grafické uživatelské rozhraní a ovládání myší.",
 "Nokia 3310":"Odolný mobilní telefon z roku 2000, proslulý dlouhou výdrží baterie a hrou Snake.",
 "Tamagotchi":"Digitální virtuální mazlíček z Japonska, o kterého se hráč stará pomocí malých úkonů na displeji.",
 "Atari 2600":"Domácí herní konzole ze 70. let, která pomohla rozšířit videohry do obývacích pokojů.",
 "Rubikova kostka":"Logický hlavolam, který v roce 1974 vymyslel maďarský architekt Ernő Rubik.",
 "Nintendo Game Boy Advance":"Přenosná konzole z roku 2001 s 32bitovým procesorem a barevným displejem.",
 "První iPhone":"Apple jej představil v roce 2007; spojil telefon, hudební přehrávač a internetové zařízení s dotykovým ovládáním.",
 "IBM PC 5150":"Osobní počítač uvedený v roce 1981, jehož architektura ovlivnila standard IBM PC kompatibilních počítačů.",
 "LEGO minifigurka – astronaut":"První LEGO vesmírné minifigurky se objevily v roce 1978 a staly se ikonou klasické Space série."
};

Object.assign(treasureFacts, {
 "Tomáš Garrigue Masaryk":"První československý prezident, filozof a profesor. Do úřadu nastoupil v roce 1918 a výrazně se zasloužil o vznik samostatného státu.",
 "Václav Havel":"Spisovatel, dramatik a disident, který se stal posledním československým a prvním českým prezidentem.",
 "Edvard Beneš":"Druhý československý prezident a významná osobnost československého zahraničního odboje za druhé světové války.",
 "Ronald Reagan":"Americký prezident v letech 1981–1989; před vstupem do politiky působil jako filmový a televizní herec.",
 "John F. Kennedy":"35. prezident USA. Jeho vládu poznamenala kubánská raketová krize i program Apollo.",
 "Nelson Mandela":"Jihoafrický prezident a bojovník proti apartheidu. V roce 1993 získal Nobelovu cenu míru.",
 "Winston Churchill":"Britský premiér během většiny druhé světové války; byl také spisovatelem a nositelem Nobelovy ceny za literaturu.",
 "Abraham Lincoln":"Americký prezident, který vedl zemi během občanské války a prosazoval zrušení otroctví.",
 "Charles de Gaulle":"Vůdčí osobnost Svobodné Francie za druhé světové války a zakladatel Páté francouzské republiky.",
 "Barack Obama":"44. prezident USA a první Afroameričan v tomto úřadu. Nobelovu cenu míru získal v roce 2009.",
 "Franklin D. Roosevelt":"Jediný americký prezident zvolený do čtyř funkčních období; vedl USA během hospodářské krize a druhé světové války.",
 "Mahatma Gandhi":"Indický vůdce nezávislosti, který prosazoval nenásilný občanský odpor a inspiroval řadu dalších hnutí.",
 "Karel Gott":"Český zpěvák přezdívaný Zlatý hlas z Prahy. Získal řadu ocenění Zlatý a Český slavík.",
 "Freddie Mercury":"Charismatický zpěvák skupiny Queen, známý mimořádným hlasovým rozsahem a skladbou Bohemian Rhapsody.",
 "Elvis Presley":"Král rock'n'rollu. Jeho hudba a vystupování zásadně ovlivnily populární kulturu 20. století.",
 "Michael Jackson":"Král popu, jehož album Thriller patří k nejprodávanějším deskám historie; proslul i tanečním moonwalkem.",
 "Madonna":"Zpěvačka a autorka, která opakovaně měnila podobu popu i hudebních videoklipů a patří k nejúspěšnějším interpretkám.",
 "David Bowie":"Britský hudebník známý proměnlivými hudebními styly a postavou Ziggyho Stardusta.",
 "Adele":"Britská zpěvačka proslulá výrazným hlasem a emotivními baladami; získala řadu cen Grammy.",
 "Beyoncé":"Zpěvačka a performerka, která se proslavila nejprve ve skupině Destiny's Child a poté sólovou kariérou.",
 "Taylor Swift":"Americká zpěvačka a autorka, která začínala u country a stala se jednou z nejúspěšnějších popových interpretek.",
 "Lucie Bílá":"Výrazná česká zpěvačka a muzikálová herečka, mnohonásobná držitelka ocenění Český slavík.",
 "Václav Neckář":"Český zpěvák a herec, známý mimo jiné písní Půlnoční a rolí ve filmu Ostře sledované vlaky.",
 "Aretha Franklin":"Americká zpěvačka přezdívaná Královna soulu; její píseň Respect se stala hymnou sebevědomí a občanských práv.",
 "Whitney Houston":"Zpěvačka s mimořádným hlasovým rozsahem; její nahrávka I Will Always Love You se stala světovým hitem.",
 "Kurt Cobain":"Zpěvák a kytarista skupiny Nirvana, jejíž album Nevermind pomohlo dostat grunge do hlavního proudu.",
 "Charlie Chaplin":"Průkopník němé grotesky, který vytvořil slavnou postavu tuláka s buřinkou, hůlkou a knírkem.",
 "Marilyn Monroe":"Filmová hvězda 50. let, známá komediálními i dramatickými rolemi a ikonickým vzhledem.",
 "Audrey Hepburn":"Herečka známá filmy Prázdniny v Římě a Snídaně u Tiffanyho; později působila jako vyslankyně UNICEF.",
 "Marlon Brando":"Herec, jehož role ve filmech Tramvaj do stanice Touha a Kmotr ovlivnily moderní filmové herectví.",
 "Robert De Niro":"Americký herec známý spoluprací s režisérem Martinem Scorsesem a filmy Kmotr II či Taxikář.",
 "Meryl Streep":"Herečka proslulá širokým hereckým rozsahem; získala tři Oscary a patří k nejvíce oceňovaným filmovým osobnostem.",
 "Leonardo DiCaprio":"Herec a producent, který získal Oscara za hlavní roli ve filmu Revenant: Zmrtvýchvstání.",
 "Tom Hanks":"Herec známý filmy Forrest Gump, Zachraňte vojína Ryana a Trosečník; získal dva Oscary za hlavní roli.",
 "Jackie Chan":"Herec a mistr bojových umění, který proslul tím, že ve filmech často sám předvádí náročné kaskadérské kousky.",
 "Arnold Schwarzenegger":"Rakousko-americký herec a bývalý kulturista, který se proslavil sérií Terminátor; později byl guvernérem Kalifornie.",
 "Jiří Menzel":"Český filmový režisér a herec. Za film Ostře sledované vlaky získal v roce 1968 Oscara.",
 "Ivan Trojan":"Jeden z nejvýraznějších českých filmových a divadelních herců, známý mimo jiné rolí ve filmu Želary.",
 "Anthony Hopkins":"Velšský herec, který získal Oscara za roli Hannibala Lectera ve filmu Mlčení jehňátek.",
 "Keanu Reeves":"Herec známý sériemi Matrix a John Wick; vedle akčních rolí je známý také svou hudební a charitativní činností."
});
const collectionSearchContext = {
 ferrari:"Ferrari sports car model photograph",
 lamborghini:"Lamborghini sports car model photograph",
 porsche:"Porsche automobile model photograph",
 supercars:"real supercar model photograph",
 "classic-cars":"classic vintage automobile model photograph",
 motorcycles:"motorcycle model photograph",
 hockey:"ice hockey player portrait in team jersey",
 football:"association football player portrait in club or national team jersey",
 watches:"luxury wristwatch model close-up photograph",
 stamps:"historical postage stamp scan",
 coins:"numismatic coin obverse reverse photograph",
 mammals:"wild mammal wildlife photograph",
 birds:"wild bird species photograph",
 dogs:"dog breed full body photograph",
 cats:"domestic cat breed photograph",
 minerals:"mineral gemstone specimen photograph",
 trains:"real locomotive train photograph",
 aircraft:"real aircraft side view photograph",
 ships:"real ship vessel photograph",
 sneakers:"sneaker shoe model product photograph",
 cameras:"camera model product photograph",
 instruments:"musical instrument photograph",
 vinyl:"vinyl record album cover photograph",
 spacecraft:"spacecraft satellite probe photograph",
 technology:"historical technology product photograph",
 presidents:"official historical portrait photograph of head of state president",
 singers:"realistic portrait photograph of famous singer performing or official artist portrait",
 actors:"realistic portrait photograph of famous film actor or actress"
};
window.LOVEC_CATALOG.collections.forEach(c => c.items = c.items.map((x,i)=>{const name=x[0];const description=treasureFacts[name]||(c.id==="mammals"||c.id==="birds"||c.id==="dogs"||c.id==="cats"?name+" je zástupcem skupiny "+c.name.toLowerCase()+". Poznej jeho typické znaky, prostředí a způsob života.":"Tento exponát patří do kolekce "+c.name+". Zajímavý je svým místem v historii, charakteristickým vzhledem nebo technickým či kulturním významem.");return {id:c.id+"-"+(i+1),catalogNumber:catalogNumber++,name,rarity:x[1],priceUSD:estimatedUsdPrice(c.id,name,x[1]),collectionId:c.id,collectionName:c.name,description,imageQuery:name+" "+(collectionSearchContext[c.id]||c.name)+" "+description};}));
