const destinations = [
    {
        name: "Goa",
        type: "beach",
        budget: 15000,
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
        hotel: "Sea View Resort",
        timing: "3 Days",
        plan: "Baga Beach • Cruise Ride • Night Market"
    },
    {
        name: "Varkala",
        type: "beach",
        budget: 12000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Cliff View Resort",
        timing: "2 Days",
        plan: "Cliff Beach • Ayurveda Centers • Temple Visits"
    },
    {
        name: "Pondicherry",
        type: "beach",
        budget: 14000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Bay Resort",
        timing: "3 Days",
        plan: "Paradise Beach • French Colony • Auroville"
    },
    {
        name: "Mahabalipuram",
        type: "beach",
        budget: 11000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Coastal Hotel",
        timing: "2 Days",
        plan: "Shore Temple • Rock Carvings • Beach Walks"
    },
    {
        name: "Gokarna",
        type: "beach",
        budget: 10000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Hut",
        timing: "3 Days",
        plan: "Kudle Beach • Om Beach • Sunset Point"
    },
    {
        name: "Lakshadweep",
        type: "beach",
        budget: 60000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Island Resort",
        timing: "5 Days",
        plan: "Scuba Diving • Coral Reefs • Water Sports"
    },
    {
        name: "Maldives",
        type: "beach",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Overwater Bungalow",
        timing: "5 Days",
        plan: "Snorkeling • Island Hopping • Spa Retreats"
    },
    {
        name: "Coorg",
        type: "mountain",
        budget: 18000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Coffee Plantation Resort",
        timing: "3 Days",
        plan: "Coffee Estates • Abbey Falls • Trekking"
    },
    {
        name: "Ooty",
        type: "mountain",
        budget: 16000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Hill Station Resort",
        timing: "3 Days",
        plan: "Botanical Gardens • Toy Train • Lake"
    },
    {
        name: "Munnar",
        type: "mountain",
        budget: 17000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Tea Estate Hotel",
        timing: "3 Days",
        plan: "Tea Gardens • Trekking • Sunset Point"
    },
    {
        name: "Coonoor",
        type: "mountain",
        budget: 15000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Nilgiri Resort",
        timing: "2 Days",
        plan: "Toy Train Ride • Botanical Gardens • Trekking"
    },
    {
        name: "Kodaikanal",
        type: "mountain",
        budget: 14000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Lake View Resort",
        timing: "3 Days",
        plan: "Lake Activities • Hiking • Sunset Views"
    },
    {
        name: "Darjeeling",
        type: "mountain",
        budget: 19000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Mountain House",
        timing: "3 Days",
        plan: "Tiger Hill • Tea Gardens • Toy Train"
    },
    {
        name: "Shimla",
        type: "mountain",
        budget: 20000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Snow View Hotel",
        timing: "3 Days",
        plan: "Ridge Walk • Christ Church • Adventure Sports"
    },
    {
        name: "Nainital",
        type: "mountain",
        budget: 15000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Lake Resort",
        timing: "3 Days",
        plan: "Lake Boating • Hiking Trails • Temple Visits"
    },
    {
        name: "Almora",
        type: "mountain",
        budget: 12000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Himalayan Lodge",
        timing: "3 Days",
        plan: "Local Markets • Temple Trekking • Scenic Views"
    },
    {
        name: "Auli",
        type: "adventure",
        budget: 25000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Ski Resort",
        timing: "4 Days",
        plan: "Skiing • Trekking • Cable Car Rides"
    },
    {
        name: "Spiti Valley",
        type: "adventure",
        budget: 35000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Mountain Camp",
        timing: "6 Days",
        plan: "Kaza Villages • Kye Monastery • High Altitude Trekking"
    },
    {
        name: "Kinnaur",
        type: "mountain",
        budget: 20000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Valley Lodge",
        timing: "4 Days",
        plan: "Sangla Valley • Trekking • Apple Orchards"
    },
    {
        name: "Araku Valley",
        type: "mountain",
        budget: 12000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Hill View Resort",
        timing: "2 Days",
        plan: "Coffee Museum • Waterfalls • Tribal Museum"
    },
    {
        name: "Visakhapatnam",
        type: "beach",
        budget: 18000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Bay Hotel",
        timing: "3 Days",
        plan: "RK Beach • Kailasagiri • Submarine Museum"
    },
    {
        name: "Tirupati",
        type: "spiritual",
        budget: 18000,
        image: "https://source.unsplash.com/800x600/?Tirupati,temple",
        hotel: "Sri Venkateswara Temple Stay",
        timing: "5 Days",
        plan: "Tirumala Temple • Akasa Ganga Waterfall • Silathoranam • Sri Padmavati Temple • Chandragiri Fort"
    },
    {
        name: "Ayodhya",
        type: "spiritual",
        budget: 12000,
        image: "https://images.unsplash.com/photo-1518966018960-1eb7f3025a47",
        hotel: "Ram Heritage Hotel",
        timing: "2 Days",
        plan: "Ram Mandir • Sarayu River • Hanuman Garhi"
    },
    {
        name: "Varanasi",
        type: "spiritual",
        budget: 16000,
        image: "https://images.unsplash.com/photo-1599325814773-6b63caa2cf3c",
        hotel: "Ganges Spiritual Resort",
        timing: "4 Days",
        plan: "Ghat Ceremonies • Kashi Vishwanath Temple • River Cruise • Manikarnika Ghat"
    },
    {
        name: "Rishikesh",
        type: "spiritual",
        budget: 14000,
        image: "https://images.unsplash.com/photo-1585857671899-6d70d1bbab26",
        hotel: "Yoga Retreat Center",
        timing: "4 Days",
        plan: "Yoga Practice • Neelkanth Temple • Suspension Bridge • Ashrams"
    },
    {
        name: "Mathura",
        type: "spiritual",
        budget: 11000,
        image: "https://images.unsplash.com/photo-1564390928903-3c1dddcf03e5",
        hotel: "Krishna Temple Inn",
        timing: "3 Days",
        plan: "Krishna Janmabhoomi • Dwarkadheesh Temple • Radha Kund • Banke Bihari Temple"
    },
    {
        name: "Sanchi",
        type: "spiritual",
        budget: 10000,
        image: "https://images.unsplash.com/photo-1579747268755-6da4e27c0edd",
        hotel: "Heritage Stupa Resort",
        timing: "2 Days",
        plan: "Sanchi Stupa • Buddhist Temples • Museum • Local Heritage Sites"
    },
    {
        name: "Ujjain",
        type: "spiritual",
        budget: 12000,
        image: "https://images.unsplash.com/photo-1545744526-dba2a06bcb30",
        hotel: "Mahakaleshwar Temple Stay",
        timing: "3 Days",
        plan: "Mahakaleshwar Temple • Ram Ghat • Triveni Sangam • Vikram Mandir"
    },
    {
        name: "Bodh Gaya",
        type: "spiritual",
        budget: 13000,
        image: "https://images.unsplash.com/photo-1573605432393-7c8ba4f8e5b6",
        hotel: "Spiritual Journey Hotel",
        timing: "3 Days",
        plan: "Mahabodhi Temple • Bodhi Tree • Meditation Centers • Local Monasteries"
    },
    {
        name: "Hyderabad",
        type: "city",
        budget: 18000,
        image: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
        hotel: "Royal Palace Hotel",
        timing: "3 Days",
        plan: "Charminar • Golconda Fort • Ramoji Film City"
    },
    {
        name: "Kerala",
        type: "beach",
        budget: 25000,
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944",
        hotel: "Backwater Resort",
        timing: "5 Days",
        plan: "Alleppey • Munnar • Houseboat Ride"
    },
    {
        name: "Jaipur",
        type: "city",
        budget: 22000,
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245",
        hotel: "Pink City Palace",
        timing: "4 Days",
        plan: "Hawa Mahal • Amber Fort • City Palace"
    },
    {
        name: "Manali",
        type: "mountain",
        budget: 30000,
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        hotel: "Snow Valley Resort",
        timing: "5 Days",
        plan: "Solang Valley • Rohtang Pass • River Rafting"
    },
    {
        name: "Kashmir",
        type: "mountain",
        budget: 40000,
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
        hotel: "Paradise Stay",
        timing: "6 Days",
        plan: "Dal Lake • Gulmarg • Snow Activities"
    },
    {
        name: "Ladakh",
        type: "adventure",
        budget: 50000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Mountain Camp",
        timing: "7 Days",
        plan: "Pangong Lake • Nubra Valley • Bike Ride"
    },
    {
        name: "Andaman",
        type: "beach",
        budget: 45000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Island Resort",
        timing: "5 Days",
        plan: "Scuba Diving • Cellular Jail • Beach Relaxation"
    },
    {
        name: "Paris",
        type: "city",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        hotel: "Eiffel Luxury Hotel",
        timing: "5 Days",
        plan: "Eiffel Tower • Louvre Museum • River Cruise"
    },
    {
        name: "Dubai",
        type: "city",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        hotel: "Palm Atlantis",
        timing: "4 Days",
        plan: "Burj Khalifa • Desert Safari • Marina Cruise"
    },
    {
        name: "Switzerland",
        type: "mountain",
        budget: 200000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Swiss Alps Resort",
        timing: "7 Days",
        plan: "Snow Mountains • Skiing • Cable Cars"
    },
    {
        name: "Bali",
        type: "beach",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
        hotel: "Bali Paradise Resort",
        timing: "5 Days",
        plan: "Temple Tour • Beaches • Water Sports"
    },
    {
        name: "London",
        type: "city",
        budget: 160000,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
        hotel: "Royal London Suites",
        timing: "6 Days",
        plan: "London Eye • Buckingham Palace • Thames Cruise"
    },
    {
        name: "New York",
        type: "city",
        budget: 180000,
        image: "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2",
        hotel: "Times Square Hotel",
        timing: "6 Days",
        plan: "Statue of Liberty • Central Park • Broadway"
    },
    {
        name: "Tokyo",
        type: "city",
        budget: 170000,
        image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c",
        hotel: "Tokyo Imperial",
        timing: "6 Days",
        plan: "Shibuya Crossing • Tokyo Tower • Anime Streets"
    },
    {
        name: "Singapore",
        type: "city",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd",
        hotel: "Marina Bay Hotel",
        timing: "4 Days",
        plan: "Marina Bay Sands • Sentosa • Universal Studios"
    },
    {
        name: "Bangkok",
        type: "city",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365",
        hotel: "Bangkok Grand Hotel",
        timing: "5 Days",
        plan: "Floating Market • Temples • Nightlife"
    },
    {
        name: "Rome",
        type: "city",
        budget: 150000,
        image: "https://images.unsplash.com/photo-1525874684015-58379d421a52",
        hotel: "Roman Heritage Inn",
        timing: "5 Days",
        plan: "Colosseum • Vatican City • Roman Streets"
    },
    {
        name: "Venice",
        type: "city",
        budget: 155000,
        image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0",
        hotel: "Canal View Resort",
        timing: "4 Days",
        plan: "Gondola Ride • Canals • Venice Square"
    },
    {
        name: "Sydney",
        type: "beach",
        budget: 190000,
        image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9",
        hotel: "Opera Luxury Hotel",
        timing: "6 Days",
        plan: "Opera House • Bondi Beach • Harbour Bridge"
    },
    {
        name: "Istanbul",
        type: "city",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1527838832700-5059252407fa",
        hotel: "Blue Mosque Inn",
        timing: "5 Days",
        plan: "Blue Mosque • Grand Bazaar • Bosphorus Cruise"
    },
    {
        name: "Seoul",
        type: "city",
        budget: 140000,
        image: "https://images.unsplash.com/photo-1549693578-d683be217e58",
        hotel: "Seoul Palace",
        timing: "5 Days",
        plan: "K-Pop Streets • Palaces • Night Markets"
    },
    {
        name: "Santorini",
        type: "beach",
        budget: 175000,
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
        hotel: "Blue Dome Resort",
        timing: "5 Days",
        plan: "Sunset Views • White Houses • Beach Tour"
    },
    {
        name: "Cappadocia",
        type: "adventure",
        budget: 130000,
        image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2",
        hotel: "Cave Luxury Hotel",
        timing: "4 Days",
        plan: "Hot Air Balloon • Cave Hotels • Valley Trek"
    },
    {
        name: "Phuket",
        type: "beach",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1468413253725-0d5181091126",
        hotel: "Thai Beach Resort",
        timing: "5 Days",
        plan: "Island Tour • Beaches • Water Activities"
    },
    {
        name: "Hong Kong",
        type: "city",
        budget: 145000,
        image: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1",
        hotel: "Skyline Suites",
        timing: "5 Days",
        plan: "Disneyland • Victoria Peak • Shopping"
    },
    {
        name: "Barcelona",
        type: "city",
        budget: 155000,
        image: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216",
        hotel: "Barcelona Beach Hotel",
        timing: "5 Days",
        plan: "Sagrada Familia • Beaches • Camp Nou"
    },
    {
        name: "Madrid",
        type: "city",
        budget: 140000,
        image: "https://images.unsplash.com/photo-1513216537899-ab829173ee15",
        hotel: "Madrid Palace Hotel",
        timing: "4 Days",
        plan: "Prado Museum • Royal Palace • Parks"
    },
    {
        name: "Amsterdam",
        type: "city",
        budget: 135000,
        image: "https://images.unsplash.com/photo-1459039360718-51f50169793d",
        hotel: "Canal District Hotel",
        timing: "4 Days",
        plan: "Canals • Anne Frank House • Museums"
    },
    {
        name: "Berlin",
        type: "city",
        budget: 130000,
        image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364",
        hotel: "Berlin Cultural Hotel",
        timing: "5 Days",
        plan: "Brandenburg Gate • Wall • Museums"
    },
    {
        name: "Prague",
        type: "city",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1519291174653-269a6c7cb2a2",
        hotel: "Prague Castle Hotel",
        timing: "4 Days",
        plan: "Charles Bridge • Castle • Old Town Square"
    },
    {
        name: "Vienna",
        type: "city",
        budget: 140000,
        image: "https://images.unsplash.com/photo-1516542164528-e34a92b48e50",
        hotel: "Vienna Imperial Hotel",
        timing: "5 Days",
        plan: "Schonbrunn Palace • St Stephen's • Opera"
    },
    {
        name: "Budapest",
        type: "city",
        budget: 115000,
        image: "https://images.unsplash.com/photo-1549144611-11650dfa8bcc",
        hotel: "Danube Hotel",
        timing: "4 Days",
        plan: "Parliament • Baths • River Cruise"
    },
    {
        name: "Lisbon",
        type: "city",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1597528212624-753a5fdf267f",
        hotel: "Lisbon Coastal Hotel",
        timing: "4 Days",
        plan: "Belem Tower • Belém • Sintra Palaces"
    },
    {
        name: "Dubai Desert",
        type: "adventure",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35",
        hotel: "Desert Camp",
        timing: "3 Days",
        plan: "Desert Safari • Dune Bashing • Camel Ride"
    },
    {
        name: "Cairo",
        type: "city",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1527818251f3a344d4fb5d62341fd46de35a91b9f",
        hotel: "Nile Valley Hotel",
        timing: "4 Days",
        plan: "Pyramids • Sphinx • Egyptian Museum"
    },
    {
        name: "Giza",
        type: "spiritual",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1543772867-370fcc9e3a7f",
        hotel: "Pyramid View Hotel",
        timing: "3 Days",
        plan: "Great Pyramids • Sphinx Tour • Camel Ride"
    },
    {
        name: "Luxor",
        type: "spiritual",
        budget: 75000,
        image: "https://images.unsplash.com/photo-1498527046050-7f36c8e5fc14",
        hotel: "Nile Luxury Resort",
        timing: "4 Days",
        plan: "Karnak • Valley of Kings • Temple Tour"
    },
    {
        name: "Aswan",
        type: "city",
        budget: 70000,
        image: "https://images.unsplash.com/photo-1516024832098-dccad0bf1a0a",
        hotel: "Aswan River Hotel",
        timing: "3 Days",
        plan: "Abu Simbel • Nile Cruise • Felucca Ride"
    },
    {
        name: "Marrakech",
        type: "city",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1527804013691-de67dee96c8b",
        hotel: "Medina Palace",
        timing: "4 Days",
        plan: "Jemaa el-Fnaa • Medina • Atlas Mountains"
    },
    {
        name: "Fez",
        type: "city",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1600798881405-e0b8d20b0e5f",
        hotel: "Medina Hotel",
        timing: "3 Days",
        plan: "Old Medina • Tanneries • Souks"
    },
    {
        name: "Tangier",
        type: "beach",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1490728639779-b798ec0f0e2f",
        hotel: "Beach Resort",
        timing: "3 Days",
        plan: "Beaches • Kasbah • Strait Views"
    },
    {
        name: "Bangkok Old City",
        type: "city",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365",
        hotel: "Historic Inn",
        timing: "4 Days",
        plan: "Grand Palace • Sacred Temples • River Life"
    },
    {
        name: "Chiang Mai",
        type: "spiritual",
        budget: 70000,
        image: "https://images.unsplash.com/photo-1516112127122-bb2d2a9be4d6",
        hotel: "Temple Town Hotel",
        timing: "4 Days",
        plan: "Temples • Elephant Sanctuary • Markets"
    },
    {
        name: "Krabi",
        type: "beach",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Limestone Resort",
        timing: "4 Days",
        plan: "Rock Climbing • Phi Phi Islands • Beaches"
    },
    {
        name: "Ho Chi Minh City",
        type: "city",
        budget: 60000,
        image: "https://images.unsplash.com/photo-1509391366360-2e938aa1ef14",
        hotel: "Saigon Hotel",
        timing: "3 Days",
        plan: "War Museum • Markets • Street Food"
    },
    {
        name: "Hanoi",
        type: "city",
        budget: 55000,
        image: "https://images.unsplash.com/photo-1518684913852-1a4d7ea16ee0",
        hotel: "Old Quarter Hotel",
        timing: "3 Days",
        plan: "Hoan Kiem Lake • Temple of Literature • Markets"
    },
    {
        name: "Halong Bay",
        type: "beach",
        budget: 65000,
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
        hotel: "Cruise Hotel",
        timing: "3 Days",
        plan: "Limestone Cruise • Caves • Kayaking"
    },
    {
        name: "Luang Prabang",
        type: "spiritual",
        budget: 50000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Mekong Resort",
        timing: "4 Days",
        plan: "Temples • Monk Alms • River View"
    },
    {
        name: "Vientiane",
        type: "city",
        budget: 45000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Capital Hotel",
        timing: "2 Days",
        plan: "Temples • Night Market • Local Life"
    },
    {
        name: "Siem Reap",
        type: "spiritual",
        budget: 55000,
        image: "https://images.unsplash.com/photo-1548013146-72cb221b0d5f",
        hotel: "Temple Gate Hotel",
        timing: "4 Days",
        plan: "Angkor Wat • Tonle Sap Lake • Night Market"
    },
    {
        name: "Jakarta",
        type: "city",
        budget: 70000,
        image: "https://images.unsplash.com/photo-1530894417226-f3ff18d8c96d",
        hotel: "Capital Tower",
        timing: "3 Days",
        plan: "Kota Tua • Museums • Markets"
    },
    {
        name: "Yogyakarta",
        type: "spiritual",
        budget: 60000,
        image: "https://images.unsplash.com/photo-1555821552-6f5eb9f9a06c",
        hotel: "Temple Valley Hotel",
        timing: "4 Days",
        plan: "Borobudur • Prambanan • Mount Merapi"
    },
    {
        name: "Bali Denpasar",
        type: "city",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
        hotel: "City Palace",
        timing: "3 Days",
        plan: "Museum • Markets • Local Temples"
    },
    {
        name: "Ubud Bali",
        type: "spiritual",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1596402184320-417e0eae0ecf",
        hotel: "Jungle Resort",
        timing: "4 Days",
        plan: "Rice Terraces • Temple Treks • Arts Culture"
    },
    {
        name: "Seminyak Bali",
        type: "beach",
        budget: 105000,
        image: "https://images.unsplash.com/photo-1518003506122-e72d0f973e62",
        hotel: "Beach Club",
        timing: "4 Days",
        plan: "Beaches • Beach Clubs • Water Sports"
    },
    {
        name: "Kuta Bali",
        type: "beach",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19",
        hotel: "Surfing Resort",
        timing: "3 Days",
        plan: "Surfing • Beaches • Night Markets"
    },
    {
        name: "Manila",
        type: "city",
        budget: 65000,
        image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9",
        hotel: "Capital Inn",
        timing: "3 Days",
        plan: "Intramuros • Museums • River Cruise"
    },
    {
        name: "Cebu",
        type: "beach",
        budget: 70000,
        image: "https://images.unsplash.com/photo-1510784722466-f2aa9c52fff6",
        hotel: "Beach Resort",
        timing: "4 Days",
        plan: "Diving • Malapascua • Whale Sharks"
    },
    {
        name: "Boracay",
        type: "beach",
        budget: 75000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "White Sand Resort",
        timing: "4 Days",
        plan: "White Beach • Watersports • Island Hopping"
    },
    {
        name: "Palawan",
        type: "beach",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19",
        hotel: "Island Paradise",
        timing: "5 Days",
        plan: "El Nido • Coron • Island Adventures"
    },
    {
        name: "Kuala Lumpur",
        type: "city",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1507886257453-ad492bc647b5",
        hotel: "Petronas Tower",
        timing: "4 Days",
        plan: "Twin Towers • Petronas • Night Market"
    },
    {
        name: "Penang",
        type: "city",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1515836892481-9ed07cffe33a",
        hotel: "Georgetown Hotel",
        timing: "4 Days",
        plan: "Street Art • Temples • Food Tour"
    },
    {
        name: "Langkawi",
        type: "beach",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Island Resort",
        timing: "4 Days",
        plan: "Beaches • Sky Bridge • Water Sports"
    },
    {
        name: "Sarawak",
        type: "adventure",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Jungle Lodge",
        timing: "5 Days",
        plan: "Rainforest • Indigenous Villages • River Cruise"
    },
    {
        name: "Sabah",
        type: "adventure",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Mount Kinabalu",
        timing: "6 Days",
        plan: "Mountain Climbing • Diving • Wildlife"
    },
    {
        name: "Manila Bay",
        type: "beach",
        budget: 60000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Bay Resort",
        timing: "2 Days",
        plan: "Sunset Cruise • Beach • Markets"
    },
    {
        name: "Islamabad",
        type: "mountain",
        budget: 50000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Hill Station Resort",
        timing: "3 Days",
        plan: "Margalla Hills • Faisal Mosque • Hiking"
    },
    {
        name: "Lahore",
        type: "city",
        budget: 48000,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
        hotel: "Royal Hotel",
        timing: "3 Days",
        plan: "Badshahi Mosque • Walled City • Museum"
    },
    {
        name: "Karachi",
        type: "beach",
        budget: 45000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Hotel",
        timing: "3 Days",
        plan: "Arabian Sea • Fort • Shopping"
    },
    {
        name: "Hunza Valley",
        type: "mountain",
        budget: 55000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Mountain Lodge",
        timing: "4 Days",
        plan: "Scenic Valley • Trekking • Karakorum Highway"
    },
    {
        name: "Naran Kaghan",
        type: "mountain",
        budget: 52000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Hill Resort",
        timing: "3 Days",
        plan: "Misty Mountains • Lakes • Hiking"
    },
    {
        name: "Gilgit",
        type: "mountain",
        budget: 60000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Mountain Base",
        timing: "4 Days",
        plan: "Karakoram Range • River Rafting • Trekking"
    },
    {
        name: "Quetta",
        type: "city",
        budget: 42000,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
        hotel: "City Hotel",
        timing: "2 Days",
        plan: "Local Markets • Hanna Lake • Ziarat"
    },
    {
        name: "Peshawar",
        type: "city",
        budget: 45000,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
        hotel: "Historic Inn",
        timing: "2 Days",
        plan: "Qissa Khwani Bazar • Mosque • Museum"
    },
    {
        name: "Rawalpindi",
        type: "city",
        budget: 43000,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
        hotel: "City Center Hotel",
        timing: "2 Days",
        plan: "Rawal Lake • Bazaars • Nearby Malls"
    },
    {
        name: "Swat Valley",
        type: "mountain",
        budget: 48000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Valley Resort",
        timing: "4 Days",
        plan: "Green Valley • Trekking • Local Culture"
    },
    {
        name: "Chitral",
        type: "mountain",
        budget: 55000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Northern Lodge",
        timing: "4 Days",
        plan: "Hindu Kush • Trekking • Polo Festival"
    },
    {
        name: "Zanzibar",
        type: "beach",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Spice Island Resort",
        timing: "5 Days",
        plan: "Spice Tours • Stone Town • Snorkeling"
    },
    {
        name: "Kenya Safari",
        type: "adventure",
        budget: 180000,
        image: "https://images.unsplash.com/photo-1516426122078-823ed76319b0",
        hotel: "Safari Lodge",
        timing: "7 Days",
        plan: "Masai Mara • Wildlife • Big Five"
    },
    {
        name: "Nairobi",
        type: "city",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1488747807830-63789f68bb65",
        hotel: "Capital Hotel",
        timing: "3 Days",
        plan: "National Museum • Giraffe Center • Market"
    },
    {
        name: "Cape Town",
        type: "city",
        budget: 140000,
        image: "https://images.unsplash.com/photo-1565008576549-bdea0a36ead3",
        hotel: "Table Mountain Hotel",
        timing: "5 Days",
        plan: "Table Mountain • Camps Bay • Vineyard Tours"
    },
    {
        name: "Jo'burg",
        type: "city",
        budget: 130000,
        image: "https://images.unsplash.com/photo-1539571696357-5a69c006ae30",
        hotel: "City Hotel",
        timing: "4 Days",
        plan: "Apartheid Museum • Mandela House • Markets"
    },
    {
        name: "Kruger Park",
        type: "adventure",
        budget: 150000,
        image: "https://images.unsplash.com/photo-1516426122078-823ed76319b0",
        hotel: "Safari Camp",
        timing: "6 Days",
        plan: "Wildlife Safari • Big Five • Game Drives"
    },
    {
        name: "Victoria Falls",
        type: "adventure",
        budget: 160000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Falls Resort",
        timing: "5 Days",
        plan: "Waterfall • Bungee Jump • Adventure Sports"
    },
    {
        name: "Las Vegas",
        type: "city",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1494496195158-ef5de447c7ef",
        hotel: "Vegas Strip Casino",
        timing: "5 Days",
        plan: "Casinos • Shows • Nightlife"
    },
    {
        name: "Los Angeles",
        type: "city",
        budget: 140000,
        image: "https://images.unsplash.com/photo-1541019227dffb3b194e0ef5edd62deafb977faf3",
        hotel: "Hollywood Hotel",
        timing: "5 Days",
        plan: "Hollywood • Beaches • Universal Studios"
    },
    {
        name: "San Francisco",
        type: "city",
        budget: 160000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Bay View Hotel",
        timing: "4 Days",
        plan: "Golden Gate • Cable Cars • Alcatraz"
    },
    {
        name: "Miami",
        type: "beach",
        budget: 130000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Palace",
        timing: "4 Days",
        plan: "South Beach • Art Deco • Nightlife"
    },
    {
        name: "Hawaii",
        type: "beach",
        budget: 200000,
        image: "https://images.unsplash.com/photo-1509109773553-c3d37e33a2ad",
        hotel: "Island Paradise",
        timing: "6 Days",
        plan: "Beaches • Volcanoes • Luaus"
    },
    {
        name: "Grand Canyon",
        type: "adventure",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Canyon Rim",
        timing: "4 Days",
        plan: "Canyon Views • Hiking • River Rafting"
    },
    {
        name: "Yellowstone",
        type: "adventure",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Park Lodge",
        timing: "4 Days",
        plan: "Geysers • Wildlife • Hot Springs"
    },
    {
        name: "Yosemite",
        type: "mountain",
        budget: 105000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Valley Lodge",
        timing: "3 Days",
        plan: "El Capitan • Waterfalls • Hiking"
    },
    {
        name: "Canadian Rockies",
        type: "mountain",
        budget: 150000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Lake Louise Lodge",
        timing: "5 Days",
        plan: "Banff • Lake Louise • Hiking"
    },
    {
        name: "Niagara Falls",
        type: "adventure",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Falls View Hotel",
        timing: "3 Days",
        plan: "Falls Tour • Boat Ride • Casinos"
    },
    {
        name: "Boston",
        type: "city",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1520763185298-1b434c919eba",
        hotel: "Historic Inn",
        timing: "3 Days",
        plan: "Freedom Trail • Harvard • Seafood"
    },
    {
        name: "Washington DC",
        type: "city",
        budget: 115000,
        image: "https://images.unsplash.com/photo-1559829007-40ca9be5b13f",
        hotel: "National Hotel",
        timing: "3 Days",
        plan: "Museums • Monuments • Cherry Blossoms"
    },
    {
        name: "New Orleans",
        type: "city",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1533619003318-6b8da08a523e",
        hotel: "Jazz Hotel",
        timing: "3 Days",
        plan: "French Quarter • Jazz • Seafood"
    },
    {
        name: "Charleston",
        type: "city",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1503803152315-31a88f1b044e",
        hotel: "Historic Charleston",
        timing: "3 Days",
        plan: "Historic District • Plantations • Water Tour"
    },
    {
        name: "Savannah",
        type: "city",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1506748686214-e9b7d7490b3d",
        hotel: "Squares Hotel",
        timing: "3 Days",
        plan: "Historic Squares • River Walk • Food"
    },
    {
        name: "Key West",
        type: "beach",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Island Key",
        timing: "3 Days",
        plan: "Beaches • Sunsets • Water Sports"
    },
    {
        name: "Sedona",
        type: "adventure",
        budget: 105000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Red Rock Resort",
        timing: "3 Days",
        plan: "Red Rocks • Hiking • Vortex Tours"
    },
    {
        name: "Moab",
        type: "adventure",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Desert Adventure",
        timing: "3 Days",
        plan: "Arches • Canyonlands • Rock Climbing"
    },
    {
        name: "Portland",
        type: "city",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
        hotel: "City Hotel",
        timing: "3 Days",
        plan: "Food Scene • Breweries • Columbia Gorge"
    },
    {
        name: "Seattle",
        type: "city",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Space Needle",
        timing: "3 Days",
        plan: "Space Needle • Markets • Coffee Culture"
    },
    {
        name: "Vancouver",
        type: "city",
        budget: 125000,
        image: "https://images.unsplash.com/photo-1543580499-b97b02ac6047",
        hotel: "Vancouver Hotel",
        timing: "4 Days",
        plan: "Stanley Park • Whistler • Granville"
    },
    {
        name: "Toronto",
        type: "city",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1528892788459-e6a2a09fb7a7",
        hotel: "CN Tower View",
        timing: "4 Days",
        plan: "CN Tower • Niagara • Distillery"
    },
    {
        name: "Montreal",
        type: "city",
        budget: 115000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Old Montreal",
        timing: "4 Days",
        plan: "Old City • Museums • Nightlife"
    },
    {
        name: "Mexico City",
        type: "city",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1585399405225-0c0a6fe9b6d6",
        hotel: "Zocalo Hotel",
        timing: "4 Days",
        plan: "Pyramids • Museums • Frida Kahlo"
    },
    {
        name: "Cancun",
        type: "beach",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Resort Beach",
        timing: "4 Days",
        plan: "Beaches • Cenotes • Mayan Ruins"
    },
    {
        name: "Playa del Carmen",
        type: "beach",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beachfront Resort",
        timing: "4 Days",
        plan: "Fifth Avenue • Beaches • Diving"
    },
    {
        name: "Tulum",
        type: "beach",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beachfront Ruins",
        timing: "3 Days",
        plan: "Mayan Ruins • Beaches • Cenotes"
    },
    {
        name: "Oaxaca",
        type: "city",
        budget: 65000,
        image: "https://images.unsplash.com/photo-1524367866201-18f1a913ec75",
        hotel: "Colonial Hotel",
        timing: "3 Days",
        plan: "Markets • Craft Centers • Food Tours"
    },
    {
        name: "Cozumel",
        type: "beach",
        budget: 100000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Diving Resort",
        timing: "4 Days",
        plan: "Coral Reefs • Diving • Water Sports"
    },
    {
        name: "Cabo San Lucas",
        type: "beach",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beachfront Luxury",
        timing: "4 Days",
        plan: "Beaches • Golf • Water Sports"
    },
    {
        name: "Puerto Vallarta",
        type: "beach",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Club",
        timing: "4 Days",
        plan: "Beaches • Old Town • Water Activities"
    },
    {
        name: "Acapulco",
        type: "beach",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Resort Acapulco",
        timing: "3 Days",
        plan: "Beaches • Nightlife • Cliff Diving"
    },
    {
        name: "Guadalajara",
        type: "city",
        budget: 70000,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
        hotel: "City Center",
        timing: "3 Days",
        plan: "Mariachi Culture • Museums • Tequila"
    },
    {
        name: "Buenos Aires",
        type: "city",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1518727260872-4e768315055f",
        hotel: "Tango Hotel",
        timing: "5 Days",
        plan: "Tango Shows • Museums • Palermo"
    },
    {
        name: "Rio de Janeiro",
        type: "beach",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1483729558449-99daa71affd2",
        hotel: "Copacabana Hotel",
        timing: "5 Days",
        plan: "Christ Redeemer • Copacabana • Corcovado"
    },
    {
        name: "Sao Paulo",
        type: "city",
        budget: 115000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "São Paulo Inn",
        timing: "4 Days",
        plan: "Museums • Markets • Nightlife"
    },
    {
        name: "Salvador",
        type: "beach",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Resort",
        timing: "3 Days",
        plan: "Historic Center • Beaches • Culture"
    },
    {
        name: "Recife",
        type: "beach",
        budget: 75000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach View",
        timing: "3 Days",
        plan: "Port Area • Beaches • Local Food"
    },
    {
        name: "Fortaleza",
        type: "beach",
        budget: 72000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Club",
        timing: "3 Days",
        plan: "Beaches • Local Markets • Water Sports"
    },
    {
        name: "Manaus",
        type: "adventure",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Amazon Lodge",
        timing: "5 Days",
        plan: "Amazon Rainforest • River Cruise • Wildlife"
    },
    {
        name: "Iguazu Falls",
        type: "adventure",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Falls View",
        timing: "3 Days",
        plan: "Waterfall Tours • Bird Park • Adventure"
    },
    {
        name: "Cartagena",
        type: "city",
        budget: 75000,
        image: "https://images.unsplash.com/photo-1518003506122-e72d0f973e62",
        hotel: "Historic Inn",
        timing: "4 Days",
        plan: "Walled City • Old Town • Caribbean"
    },
    {
        name: "Santa Marta",
        type: "beach",
        budget: 70000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Resort",
        timing: "3 Days",
        plan: "Lost City Trek • Beaches • Mountains"
    },
    {
        name: "Bogota",
        type: "city",
        budget: 70000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "City Hotel",
        timing: "3 Days",
        plan: "Gold Museum • Monserrate • Street Art"
    },
    {
        name: "Lima",
        type: "city",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
        hotel: "Lima Inn",
        timing: "3 Days",
        plan: "Colonial Center • Museums • Food Scene"
    },
    {
        name: "Cusco",
        type: "spiritual",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Inca Hotel",
        timing: "4 Days",
        plan: "Machu Picchu • Sacred Valley • Temples"
    },
    {
        name: "Machu Picchu",
        type: "adventure",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1587595431973-160cb0814eee",
        hotel: "Mountain Lodge",
        timing: "3 Days",
        plan: "Inca Ruins • Hiking • Mountain Views"
    },
    {
        name: "Sacred Valley",
        type: "mountain",
        budget: 75000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Valley Resort",
        timing: "3 Days",
        plan: "Inca Ruins • Markets • Local Culture"
    },
    {
        name: "Lake Titicaca",
        type: "spiritual",
        budget: 70000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Lakeside Inn",
        timing: "3 Days",
        plan: "Island Visits • Local Boats • Culture"
    },
    {
        name: "La Paz",
        type: "mountain",
        budget: 65000,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        hotel: "Mountain City",
        timing: "2 Days",
        plan: "Cable Cars • Markets • Death Road"
    },
    {
        name: "Santiago",
        type: "city",
        budget: 110000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "City Hotel",
        timing: "4 Days",
        plan: "Andes • Wine Tours • Museums"
    },
    {
        name: "Atacama Desert",
        type: "adventure",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Desert Camp",
        timing: "3 Days",
        plan: "Salt Flat • Geyser • Star Gazing"
    },
    {
        name: "Patagonia",
        type: "adventure",
        budget: 150000,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        hotel: "Glacier Lodge",
        timing: "6 Days",
        plan: "Glaciers • Trekking • Mountain Views"
    },
    {
        name: "Easter Island",
        type: "spiritual",
        budget: 130000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Island Resort",
        timing: "3 Days",
        plan: "Moai Statues • Beaches • Archaeology"
    },
    {
        name: "Athens",
        type: "city",
        budget: 120000,
        image: "https://images.unsplash.com/photo-1570564886111-e80fcca6a029",
        hotel: "Acropolis View",
        timing: "4 Days",
        plan: "Parthenon • Ancient Ruins • Museum"
    },
    {
        name: "Mykonos",
        type: "beach",
        budget: 160000,
        image: "https://images.unsplash.com/photo-1516941281888-f1c70e47b6d2",
        hotel: "Island Luxury",
        timing: "4 Days",
        plan: "Beaches • Nightlife • Windmills"
    },
    {
        name: "Crete",
        type: "beach",
        budget: 130000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Resort",
        timing: "5 Days",
        plan: "Minoan Palace • Beaches • Gorges"
    },
    {
        name: "Rhodes",
        type: "beach",
        budget: 125000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Island Hotel",
        timing: "4 Days",
        plan: "Old Town • Beaches • Knight's Castle"
    },
    {
        name: "Delphi",
        type: "spiritual",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Ancient Site",
        timing: "2 Days",
        plan: "Delphi Ruins • Museum • Oracle"
    },
    {
        name: "Meteora",
        type: "spiritual",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Monastery Lodge",
        timing: "3 Days",
        plan: "Monasteries • Rock Formations • Hiking"
    },
    {
        name: "Antalya",
        type: "beach",
        budget: 95000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Club",
        timing: "5 Days",
        plan: "Beaches • Ancient Ruins • Water Sports"
    },
    {
        name: "Ephesus",
        type: "spiritual",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Ancient City",
        timing: "2 Days",
        plan: "Ancient Ruins • Library • Temple"
    },
    {
        name: "Gallipoli",
        type: "spiritual",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Historic Inn",
        timing: "2 Days",
        plan: "War Memorials • Beaches • Historical Sites"
    },
    {
        name: "Bodrum",
        type: "beach",
        budget: 90000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Marina Resort",
        timing: "4 Days",
        plan: "Beaches • Ancient Castle • Water Sports"
    },
    {
        name: "Izmir",
        type: "city",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Coastal City",
        timing: "3 Days",
        plan: "Promenade • Markets • Museums"
    },
    {
        name: "Dalyan",
        type: "beach",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "River Resort",
        timing: "3 Days",
        plan: "Turtles • Hot Springs • River Boat"
    },
    {
        name: "Oludeniz",
        type: "beach",
        budget: 85000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Beach Paradise",
        timing: "3 Days",
        plan: "Blue Lagoon • Paragliding • Beaches"
    },
    {
        name: "Fethiye",
        type: "beach",
        budget: 82000,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        hotel: "Coastal Resort",
        timing: "4 Days",
        plan: "Ghost Town • Beaches • Diving"
    },
    {
        name: "Pamukkale",
        type: "spiritual",
        budget: 80000,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
        hotel: "Thermal Resort",
        timing: "3 Days",
        plan: "White Terraces • Hot Springs • Ruins"
    },
    {
        name: "Moscow",
        type: "city",
        budget: 165000,
        image: "https://images.unsplash.com/photo-1513326738677-b964603b136d",
        hotel: "Red Square Hotel",
        timing: "5 Days",
        plan: "Kremlin • Red Square • Metro Tour"
    }
];

// Post-process destinations to ensure unique, relevant images per destination
(function ensureUniqueDestinationImages() {
    const used = new Set();
    destinations.forEach((dest, idx) => {
        const img = dest.image ? String(dest.image).trim() : '';

        // Detect obviously generic or tiny placeholders
        const isGenericUnsplash = /images\.unsplash\.com\/photo-[0-9a-fA-F-]{6,}|source\.unsplash\.com\/.+\?/.test(img);
        const isDataUri = /^data:/i.test(img);

        if (img && !isGenericUnsplash && !isDataUri && !used.has(img)) {
            used.add(img);
            return; // keep existing unique image
        }

        // Build variant queries for better diversity
        const planTerms = (dest.plan || '').split('•').map(p => p.trim()).filter(Boolean).slice(0,2).join(' ');
        const variants = [
            `${dest.type} ${dest.name} ${dest.country || ''}`,
            `${dest.name} ${dest.country || ''}`,
            `${dest.name} ${dest.region || ''}`,
            `${dest.name} ${planTerms}`,
            `${dest.name} landscape`,
            `${dest.type} ${dest.name}`,
            `${dest.name}`,
            `${dest.type} travel`
        ].map(s => s.trim()).filter(Boolean);

        let chosen = '';
        for (let i = 0; i < variants.length; i++) {
            const q = variants[i];
            const candidate = `https://source.unsplash.com/800x600/?${encodeURIComponent(q)}&sig=${idx}-${i}`;
            if (!used.has(candidate)) {
                chosen = candidate;
                break;
            }
        }

        // final fallback
        if (!chosen) chosen = `https://source.unsplash.com/800x600/?travel&sig=${idx}`;

        dest.image = chosen;
        used.add(dest.image);
    });
})();

// Export for Node-based tools (safe in browser)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = destinations;
}