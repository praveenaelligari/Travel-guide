// USED PHOTO IDs (tracked to prevent any duplicates across all part files):
// P1: 1543313745 1564399580 1550340499 1478391679 1527482797 1597526767 1596489392 1618835962 1621289197 1580094333
// P1 foods: 1555507036 1569864358 1519676867 1547592166 1572453800 1470124182
// P2: 1542051812 1590559899 1503899036 1588072432 1558864559 1441986300 1513407030 1554204554 1604999333 1512673674
// P2 foods: 1617196034 1569718212 1498654896 1563714192 1633321702 1547792268
// P3: 1568530527 1525874684 1560819642 1571266028 1529260830 1555881400 1601007907 1614094082 1524863479 1562802378
// P3 foods: 1612874742 1516559828 1513104890 1608897013 1599813506 1571115177
// P4: 1605130284 1534430480 1498036882 1555109307 1502280228 1574436601 1543269664 1501770118 1542157585 1508974716
// P4 foods: 1604382354 1585583076 1481070414 1533134242 1568901346 1558370781

export const citiesPart1 = [
  {
    id: "france",
    name: "Paris",
    country: "France",
    heroImage: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop",
    description: "The City of Light enchants visitors with iconic landmarks, world-class art museums and irresistible cuisine on every corner.",
    places: [
      { name: "Eiffel Tower", image: "https://i.pinimg.com/736x/ea/59/61/ea59619133e79f004e273ff84ab719e4.jpg", desc: "Iconic iron lattice tower on the Champ de Mars standing 330m — the ultimate symbol of Paris." },
      { name: "Louvre Museum", image: "https://i.pinimg.com/564x/f3/ce/21/f3ce21358493b126dfd3326858a78da2.jpg", desc: "World's largest art museum, home to the Mona Lisa, Venus de Milo and 35,000 works of art." },
      { name: "Sacré-Cœur & Montmartre", image: "https://i.pinimg.com/736x/15/8e/10/158e100299a7f14cbc95fa35cb77164d.jpg", desc: "White-domed basilica atop Montmartre hill with sweeping views, artist studios and vine-covered lanes." },
      { name: "Notre-Dame Cathedral", image: "https://i.pinimg.com/736x/80/20/7a/80207a0e9a7f67fe9efc49ff7b51a5b3.jpg", desc: "Medieval Gothic masterpiece on the Île de la Cité with stunning rose windows and flying buttresses." },
      { name: "Palace of Versailles", image: "https://i.pinimg.com/736x/66/33/f1/6633f1d6a3b1ab00d8b9842774c3544d.jpg", desc: "Opulent royal château built by Louis XIV with 700 rooms, Hall of Mirrors and sprawling formal gardens." },
      { name: "Arc de Triomphe", image: "https://i.pinimg.com/736x/2d/09/ed/2d09ed57a5c57940dbbbc46c03eca2a7.jpg", desc: "Massive neoclassical triumphal arch at the centre of Place Charles de Gaulle with panoramic rooftop." },
      { name: "Musée d'Orsay", image: "https://i.pinimg.com/736x/bb/63/be/bb63bedcce6d6d4bbcf47806e0c59a3b.jpg", desc: "Former Beaux-Arts railway station housing the world's greatest Impressionist and Post-Impressionist collection." },
      { name: "Sainte-Chapelle", image: "https://i.pinimg.com/736x/a1/35/2c/a1352ce74ab03f1f30f3dd16a1caaf71.jpg", desc: "Royal Gothic chapel with extraordinary 15 floor-to-ceiling 13th-century stained glass windows." },
      { name: "Champs-Élysées", image: "https://i.pinimg.com/736x/7c/43/ee/7c43ee74e1f234708fc9a821d1cc11b5.jpg", desc: "Tree-lined grand avenue running 1.2km from Louvre to the Arc de Triomphe, lined with flagship stores." },
      { name: "Seine River Cruise", image: "https://i.pinimg.com/736x/81/af/7b/81af7b6eaa704c4e04643c371aa1a0d5.jpg", desc: "Scenic boat ride gliding past Notre-Dame, the Eiffel Tower, Louvre and riverside bouquinistes." }
    ],
    foods: [
      { name: "Croissant", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1926&auto=format&fit=crop", desc: "Buttery, flaky golden crescent-shaped pastry baked fresh every morning in authentic Parisian boulangeries." },
      { name: "Macarons", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=2070&auto=format&fit=crop", desc: "Delicate almond meringue cookies sandwiched with ganache or buttercream in vivid, jewel-like colours." },
      { name: "Crêpes", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=1976&auto=format&fit=crop", desc: "Whisper-thin pancakes served sweet with Nutella and banana, or savoury with ham and Gruyère." },
      { name: "French Onion Soup", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop", desc: "Rich caramelised onion broth topped with a toasted crouton and bubbling gratinéed Gruyère cheese." },
      { name: "Ratatouille", image: "https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?q=80&w=1990&auto=format&fit=crop", desc: "Provençal slow-cooked vegetable stew of zucchini, eggplant, tomato and fragrant herbes de Provence." },
      { name: "Crème Brûlée", image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?q=80&w=2070&auto=format&fit=crop", desc: "Silky vanilla custard with a perfectly caramelised crackling burnt sugar top — comfort in a ramekin." }
    ]
  },
  {
    id: "japan",
    name: "Tokyo",
    country: "Japan",
    heroImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1980&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?q=80&w=2036&auto=format&fit=crop",
    description: "A neon-lit megalopolis of 13 million where ancient shrines, bullet trains, cherry blossoms and cutting-edge tech coexist.",
    places: [
      { name: "Shibuya Crossing", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Shibuya_Crossing%2C_Aerial.jpg/1280px-Shibuya_Crossing%2C_Aerial.jpg", desc: "The world's busiest pedestrian crossing — thousands of people cross simultaneously from all directions." },
      { name: "Senso-ji Temple", image: "https://i.pinimg.com/736x/00/c6/63/00c66348115e49cfb4f32f1cce684377.jpg", desc: "Tokyo's oldest and most significant Buddhist temple, founded in 645 AD in the historic Asakusa district." },
      { name: "Tokyo Skytree", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Tokyo_Skytree_2014_%E2%85%A2.jpg/960px-Tokyo_Skytree_2014_%E2%85%A2.jpg", desc: "The world's tallest broadcasting tower at 634m with two dramatic observation decks above the clouds." },
      { name: "Meiji Shrine", image: "https://i.pinimg.com/736x/63/4e/5e/634e5e30ce03ac190245293f675b2cdb.jpg", desc: "Serene Shinto shrine dedicated to Emperor Meiji, nestled inside a tranquil 70-hectare forested park." },
      { name: "Shinjuku Gyoen Park", image: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Shinjuku_Gyoen_National_Garden_-_sakura_3.JPG", desc: "Exquisite 58-hectare national garden blending Japanese, formal French and English landscape gardens." },
      { name: "Akihabara Electric Town", image: "https://i.pinimg.com/736x/de/50/ee/de50ee68b136afe1f2592d89f839f7ee.jpg", desc: "Global epicentre of anime, manga, electronics, gaming and otaku culture — 6 floors of neon excitement." },
      { name: "Tokyo Tower", image: "https://i.pinimg.com/736x/98/01/9c/98019c0e877585af057dc520a3bd01c3.jpg", desc: "Bright orange Eiffel-inspired communications tower offering panoramic views across the city and Mt. Fuji." },
      { name: "Ueno Park", image: "https://upload.wikimedia.org/wikipedia/commons/1/18/Ueno_park.jpg", desc: "Vast public park famous for its spectacular spring sakura blossom, museums and Tokyo Zoo." },
      { name: "Harajuku Takeshita Street", image: "https://i.pinimg.com/736x/85/82/9d/85829d19a6a942e60efdabf4f1fc5281.jpg", desc: "Colourful pedestrian street with youth fashion, rainbow crepe shops, vintage stores and trendy boutiques." },
      { name: "teamLab Planets", image: "https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https://substack-post-media.s3.amazonaws.com/public/images/18feade1-4911-472f-91c2-558cbf3b4130_2000x1333.jpeg", desc: "Walk through water and immerse yourself in floating flowers — a world-famous digital art installation." }
    ],
    foods: [
      { name: "Sushi", image: "https://d3nrav7vo3lya8.cloudfront.net/profile_photos/sushi/277p.webp", desc: "Vinegared rice hand-pressed with slices of the freshest raw fish — a centuries-old Tokyo tradition." },
      { name: "Tonkotsu Ramen", image: "https://i.pinimg.com/originals/03/1b/94/031b94de83949491dce0b57b79faab21.jpg", desc: "Rich, cloudy pork-bone broth with thin noodles, chashu pork, soft egg and bamboo shoots." },
      { name: "Tempura", image: "https://d3nrav7vo3lya8.cloudfront.net/profile_photos/tempura/97p.webp", desc: "Light, impossibly crispy battered shrimp and vegetables with dipping tentsuyu dashi broth." },
      { name: "Wagashi (Mochi)", image: "https://media.scoolinary.app/images/2024/03/Copia-de-_BSH0572-1.png", desc: "Chewy rice cakes stuffed with sweet red bean paste or matcha — traditional Japanese confectionery." },
      { name: "Tonkatsu", image: "https://jj-kitchen.tokyo/wp-content/uploads/tonkatsu-1500x1000.jpeg", desc: "Panko-breaded, deep-fried pork cutlet with white rice, shredded cabbage and sweet tonkatsu sauce." },
      { name: "Matcha Parfait", image: "https://i.pinimg.com/736x/68/29/5c/68295c802a4129476b365a0e6f557598--japanese-sweets-japanese-food.jpg", desc: "Layered green tea ice cream parfait with red bean, mochi bites and roasted soybean powder." }
    ]
  },
  {
    id: "italy",
    name: "Rome",
    country: "Italy",
    heroImage: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1996&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?q=80&w=2076&auto=format&fit=crop",
    description: "The Eternal City is an open-air museum — 3,000 years of history layered beneath medieval churches and vivid piazzas.",
    places: [
      { name: "Colosseum", image: "https://i.pinimg.com/originals/81/37/f1/8137f1c234255929d40c8ca8c14d0b69.png", desc: "The greatest amphitheatre ever built — 50,000 spectators once watched gladiatorial battles in this arena." },
      { name: "Trevi Fountain", image: "https://plus.unsplash.com/premium_photo-1661962915628-cb4f8dddcca5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8VHJldmklMjBGb3VudGFpbnxlbnwwfHx8fDE3NzQ1MDcyNTV8MA&ixlib=rb-4.1.0&q=80&w=1080", desc: "Spectacular 26m Baroque fountain where tossing a coin guarantees your return to the Eternal City." },
      { name: "Vatican Museums & Sistine Chapel", image: "https://thumbs.dreamstime.com/z/interior-sistine-chapel-vatican-museums-interior-sistine-chapel-vatican-museums-310464269.jpg", desc: "Michelangelo's breathtaking ceiling fresco is the centrepiece of the world's most visited museum complex." },
      { name: "Pantheon", image: "https://2gbzzxp7mkrqpgpz.public.blob.vercel-storage.com/rome-pantheon/exterior_03.webp", desc: "Best-preserved ancient Roman building — its 43m unreinforced concrete dome remains an engineering marvel." },
      { name: "Spanish Steps", image: "https://i.pinimg.com/originals/5a/de/be/5adebe6e26b02936d751bb63f272ab67.jpg", desc: "135-step Baroque staircase rising from the Piazza di Spagna to the twin-towered Trinità dei Monti church." },
      { name: "Piazza Navona", image: "https://i.pinimg.com/originals/b4/d2/2e/b4d22e02337707460ca4807d901c9969.jpg", desc: "Elegant elongated Baroque square built on Domitian's stadium, featuring Bernini's Four Rivers Fountain." },
      { name: "Castel Sant'Angelo", image: "https://i.pinimg.com/originals/f0/6b/28/f06b280092ed7bf1143d1ee90bc090fe.jpg", desc: "Massive cylindrical fortress on the Tiber, once a mausoleum, then papal castle connected by a secret passage." },
      { name: "Roman Forum", image: "https://cdn-imgix.headout.com/media/images/bdaf8794085cccfa043f5c229154412d-19658-rome-coliseum--roman-forum-and-palatine-hill-guided-tour-48hrs-city-sightseeing-09.jpg", desc: "Ancient heart of the Republic — ruins of temples, arches and civic buildings where Julius Caesar walked." },
      { name: "Borghese Gallery", image: "https://cdn.civitatis.com/guias/roma/fotos/galeria-borghese.jpg", desc: "Intimate gallery inside a Baroque villa holding Bernini's greatest sculptures and six Caravaggio paintings." },
      { name: "Trastevere District", image: "https://i.pinimg.com/736x/9c/63/ee/9c63ee1b9449bf25aeb5387a07f45fe6.jpg", desc: "Rome's most atmospheric neighbourhood of cobbled lanes, ivy-draped walls, trattorias and golden churches." }
    ],
    foods: [
      { name: "Pasta Carbonara", image: "https://upload.wikimedia.org/wikipedia/commons/3/33/Espaguetis_carbonara.jpg", desc: "Rome's iconic pasta with guanciale, Pecorino Romano, egg yolk and black pepper — no cream, ever." },
      { name: "Supplì al Telefono", image: "https://i.pinimg.com/736x/70/6a/30/706a30b4933484eb01435f766440f9d5.jpg", desc: "Roman fried rice balls filled with slow-cooked ragù and stretchy mozzarella that strings like a telephone." },
      { name: "Pizza al Taglio", image: "https://www.vzug.com/medias/sys_master/recipeimages/h86/h53/11175703642142/recipe-img/recipe-img.jpg", desc: "Roman square pizza sold by weight, baked in rectangular trays with dozens of seasonal topping combinations." },
      { name: "Cacio e Pepe", image: "https://assets.bonappetit.com/photos/65f995a6bb3f09a2cbbdbd01/1:1/w_3377,h_3377,c_limit/20240312_WEB_SOY_051_ret2.jpg", desc: "Minimalist Roman pasta of tonnarelli, aged Pecorino and cracked black pepper — three ingredients, perfection." },
      { name: "Gelato", image: "https://i.pinimg.com/736x/68/e5/fd/68e5fdbce5603d4c415af5cd1d4f726e.jpg", desc: "Denser, creamier and more intensely flavoured than regular ice cream — Rome has thousands of gelaterie." },
      { name: "Tiramisu", image: "https://whatyouwonder.net/wp-content/uploads/2023/09/best-tiramisu-in-Rome.jpg", desc: "Espresso-soaked ladyfingers layered with mascarpone cream and dusted with bitter cocoa — 'pick me up'." }
    ]
  },
  {
    id: "usa",
    name: "New York",
    country: "USA",
    heroImage: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?q=80&w=2070&auto=format&fit=crop",
    description: "The city that never sleeps — an electrifying global capital of finance, fashion, theatre and towering ambition.",
    places: [
      { name: "Statue of Liberty", image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg", desc: "Copper statue gifted by France, standing 93m on Liberty Island — the enduring symbol of American freedom." },
      { name: "Central Park", image: "https://wallpapercave.com/wp/wp11518811.jpg", desc: "843-acre green oasis at the heart of Manhattan with carriage rides, skating, rowboats and summer concerts." },
      { name: "Times Square", image: "https://wallpapercave.com/wp/i1hzk0i.jpg", desc: "Dazzling, neon-blazing commercial intersection at the heart of Manhattan's theatre and entertainment district." },
      { name: "Empire State Building", image: "https://upload.wikimedia.org/wikipedia/commons/1/10/Empire_State_Building_%28aerial_view%29.jpg", desc: "100-floor Art Deco skyscraper with observation decks offering breathtaking views across all five boroughs." },
      { name: "Brooklyn Bridge", image: "https://wallpapercave.com/wp/wp4597071.jpg", desc: "Iconic 1883 steel-cable suspension bridge connecting Manhattan to Brooklyn over the East River." },
      { name: "Metropolitan Museum of Art", image: "https://plus.unsplash.com/premium_photo-1706548911842-7162d4bd2c98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8TWV0cm9wb2xpdGFuJTIwTXVzZXVtJTIwb2YlMjBBcnR8ZW58MHx8fHwxNzc0NTA3MzYzfDA&ixlib=rb-4.1.0&q=80&w=1080", desc: "The largest museum in the Americas with 2 million works spanning the full sweep of human civilisation." },
      { name: "One World Observatory", image: "https://media.architecturaldigest.com/photos/6737aaa5734469e342791405/2:3/w_1334,h_2001,c_limit/GettyImages-1303765955.jpg", desc: "102nd-floor observation deck of the Western Hemisphere's tallest skyscraper with stunning 360° views." },
      { name: "High Line Park", image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/High_Line_20th_Street_looking_downtown.jpg", desc: "Elevated linear garden built on a disused freight rail line winding through the Lower West Side." },
      { name: "Grand Central Terminal", image: "https://plus.unsplash.com/premium_photo-1661923092021-d4ad8d5d646d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8R3JhbmQlMjBDZW50cmFsJTIwVGVybWluYWx8ZW58MHx8fHwxNzc0NTA3MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080", desc: "Beaux-Arts architectural masterpiece with a stunning celestial ceiling constellation mural above the great hall." },
      { name: "Rockefeller Center", image: "https://i.pinimg.com/736x/c9/fa/13/c9fa1344916c5e6e9101463a86f0c227--rockefeller-center-manhattan-new-york.jpg", desc: "19-building Art Deco complex with the famous Top of the Rock observation deck and 70m Christmas tree." }
    ],
    foods: [
      { name: "New York–Style Pizza", image: "https://mma.prnewswire.com/media/2385684/New_York_Style_Pizza.jpg?p=publish", desc: "Huge, foldable thin-crust slices with tangy tomato sauce — the ultimate New York street-food experience." },
      { name: "NY Bagel with Lox", image: "https://newyorksimply.com/wp-content/uploads/2022/03/NYC-bagels-03923.jpg", desc: "Chewy water-boiled bagel with cream cheese, Nova smoked salmon, red onion, capers — a New York staple." },
      { name: "Pastrami on Rye", image: "http://4.bp.blogspot.com/-Ibpdymi9ypU/Uy1orQsWrjI/AAAAAAAADzY/SR6yuCaK8aA/s1600/Pastrami.jpg", desc: "Towering Jewish deli classic — layers of spiced, steamed pastrami piled on seeded rye at Katz's Deli." },
      { name: "New York Cheesecake", image: "https://i.pinimg.com/originals/66/be/b3/66beb32af2e5c9b3e98a4cb9ca21a240.jpg", desc: "Dense, ultra-creamy baked cheesecake on a graham cracker crust — famously rich, smooth and satisfying." },
      { name: "Dirty Water Hot Dog", image: "https://plus.unsplash.com/premium_photo-1765918653119-9560babd8fb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8aG90JTIwZG9nJTIwbmV3JTIweW9yayUyMHN0cmVldHxlbnwwfHx8fDE3NzQ1MDczNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080", desc: "Steamed frankfurter from a street cart, loaded with brown mustard, sauerkraut and onions in sweet sauce." },
      { name: "Cronuts", image: "https://i.pinimg.com/736x/23/d7/7a/23d77aa5dfb5aa725e7c25a4f79ea2ed.jpg", desc: "Flaky, layered hybrid of croissant and doughnut invented at Dominique Ansel Bakery — a viral NYC creation." }
    ]
  },
  {
    id: "spain",
    name: "Barcelona",
    country: "Spain",
    heroImage: "https://images.unsplash.com/photo-1464790719320-516ecd75af6c?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?q=80&w=1965&auto=format&fit=crop",
    description: "A sun-soaked Mediterranean city celebrated for Gaudí's surreal architecture, vibrant nightlife and world-class food.",
    places: [
      { name: "Sagrada Família", image: "https://i.pinimg.com/originals/36/7b/a2/367ba25ba1e7936f2ebe6c33521067e2.jpg", desc: "Gaudí's towering, extraordinary unfinished basilica — Spain's most visited monument, under construction since 1882." },
      { name: "Park Güell", image: "https://i.pinimg.com/736x/cf/fb/c4/cffbc4061b1838014e5be0f2f5428193.jpg", desc: "Whimsical UNESCO park of mosaic lizards, stone viaducts and the iconic undulating coloured terrace." },
      { name: "Casa Batlló", image: "https://thumbs.dreamstime.com/b/exterior-view-casa-batllo-barcelona-barcelona-spain-march-exterior-view-casa-batllo-barcelona-124326850.jpg", desc: "Gaudí's stunning organic ocean-themed façade on Passeig de Gràcia — the Block of Discord's masterpiece." },
      { name: "La Rambla", image: "https://onlybyland.com/wp-content/uploads/2025/09/Aerial-view-of-Costa-Brava-coastline-showing-the-best-beaches-in-Girona-with-turquoise-waters-500x383@2x.jpeg", desc: "Barcelona's lively 1.2km tree-lined promenade from Plaça Catalunya to the colourful La Boqueria market." },
      { name: "Gothic Quarter", image: "https://i.pinimg.com/originals/ce/57/6c/ce576c62b31b3d5aca6194364e5c2ac4.jpg", desc: "Labyrinthine medieval neighbourhood of Roman ruins, Gothic churches and narrow stone-paved alleyways." },
      { name: "La Boqueria Market", image: "https://cdn.pixabay.com/photo/2016/09/21/09/11/la-boqueria-1684364_960_720.jpg", desc: "Spectacular covered market overflowing with fresh produce, jamón, seafood tapas and vibrant local life." },
      { name: "Camp Nou", image: "https://plus.unsplash.com/premium_photo-1661964193258-b029086b4ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8Q2FtcCUyME5vdSUyMGJhcmNlbG9uYXxlbnwwfHx8fDE3NzQ1MDczNjh8MA&ixlib=rb-4.1.0&q=80&w=1080", desc: "Home of FC Barcelona — Europe's largest football stadium with 99,000 seats and one of sport's greatest atmospheres." },
      { name: "Barceloneta Beach", image: "https://plus.unsplash.com/premium_photo-1729865416963-b267f805bb19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8QmFyY2Vsb25ldGElMjBCZWFjaHxlbnwwfHx8fDE3NzQ1MDczNjl8MA&ixlib=rb-4.1.0&q=80&w=1080", desc: "The city's most popular sandy beach — crystal Mediterranean water, chiringuito bars and beach volleyball." },
      { name: "Palau de la Música Catalana", image: "https://i.pinimg.com/originals/01/3d/58/013d584c5d895003b2be586347d7421a.jpg", desc: "Modernista UNESCO-listed concert hall by Domènech i Montaner with a jaw-dropping stained glass rosette ceiling." },
      { name: "Montserrat Monastery", image: "https://www.gimmesomeoven.com/wp-content/uploads/2018/02/Montserrat.jpg", desc: "Spectacular mountaintop Benedictine abbey nestled in unique serrated rock formations overlooking Catalonia." }
    ],
    foods: [
      { name: "Paella Valenciana", image: "https://i.pinimg.com/originals/80/ac/a6/80aca6860f8e9c9a6cfcdf5927f4bf21.jpg?nii=t", desc: "Authentic saffron-infused rice with rabbit, chicken and green beans cooked outdoors over an open flame." },
      { name: "Tapas Selection", image: "https://c8.alamy.com/comp/HXPYP5/party-food-spanish-tapas-selection-HXPYP5.jpg", desc: "An assortment of small plates — patatas bravas, gambas al ajillo, albóndigas and Spanish tortilla." },
      { name: "Churros con Chocolate", image: "https://i.pinimg.com/originals/71/3c/89/713c8905f4352bb1d8cb518bf8ca2eab.jpg", desc: "Long ridged fried-dough sticks served with a cup of intensely thick Spanish hot dark chocolate for dunking." },
      { name: "Patatas Bravas", image: "https://gocarbarcelona.com/wp-content/uploads/2024/04/Barcelona-Top-5-Patatas-Bravas-El58.jpg", desc: "Crispy fried potato cubes smothered in a spicy tomato brava sauce and drizzled with garlic aioli." },
      { name: "Jamón Ibérico", image: "https://i.pinimg.com/originals/39/ec/91/39ec917c21a5f5e387445ad5714b2673.jpg", desc: "Paper-thin slices of air-cured acorn-fed Iberian ham — Spain's most prized delicacy, deeply savoury." },
      { name: "Pan con Tomate", image: "https://i.pinimg.com/originals/14/e6/f3/14e6f36b3a1429e3cd76d3a2a5d7b2f0.jpg", desc: "Grilled bread rubbed with garlic and ripe tomato, finished with Catalan extra-virgin olive oil and sea salt." }
    ]
  }
];
