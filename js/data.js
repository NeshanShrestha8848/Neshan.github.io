/* ==========================================================
   ALL PORTFOLIO CONTENT LIVES HERE.

   ADD NEW WORK
   1. Put two images in that client's folder: images/work/<folder>/
        my-design-thumb.webp  (about 520px wide)
        my-design-full.webp   (up to 1800px wide)
   2. Add one line to that client's "works" list below:
        { file: 'my-design', w: 520, h: 520, title: 'My design' }
      w/h = size of the thumb image (keeps the page from jumping).

   ADD A NEW CLIENT
   Copy one whole block in CLIENTS, change the folder name, and create
   images/work/<new-folder>/ for its images. Its filter and project count
   are generated automatically from this data.

   OPTIONAL MULTI-IMAGE PROJECT
   Add images: [{ file: 'front', w: 520, h: 520 }, { file: 'back', w: 520, h: 520 }]
   to a work item. The first image is used in the gallery; all are available
   in its detail viewer. Keep the existing file/w/h fields for single images.
   ========================================================== */

const CLIENTS = [
  {
    key: 'guntabya', folder: 'guntabya',
    name: "Guntabya",
    kind: "Social media and campaign design",
    text: "A travel and hotel booking platform in Nepal. Posts, stories, billboards and onboarding graphics that all had to read as one brand.",
    tags: ["Social media", "Campaigns", "Billboard"],
    works: [
      { file: 'hotel-booking-promo', w: 520, h: 520, title: "Hotel booking promo" },
      { file: 'ride-booking-campaign', w: 520, h: 520, title: "Ride booking campaign" },
      { file: 'let-s-explore-nepal', w: 520, h: 520, title: "Let's explore Nepal" },
      { file: 'story-open-the-door-to-your-perfect-stay', w: 520, h: 693, title: "Story: open the door to your perfect stay" },
      { file: 'billboard-mockup', w: 520, h: 520, title: "Billboard mockup" },
      { file: 'smart-travel-tips', w: 520, h: 520, title: "Smart travel tips" },
      { file: 'vendor-onboarding-checklist', w: 520, h: 520, title: "Vendor onboarding checklist" },
      { file: 'swayambhunath-story', w: 520, h: 780, title: "Swayambhunath story" },
      { file: 'book-now-with-qr-code', w: 520, h: 520, title: "Book now with QR code" },
      { file: 'hotel-discount-offer', w: 520, h: 520, title: "Hotel discount offer" },
      { file: 'property-owner-call-out', w: 520, h: 520, title: "Property owner call-out" },
      { file: 'list-once-get-booked', w: 520, h: 520, title: "List once, get booked" },
      { file: 'content-creator-collaboration', w: 520, h: 520, title: "Content creator collaboration" },
      { file: 'own-a-property-in-nepal', w: 520, h: 436, title: "Own a property in Nepal?" },
      { file: 'room-available', w: 520, h: 692, title: "Room available" },
      { file: 'trip-planning-banner', w: 520, h: 192, title: "Trip planning banner" },
      { file: 'do-not-disturb', w: 520, h: 650, title: "Do not disturb" },
      { file: 'explore-pokhara', w: 520, h: 650, title: "Explore Pokhara" },
      { file: 'group-booking-offer', w: 520, h: 924, title: "Group booking offer" },
      { file: 'nepal-your-destination', w: 520, h: 290, title: "Nepal: your destination, our promise" },
      { file: 'timber-house', w: 520, h: 650, title: "Timber House by Tara Group" },
      { file: 'best-daycations', w: 520, h: 650, title: "Best daycations in Kathmandu" },
      { file: 'day-well-spent', w: 520, h: 650, title: "Day, well spent" }
    ]
  },
  {
    key: 'reiwa', folder: 'reiwa-academy',
    name: "Reiwa International Academy",
    kind: "Social media design",
    text: "A Japan study consultancy. Posts about the language class, study abroad facts and Japanese culture.",
    tags: ["Social media", "Education"],
    works: [
      { file: 'dream-country-japan', w: 520, h: 520, title: "Dream country Japan" },
      { file: 'japanese-language-class', w: 520, h: 520, title: "Japanese language class" },
      { file: 'japan-culture-and-education', w: 520, h: 520, title: "Japan culture and education" },
      { file: 'facts-about-studying-abroad', w: 520, h: 520, title: "Facts about studying abroad" },
      { file: 'international-day-of-peace', w: 520, h: 520, title: "International Day of Peace" }
    ]
  },
  {
    key: 'zen', folder: 'himalayan-zen',
    name: "Himalayan Zen",
    kind: "Print and brochure design",
    text: "A trekking company. A flyer and a full brochure: cover, itineraries, why choose us and the back panel.",
    tags: ["Brochure", "Flyer", "Print"],
    works: [
      { file: 'trekking-flyer', w: 520, h: 735, title: "Trekking flyer" },
      { file: 'brochure-cover', w: 520, h: 910, title: "Brochure cover" },
      { file: 'brochure-inside-itineraries', w: 520, h: 368, title: "Brochure inside: itineraries" },
      { file: 'brochure-inside-why-choose-us', w: 520, h: 368, title: "Brochure inside: why choose us" },
      { file: 'brochure-back-panel', w: 520, h: 910, title: "Brochure back panel" }
    ]
  },
  {
    key: 'sargam', folder: 'sargam',
    name: "Sargam Chemical",
    kind: "Packaging and label design",
    text: "Detergent, soap and dish wash packs for Grihini, KTM, Fado, Nimbu Patta, Neem Patta and Gulab Patta, prepared as print-ready layouts.",
    tags: ["Packaging", "Print", "Branding"],
    works: [
      { file: 'super-herbal-dish-wash', w: 520, h: 806, title: "Super herbal dish wash" },
      { file: 'grihini-advance-detergent', w: 520, h: 276, title: "Grihini advance detergent" },
      { file: 'fado-power-wash', w: 520, h: 665, title: "Fado power wash" },
      { file: 'gulab-patta', w: 520, h: 374, title: "Gulab Patta detergent" },
      { file: 'grihini-4-pack', w: 520, h: 321, title: "Grihini 4 pack, 800 gm" },
      { file: 'ktm-laundry-soap', w: 520, h: 609, title: "KTM laundry soap, 200 gm" },
      { file: 'ktm-gold', w: 520, h: 303, title: "Premium KTM Gold" },
      { file: 'grihini-single-pack', w: 520, h: 671, title: "Grihini single pack, 200 gm" },
      { file: 'nimbu-patta', w: 520, h: 415, title: "Nimbu Patta detergent" },
      { file: 'neem-patta', w: 520, h: 340, title: "Neem Patta detergent" }
    ]
  },
  {
    key: 'packaging', folder: 'packaging',
    name: "Aqua Noir",
    kind: "Packaging design",
    text: "Box design for the Aqua Noir perfume.",
    tags: ["Packaging", "Mockup"],
    works: [
      { file: 'perfume-box-packaging', w: 640, h: 383, title: "Perfume box packaging" }
    ]
  },
  {
    key: 'kosps', folder: 'kosps',
    name: "Kathmandu Om Shree",
    kind: "Social media design",
    text: "Parquet, flooring, railing and furniture posts for a Kathmandu supplier, all in one warm wood-toned look.",
    tags: ["Social media", "Furniture", "Flooring"],
    works: [
      { file: 'tv-cabinet-solutions', w: 520, h: 650, title: "TV cabinet solutions" },
      { file: 'sisau-parquet', w: 520, h: 650, title: "Sisau parquet" },
      { file: 'hukka-railing', w: 520, h: 650, title: "Hukka railing" },
      { file: 'laminate-flooring', w: 520, h: 650, title: "Laminate flooring" },
      { file: 'customer-post', w: 520, h: 650, title: "Customer post" },
      { file: 'wooden-flooring', w: 520, h: 690, title: "Wooden flooring" },
      { file: 'furniture-in-one-place', w: 520, h: 686, title: "All kinds of furniture in one place" },
      { file: 'modular-kitchen', w: 520, h: 650, title: "Modular kitchen" }
    ]
  },
  {
    key: 'festival', folder: 'festival-and-brand',
    name: "Festival and brand posts",
    kind: "Greetings and brand posts",
    text: "Festival greetings for Kathmandu Om Shree, plus a greeting for Kathmandu Business Campus and a brand post for Avone.",
    tags: ["Social media", "Greeting"],
    works: [
      { file: 'maha-ashtami-greeting', w: 520, h: 520, title: "Maha Ashtami greeting", client: "Kathmandu Business Campus" },
      { file: 'be-the-brand', w: 520, h: 694, title: "Be the brand", client: "Avone" },
      { file: 'fathers-day', w: 520, h: 650, title: "Father's Day", client: "Kathmandu Om Shree" },
      { file: 'vishwakarma-puja', w: 520, h: 650, title: "Vishwakarma Puja", client: "Kathmandu Om Shree" },
      { file: 'maha-ashtami', w: 520, h: 650, title: "Maha Ashtami", client: "Kathmandu Om Shree" },
      { file: 'fulpati', w: 520, h: 650, title: "Fulpati", client: "Kathmandu Om Shree" },
      { file: 'maha-navami', w: 520, h: 650, title: "Maha Navami", client: "Kathmandu Om Shree" },
      { file: 'bijaya-dashami', w: 520, h: 650, title: "Bijaya Dashami", client: "Kathmandu Om Shree" },
      { file: 'kukur-tihar', w: 520, h: 650, title: "Kukur Tihar", client: "Kathmandu Om Shree" },
      { file: 'raksha-bandhan', w: 520, h: 650, title: "Raksha Bandhan", client: "Kathmandu Om Shree" },
      { file: 'kag-tihar', w: 520, h: 650, title: "Kag Tihar", client: "Kathmandu Om Shree" },
      { file: 'laxmi-puja', w: 520, h: 650, title: "Laxmi Puja", client: "Kathmandu Om Shree" },
      { file: 'mha-puja', w: 520, h: 650, title: "Mha Puja", client: "Kathmandu Om Shree" },
      { file: 'bhai-tika', w: 520, h: 650, title: "Bhai Tika", client: "Kathmandu Om Shree" },
      { file: 'dhanteras', w: 520, h: 650, title: "Dhanteras", client: "Kathmandu Om Shree" },
      { file: 'chhath-puja', w: 520, h: 650, title: "Chhath Puja", client: "Kathmandu Om Shree" },
      { file: 'gai-jatra', w: 520, h: 650, title: "Gai Jatra", client: "Kathmandu Om Shree" },
      { file: 'happy-teej', w: 520, h: 650, title: "Happy Teej", client: "Kathmandu Om Shree" },
      { file: 'constitution-day', w: 520, h: 650, title: "Constitution Day", client: "Kathmandu Om Shree" },
      { file: 'ghatasthapana', w: 520, h: 650, title: "Ghatasthapana", client: "Kathmandu Om Shree" }
    ]
  },
  {
    key: 'adopt', folder: 'adopt',
    name: "Adopt Strategy Consultant",
    kind: "Healthcare social media design",
    text: "Procedure posts for Nepa Cosmetic Plastic Surgery: before and after layouts, services and treatment explainers, in English and Nepali.",
    tags: ["Social media", "Healthcare"],
    works: [
      { file: 'rhinoplasty', w: 520, h: 520, title: "Rhinoplasty", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'asian-eyelid-surgery', w: 520, h: 520, title: "Asian eyelid surgery", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'blepharoplasty-upper-lower', w: 520, h: 520, title: "Blepharoplasty, upper and lower", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'double-chin', w: 520, h: 520, title: "Double chin", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'browlift', w: 520, h: 520, title: "Browlift", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'earlobe-repair', w: 520, h: 520, title: "Earlobe repair and bat ear correction", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'you-look-tired', w: 520, h: 650, title: "You look tired", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'botox-treatment', w: 520, h: 650, title: "Botox treatment", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'services-list', w: 520, h: 652, title: "Services", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'look-refreshed-botox', w: 520, h: 737, title: "Look refreshed with Botox", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'hair-gfc-treatment', w: 520, h: 780, title: "Hair GFC treatment", client: "Nepa Cosmetic Plastic Surgery" },
      { file: 'wrinkle-free-botox', w: 520, h: 520, title: "Wrinkle free Botox", client: "Nepa Cosmetic Plastic Surgery" }
    ]
  },
  {
    key: '3d', folder: '3d-design',
    name: "3D design",
    kind: "SketchUp modelling",
    text: "Kitchen layouts and a TV cabinet modelled in SketchUp, shown from several angles so a client can see the room before anything is built.",
    tags: ["3D", "SketchUp", "Interior"],
    works: [
      { file: 'kitchen-1-1', w: 560, h: 333, title: "Kitchen design 1, view 1", client: "Kitchen design 1" },
      { file: 'kitchen-1-2', w: 560, h: 290, title: "Kitchen design 1, view 2", client: "Kitchen design 1" },
      { file: 'kitchen-1-3', w: 560, h: 261, title: "Kitchen design 1, view 3", client: "Kitchen design 1" },
      { file: 'kitchen-1-4', w: 560, h: 399, title: "Kitchen design 1, view 4", client: "Kitchen design 1" },
      { file: 'kitchen-1-5', w: 560, h: 310, title: "Kitchen design 1, view 5", client: "Kitchen design 1" },
      { file: 'kitchen-1-6', w: 560, h: 296, title: "Kitchen design 1, view 6", client: "Kitchen design 1" },
      { file: 'kitchen-1-7', w: 560, h: 331, title: "Kitchen design 1, view 7", client: "Kitchen design 1" },
      { file: 'kitchen-2-1', w: 560, h: 333, title: "Kitchen design 2, view 1", client: "Kitchen design 2" },
      { file: 'kitchen-2-2', w: 560, h: 333, title: "Kitchen design 2, view 2", client: "Kitchen design 2" },
      { file: 'kitchen-2-3', w: 560, h: 295, title: "Kitchen design 2, view 3", client: "Kitchen design 2" },
      { file: 'kitchen-2-4', w: 560, h: 331, title: "Kitchen design 2, view 4", client: "Kitchen design 2" },
      { file: 'kitchen-2-5', w: 560, h: 327, title: "Kitchen design 2, view 5", client: "Kitchen design 2" },
      { file: 'kitchen-2-6', w: 560, h: 322, title: "Kitchen design 2, view 6", client: "Kitchen design 2" },
      { file: 'kitchen-2-7', w: 560, h: 314, title: "Kitchen design 2, view 7", client: "Kitchen design 2" },
      { file: 'kitchen-2-8', w: 560, h: 331, title: "Kitchen design 2, view 8", client: "Kitchen design 2" },
      { file: 'kitchen-2-9', w: 560, h: 362, title: "Kitchen design 2, view 9", client: "Kitchen design 2" },
      { file: 'kitchen-3-1', w: 560, h: 377, title: "Kitchen design 3, view 1", client: "Kitchen design 3" },
      { file: 'kitchen-3-2', w: 560, h: 424, title: "Kitchen design 3, view 2", client: "Kitchen design 3" },
      { file: 'kitchen-3-3', w: 560, h: 366, title: "Kitchen design 3, view 3", client: "Kitchen design 3" },
      { file: 'tv-cabinet-1', w: 560, h: 279, title: "TV cabinet design, view 1", client: "TV cabinet design" },
      { file: 'tv-cabinet-2', w: 560, h: 321, title: "TV cabinet design, view 2", client: "TV cabinet design" },
      { file: 'tv-cabinet-3', w: 560, h: 340, title: "TV cabinet design, view 3", client: "TV cabinet design" },
      { file: 'tv-cabinet-4', w: 560, h: 333, title: "TV cabinet design, view 4", client: "TV cabinet design" },
      { file: 'tv-cabinet-5', w: 560, h: 298, title: "TV cabinet design, view 5", client: "TV cabinet design" },
      { file: 'tv-cabinet-6', w: 560, h: 310, title: "TV cabinet design, view 6", client: "TV cabinet design" },
      { file: 'tv-cabinet-7', w: 560, h: 298, title: "TV cabinet design, view 7", client: "TV cabinet design" },
      { file: 'tv-cabinet-8', w: 560, h: 271, title: "TV cabinet design, view 8", client: "TV cabinet design" },
      { file: 'tv-cabinet-9', w: 560, h: 259, title: "TV cabinet design, view 9", client: "TV cabinet design" },
      { file: 'tv-cabinet-10', w: 560, h: 300, title: "TV cabinet design, view 10", client: "TV cabinet design" },
      { file: 'tv-cabinet-11', w: 560, h: 374, title: "TV cabinet design, view 11", client: "TV cabinet design" },
      { file: 'tv-cabinet-12', w: 560, h: 302, title: "TV cabinet design, view 12", client: "TV cabinet design" }
    ]
  },
  {
    key: 'logo', folder: 'logo',
    name: "Logo design",
    kind: "Brand identity",
    text: "Logos for Sargam Chemical and its product brands, Kathmandu Om Shree, Salina Beauty Parlor, Aaroma Cafe and Guntabya.",
    tags: ["Logo", "Branding"],
    works: [
      { file: 'nimbu-patta', w: 520, h: 390, title: "Nimbu Patta" },
      { file: 'neem-patta', w: 520, h: 390, title: "Neem Patta" },
      { file: 'gulab-patta', w: 520, h: 390, title: "Gulab Patta" },
      { file: 'grihini', w: 520, h: 390, title: "Grihini" },
      { file: 'ktm', w: 520, h: 390, title: "KTM" },
      { file: 'sargam-chemical', w: 520, h: 390, title: "Sargam Chemical" },
      { file: 'ktm-gold', w: 520, h: 390, title: "KTM Gold" },
      { file: 'mero-desh-ko-utpadan', w: 520, h: 390, title: "Mero Desh Ko Utpadan" },
      { file: 'kathmandu-om-shree', w: 520, h: 390, title: "Kathmandu Om Shree" },
      { file: 'salina-beauty-parlor', w: 520, h: 390, title: "Salina Beauty Parlor" },
      { file: 'aaroma-cafe', w: 520, h: 390, title: "Aaroma Cafe" },
      { file: 'guntabya', w: 520, h: 390, title: "Guntabya" },
      { file: 'sargam-mountain-mark', w: 520, h: 390, title: "Sargam mountain mark" },
      { file: 'mero-desh-ko-utpadan-seal', w: 520, h: 390, title: "Mero Desh Ko Utpadan seal" }
    ]
  }
];

const EXPERIENCE = {
  role: 'Graphic Designer, Video Editor and Social Media Handler',
  company: 'Guntabya Technologies',
  date: 'Jan 2025 to Jan 2026',
  summary:
    'I designed the graphics for digital marketing campaigns, edited promotional videos and ran the social media content for a travel and hotel booking platform. Everything had to look like one brand, from a Facebook post to a billboard.',
  stats: [
    { value: 40, suffix: '%', label: 'more social engagement in 6 months' },
    { value: 50, suffix: '+', label: 'marketing designs delivered' },
    { value: 30, suffix: '+', label: 'promotional videos edited' }
  ],
  tools: ['Adobe Photoshop', 'Canva', 'CapCut Pro', 'Premiere Pro', 'Social media management'],
  letter: 'images/certs/experience-letter.webp'
};

const PROJECTS = [
  {
    title: 'Dupche Pharmacy',
    text: 'A pharmacy system where people book appointments, order medicines and see current offers.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/NeshanShrestha8848/Pharmacy',
    hue: 168
  },
  {
    title: 'Luxlife Furniture',
    text: 'A furniture store with a cart, payments and a custom-order option for made-to-measure pieces.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/NeshanShrestha8848/luxlife-db',
    hue: 28
  },
  {
    title: 'Primestate Real Estate',
    text: 'A property platform with search, a responsive layout and a chat with the owner.',
    tech: ['React', 'SCSS', 'Express', 'Node.js', 'MongoDB'],
    github: 'https://github.com/NeshanShrestha8848/Primestates',
    hue: 222
  }
];

const CERTS = [
  {
    title: 'IT Essentials: PC Hardware and Software',
    org: 'Cisco Networking Academy',
    date: '28 Apr 2023',
    text: 'Hardware, operating systems, software installation, troubleshooting and networking basics.',
    img: 'images/certs/cisco.webp'
  },
  {
    title: 'Digital Marketing Course',
    org: 'cODEIT',
    date: '27 Mar 2026',
    text: 'SEO, social media and email marketing, content strategy, Google Ads and campaign optimization.',
    img: 'images/certs/codeit.webp'
  }
];

const SERVICES = [
  { title: 'Graphic design', text: 'Social media posts, stories, billboards, posters and brochures that look like one brand.', icon: 'M12 3l2.4 5 5.6.8-4 3.9.9 5.6L12 15.6 7.1 18.3 8 12.7 4 8.8 9.6 8z' },
  { title: 'Video editing', text: 'Promotional videos and short clips cut for social media in Premiere Pro and CapCut.', icon: 'M4 6h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm13 4 4-2.5v9L17 14z' },
  { title: 'Web development', text: 'Full websites with front end, back end and database, in PHP, MySQL, React and Node.', icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16' },
  { title: 'UI/UX design', text: 'Clear layouts and flows for websites and apps, designed before a line of code is written.', icon: 'M4 4h16v12H4zM8 20h8M12 16v4' },
  { title: '3D modeling', text: '3D models and visualizations for products, concepts and digital experiences.', icon: 'M12 3 21 8v8l-9 5-9-5V8l9-5zm0 0v10m9-5-9 5-9-5m9 5v8' }
];

const ABOUT = {
  photo: 'images/hero/neshan-mountain.webp',
  paragraphs: [
    "I'm a graphic and multimedia designer from Kathmandu who also builds websites. For a year I was the in-house designer, video editor and social media handler at Guntabya, a travel and hotel booking platform, where one campaign could mean a Facebook post, a story, a short video and a billboard that all had to feel like the same brand.",
    "Since then I have designed social media, print and packaging for businesses across Nepal: hotels, education consultancies, trekking companies, furniture suppliers, a plastic surgery clinic and a detergent manufacturer. I like work with a clear message, tidy layouts and files that are ready to print or post.",
    "I'm studying BCA at Kathmandu Business Campus, and I write the code for my own web projects, front end, back end and database. That means I can design a site and also build it."
  ],
  facts: [
    { label: 'Based in', value: 'Balaju, Kathmandu, Nepal' },
    { label: 'Experience', value: '1 year in-house, plus freelance client work' },
    { label: 'Studying', value: 'BCA, Kathmandu Business Campus' },
    { label: 'Works with', value: 'Startups, agencies, local businesses' },
    { label: 'Availability', value: 'Open to full-time roles and freelance projects' }
  ]
};

const SKILLS = [
  { group: 'Design', items: ['Social media design', 'Brochures and flyers', 'Packaging', 'Billboards', 'Logo and branding', 'UI/UX design', 'Photoshop', 'Canva'] },
  { group: 'Video and content', items: ['Premiere Pro', 'CapCut Pro', 'Promo videos', 'Reels and shorts', 'Social media management'] },
  { group: 'Development', items: ['HTML', 'CSS', 'SCSS', 'JavaScript', 'React', 'PHP', 'Node.js', 'Express', 'MySQL', 'MongoDB'] }
];


const SOCIAL = {
  email: 'neshanshrestha5@gmail.com',
  phone: '+9779845059549',
  github: 'https://github.com/NeshanShrestha8848',
  linkedin: 'https://www.linkedin.com/feed/'
};
