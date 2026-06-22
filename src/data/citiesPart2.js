// USED PHOTO IDs (continuation from Part 1 - no repeats allowed):
// India places: 1587474260 1591018653 1595166687 1564920653 1613599476 1590050858 1625917036 1545569341 1599409636 1610536027
// India foods: 1603894584 1626132647 1563379091 1601050690 1599487405 1624896740
// China places: 1508804185 1562802378 1547700055 1584464491 1499781350 1501493937 1518349619 1560714741 1544085701 1388 (old)
// China foods: 1621875001 1563245372 1582260654 1622483867 1585032226 1616149257
// Australia places: 1528072164 1516002666 1507525428 1534570020 1549422026 1524823101 1573655615 1510411306 1498644026 1546412414
// Australia foods: 1525351484 1541167760 1490645935 1519619091 1551024601 1558961363
// Brazil places: 1540162875 1519046904 1589786742 1464422759 1620803323 1505295717 1526512340 1533676802 1535868463 1561715276
// Brazil foods: 1595188804 1625376410 1555939594 1557612985 1615822606 1616053335
// UK places: 1529655683 1513635269 1590059390 1505761671 1563829031 1564412503 1486299267 1539436602 1543781745 1555396273
// UK foods: 1595304620 1550507992 1476124369 1571066811 1575314895 1571066601

export const citiesPart2 = [
  {
    id: "india",
    name: "Delhi",
    country: "India",
    heroImage: "https://cdn.pixabay.com/photo/2020/02/02/17/23/travel-4813653_1280.jpg",
    cardImage: "https://cdn.pixabay.com/photo/2020/02/02/17/23/travel-4813653_1280.jpg",
    description: "India's capital is a layered tapestry of Mughal monuments, colonial boulevards, bustling bazaars and legendary spiced street food.",
    places: [
      { name: "Red Fort", image: "https://i.pinimg.com/736x/7f/d1/0e/7fd10e573fd79a2d206ccb0909129440.jpg", desc: "Sprawling 17th-century Mughal fortress of red sandstone built by Emperor Shah Jahan — a UNESCO World Heritage Site." },
      { name: "India Gate", image: "https://i.pinimg.com/originals/80/a4/09/80a4092e54052bf1b7e65d3e371160b3.jpg", desc: "42m war memorial arch on Kartavya Path dedicated to 82,000 Indian soldiers killed in World War I." },
      { name: "Qutub Minar", image: "https://i.pinimg.com/736x/0f/4c/f4/0f4cf40f66660fca1b46e3c2e536c2fe.jpg", desc: "World's tallest brick minaret at 73m, an inscribed Islamic monument built in 1193 — UNESCO Heritage Site." },
      { name: "Humayun's Tomb", image: "https://thumbs.dreamstime.com/b/delhi-india-landscape-hdr-architecture-humayuns-tomb-delhi-142591120.jpg", desc: "Majestic 1572 Mughal garden-tomb that directly inspired the design of the Taj Mahal." },
      { name: "Jama Masjid", image: "https://i.pinimg.com/originals/93/e1/18/93e118c2b54b48cd887adf2e15e0335b.jpg", desc: "India's largest mosque built by Shah Jahan, with soaring minarets and space for 25,000 worshippers." },
      { name: "Akshardham Temple", image: "https://i.pinimg.com/736x/54/9e/00/549e00331231c21381daa0d2e95b90de.jpg", desc: "Modern masterpiece of Rajasthani and Gujarati craftsmanship with 234 ornate carved pillars." },
      { name: "Chandni Chowk", image: "https://i.pinimg.com/originals/47/7d/ea/477dea5a2c75365886e143f12313a7c6.jpg", desc: "Old Delhi's vibrant 400-year-old market of spice merchants, street food and wedding jewellery lanes." },
      { name: "Lodhi Gardens", image: "https://i.pinimg.com/474x/f9/e2/18/f9e21846ac729e4d57d4a39906469f5f.jpg", desc: "Tranquil 90-acre park with 15th-century Sayyid and Lodhi dynasty tombs set among rose gardens." },
      { name: "National Museum of India", image: "https://i.pinimg.com/736x/79/2f/cd/792fcd55f0538d1a0ccf13e0e7bfb314.jpg", desc: "India's premier museum housing over 200,000 artefacts spanning the entire 5,000-year sweep of Indian history." },
      { name: "Rashtrapati Bhavan", image: "https://wallpapercave.com/wp/wp6515569.jpg", desc: "Spectacular 340-room palace of the President of India, combining Mughal and classical European architecture." }
    ],
    foods: [
      { name: "Butter Chicken (Murgh Makhani)", image: "https://foodmoodgurgaon.com/wp-content/uploads/2024/11/Butter-Chicken-Murgh-Makhani_-The-Ultimate-Guide-to-Indias-Iconic-Dish.jpg", desc: "Tender tandoor-grilled chicken tikka simmered in a luxuriously creamy, mildly spiced tomato-butter sauce." },
      { name: "Chole Bhature", image: "https://i.pinimg.com/736x/16/c2/23/16c2230301e6aa53a88afaa35b3a1b23.jpg", desc: "Delhi's iconic breakfast — spicy tangy chickpeas served with giant golden puffed fried leavened bread." },
      { name: "Biryani", image: "https://b.zmtcdn.com/data/pictures/chains/7/21226377/6ee6ae73e2142ee02b8bdd2dc2746ce7.jpg", desc: "Aromatic basmati rice slow-cooked with whole spices, saffron and tender lamb or chicken in sealed pot." },
      { name: "Samosa", image: "https://img.freepik.com/premium-photo/samosa-indian-food-samosa-fast-food-samosa-plate-dark-background_1084608-2383.jpg", desc: "Crispy deep-fried pyramid pastry stuffed with spiced mashed potatoes, peas and chopped coriander." },
      { name: "Paneer Tikka", image: "https://i.pinimg.com/736x/fe/48/0e/fe480e6c40cce75728d657a5ccbdb74c.jpg", desc: "Fresh cottage cheese marinated in spiced yogurt, threaded on skewers and grilled in a clay tandoor oven." },
      { name: "Gulab Jamun", image: "https://wallpapercave.com/wp/wp2157160.jpg", desc: "Spongy khoya milk-solid balls deep-fried golden and soaked in a fragrant rose-cardamom sugar syrup." }
    ]
  },
  {
    id: "china",
    name: "Beijing",
    country: "China",
    heroImage: "https://images.unsplash.com/photo-1547700055-b61cacebece9?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=2070&auto=format&fit=crop",
    description: "China's imperial capital blends the Great Wall, majestic palaces, Confucian temples and a buzzing modern metropolis.",
    places: [
      { name: "Great Wall — Mutianyu", image: "https://i.pinimg.com/736x/28/e8/d5/28e8d58fa42e1cf0b57ac30f631d6ae4.jpg", desc: "One of the most dramatic accessible sections of the 21,196km Great Wall, stretching across mountain ridges." },
      { name: "Forbidden City", image: "https://i.pinimg.com/736x/d8/6f/03/d86f031518a4ce74cdcfe3981394c5d8.jpg", desc: "The world's largest ancient palace complex — 980 buildings across 180 acres, home to 24 Ming-Qing emperors." },
      { name: "Temple of Heaven", image: "https://i.pinimg.com/736x/64/7f/49/647f49f2880ed3867ada7e17a4749e58.jpg", desc: "Magnificent 15th-century complex where Ming and Qing emperors prayed for good harvests at winter solstice." },
      { name: "Tiananmen Square", image: "https://i.pinimg.com/736x/a6/c8/ca/a6c8caa339480bab8281a73370522dbb.jpg", desc: "One of the world's biggest public squares at 440,000 sqm — the symbolic heart of modern China." },
      { name: "Yonghe Lama Temple", image: "https://i.pinimg.com/736x/dc/27/27/dc27277ac6c1bd85afa4d7e5d21405dc.jpg", desc: "Beijing's most important Tibetan Buddhist temple, with a 26m sandalwood statue of Maitreya inside." },
      { name: "Summer Palace", image: "https://i.pinimg.com/474x/be/f1/21/bef12135ffced15b4426b2913312a875.jpg", desc: "Imperial garden paradise with Kunming Lake, Longevity Hill and the scenic 728m marble Long Corridor." },
      { name: "798 Art Zone", image: "https://www.chinaeducationaltours.com/media/image/2019-06/15597272145563.jpg", desc: "Vibrant contemporary arts district in a cluster of decommissioned 1950s East German-designed factories." },
      { name: "Beihai Park", image: "https://media.istockphoto.com/id/897729940/photo/in-the-beihai-park-in-beijing-china.jpg?s=612x612&w=0&k=20&c=eEFB7Vvseqi6DW0fB9monyRLWkXlDhBuF3Y88CiNgpY=", desc: "China's oldest imperial garden, built in the 10th century — a serene lake with White Dagoba on Jade Islet." },
      { name: "Nanluoguxiang Hutong", image: "https://thumbs.dreamstime.com/b/beijing-china-jan-nanluoguxiang-most-poppular-one-oldest-site-hutong-now-s-combination-traditional-174096184.jpg", desc: "800-year-old alley neighbourhood with independent cafés, craft shops and traditional grey-tile courtyard houses." },
      { name: "Olympic Bird's Nest Stadium", image: "https://i.pinimg.com/originals/14/af/09/14af097ab0acde5b53883e275779ee02.jpg", desc: "Iconic wrapping lattice steel stadium by Herzog & de Meuron — the centrepiece of the 2008 Beijing Olympics." }
    ],
    foods: [
      { name: "Peking Duck", image: "https://images.rove.me/w_1920,q_85/rxwkf65rutoheyua8jxh/beijing-peking-duck.jpg", desc: "Ceremonially carved lacquered roast duck with crispy skin rolled in pancakes with hoisin, scallion and cucumber." },
      { name: "Potsticker Dumplings (Guotie)", image: "https://i.pinimg.com/736x/e2/49/ed/e249edac8362cb99526c82faad6b6e74.jpg", desc: "Pan-fried crescent dumplings with a golden crispy base, soft top and juicy pork-ginger-cabbage filling." },
      { name: "Hot Pot (Huoguo)", image: "https://i.pinimg.com/originals/54/d3/c5/54d3c59a7ebc73ed88de87805215ad21.jpg", desc: "Simmering spicy broth at the table into which you dip paper-thin beef, tripe, tofu and leafy greens." },
      { name: "Xiaolongbao (Soup Dumplings)", image: "https://i.pinimg.com/736x/59/16/2a/59162a28278302aadd1e469812f39371.jpg", desc: "Delicate pleated steamed buns bursting with hot seasoned pork broth when you bite through the skin." },
      { name: "Beijing Zhajiangmian", image: "https://i.pinimg.com/736x/fd/24/b3/fd24b38bdbf8337d9fe84dfcbfa82fd6.jpg", desc: "Hand-pulled wheat noodles topped with salty fermented black bean–pork sauce and fresh julienned cucumbers." },
      { name: "Tanghulu", image: "https://i.pinimg.com/originals/81/9a/bc/819abc0aa76e3effc602aef5ac92a828.jpg", desc: "Bright red glossy candied hawthorn or strawberry fruits on a bamboo skewer — the iconic Beijing street snack." }
    ]
  },
  {
    id: "australia",
    name: "Sydney",
    country: "Australia",
    heroImage: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1528072164453-f4e8ef0d475a?q=80&w=2071&auto=format&fit=crop",
    description: "A sun-drenched harbour city where a world-famous opera house, golden beaches and relaxed café culture combine seamlessly.",
    places: [
      { name: "Sydney Opera House", image: "https://i.pinimg.com/736x/1e/3c/07/1e3c07d8b4ebc664575786be0fed6278.jpg", desc: "Jorn Utzon's UNESCO-listed shell-vaulted masterpiece on Bennelong Point — one of architecture's greatest buildings." },
      { name: "Sydney Harbour Bridge", image: "https://cdn.pixabay.com/photo/2024/04/17/11/39/sydney-harbour-bridge-8701969_1280.jpg", desc: "The world's largest steel arch bridge — daring BridgeClimbers can scale to the 134m summit for epic views." },
      { name: "Bondi Beach", image: "https://i.pinimg.com/originals/fb/47/7e/fb477e4161df41d36ea728ddf355819f.jpg", desc: "Australia's most famous golden crescent beach with consistent surf, beachside cafés and seasonal events." },
      { name: "Taronga Zoo", image: "https://i.pinimg.com/originals/69/b2/6c/69b26c9256e9b807a9c02e98784ac246.jpg?nii=t", desc: "Renowned zoo set on harbour hillside slopes with 4,000 animals, koalas and a scenic ferry commute." },
      { name: "Darling Harbour", image: "https://www.darlingharbour.com/getmedia/ff45dc74-b10e-4cd9-955f-1b94e110971a/dh-xmas-hero-image-web.jpg?width=1536", desc: "Revitalised waterfront precinct with SEA LIFE Aquarium, WILD LIFE Sydney Zoo and alfresco restaurants." },
      { name: "Royal Botanic Garden", image: "https://live.staticflickr.com/65535/48193497766_b3c57e46bd_b.jpg", desc: "Established in 1816 on Farm Cove, this 30-hectare garden wraps beautiful harbour foreshore near the Opera House." },
      { name: "The Rocks", image: "https://offloadmedia.feverup.com/secretsydney.com/wp-content/uploads/2023/07/13224639/the-rocks-christmas-market-2022.jpg", desc: "Sydney's original sandstone colonial settlement with heritage pubs, weekend markets and cobblestoned laneways." },
      { name: "Blue Mountains", image: "https://images.hdqwalls.com/wallpapers/blue-mountains-landscape-perfection-lf.jpg", desc: "UNESCO-listed wilderness an hour from Sydney — dramatic cliffs, waterfalls, The Three Sisters and giant gorges." },
      { name: "Manly Beach & Ferry", image: "https://www.sydneytoptours.com/blog/wp-content/uploads/2023/02/Manly-Beach-Sydney-1024x640-1024x585.jpg", desc: "Relaxed ocean beach reached on the iconic 30-minute Manly Ferry past the entire beautiful harbour." },
      { name: "Cockatoo Island", image: "https://media.istockphoto.com/id/466044409/photo/cockatoo-island-campground.jpg?s=612x612&w=0&k=20&c=KVSXWXFELsfOCENtj54ahbCquZTWii3F13QvBj-gGbg=", desc: "UNESCO-listed island in the upper harbour with convict-era ruins, industrial heritage and glamping." }
    ],
    foods: [
      { name: "Smashed Avo Toast", image: "https://www.otr.com.au/wp-content/uploads/2025/09/Smashed-Avo-on-Toast-1.png", desc: "Australia's most beloved brunch — crushed avocado with feta, chilli flakes and lemon on thick sourdough." },
      { name: "Flat White Coffee", image: "https://static.vecteezy.com/system/resources/previews/030/665/792/non_2x/coffee-with-white-background-high-quality-ultra-hd-free-photo.jpg", desc: "Australia's signature espresso creation — strong ristretto base with perfectly microfoamed steamed milk." },
      { name: "Meat Pie", image: "https://i.pinimg.com/originals/3b/f0/f5/3bf0f5eaf6680bce03279e7ede9b3bae.jpg", desc: "Hand-sized golden pastry case filled with rich minced beef or slow-cooked steak, sold at every stadium." },
      { name: "Barramundi", image: "https://api.photon.aremedia.net.au/wp-content/uploads/sites/4/2023/08/1692152554356_hero-crispy-skin-barramundi-scaled.jpg?fit=2560%2C2133", desc: "Australia's premium native silver perch pan-seared to golden perfection with crispy skin and fresh lemon." },
      { name: "Lamingtons", image: "http://humblesydney.com/cdn/shop/files/HumbleCatering-May24-10_1024x.jpg?v=1723081731", desc: "Squares of sponge cake dipped in chocolate sauce and rolled in desiccated coconut — the national cake." },
      { name: "Tim Tam Slam", image: "https://theaustralianfoodshop.com/wp-content/uploads/2025/09/Tim-Tam-Slam-Gift-Box-Hamper-Large.jpg", desc: "Australia's favourite chocolate biscuit used as a straw for hot coffee — a biscuit ritual every Australian knows." }
    ]
  },
  {
    id: "brazil",
    name: "Rio de Janeiro",
    country: "Brazil",
    heroImage: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?q=80&w=2098&auto=format&fit=crop",
    description: "The Cidade Maravilhosa — samba, Carnival, world-class beaches and dramatic mountains at every turn.",
    places: [
      { name: "Christ the Redeemer", image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Rio_de_Janeiro_-_Cristo_Redentor_01.jpg", desc: "38m Art Deco statue of Jesus with outstretched arms at 710m atop Corcovado Mountain — a New 7 Wonders choice." },
      { name: "Copacabana Beach", image: "https://i.pinimg.com/736x/c8/63/bd/c863bde158427f80a0c487d23984cca0.jpg", desc: "Iconic 4km crescent of golden sand with a mosaic promenade — the world's most famous urban beach." },
      { name: "Sugarloaf Mountain", image: "https://i.pinimg.com/736x/31/ca/10/31ca10469698c58cb373db376f61eb5f.jpg", desc: "396m granite monolith at the entrance to Guanabara Bay — two cable car rides to breathtaking panoramas." },
      { name: "Ipanema Beach", image: "https://i.pinimg.com/736x/19/c7/19/19c719bafc672d504945106af873eec2.jpg", desc: "Rio's trendiest beach immortalised in 'The Girl from Ipanema' — famous for golden sunsets and beach football." },
      { name: "Escadaria Selarón", image: "https://static.wixstatic.com/media/e807bd_d4be0e1a520b44afae3d4517c7c9bcd1~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e807bd_d4be0e1a520b44afae3d4517c7c9bcd1~mv2.jpg", desc: "215 vivid mosaic steps created over 23 years by Chilean artist Jorge Selarón — a free-entry Lapa icon." },
      { name: "Tijuca National Park", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBOqZNGIBWvQFttfwbz5m3xkRregOvevM09ICN0H0mFEuojGIoVvDtbDqT&s=10", desc: "The world's largest urban rainforest — 32km² of hiking trails, waterfalls and exotic wildlife inside the city." },
      { name: "Maracanã Stadium", image: "https://i.pinimg.com/originals/35/58/07/3558073aaa38e206eaa32611ad39fb6d.jpg?nii=t", desc: "One of football's most sacred temples — 78,838-capacity stadium that hosted the 1950 and 2014 World Cup Finals." },
      { name: "Santa Teresa", image: "https://img.freepik.com/premium-photo/neighborhood-santa-teresa-seen-from-downtown-rio-de-janeiro-brazil_63139-1027.jpg", desc: "Artistic hilltop neighbourhood of 19th-century mansions, cobblestone lanes, bonde trams and samba bars." },
      { name: "Jardim Botânico", image: "https://visitrio.com.br/wp-content/uploads/2024/10/jardimbotanicodoriodejaneiro.jpg", desc: "Spectacular botanical garden with a 140-hectare rainforest section and avenue of towering imperial palms." },
      { name: "Lapa Arches", image: "https://i.pinimg.com/736x/08/ff/18/08ff181ceac7f0d252c2a925da498aea.jpg", desc: "18th-century Roman-style aqueduct arches at the beating heart of Rio's legendary samba nightlife district." }
    ],
    foods: [
      { name: "Feijoada", image: "https://nowinrio.com/wp-content/uploads/2023/06/Brazilian-Feijoada-1024x695.jpg", desc: "Brazil's national dish of slow-braised black bean stew with pork ribs, smoked sausage and salted beef." },
      { name: "Pão de Queijo", image: "https://bakingrecipes.net/wp-content/uploads/2025/09/teamgreen1001_httpss.mj_.runiqdmxniRNcA_An_ultra-close-up_AND__35473a59-baef-45cf-9f4d-b0dde79e2181_3.png", desc: "Addictively chewy baked cheese puff balls made with cassava tapioca flour — warm from the oven is heaven." },
      { name: "Brazilian Churrasco", image: "https://img.restaurantguru.com/ce30-Rei-do-Churrasco-Rio-de-Janeiro-meat.jpg", desc: "The sacred ritual of skewered meats roasted over hardwood charcoal — picanha, linguiça and chicken hearts." },
      { name: "Açaí Bowl", image: "https://i.pinimg.com/564x/e0/f5/07/e0f5079df203c6aef0ac253ed4155a97.jpg", desc: "Thick frozen Amazonian purple berry blended to a sorbet consistency and layered with granola, banana and honey." },
      { name: "Moqueca de Camarão", image: "https://travelandmunchies.com/wp-content/uploads/2023/01/IMG_0437-scaled.jpg", desc: "Fragrant Bahian shrimp stew in coconut milk with dendê palm oil, tomatoes and fresh coriander." },
      { name: "Brigadeiro", image: "https://i.pinimg.com/736x/2b/50/9a/2b509a6ac5a1c0abaad5023e31063e8f.jpg", desc: "Beloved Brazilian chocolate fudge truffles made from condensed milk and butter, rolled in chocolate sprinkles." }
    ]
  },
  {
    id: "uk",
    name: "London",
    country: "UK",
    heroImage: "https://england2018.weebly.com/uploads/9/5/6/8/95683876/london_orig.jpg",
    cardImage: "https://i.pinimg.com/736x/f2/5c/b9/f25cb9e0aa17475da8aabfdb17cac4bf.jpg",
    description: "A world capital layered with royal history, world-class museums, a thriving arts scene and 300 languages spoken across its boroughs.",
    places: [
      { name: "Big Ben & Parliament", image: "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?q=80&w=2070&auto=format&fit=crop", desc: "Elizabeth Tower's iconic neo-Gothic clock chimes over the Palace of Westminster — the symbol of British democracy." },
      { name: "London Eye", image: "https://images4.alphacoders.com/132/1321984.jpeg", desc: "Giant 135m observation wheel on the South Bank with 32 glass pods and sweeping Thames panoramas." },
      { name: "Tower of London", image: "https://i.pinimg.com/564x/f0/d5/0a/f0d50a33c7b04855e0855bf19c0e008b.jpg", desc: "Nine centuries of royal history — fortress, palace, prison and home to the sparkling Crown Jewels." },
      { name: "Tower Bridge", image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=2070&auto=format&fit=crop", desc: "Victorian Gothic bascule bridge with twin towers and a 42m high glass walkway above the River Thames." },
      { name: "Buckingham Palace", image: "https://www.baltana.com/files/wallpapers-29/Buckingham-Palace-Wallpaper-HD-98551.jpg", desc: "The British Monarch's official London residence — home to the Changing of the Guard ceremony at 11am." },
      { name: "British Museum", image: "https://wallpapercave.com/wp/wp10916309.jpg", desc: "Free museum housing 8 million artefacts spanning every civilisation — including the Rosetta Stone." },
      { name: "Hyde Park", image: "https://wallpapercave.com/wp/wp9925179.jpg", desc: "350-acre Royal Park with the Serpentine Lake, Diana Memorial Fountain and Speaker's Corner." },
      { name: "Westminster Abbey", image: "https://cms.througheternity.com/upload/CONF83/20230110/westminster_abbey_jubilee_gallery.jpg", desc: "Gothic royal church of coronations, royal weddings, burials of Newton, Darwin and Dickens." },
      { name: "The Shard", image: "https://www.twinfm.com/assets/uploaded/images/news/dboxepa1ushero-city-cluster-1-wecompresscom.jpg", desc: "Europe's tallest glass skyscraper at 309.6m with dizzying 360° observation decks across floors 68–72." },
      { name: "Camden Market", image: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Camden_markets_entrance.JPG", desc: "Alternative north London hub of global street food, vintage fashion, live music and creative independent stalls." }
    ],
    foods: [
      { name: "Fish and Chips", image: "https://i.pinimg.com/originals/0d/05/ea/0d05ea5cb352ba881067605fc234832c.jpg", desc: "Crispy beer-battered cod or haddock with thick-cut chips — best with malt vinegar and mushy peas." },
      { name: "Full English Breakfast", image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Full_English_breakfast_%28cropped%29.jpg", desc: "The great British fry-up: back bacon, eggs, sausages, baked beans, black pudding, mushrooms and toast." },
      { name: "Sunday Roast", image: "https://i.pinimg.com/originals/88/2c/fe/882cfe0561a2247e91c491022694f315.jpg", desc: "Sacred British institution — roast beef with roasties, Yorkshire pudding, horseradish and seasonal vegetables." },
      { name: "Afternoon Tea", image: "https://cdn.tatlerasia.com/tatlerasia/i/2023/04/11184819-tea_cover_1599x1091.jpg", desc: "Tiered spread of finger sandwiches, warm scones with clotted cream and jam, and pastel-iced cakes with Earl Grey." },
      { name: "Bangers and Mash", image: "https://t4.ftcdn.net/jpg/03/94/91/41/360_F_394914176_S58zkN5GUD60ppJ8e19b1qaWy6BtkX62.jpg", desc: "Caramelised-onion gravy-smothered pork sausages on a cloud of buttery mashed potato — British comfort food." },
      { name: "Sticky Toffee Pudding", image: "https://www.scrumptiously.com/wp-content/uploads/2023/04/StickyToffeePudding.webp", desc: "Moist sponge cake loaded with dates, drenched in hot toffee sauce and served with clotted cream or custard." }
    ]
  }
];
