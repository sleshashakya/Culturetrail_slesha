// ============================================
// CultureTrail - culture information
// Each culture is one object inside the list.
// To add a new culture, copy one block and change the text.
// Photos go in: images/<slug>/cover.jpg, 1.jpg, 2.jpg, 3.jpg
// If a culture does not have some information, just delete that line.
// ============================================

var cultures = [

  {
    slug: "newar",
    name: "Newar Culture",
    region: "Hill",
    otherNames: ["Newar", "Newa", "Nepal Bhasa"],
    introduction: "The Newars are the indigenous people of the Kathmandu Valley. Their cities, temples, festivals and food are among the richest expressions of urban culture in the Himalaya.",
    history: "Newar society built the great Malla-era cities of Kathmandu, Patan and Bhaktapur, where art, trade and religion flourished for centuries.",
    location: "The Kathmandu Valley, with communities in Bhaktapur, Lalitpur, Kirtipur, Dhulikhel and trading towns across Nepal.",
    identity: "Newar identity is tied to the guthi system, in which community trusts organise festivals, temples and rituals, and to a shared language and craft heritage.",
    languages: "Nepal Bhasa (Newari), historically written in scripts such as Ranjana.",
    clothing: "Women wear the haku patasi, a black sari with a red border, with gold jewellery. Men wear the daura-suruwal and a topi on festive days.",
    food: "Samay Baji (beaten rice with choila, bara and egg), yomari, kwati soup, bara and aila (rice spirit) at feasts.",
    festivals: "Indra Jatra, Bisket Jatra, Mha Puja (Newar New Year), Yomari Punhi and Gai Jatra.",
    music: "Dhimay drums, the Lakhe mask dance and devotional bhajan groups called Dapha.",
    religion: "A living blend of Hinduism and Buddhism, with Kumari, the living goddess, at its centre.",
    art: "Pagoda temples, carved wooden windows, bronze casting, Paubha scroll paintings and stone sculpture.",
    lifestyle: "Compact brick-built neighbourhoods around courtyards (bahal), shared festivals and strong family and guthi bonds.",
    significance: "Newar craft and architecture shaped Nepal's national image, and several monuments are UNESCO World Heritage Sites.",
    facts: [
      "The Kumari is chosen as a young girl and worshipped as a living goddess.",
      "The Peacock Window in Bhaktapur is one of Nepal's most admired wood carvings."
    ]
  },

  {
    slug: "sherpa",
    name: "Sherpa Culture",
    region: "Himalayan",
    otherNames: ["Sherpa", "Sharwa"],
    introduction: "The Sherpas are a Himalayan Buddhist community of the Everest region, known for their mountain skills, hospitality and deep faith.",
    history: "Sherpa people trace their roots to eastern Tibet and settled in the Solukhumbu region several centuries ago. Mountaineering expeditions later gave them a global reputation.",
    location: "Solukhumbu, Khumbu, Pharak and Rolwaling, including villages such as Namche Bazaar and Khumjung.",
    identity: "Sherpas see themselves as people of the high mountains, connected by clan, monasteries and the sacred landscape.",
    languages: "The Sherpa language, related to Tibetan.",
    clothing: "Women wear the wrap dress called bakkhu with a striped apron (pangden). Men wear a long robe with a belt. Turquoise and coral jewellery is popular.",
    food: "Shyakpa (noodle stew), riki kur (potato pancake), tsampa, momo and butter tea (suja).",
    festivals: "Lhosar (New Year), Mani Rimdu at Tengboche, Dumji and Losar prayers at monasteries.",
    music: "Masked cham dances at monasteries and folk songs at gatherings.",
    religion: "Tibetan Buddhism of the Nyingma tradition, with respect for sacred mountains.",
    art: "Gompas, mani walls with carved prayer stones, prayer wheels and stone-built houses.",
    lifestyle: "Yak herding, potato farming, trekking and expedition work, and moving between high and low pastures with the seasons.",
    significance: "Sherpa people are known worldwide for mountaineering and for keeping Himalayan Buddhist culture alive.",
    facts: [
      "Sherpa is also the name of one of the largest Himalayan clans.",
      "Prayer flags carry mantras that are believed to spread on the wind."
    ]
  },

  {
    slug: "tharu",
    name: "Tharu Culture",
    region: "Terai",
    otherNames: ["Tharu", "Rana Tharu", "Dangaura Tharu"],
    introduction: "The Tharu are an indigenous people of the Terai plains, known for their forest knowledge, painted houses and lively dances.",
    history: "Tharu communities have lived in the Terai for centuries, farming and living alongside forests that are now national parks.",
    location: "Chitwan, Bardiya, Dang, Kailali, Kanchanpur and other Terai districts.",
    identity: "Tharu identity is rooted in the village, nature and community leadership under a headman called Badghar.",
    languages: "Tharu languages such as Rana Tharu and Dangaura Tharu.",
    clothing: "Women wear colourful skirts and blouses with silver jewellery and tattoos. Men wear dhoti and kurta on festive days.",
    food: "Dhikri (steamed rice-flour dumplings), ghonghi (snail curry), fish, rice and homemade rice beer.",
    festivals: "Maghi (Tharu New Year), Atwari, Jitiya and Gurya.",
    music: "The Sakhiya dance and the Maghauta stick dance with drums.",
    religion: "Nature worship and ancestor spirits, blended with Hindu practice.",
    art: "Mud-and-thatch houses with painted wall designs of animals and birds, and woven grass crafts.",
    lifestyle: "Rice farming, fishing and forest products, living in long communal houses in some villages.",
    significance: "Tharu culture shows how people can live in harmony with forests and wildlife.",
    facts: [
      "Maghi is celebrated as the Tharu New Year in mid-January.",
      "Many Tharu homes have walls decorated by women with natural paints."
    ]
  },

  {
    slug: "tamang",
    name: "Tamang Culture",
    region: "Hill",
    otherNames: ["Tamang", "Tamu"],
    introduction: "The Tamang are one of Nepal's largest indigenous groups, with a strong Buddhist heritage and a famous musical tradition.",
    history: "Tamang communities have long lived in the hills around the Kathmandu Valley and were historically known as horse traders and porters.",
    location: "Rasuwa, Nuwakot, Dhading, Sindhupalchok, Kavre and nearby hill districts.",
    identity: "Clan names, village lamas and shared festivals keep Tamang identity strong.",
    languages: "Tamang language, part of the Tibeto-Burman family.",
    clothing: "Women wear a patterned wrap and a velvet blouse with coral and gold ornaments. Men wear a robe-like dress.",
    food: "Dhindo, thukpa, fermented vegetables and meat dishes with spiced chutneys.",
    festivals: "Sonam Lhosar (New Year), Buddha Jayanti and local lama festivals.",
    music: "Tamang Selo songs accompanied by the damphu drum, a hallmark of Nepali folk music.",
    religion: "Tibetan Buddhism with older shamanic rituals led by the bombo.",
    art: "Monasteries, mani walls and thangka painting.",
    lifestyle: "Hill farming, trekking and trade, with close village ties.",
    significance: "The Tamang Selo and the Tamang Heritage Trail have made this culture widely known.",
    facts: [
      "The damphu is a round, single-sided frame drum played with the Selo song."
    ]
  },

  
  {
    slug: "gurung",
    name: "Gurung Culture",
    region: "Hill",
    otherNames: ["Gurung", "Tamu"],
    introduction: "The Gurung, who call themselves Tamu, live in the hills below the Annapurna range and are known for farming, shepherding and military service.",
    history: "Gurung ancestors are believed to have come from the north and settled the Gandaki hills over many centuries.",
    location: "Kaski, Lamjung, Gorkha, Tanahun and Manang.",
    identity: "Gurung life revolves around village, clan and the traditional gathering house called rodi.",
    languages: "Gurung language (Tamu Kyi).",
    clothing: "Women wear a velvet blouse, a wrap skirt and a shawl with heavy gold jewellery. Men wear a short wrap garment and a cap.",
    food: "Dhindo, gundruk and Gurung momo with homemade drinks.",
    festivals: "Tamu Lhosar (New Year) and Ghatu dance festivals.",
    music: "The Ghatu dance and the Sorathi dance performed in groups.",
    religion: "Buddhism blended with the older Pye-Lhu tradition led by priests.",
    art: "Stone houses with slate roofs and carved wooden decorations.",
    lifestyle: "Sheep herding, terrace farming and service in the Gurkha regiments.",
    significance: "Gurung culture is a gateway to Annapurna's villages and homestay tourism.",
    facts: [
      "Gurung soldiers have served in the Gurkha regiments."
    ]
  },

  {
    slug: "magar",
    name: "Magar Culture",
    region: "Hill",
    otherNames: ["Magar"],
    introduction: "The Magar are one of Nepal's largest indigenous communities, found across the western and central hills.",
    history: "Magar kingdoms ruled parts of the western hills before Nepal's unification.",
    location: "Palpa, Gulmi, Myagdi, Baglung, Rolpa and Rukum.",
    languages: "Magar Dhut and Magar Kham.",
    food: "Dhindo, millet and maize dishes with local spirits.",
    festivals: "Maghe Sankranti and Magar New Year celebrations.",
    music: "The Kaura dance and the Hudke drum.",
    religion: "Animist and shamanic traditions with Hindu and Buddhist influence.",
    facts: [
      "The Magar community is one of Nepal's largest ethnic groups."
    ]
  },

  {
    slug: "rai",
    name: "Rai Culture",
    region: "Hill",
    otherNames: ["Rai", "Kirat Rai", "Kirati"],
    introduction: "The Rai are one of the Kirat peoples of eastern Nepal, with many sub-groups and languages.",
    location: "Khotang, Bhojpur, Solukhumbu, Sankhuwasabha and Okhaldhunga.",
    languages: "Bantawa, Chamling, Kulung, Sampang and many other Kiranti languages.",
    food: "Millet beer, dhindo, wild greens and meat dishes.",
    festivals: "Sakela (Ubhauli and Udhauli), celebrating the farming year.",
    music: "Sakela dances performed in a circle to drums.",
    religion: "Kirat Mundhum, based on nature and ancestor worship.",
    facts: [
      "Sakela dances copy movements of farming, birds and animals."
    ]
  },

  {
    slug: "limbu",
    name: "Limbu Culture",
    region: "Hill",
    otherNames: ["Limbu", "Yakthung", "Subba"],
    introduction: "The Limbu, or Yakthung, are the Kirat people of far eastern Nepal.",
    location: "Taplejung, Panchthar, Ilam, Terhathum and Dhankuta.",
    languages: "Limbu language, written in the Sirijanga script.",
    food: "Tongba (fermented millet drink), kinema and sargemba.",
    festivals: "Chasok Tangnam and Yalang (Ubhauli and Udhauli).",
    music: "The Yalakma dance and Palam folk songs.",
    religion: "Mundhum, led by the Phedangma, Samba and Yeba priests.",
    facts: [
      "Tongba is served warm in a wooden pot with a bamboo straw."
    ]
  },

  {
    slug: "maithili",
    name: "Maithili Culture",
    region: "Terai",
    otherNames: ["Maithili", "Mithila", "Madhesi"],
    introduction: "Maithili culture comes from Mithila, the plains region around Janakpur, famous for language, poetry, painting and weddings.",
    history: "Mithila is linked to the ancient kingdom of King Janak. Poet Vidyapati helped establish Maithili literature around the 14th century.",
    location: "Dhanusha, Mahottari, Siraha, Saptari, Sarlahi and Janakpur.",
    identity: "Pride in the language, in Janakpur as Sita's birthplace and in women's art defines Maithili identity.",
    languages: "Maithili, one of Nepal's major languages.",
    clothing: "Men wear dhoti and kurta with the symbolic paag cap. Women wear colourful saris and gold jewellery.",
    food: "Dahi-chura, tilkor, thekua, anarasa and makhana dishes.",
    festivals: "Chhath, Vivah Panchami, Janaki Navami, Madhushravani and Sama-Chakeva.",
    music: "Folk songs, Vidyapati's songs and wedding songs sung by women.",
    religion: "Mostly Hinduism, with Janaki Mandir as a key pilgrimage site.",
    art: "Mithila (Madhubani) painting, drawn by women on walls and paper.",
    lifestyle: "Rice farming, ponds, joint families and rich wedding customs.",
    significance: "Mithila art brought Maithili culture global recognition.",
    facts: [
      "Mithila paintings were traditionally done on mud walls during weddings."
    ]
  },

  
  {
    slug: "bhojpuri",
    name: "Bhojpuri Culture",
    region: "Terai",
    otherNames: ["Bhojpuri", "Bhojpuriya"],
    introduction: "Bhojpuri culture belongs to the central Terai and is known for folk songs and festival traditions.",
    location: "Parsa, Bara, Rautahat and neighbouring Terai districts.",
    languages: "Bhojpuri language.",
    food: "Litti-chokha, sattu and festival sweets.",
    festivals: "Chhath, Holi and Dashain.",
    music: "Birha and Kajari folk songs.",
    religion: "Mostly Hinduism with local village deities.",
    facts: ["Bhojpuri music has a lively Terai folk style."]
  },

  {
    slug: "himalayan-tibetan",
    name: "Tibetan-influenced Himalayan Cultures",
    region: "Himalayan",
    otherNames: ["Tibetan", "Bhote", "Mustang", "Dolpo", "Manang"],
    introduction: "High-altitude communities in northern Nepal share Tibetan-influenced Buddhist cultures and cold-desert lifeways.",
    location: "Mustang, Manang, Dolpo, Humla and other northern districts.",
    languages: "Tibetan dialects and local Himalayan languages.",
    food: "Tsampa, butter tea, yak cheese and buckwheat bread.",
    festivals: "Lhosar and monastery festivals such as Tiji in Upper Mustang.",
    religion: "Tibetan Buddhism and, in Dolpo, the Bon tradition.",
    art: "Gompas, chortens, thangkas and cave monasteries.",
    facts: ["Many villages are linked to old trans-Himalayan trade routes."]
  },

  {
    slug: "sunuwar",
    name: "Sunuwar Culture",
    region: "Hill",
    otherNames: ["Sunuwar", "Mukhia"],
    introduction: "The Sunuwar are an indigenous Kirati community of Nepal's eastern hills.",
    location: "Ramechhap, Okhaldhunga, Sindhuli and Khotang.",
    languages: "Sunuwar language.",
    festivals: "Community festivals tied to the agricultural year.",
    religion: "Nature-based belief system with Hindu influence.",
    facts: ["The Sunuwar are often described as among the Kirati peoples."]
  },

  {
    slug: "thakali",
    name: "Thakali Culture",
    region: "Himalayan",
    otherNames: ["Thakali", "Thak Khola"],
    introduction: "The Thakali come from the Thak Khola valley in Mustang and are known for trade and hospitality.",
    location: "Thak Khola, Mustang.",
    languages: "Thakali language.",
    food: "Thakali dal bhat set, a trekker favourite.",
    festivals: "Thakali New Year and Buddhist festivals.",
    religion: "Buddhism and Bon influences.",
    facts: ["Thakali kitchens serve trekkers along the Annapurna routes."]
  },

  {
    slug: "chepang",
    name: "Chepang Culture",
    region: "Hill",
    otherNames: ["Chepang", "Praja"],
    introduction: "The Chepang live in the steep hills of central Nepal and traditionally depend on forests for food.",
    location: "Chitwan, Dhading, Makwanpur and Gorkha hills.",
    languages: "Chepang language.",
    food: "Wild yams, forest fruits and millet.",
    religion: "Nature worship.",
    facts: ["Forest foraging remains part of Chepang life."]
  },

  {
    slug: "dhimal",
    name: "Dhimal Culture",
    region: "Terai",
    otherNames: ["Dhimal"],
    introduction: "The Dhimal are an indigenous Terai community of eastern Nepal.",
    location: "Jhapa and Morang.",
    languages: "Dhimal language.",
    religion: "Nature worship and Hindu influence.",
    facts: ["Dhimal homes are traditionally made of local materials."]
  },

  {
    slug: "rajbanshi",
    name: "Rajbanshi Culture",
    region: "Terai",
    otherNames: ["Rajbanshi", "Koch"],
    introduction: "The Rajbanshi are a Terai community of far eastern Nepal.",
    location: "Jhapa, Morang and Sunsari.",
    languages: "Rajbanshi (Kamatapuri).",
    music: "Bhawaiya folk songs.",
    facts: ["Bhawaiya songs are popular in the Rajbanshi community."]
  },

  {
    slug: "yakkha",
    name: "Yakkha Culture",
    region: "Hill",
    otherNames: ["Yakkha"],
    introduction: "The Yakkha are a Kirat community of eastern Nepal.",
    location: "Sankhuwasabha and Dhankuta.",
    languages: "Yakkha language.",
    festivals: "Sakela celebrations.",
    religion: "Kirat Mundhum.",
    facts: ["The Yakkha follow Kirat Mundhum."]
  },

  {
    slug: "hyolmo",
    name: "Hyolmo Culture",
    region: "Himalayan",
    otherNames: ["Hyolmo", "Yolmo", "Helambu"],
    introduction: "The Hyolmo are a Buddhist Himalayan community living north of Kathmandu.",
    location: "Helambu and Melamchi.",
    languages: "Hyolmo language.",
    festivals: "Lhosar.",
    religion: "Tibetan Buddhism.",
    facts: ["Helambu is a popular trekking area close to Kathmandu."]
  },

  {
    slug: "other-indigenous",
    name: "Other Indigenous and Regional Cultures",
    region: "Hill",
    otherNames: ["Kusunda", "Raute", "Danuwar", "Thami", "Indigenous"],
    introduction: "Nepal also has many smaller indigenous cultures, including the Kusunda, Raute, Danuwar and Thami.",
    location: "Scattered across hills, forests and plains.",
    languages: "Many have their own languages, several are endangered.",
    religion: "Nature-based beliefs and local traditions.",
    facts: ["Some of these communities number only a few hundred people."]
  }

];