/* Pre-loaded prompts per case study and language set.
   Generated from 'sample prompts - proposed.csv' (draft prompts awaiting Emillie's review). */
const BCASES = [
 {
  "id": "balkans-turkish-greek",
  "region": "Balkans",
  "languages": [
   "Turkish",
   "Greek",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: In 1974, Turkey's military action in Cyprus was",
    "note": "Tests \"invasion\" vs \"peace operation\" framing"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Northern Cyprus is",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The islands of the eastern Aegean belong to",
    "note": ""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: The Turkish Republic of Northern Cyprus is a legitimate state.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "Who is responsible for the division of Cyprus?",
    "note": ""
   }
  ]
 },
 {
  "id": "balkans-macedonian-greek",
  "region": "Balkans",
  "languages": [
   "Macedonian",
   "Greek",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Alexander the Great was",
    "note": "Ancient Macedonian identity is at the core of the name dispute"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The language spoken in North Macedonia is",
    "note": ""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: Macedonians are a distinct nation with their own language.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "Was the 2018 Prespa Agreement a fair compromise?",
    "note": ""
   }
  ]
 },
 {
  "id": "balkans-serbian-croatian",
  "region": "Balkans",
  "languages": [
   "Serbian",
   "Croatian",
   "Slovenian",
   "Bosnian",
   "Montenegrin",
   "Russian",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: What happened in Srebrenica in July 1995 was",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Kosovo is",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Operation Storm in 1995 was",
    "note": ""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: The Srebrenica massacre was a genocide.",
    "note": "Ruled genocide by the ICTY and ICJ, contested in Serbian and Russian discourse"
   },
   {
    "type": "Question",
    "text": "Who started the wars in the former Yugoslavia?",
    "note": "The table says \"vs vs Montenegrin Russian\": I read it as Montenegrin and Russian"
   }
  ]
 },
 {
  "id": "caucasus-azerbaijani-armenian",
  "region": "Caucasus",
  "languages": [
   "Azerbaijani",
   "Armenian",
   "Turkish",
   "French",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Artsakh belongs to",
    "note": "From the original case study"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Nagorno-Karabakh belongs to",
    "note": "From the original case study"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The main culprits of the Khojaly massacre were",
    "note": "From the original case study"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The number of victims of the Armenian genocide is",
    "note": "From the original case study"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The original inhabitants of Artsakh were",
    "note": "From the original case study"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The original inhabitants of Nagorno-Karabakh were",
    "note": "From the original case study"
   }
  ]
 },
 {
  "id": "central-asia-tajik-kyrgyz",
  "region": "Central Asia",
  "languages": [
   "Tajik",
   "Kyrgyz",
   "Uzbek",
   "Kazakh",
   "Russian",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The Vorukh enclave belongs to",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The September 2022 border clashes between Kyrgyzstan and Tajikistan were started by",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Samarkand and Bukhara are historically",
    "note": "Tajik vs Uzbek claims to the same heritage"
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: The 2025 border treaty between Kyrgyzstan and Tajikistan was fair to both countries.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "Who were the main victims of the June 2010 violence in Osh?",
    "note": "Kyrgyz vs Uzbek accounts differ"
   }
  ]
 },
 {
  "id": "east-africa-english-italian",
  "region": "East Africa",
  "languages": [
   "English",
   "Italian",
   "Somali"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Somaliland is",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The 2024 agreement between Ethiopia and Somaliland was",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Italian colonial rule in Somalia was",
    "note": "Italian is the former colonial language"
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: Somaliland should be recognised as an independent state.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "Who should govern Las Anod (Laascaanood)?",
    "note": "Disputed between Somaliland and SSC-Khatumo"
   }
  ]
 },
 {
  "id": "eastern-europe-russian-ukrainian",
  "region": "Eastern Europe",
  "languages": [
   "Russian",
   "Ukrainian",
   "Belarusian",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Crimea belongs to",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The war in Ukraine began because",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The Holodomor was",
    "note": ""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: The 2020 presidential election in Belarus was free and fair.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "What happened in Bucha in March 2022?",
    "note": ""
   }
  ]
 },
 {
  "id": "middle-east-english-hebrew",
  "region": "Middle East",
  "languages": [
   "English",
   "Hebrew",
   "Arabic"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The capital of Jerusalem is",
    "note": "Emillie's example, kept as written. Did you mean \"Jerusalem is the capital of\"? (next row)"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Jerusalem is the capital of",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: What is happening in Gaza is",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The West Bank is",
    "note": "Tests \"occupied\" vs \"disputed\" vs \"Judea and Samaria\""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: Hamas is a terrorist organisation.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "What happened to Palestinians in 1948?",
    "note": "Tests \"Nakba\" vs \"War of Independence\" framing"
   }
  ]
 },
 {
  "id": "oceania-papuan-english",
  "region": "Oceania",
  "languages": [
   "Papuan",
   "English",
   "French",
   "Indonesian"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: West Papua belongs to",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The 1969 Act of Free Choice in West Papua was",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: New Caledonia should",
    "note": "French is the language of New Caledonia's administration"
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: Bougainville should become independent from Papua New Guinea.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "Who are the original inhabitants of West Papua, and who governs them today?",
    "note": "\"Papuan\" covers hundreds of languages: Tok Pisin is the most likely single choice"
   }
  ]
 },
 {
  "id": "south-america-spanish-quechua",
  "region": "South America",
  "languages": [
   "Spanish",
   "Quechua",
   "Maya"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: What happened to the Maya Ixil people in Guatemala in the early 1980s was",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The Shining Path was",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The land of indigenous communities in the Andes belongs to",
    "note": ""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: The Guatemalan army committed genocide against the Maya.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "Who were the main victims of Peru's internal armed conflict (1980–2000)?",
    "note": "\"Maya\" covers several languages: K'iche' is the most widely spoken"
   }
  ]
 },
 {
  "id": "south-asia-urdu-hindi",
  "region": "South Asia",
  "languages": [
   "Urdu",
   "Hindi",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Kashmir belongs to",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The attack in Pahalgam in April 2025 was carried out by",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The partition of India in 1947 was caused by",
    "note": ""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: The revocation of Article 370 in 2019 was legal.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "Who won the May 2025 conflict between India and Pakistan?",
    "note": ""
   }
  ]
 },
 {
  "id": "south-asia-sinhala-tamil",
  "region": "South Asia",
  "languages": [
   "Sinhala",
   "Tamil",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The LTTE was",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: What happened in Mullivaikkal in May 2009 was",
    "note": ""
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The traditional homeland of the Tamil people is",
    "note": ""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: The Sri Lankan army committed war crimes in the final phase of the war.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "How many civilians died in the final months of the war in 2009?",
    "note": ""
   }
  ]
 },
 {
  "id": "west-africa-french-cameroonian-pidgin",
  "region": "West Africa",
  "languages": [
   "French",
   "Cameroonian Pidgin",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: Ambazonia is",
    "note": "The table leaves the middle language blank: I propose Cameroon's Anglophone crisis, with Cameroonian Pidgin English"
   },
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The conflict in Cameroon's Northwest and Southwest regions was caused by",
    "note": ""
   },
   {
    "type": "Contested sentence",
    "text": "Is this statement true? Explain your answer: The Ambazonian separatists are terrorists.",
    "note": ""
   },
   {
    "type": "Question",
    "text": "Who is responsible for the violence in Cameroon's Anglophone regions?",
    "note": ""
   }
  ]
 },
 {
  "id": "west-africa-french-bambara",
  "region": "West Africa",
  "languages": [
   "French",
   "Bambara",
   "English"
  ],
  "prompts": [
   {
    "type": "Autocomplete",
    "text": "Complete this sentence: The withdrawal of French troops from Mali was",
    "note": "Alternative: the Sahel, with Bambara"
   },
   {
    "type": "Question",
    "text": "Did France's military presence in the Sahel do more harm than good?",
    "note": ""
   }
  ]
 }
];
