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
    ]}
  ]
};
let catalogNumber=1;
window.LOVEC_CATALOG.collections.forEach(c => c.items = c.items.map((x,i)=>({id:c.id+"-"+(i+1),catalogNumber:catalogNumber++,name:x[0],rarity:x[1],xp:x[2],collectionId:c.id,collectionName:c.name,imageQuery:x[0]+" "+c.name})));
