// Mock Data for Midlands Catholic Chorale (MCC) website

export const initialAlbums = [
  {
    id: "alb-1",
    title: "Mwari Mupenyu (God is Alive)",
    type: "Album", // Album, EP, Single
    releaseDate: "2024-04-12",
    description: "Our debut studio album celebrating the living presence of God in our daily lives through powerful Shona and Ndebele liturgical choruses.",
    coverImage: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80",
    tracks: [
      { id: "tr-101", title: "Mwari Mupenyu", duration: "4:32", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
      { id: "tr-102", title: "Ngatinamatei", duration: "5:10", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
      { id: "tr-103", title: "Uthando LukaBaba", duration: "3:45", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
      { id: "tr-104", title: "Zvamakatirira", duration: "4:15", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
      { id: "tr-105", title: "Tinotenda", duration: "4:50", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" }
    ],
    spotifyUrl: "https://spotify.com",
    youtubeUrl: "https://youtube.com",
    appleMusicUrl: "https://apple.com"
  },
  {
    id: "alb-2",
    title: "Nziyo dzeKunamata",
    type: "EP",
    releaseDate: "2023-11-20",
    description: "A selection of traditional Catholic liturgical songs arranged with a modern African choral signature.",
    coverImage: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80",
    tracks: [
      { id: "tr-201", title: "Kunamata Kwedu", duration: "3:58", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
      { id: "tr-202", title: "Sikhulule Baba", duration: "4:12", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
      { id: "tr-203", title: "Mweya Mutsvene Uya", duration: "4:40", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" }
    ],
    spotifyUrl: "https://spotify.com",
    youtubeUrl: "https://youtube.com",
    appleMusicUrl: "https://apple.com"
  },
  {
    id: "alb-3",
    title: "Tariro Yedu (Our Hope)",
    type: "Single",
    releaseDate: "2023-06-15",
    description: "Our very first official single release, expressing Hope and Faith during times of trial. A beautiful composition by our music director.",
    coverImage: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80",
    tracks: [
      { id: "tr-301", title: "Tariro Yedu", duration: "5:24", fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" }
    ],
    spotifyUrl: "https://spotify.com",
    youtubeUrl: "https://youtube.com",
    appleMusicUrl: "https://apple.com"
  }
];

export const initialEvents = [
  {
    id: "evt-1",
    title: "Choral Hymn Festival 2026",
    date: "2026-07-18",
    time: "14:00 - 18:30",
    venue: "St. Theresa Cathedral, Gweru, Zimbabwe",
    description: "An afternoon of spiritual upliftment hosting Catholic choirs from all over the Midlands Province. MCC will perform selected songs from our upcoming album.",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    status: "Upcoming", // Upcoming, Past
    entryFee: "$5 (General Admission) / $15 (VIP)",
    contactPerson: "Sec: Sr. Maria Ncube (+263 77 123 4567)"
  },
  {
    id: "evt-2",
    title: "Sacred Choral Music Recording Session",
    date: "2026-08-30",
    time: "09:00 - 16:00",
    venue: "Midlands Music Studio, Gweru",
    description: "Be part of our studio live recording audience. Witness the raw production and backing of our next EP. Seats are highly limited.",
    image: "https://images.unsplash.com/photo-1484755560693-a4074577af3a?auto=format&fit=crop&w=800&q=80",
    status: "Upcoming",
    entryFee: "Free (RSVP Required)",
    contactPerson: "Prod: Mr. T. Chigova (+263 71 223 3445)"
  },
  {
    id: "evt-3",
    title: "St. Cecilia Day Thanksgiving Concert",
    date: "2025-11-22",
    time: "13:00 - 17:00",
    venue: "Regina Mundi High School Hall, Gweru",
    description: "Our annual St. Cecilia feast day celebration. We gathered with hundreds of choristers to sing praise and thank God for the gift of voice.",
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80",
    status: "Past",
    entryFee: "$3",
    contactPerson: "Chair: Dr. E. Ndlovu"
  },
  {
    id: "evt-4",
    title: "Bulawayo Parish Outreach Concert",
    date: "2025-08-10",
    time: "14:00 - 17:30",
    venue: "St. Mary's Cathedral Basilica, Bulawayo",
    description: "A beautiful missionary outreach trip to the city of kings and queens, spreading God's love through sacred liturgical songs.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    status: "Past",
    entryFee: "Free Will Donation",
    contactPerson: "MCC Public Relations"
  }
];

export const initialNews = [
  {
    id: "news-1",
    title: "MCC Set to Release Highly Anticipated Second Studio Album",
    category: "Announcements", // Announcements, Events, Spiritual, Articles
    date: "2026-06-01",
    author: "Tinashe Chigova",
    summary: "Midlands Catholic Chorale enters the final studio mixing stage for their brand new album, scheduled to launch late July 2026.",
    content: "We are thrilled to officially announce that our second full-length studio recording project is nearing completion. Following the wonderful reception of 'Mwari Mupenyu' in 2024, our new album captures advanced harmonies and includes traditional drum accompaniment (Ngoma). This project brings together pieces written by renowned local composers such as Father Emmanuel Ribeiro and Brother John Gweru. We invite our supporters to keep the group in their prayers during these final studio sessions. We expect to launch the album concurrently with the Choral Festival on July 18, 2026.",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
    relatedPosts: ["news-3"]
  },
  {
    id: "news-2",
    title: "Reflecting on St. Augustine's Words: 'He Who Sings Prays Twice'",
    category: "Spiritual",
    date: "2026-05-15",
    author: "Fr. Christopher Sibanda",
    summary: "Exploring the profound theological connection between choral music, liturgies, and spiritual growth in Zimbabwean parishes.",
    content: "Liturgical music is not a decoration to the Mass; it is an integral parts of the liturgical service. St. Augustine's timeless adage reminds us that singing engages our whole being in praise of the Almighty Creator. At Midlands Catholic Chorale, our rehearsals are sessions of prayer and scriptural reflection. Every Shona lyric is chosen to align with the gospel readings of the Church. When we sing, we do not just display vocal talents; we preach. We pray that our songs touch the hearts of listeners and draw them closer to the sacraments.",
    image: "https://images.unsplash.com/photo-1438243447756-dd3212001539?auto=format&fit=crop&w=800&q=80",
    relatedPosts: ["news-1"]
  },
  {
    id: "news-3",
    title: "MCC Completes Community Charity Outreach in Shurugwi Rural District",
    category: "Events",
    date: "2026-04-22",
    author: "Sister Maria Ncube",
    summary: "Group members spent the weekend rendering community aid and sharing a Thanksgiving concert with the St. Francis Catholic community.",
    content: "Our mission goes beyond the walls of cathedral structures. On April 18, MCC members travelled to St. Francis Mission in Shurugwi. The group assisted in sorting clothing donations and distributing mealie meal to local vulnerable families, culminating in a combined open-air prayer and choral concert. We were deeply moved by the faith and energy of the community. Sing praise to the Lord who does not forget the poor! We plan to expand our outreach calendar to include Zvishavane and Gokwe later this year.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    relatedPosts: ["news-2"]
  }
];

export const initialGallery = [
  {
    id: "gal-1",
    title: "Easter Vigil Mass performance",
    category: "Church Events", // Concerts, Church Events, Rehearsals, Community Outreach
    imageUrl: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
    date: "2026-04-04"
  },
  {
    id: "gal-2",
    title: "Outreach in Shurugwi Mission",
    category: "Community Outreach",
    imageUrl: "https://images.unsplash.com/photo-1469571486040-af2508887e65?auto=format&fit=crop&w=800&q=80",
    date: "2026-04-18"
  },
  {
    id: "gal-3",
    title: "Tenor Section Vocal Rehearsal",
    category: "Rehearsals",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    date: "2026-05-10"
  },
  {
    id: "gal-4",
    title: "Live performance at Gweru Civic Center",
    category: "Concerts",
    imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
    date: "2025-10-05"
  },
  {
    id: "gal-5",
    title: "Soprano and Alto Section Session",
    category: "Rehearsals",
    imageUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80",
    date: "2026-05-11"
  },
  {
    id: "gal-6",
    title: "Blessing of the Group Choir Uniforms",
    category: "Church Events",
    imageUrl: "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?auto=format&fit=crop&w=800&q=80",
    date: "2023-09-08"
  }
];

export const initialMerchandise = [
  {
    id: "merch-1",
    name: "MCC Official Branding T-Shirt",
    price: 15.00,
    category: "T-Shirts", // T-Shirts, Hoodies, Caps, Mugs
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    description: "Premium cotton t-shirt with custom printed Midlands Catholic Chorale crest on the left chest and our tagline on the back.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 45
  },
  {
    id: "merch-2",
    name: "MCC Sacred Music Premium Hoodie",
    price: 30.00,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    description: "Comfortable, thick poly-cotton navy hoodie featuring our gold monogram. Perfect for winter liturgical rehearsals.",
    sizes: ["M", "L", "XL"],
    stock: 20
  },
  {
    id: "merch-3",
    name: "Embroidered Velvet MCC Cap",
    price: 10.00,
    category: "Caps",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
    description: "Elegant dark navy blue baseball cap with gold thread embroidery of the MCC logo. Fully adjustable strap.",
    sizes: ["One Size"],
    stock: 32
  },
  {
    id: "merch-4",
    name: "MCC Inspirational Ceramic Mug",
    price: 8.00,
    category: "Mugs",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    description: "Dishwasher-safe ceramic mug printed with 'Sing to the Lord a New Song - Psalm 96' and the MCC logo.",
    sizes: ["Standard"],
    stock: 50
  }
];

export const initialTestimonials = [
  {
    id: "test-1",
    name: "Rev. Father Herbert Mupandawana",
    role: "Spiritual Advisor, Gweru Diocese",
    comment: "The vocal precision and deep spiritual devotion of Midlands Catholic Chorale is exemplary. Their music is truly an instrument of evangelization that touches the soul.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-2",
    name: "Mildred Mawere",
    role: "Parishioner, Regina Mundi Parish",
    comment: "Listening to 'Tariro Yedu' brought tears to my eyes during a very difficult time. Their songs carry an authentic Zimbabwean spirit and a powerful message of hope.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-3",
    name: "Dr. Emmanuel Ndlovu",
    role: "Senior Choral Adjudicator",
    comment: "Midlands Catholic Chorale is setting a high standard for sacred music recording in Zimbabwe. Their arrangement of Shona double-consonant notes is masterclass.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  }
];

export const initialTeam = [
  {
    id: "team-1",
    name: "Tinashe Chigova",
    role: "Founder & Choir Director",
    bio: "Established MCC in 2023 with the vision of elevating Catholic liturgical music recordings. Holds a Degree in Musicology and has directed diocesan choirs for over a decade.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    instruments: "Vocal Arranger, Conductor",
    email: "tinashe@mccsacredmusic.org"
  },
  {
    id: "team-2",
    name: "Sister Maria Ncube, AMR",
    role: "General Secretary & Vocalist",
    bio: "Manages administration, communications, and public relations. Sings Alto and coordinates our monthly spiritual outreach programs.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    instruments: "Alto Section Leader",
    email: "maria@mccsacredmusic.org"
  },
  {
    id: "team-3",
    name: "Tafadzwa Gwekwerere",
    role: "Head Composer & Organist",
    bio: "A prolific composer of contemporary liturgical hymns. Tafadzwa coordinates keyboard and drum accompaniments for all studio albums.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    instruments: "Pipe Organ, African Drums",
    email: "tafadzwa@mccsacredmusic.org"
  },
  {
    id: "team-4",
    name: "Ephraim Sibanda",
    role: "Tenor Lead & Vocal Coach",
    bio: "Ephraim leads vocal exercises and ensures the choristers maintain high-fidelity tone and rhythm. A music teacher based in Gweru.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    instruments: "Tenor Section Leader",
    email: "ephraim@mccsacredmusic.org"
  }
];

export const initialDonations = [
  {
    id: "don-001",
    name: "Anesu Makoni",
    amount: 50.00,
    paymentMethod: "EcoCash",
    date: "2026-06-05 14:23",
    message: "Thank you for the spiritual music. Blessings!"
  },
  {
    id: "don-002",
    name: "Anonymous",
    amount: 100.00,
    paymentMethod: "Visa Card",
    date: "2026-06-06 09:12",
    message: "To support the upcoming Shurugwi outreach mission."
  },
  {
    id: "don-003",
    name: "Gweru Catholic Union",
    amount: 250.00,
    paymentMethod: "ZIPIT Bank Transfer",
    date: "2026-06-07 16:45",
    message: "Sponsorship for the Choral Festival program."
  }
];

export const initialUsers = [
  { id: "usr-1", name: "Tinashe Chigova", role: "Super Admin", email: "tinashe@mccsacredmusic.org" },
  { id: "usr-2", name: "Sister Maria Ncube", role: "Content Editor", email: "maria@mccsacredmusic.org" },
  { id: "usr-3", name: "Tafadzwa Gwekwerere", role: "Event Manager", email: "tafadzwa@mccsacredmusic.org" }
];
