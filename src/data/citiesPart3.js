// USED PHOTO IDs (continuation - no repeats allowed across all parts):
// Mexico places: 1518105779 1568002961 1565372195 1556742049 1564013799 1565349523 1527482797 1565277474 1569049423 1555881401
// Mexico foods: 1551504734 1546069901 1608477816 1565557613 1599974579 1574484284
// Dubai places: 1512453979 1546412415 1511739001 1526413232 1520250497 1571771706 1542838133 1557238477 1569049424 1501493938
// Dubai foods: 1561731216 1563379092 1588195538 1560093951 1575166241 1563805042
// Canada places: 1507992781 1566127445 1511690078 1550567958 1555396274 1582967784 1535615570 1487170118 1518605368 1534430481
// Canada foods: 1580216667 1481070415 1598139994 1558961364 1624371414 1587508092
// Bangkok places: 1563492065 1508009603 1528181304 1552465011 1519451241 1549488497 1504917595 1516802273 1519451242 1516802274
// Bangkok foods: 1559314809 1548943487 1554750772 1529543544 1565557614 1569718213
// Buenos Aires places: 1589909202 1519677584 1612294037 1544085702 1566127446 1604999334 1610015509 1535868464 1561561 1533676803
// Buenos Aires foods: 1555939595 1536782360 1571239011 1615823107 1616053336 1569864359

export const citiesPart3 = [
  {
    id: "mexico",
    name: "Mexico City",
    country: "Mexico",
    heroImage: "https://w0.peakpx.com/wallpaper/479/120/HD-wallpaper-mexico-city-architecture-architecture-mexico-mexico-city-buildings-cityscapes.jpg",
    cardImage: "https://w0.peakpx.com/wallpaper/479/120/HD-wallpaper-mexico-city-architecture-architecture-mexico-mexico-city-buildings-cityscapes.jpg",
    description: "CDMX: the world's greatest mega-city where Aztec pyramids, Diego Rivera murals and vibrant street-food culture electrify every boulevard.",
    places: [
      { name: "Zócalo (Plaza de la Constitución)", image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=2070&auto=format&fit=crop", desc: "One of the world's largest city squares, flanked by the Metropolitan Cathedral and the historic National Palace." },
      { name: "Teotihuacán Pyramids", image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/2020-02-11_Teotihuacan_la_Avenida_de_los_Muertos_y_la_Pir%C3%A1mide_del_Sol.jpg", desc: "Ancient 'City of the Gods' 50km from CDMX — the colossal Pyramid of the Sun was built around 100 AD." },
      { name: "Palacio de Bellas Artes", image: "https://i.pinimg.com/736x/e6/fa/6e/e6fa6e12621fd50573b5aff4a3dd7cfc.jpg", desc: "White marble Art Nouveau and Art Deco cultural palace featuring priceless Diego Rivera murals inside." },
      { name: "Xochimilco Canals", image: "https://thumbs.dreamstime.com/b/trajineras-en-xochimilco-2783804.jpg", desc: "UNESCO pre-Hispanic canal system where colourful trajinera gondolas drift past floating gardens (chinampas)." },
      { name: "Frida Kahlo's Blue House", image: "https://i.pinimg.com/736x/da/a2/30/daa23096ecb12b9c143f7b1b1cf407e7.jpg", desc: "La Casa Azul in Coyoacán — the birthplace and home of Mexico's most iconic artist, preserved as a museum." },
      { name: "Chapultepec Park & Castle", image: "https://images.pexels.com/photos/18560007/pexels-photo-18560007.jpeg?cs=srgb&dl=pexels-evoking-ephemerality-222334091-18560007.jpg&fm=jpg", desc: "One of the world's largest urban parks with Chapultepec Castle, the National Anthropology Museum and a zoo." },
      { name: "Paseo de la Reforma", image: "https://i.pinimg.com/736x/f7/63/04/f7630440cd0f229178608f4a4b0f1782.jpg", desc: "Tree-lined grand boulevard with Diana the Huntress roundabout, the Angel of Independence and skyscrapers." },
      { name: "Basilica de Guadalupe", image: "https://i.pinimg.com/736x/6f/9f/38/6f9f3835ded3a6dad69c57aa4f308ed7.jpg", desc: "Latin America's most visited pilgrimage site housing the cloak bearing the image of the Virgin of Guadalupe." },
      { name: "Coyoacán Neighbourhood", image: "https://i0.wp.com/audeladupaysage.com/wp-content/uploads/2025/06/Coyoacan_2.jpg?fit=1440%2C1022&ssl=1", desc: "Bohemian colonial neighbourhood of coloured houses, cobblestone plazas and quiet leafy streets." },
      { name: "Museo Nacional de Antropología", image: "https://i.pinimg.com/564x/e7/4f/31/e74f31fadd2f0c099eb1142790275633.jpg", desc: "World-class museum with the Aztec Sun Stone and priceless artefacts from seven pre-Columbian cultures." }
    ],
    foods: [
      { name: "Tacos al Pastor", image: "https://i.pinimg.com/736x/84/b8/27/84b8271353d6cddab8db6cdf8465b954.jpg", desc: "Crispy spit-roasted pork shaved to order into corn tortillas with pineapple, coriander and salsa verde." },
      { name: "Guacamole", image: "https://i.pinimg.com/736x/ea/a1/10/eaa11052859f7d2ec6a27de0e649d975.jpg", desc: "Freshly mashed Hass avocados with lime, tomato, red onion, jalapeño and coriander — tableside in a molcajete." },
      { name: "Tamales", image: "https://i.pinimg.com/736x/cd/44/9f/cd449f5929f0284747201b304bd7d65e.jpg", desc: "Masa corn dough stuffed with pork in mole or rajas con queso, wrapped in corn husks and steam-cooked." },
      { name: "Chiles en Nogada", image: "https://i.pinimg.com/736x/b4/c7/41/b4c7415a519c8b9be37253c294883ac3.jpg", desc: "Mexico's patriotic dish of stuffed pocket chiles in walnut cream sauce, garnished with pomegranate seeds." },
      { name: "Enchiladas Verdes", image: "https://i.pinimg.com/originals/09/71/fe/0971fee39b81835f5bc787b337bb1667.jpg", desc: "Soft corn tortillas rolled around chicken, drenched in bright tomatillo salsa verde and topped with crema." },
      { name: "Elotes & Esquites", image: "https://i.pinimg.com/736x/9d/a6/d6/9da6d6a615089a0b7b0b586d2b64284e.jpg", desc: "Chargrilled whole corn slathered with mayo, chilli powder, cotija cheese and lime — Mexico's street king." }
    ]
  },
  {
    id: "uae",
    name: "Dubai",
    country: "UAE",
    heroImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
    description: "A city of record-breakers — where the world's tallest tower, man-made islands and 7-star hotels push what is possible.",
    places: [
      { name: "Burj Khalifa", image: "https://upload.wikimedia.org/wikipedia/fr/b/b0/Burj_Khalifa.JPG", desc: "The world's tallest building at 829.8m with observation decks on floors 124 and 148 above the clouds." },
      { name: "Palm Jumeirah", image: "https://c4.wallpaperflare.com/wallpaper/35/462/475/panorama-dubai-dubai-uae-wallpaper-preview.jpg", desc: "Iconic artificial palm-tree-shaped archipelago — one of the great engineering feats of the 21st century." },
      { name: "Dubai Mall & Fountain", image: "https://img.freepik.com/premium-photo/dubais-iconic-attractions-including-dubai-fountain-dubai-mall-draw-millions-visitors_1222259-236.jpg?semt=ais_hybrid&w=740&q=80", desc: "The world's biggest mall with 1,200 stores, an aquarium, ice rink and the stunning Dubai Fountain outside." },
      { name: "Burj Al Arab Hotel", image: "https://images.unsplash.com/photo-1546412414-e1885259563a?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", desc: "The world's only 7-star hotel, built on its own artificial island and shaped like a billowing dhow sail." },
      { name: "Dubai Marina", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop", desc: "A 3km artificial canal flanked by 200 gleaming skyscrapers, waterside restaurants and luxury hotels." },
      { name: "Dubai Frame", image: "https://img.freepik.com/premium-photo/dubai-frame-zabeel-park-dubai_78361-13999.jpg", desc: "Giant 150m picture-frame structure with glass sky bridge framing old and new Dubai simultaneously." },
      { name: "Gold Souk — Deira", image: "https://static.vecteezy.com/system/resources/thumbnails/046/427/774/small/treasures-of-istanbul-a-dazzling-display-of-handmade-gold-jewelry-photo.jpg", desc: "Dazzling traditional covered market in Deira where 300+ retailers display over 10 tonnes of gold jewellery daily." },
      { name: "Dubai Miracle Garden", image: "https://images.unsplash.com/photo-1588314941393-af1c493f345c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWlyYWNsZSUyMGdhcmRlbnxlbnwwfHwwfHx8MA%3D%3D", desc: "World's largest natural flower garden with 150 million blooms shaped into cars, castles and Smurfs." },
      { name: "Al Fahidi Historic District", image: "https://www.shutterstock.com/image-photo/dusk-al-fahidi-historical-neighbourhood-600nw-2446366215.jpg", desc: "Dubai's oldest neighbourhood of coral-and-gypsum wind-tower houses, galleries and the Dubai Museum." },
      { name: "Dubai Creek Abra Ride", image: "https://images.pexels.com/photos/31357887/pexels-photo-31357887/free-photo-of-traditional-abra-sailing-in-dubai-creek.jpeg", desc: "Charming 1 AED traditional wooden boat ride crossing the historic Creek between Bur Dubai and Deira." }
    ],
    foods: [
      { name: "Shawarma", image: "https://img.magnific.com/free-photo/side-view-chicken-roll-grilled-chicken-lettuce-cucumber-tomato-mayo-pita_141793-4849.jpg?semt=ais_hybrid&w=740&q=80", desc: "Thinly sliced marinated chicken or lamb shaved from a towering spit, wrapped in saj bread with garlic sauce." },
      { name: "Al Machboos", image: "https://img.magnific.com/free-psd/aromatic-mutton-biryani-with-fresh-garnish-black-bowl_84443-64690.jpg?semt=ais_hybrid&w=740&q=80", desc: "UAE's national dish of fragrant basmati rice slow-cooked with saffron, spices, loomi and tender lamb." },
      { name: "Luqaimat", image: "https://img.freepik.com/premium-photo/luqaimat-lokma-freshly-fried-lokma-piled-high-popular-middle-eastern-dessert_370405-651.jpg?w=360", desc: "Crunchy fried dough dumplings drenched in dark date syrup and sesame seeds — essential Ramadan food." },
      { name: "Hummus with Khubz", image: "https://i.pinimg.com/736x/33/43/5f/33435fc2d98922816fce59997cc2c001.jpg", desc: "Silky chickpea dip with tahini, olive oil and paprika served with warm khubz Arabic flatbread." },
      { name: "Harees", image: "https://i.pinimg.com/736x/8f/90/53/8f9053bd764569983a73c5975cecee84.jpg", desc: "Ancient Emirati slow-cookpot of cracked wheat and chicken or lamb blended to a porridge — pure comfort." },
      { name: "Camel Milk Ice Cream", image: "https://i.pinimg.com/736x/91/b7/81/91b7817aba25e5e974438e5d001ca5a1.jpg", desc: "Uniquely creamy artisanal ice cream made from camel milk — subtler, sweeter and lower in fat than cow's milk." }
    ]
  },
  {
    id: "canada",
    name: "Toronto",
    country: "Canada",
    heroImage: "https://images.unsplash.com/photo-1507992781348-310259076fe0?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?q=80&w=2070&auto=format&fit=crop",
    description: "Canada's largest city is a true multicultural mosaic — over 200 nationalities sharing world-class food, sport and culture.",
    places: [
      { name: "CN Tower", image: "https://upload.wikimedia.org/wikipedia/commons/9/96/Toronto_-_ON_-_Toronto_Harbourfront7.jpg", desc: "Iconic 553m freestanding tower with a breathtaking glass floor, EdgeWalk harness experience and 360 Restaurant." },
      { name: "Royal Ontario Museum", image: "https://images.unsplash.com/photo-1667903717735-d6c58672839f?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cm95YWwlMjBvbnRhcmlvJTIwbXVzZXVtfGVufDB8fDB8fHww", desc: "Canada's largest museum of world culture and natural history with Daniel Libeskind's dramatic Crystal expansion." },
      { name: "Distillery District", image: "https://i.pinimg.com/originals/f0/eb/a3/f0eba3faeacfecce5069bf9755bc7d06.jpg?nii=t", desc: "Pedestrian-only Victorian red-brick complex of galleries, artisan studios, microbreweries and restaurants." },
      { name: "Toronto Islands", image: "https://i.pinimg.com/originals/79/b5/e6/79b5e634d8bda6d098af2f026745a596.jpg?nii=t", desc: "15 car-free islands a short ferry ride from downtown with beaches, bike paths and city skyline panoramas." },
      { name: "Kensington Market", image: "https://i.pinimg.com/736x/5b/a4/89/5ba489dd3ca200a2bc83cc31c3c01f80.jpg", desc: "Eclectic bohemian neighbourhood of vintage clothing shops, multicultural street food and colourful murals." },
      { name: "Ripley's Aquarium of Canada", image: "https://i.pinimg.com/736x/0a/6c/75/0a6c753e5ec6560db8d990ec866559ae.jpg", desc: "Touring a 97m underwater walkway through a shark and sawfish tank is an unforgettable Toronto experience." },
      { name: "Casa Loma", image: "https://i.pinimg.com/474x/95/9d/ae/959dae2b2af5c76f06f68af8b89dc64a.jpg", desc: "98-room Gothic Revival castle with genuine secret passages, stables, towers and sweeping city views." },
      { name: "High Park", image: "https://i.pinimg.com/originals/32/89/29/328929ed582d8d75080e5652ca175f7b.jpg?nii=t", desc: "400-acre park with cherry blossom groves, a free zoo, Grenadier Pond and trails through ravine forest." },
      { name: "Hockey Hall of Fame", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Hockey_Hall_of_Fame_IMG_0758_%2820740956541%29.jpg/1280px-Hockey_Hall_of_Fame_IMG_0758_%2820740956541%29.jpg", desc: "Hockey's most hallowed shrine in a former bank — home of the Stanley Cup that every player dreams of lifting." },
      { name: "St. Lawrence Market", image: "https://upload.wikimedia.org/wikipedia/commons/5/5b/St_Lawerence_South_Market_Exterior_202112.jpg", desc: "Historic 1800s market hall repeatedly voted the world's best food market — famous for peameal bacon sandwiches." }
    ],
    foods: [
      { name: "Poutine", image: "https://i.pinimg.com/736x/ef/cf/e6/efcfe640bbbd4bf88e6f573ab205a56e.jpg", desc: "Quebec-born national dish of crispy fries topped with fresh squeaky cheese curds drowned in rich brown gravy." },
      { name: "Peameal Bacon Sandwich", image: "https://ontarioporkrecipes.ca/Portals/11/EasyDNNnews/78/Peameal-BLT-0006-WEB.jpg", desc: "Toronto's signature back-bacon sandwich — cornmeal-rolled pork on a Kaiser roll from the St. Lawrence Market." },
      { name: "Butter Tarts", image: "https://bakeandsavor.com/wp-content/uploads/2025/08/Homemade-Butter-Tarts.jpg", desc: "Distinctly Canadian pastry shells with a runny, gooey filling of butter, egg, brown sugar — occasionally with raisins." },
      { name: "Nanaimo Bars", image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Nanaimo_Bars_-_flash.jpg", desc: "Iconic no-bake Canadian bar: chocolate wafer base, vanilla custard layer and dark chocolate ganache topping." },
      { name: "BeaverTails", image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Three_BeaverTails_pastry_flavours.jpg", desc: "Whole-wheat fried pastry pulled into a beaver-tail shape, dusted in cinnamon sugar or spread with Nutella." },
      { name: "Montreal Bagel", image: "https://upload.wikimedia.org/wikipedia/commons/8/85/Bagel_with_sesame_3.jpg", desc: "Wood-fired, honey-sweetened bagels that are smaller and crunchier than their New York counterparts." }
    ]
  },
  {
    id: "thailand",
    name: "Bangkok",
    country: "Thailand",
    heroImage: "https://img.freepik.com/free-photo/wat-arun-temple-bangkok-thailand_335224-972.jpg",
    cardImage: "https://img.freepik.com/free-photo/wat-arun-temple-bangkok-thailand_335224-972.jpg",
    description: "Thailand's explosive capital is a sensory overload of golden temples, floating markets, tuk-tuks and legendary street food at every turn.",
    places: [
      { name: "Grand Palace & Emerald Buddha", image: "https://petnahafricatours.com/wp-content/uploads/2025/03/Grand-Palace-and-The-Temple-of-The-Emerald-Buddha-2.jpg", desc: "Dazzling complex of gilded spires housing Thailand's most sacred image — the 66cm jade Emerald Buddha." },
      { name: "Wat Arun (Temple of Dawn)", image: "https://i.pinimg.com/736x/6e/a0/2d/6ea02d84fa2fe80f6c59767cb6b3e8d4.jpg", desc: "Iconic riverside prangs encrusted with colourful Chinese porcelain on the Thonburi bank of the Chao Phraya." },
      { name: "Wat Pho & Reclining Buddha", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Bangkok_Wat_Pho_reclining_Buddha.jpg/960px-Bangkok_Wat_Pho_reclining_Buddha.jpg", desc: "Ancient temple complex home to Bangkok's massive 46m golden Reclining Buddha — also the birthplace of Thai massage." },
      { name: "Chatuchak Weekend Market", image: "https://upload.wikimedia.org/wikipedia/commons/3/33/Bangkok_-_Jatujak_Market_02.JPG", desc: "The world's largest weekend market — 15,000 stalls selling plants, antiques, street food, fashion and more." },
      { name: "Damnoen Saduak Floating Market", image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Jukung_Pasar_Terapung.jpg", desc: "Vendors paddling wooden boats through canals selling fresh fruit, noodles and pad thai from their boats." },
      { name: "Khao San Road", image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/2016_Bangkok%2C_Dystrykt_Phra_Nakhon%2C_Ulica_Khaosan_%2808%29.jpg", desc: "The world's most famous backpacker street — cheap ales, street food, pad thai at midnight and neon lights." },
      { name: "Lumphini Park", image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Aerial_view_of_Lumphini_Park.jpg", desc: "142-acre 'green lung' of Bangkok with joggers, swan pedalos and enormous resident monitor lizards." },
      { name: "Asiatique The Riverfront", image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Asiatique_The_Riverfront_Bangkok.jpg", desc: "Open-air riverside mall with 1,500 boutiques, 40 restaurants, a Muay Thai show and a Ferris wheel." },
      { name: "Sky Bar at Lebua", image: "https://lebua.com/wp-content/uploads/2019/04/48-Sky-Bar-Angle-1-scaled.jpg", desc: "Rooftop bar on the 64th floor — the famous Hangover Part II filming location with 360° Bangkok skyline views." },
      { name: "Wat Saket (Golden Mount)", image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AA%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%81%E0%B8%A8-2.jpg", desc: "Artificial hill topped with a golden chedi offering panoramic rooftop views of the entire old city." }
    ],
    foods: [
      { name: "Pad Thai", image: "https://upload.wikimedia.org/wikipedia/commons/3/39/Phat_Thai_kung_Chang_Khien_street_stall.jpg", desc: "Thailand's signature stir-fried rice noodles with fresh shrimp, egg, bean sprouts and crushed peanuts." },
      { name: "Tom Yum Goong", image: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tom_yam_kung_maenam.jpg", desc: "Thailand's legendary fiery-sour soup of fresh prawns with lemongrass, galangal, kaffir lime and chilli." },
      { name: "Mango Sticky Rice", image: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Mango_sticy_rice_%283859549574%29.jpg", desc: "Sweet ripe mango alongside warm glutinous rice drenched in lightly salted creamy coconut milk." },
      { name: "Som Tum (Green Papaya Salad)", image: "https://upload.wikimedia.org/wikipedia/commons/3/34/2013_Tam_Lao.jpg", desc: "Shredded unripe papaya pounded in a mortar with lime, fish sauce, palm sugar, dried shrimp and chilli." },
      { name: "Massaman Curry", image: "https://chyuens.com/wp-content/uploads/2020/05/20200518_thai_massaman_curry_1-scaled.jpg", desc: "Mild, fragrant curry with Persian origins: coconut milk, peanuts, potato, beef and aromatic whole spices." },
      { name: "Khao Niao Durian", image: "https://durians.com/wp-content/uploads/2023/04/Untitled-design-3-1024x576.png", desc: "Thailand's polarising luxury dessert — sticky rice filled with fresh durian flesh bathed in coconut cream." }
    ]
  },
  {
    id: "argentina",
    name: "Buenos Aires",
    country: "Argentina",
    heroImage: "https://img.freepik.com/premium-photo/aerial-view-obelisco-buenos-aires-from-drone_686512-17.jpg",
    cardImage: "https://img.freepik.com/premium-photo/aerial-view-obelisco-buenos-aires-from-drone_686512-17.jpg",
    description: "The Paris of South America — a city of wide Haussmann boulevards, passionate tango culture, world-class steak and European elegance.",
    places: [
      { name: "Casa Rosada (Pink House)", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Casa_Rosada_%282051973489%29.jpg/1280px-Casa_Rosada_%282051973489%29.jpg", desc: "Argentina's iconic bubblegum-pink executive government palace where Eva Perón made her famous balcony speeches." },
      { name: "Teatro Colón", image: "https://upload.wikimedia.org/wikipedia/commons/8/82/Fachada_del_Teatro_Col%C3%B3n_en_Buenos_Aires%2C_Argentina.jpg", desc: "One of the world's greatest opera houses — acclaimed for its near-perfect acoustics and jewel-box interior." },
      { name: "La Boca & Caminito", image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Caminito_-_Entrada.jpg", desc: "A vivid street-museum of the old Italian-immigrant port quarter painted in the leftover colours of boat paint." },
      { name: "Recoleta Cemetery", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/8b/7f/23/caption.jpg?w=800&h=800&s=1", desc: "Opulent 'city of the dead' with marble mausoleums and the tomb of First Lady María Eva Duarte de Perón." },
      { name: "Palermo Soho", image: "https://static.wixstatic.com/media/2f06a0_66370636fa9641c689f060d58e911321~mv2.jpg/v1/fill/w_640,h_426,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2f06a0_66370636fa9641c689f060d58e911321~mv2.jpg", desc: "Buenos Aires' most fashionable neighbourhood of boutique hotels, weekend farmers markets and outdoor bars." },
      { name: "San Telmo Market", image: "https://upload.wikimedia.org/wikipedia/commons/b/ba/PlazaDorrego.JPG", desc: "Historic covered market from 1897 with antique dealers, artisan craftspeople and Sunday tango performances." },
      { name: "Puerto Madero", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Dique_4_Puerto_Madero.jpg/1280px-Dique_4_Puerto_Madero.jpg", desc: "Sleek waterfront neighbourhood of converted red-brick dock warehouses housing top restaurants and bars." },
      { name: "MALBA Museum", image: "https://upload.wikimedia.org/wikipedia/commons/1/17/Buenos_Aires_-_Palermo_-_Malba.jpg", desc: "Latin America's premier modern art museum with Frida Kahlo, Diego Rivera and Argentine masters." },
      { name: "El Tigre Delta", image: "https://static01.nyt.com/images/2010/11/28/travel/28overnighter-span/28overnighter-span-articleLarge.jpg?quality=75&auto=webp&disable=upscale", desc: "Labyrinthine Paraná river delta an hour from BA — wooden stilt houses, kayaking and weekend boat restaurants." },
      { name: "San Isidro Cathedral", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Main_facade_of_the_Colegiata_de_San_Isidro_2022.jpg/1280px-Main_facade_of_the_Colegiata_de_San_Isidro_2022.jpg", desc: "Neo-Gothic cathedral in the historic San Isidro suburb above the Río de la Plata." }
    ],
    foods: [
      { name: "Asado (Argentine BBQ)", image: "https://uk.kokko.net/cdn/shop/articles/asado-argentin-kamado_7a47d293-22c2-4280-97f1-d200cc2c27c3.jpg?v=1774974102", desc: "Argentina's most sacred tradition — premium beef cuts slow-grilled over quebracho hardwood charcoal for hours." },
      { name: "Empanadas", image: "https://cdn.britannica.com/81/189781-050-27518F31/Empanadas.jpg", desc: "Baked or fried crescent pastries filled with spiced beef picadillo, olives, boiled egg and raisins." },
      { name: "Medialunas", image: "https://argentumempanadas.com/cdn/shop/articles/facturas-medialunas.png?v=1779791441", desc: "Lightly sweetened glazed crescent pastries — the essential Buenos Aires breakfast with a café con leche." },
      { name: "Dulce de Leche Pancakes", image: "https://patijinich.com/wp-content/uploads/2018/08/Ep-704-Dulce-De-Leche-Caramel-Ricotta-Pancakes.jpg", desc: "Thick crepes filled with silky caramel from slowly reduced condensed milk — served everywhere in BA." },
      { name: "Churrasco con Chimichurri", image: "https://www.dinneratthezoo.com/wp-content/uploads/2021/02/churrasco-4-500x500.jpg", desc: "Char-grilled Argentine beef smothered in vibrant chimichurri of flat parsley, garlic, oregano and olive oil." },
      { name: "Alfajores", image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Alfajores-de-maicena-biscuits-recipe.jpg", desc: "Two soft cornstarch cookies sandwiched with thick dulce de leche and coated in dark chocolate or coconut." }
    ]
  }
];
