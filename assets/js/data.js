(function (global) {
  'use strict';

  var STORAGE_KEY = 'azit_manikpuri_studio_v12';
  var ANALYTICS_KEY = 'azit_studio_analytics_v1';
  var VIEWED_HIGHLIGHTS_KEY = 'azit_viewed_highlights_v1';

  var STUDIO_MEDIA_LIBRARY = [
    { label: '01 — Courtyard Walk (Udaipur)', path: 'assets/images/courtyard-walk.png' },
    { label: '02 — Sacred Pheras (Jaipur)', path: 'assets/images/sacred-pheras.png' },
    { label: '03 — Bridal Jharokha (Jodhpur)', path: 'assets/images/bridal-jharokha.png' },
    { label: '04 — Sangeet & Diyas (Udaipur)', path: 'assets/images/sangeet-diyas.png' },
    { label: '05 — Coastal Terrace (Goa)', path: 'assets/images/coastal-terrace.png' },
    { label: '06 — Varmala & Haldi (Jaipur)', path: 'assets/images/varmala-haldi.png' },
    { label: '07 — Baraat & Vidai (Mumbai)', path: 'assets/images/baraat-vidai.png' },
    { label: '08 — Azit Manikpuri Portrait', path: 'assets/images/studio-portrait.png' }
  ];

  var LEGACY_IMAGE_MAP = {
  "home/images/image_1.png": "assets/images/courtyard-walk.png",
  "gallery/images/image_1.png": "assets/images/courtyard-walk.png",
  "stories/images/image_1.png": "assets/images/courtyard-walk.png",
  "home/images/image_2.png": "assets/images/sacred-pheras.png",
  "gallery/images/image_2.png": "assets/images/sacred-pheras.png",
  "stories/images/image_5.png": "assets/images/sacred-pheras.png",
  "home/images/image_3.png": "assets/images/bridal-jharokha.png",
  "gallery/images/image_3.png": "assets/images/bridal-jharokha.png",
  "home/images/image_4.png": "assets/images/sangeet-diyas.png",
  "gallery/images/image_4.png": "assets/images/sangeet-diyas.png",
  "stories/images/image_3.png": "assets/images/sangeet-diyas.png",
  "home/images/image_5.png": "assets/images/coastal-terrace.png",
  "gallery/images/image_5.png": "assets/images/coastal-terrace.png",
  "stories/images/image_4.png": "assets/images/coastal-terrace.png",
  "gallery/images/image_6.png": "assets/images/varmala-haldi.png",
  "gallery/images/image_7.png": "assets/images/baraat-vidai.png",
  "stories/images/image_2.png": "assets/images/baraat-vidai.png",
  "about/images/image_1.png": "assets/images/studio-portrait.png"
};

  var DEFAULT_STUDIO_DATA = {
    homeHeader: {
      eyebrow: 'Mumbai & Jaipur — Season 2026–2027',
      title: 'Sacred Light & Rituals',
      subtitle: 'Documentary Indian wedding photography on medium-format film and digital across Udaipur, Jaipur, Goa, and Mumbai—honouring unposed haldi mornings, heritage havelis, and quiet pheras.',
      primaryBtn: 'View Stories',
      secondaryBtn: 'Explore Gallery'
    },
    calendar: [
      { season: 'Nov — Dec 2026 (Udaipur)', status: 'Booked', highlight: false },
      { season: 'Jan — Feb 2027 (Jaipur & Goa)', status: 'Booked', highlight: false },
      { season: 'Mar — May 2027 (Mumbai)', status: 'Available', highlight: true },
      { season: 'Oct — Dec 2027 Season', status: 'Available', highlight: true }
    ],
    enquirePage: {
      indexLabel: 'Index 04 / Bookings',
      statusBadge: '2026 — 2027 Open',
      title: 'Request Availability',
      subtitle: 'We accept eighteen wedding commissions each year so every couple receives our complete focus from the first conversation to the final archival monograph. Share your dates and rasam schedule below—we reply personally within 48 hours.',
      email: 'studio@azitmanikpuri.com',
      phone: '+91 98204 11842',
      consultationNote: 'Studio consultations in Mumbai, Jaipur, or via video call by appointment.'
    },
    enquiries: [],
    homeFrames: {
      hero: {
        image: 'assets/images/courtyard-walk.png',
        alt: 'Bride and groom walking hand-in-hand through a sunlit sandstone courtyard in Udaipur',
        title: 'Aarav & Meera',
        meta: '01 / Udaipur'
      },
      ceremony: {
        image: 'assets/images/sacred-pheras.png',
        alt: 'Intimate outdoor wedding pheras in a heritage courtyard in Jaipur',
        label: '02 — Pheras',
        location: 'Jaipur'
      },
      portrait: {
        image: 'assets/images/bridal-jharokha.png',
        alt: 'Quiet bridal portrait near an arched sandstone jharokha window',
        label: '03 — Bridal Study',
        location: 'Jodhpur'
      },
      series04: {
        image: 'assets/images/sangeet-diyas.png',
        alt: 'Candlelit Sangeet and reception supper under heritage stone arches',
        heading: 'Sangeet & Diyas',
        seriesLabel: 'Series 04',
        title: 'Kavya & Rohan',
        meta: 'Udaipur, 2027',
        caption: 'Candlelit courtyard supper and folk music beside Lake Pichola.'
      },
      series05: {
        image: 'assets/images/coastal-terrace.png',
        alt: 'Newlywed couple laughing candidly on a coastal heritage terrace in Goa',
        heading: 'Coastal Vows',
        seriesLabel: 'Series 05',
        title: 'Ananya & Kabir',
        meta: 'Goa, 2027',
        caption: 'Late-afternoon sea breeze across terracotta verandas in Assagao.'
      }
    },
    aboutFrame: {
      studioPortrait: {
        image: 'assets/images/studio-portrait.png',
        alt: 'Azit Manikpuri holding a medium-format film camera in the studio',
        name: 'Azit Manikpuri',
        role: 'Principal'
      }
    },
    aboutPage: {
      indexLabel: 'Index 03 / The Studio',
      estLabel: 'Season 2027',
      subtitle: 'Architectural training, documentary instinct, and eighteen Indian wedding commissions each year.',
      bioHeading: 'Observation Over Direction',
      bioParagraph1: 'Before establishing AZIT Manikpuri Studio for the 2027 season, Azit spent years studying heritage architecture and intimate human rituals across Rajasthan, Mumbai, and Goa. We never ask you to pause your emotions for the camera—capturing how morning light enters a haveli, how haldi, mehendi, and pheras unfold naturally, and the quiet bond between two families.',
      bioParagraph2: 'Long after the music fades and the décor is packed away, these frames remain as your family’s living memory. Blending medium-format film and digital, we preserve Banarasi silk, marigold garlands, sindoor, and evening diya light with colour and dignity that stay true decades from now.',
      stats: [
        { value: '18', label: 'Weddings / Year' },
        { value: '120', label: 'Medium Format Film' },
        { value: '48h', label: 'Preview Delivery' }
      ],
      commissionsPeriod: '2026 — 2027',
      commissions: [
        {
          number: '01',
          title: 'Full Celebration',
          description: 'Three days of documentary coverage from Haldi and Mehendi through Sangeet, Baraat, Pheras, and Reception, with two photographers and 120mm film.',
          price: 'From ₹4,50,000',
          scope: 'weekend'
        },
        {
          number: '02',
          title: 'Wedding Day',
          description: 'Twelve hours of continuous coverage encompassing Baraat, Jaimala, Pheras, and Vidai, delivered via a private online archive and archival cotton prints.',
          price: 'From ₹2,75,000',
          scope: 'single'
        },
        {
          number: '03',
          title: 'Silk Monograph',
          description: 'A hand-bound raw silk and Belgian linen wedding book printed on Hahnemühle archival paper, sequenced personally by Azit Manikpuri.',
          price: 'Bespoke Edition',
          scope: 'intimate'
        }
      ],
      faqs: [
        {
          question: 'How far in advance should we enquire?',
          answer: 'Most couples reach out 8 to 14 months ahead of their wedding dates, particularly for auspicious winter muhurat weekends (November–February) in Udaipur, Jaipur, Goa, and Delhi. Intimate home ceremonies can often be accommodated on shorter notice.'
        },
        {
          question: 'Do you travel across India and abroad?',
          answer: 'Yes. Based between Mumbai and Jaipur, we document celebrations across Udaipur, Jodhpur, Delhi, Goa, Kerala, and destination weddings worldwide. Travel and accommodation logistics are quoted transparently with no markup.'
        },
        {
          question: 'How many photographs do we receive?',
          answer: 'A curated preview of 40 frames arrives within 48 hours. Single-day weddings typically yield 600–800 edited frames, while multi-day celebrations (Haldi, Mehendi, Sangeet, Pheras) deliver 1,100–1,500 frames within six weeks.'
        }
      ]
    },
    galleryPlates: [
      {
        id: 'plate-01',
        title: 'Courtyard Walk',
        lightboxTitle: 'Aarav & Meera — Courtyard Walk',
        plateNumber: 'Photo 01',
        meta: '01 / UDAIPUR / 35MM FILM',
        location: 'City Palace, Udaipur',
        category: 'portraits',
        aspect: '3/4',
        image: 'assets/images/courtyard-walk.png',
        alt: 'Bride and groom walking through sunlit sandstone courtyard'
      },
      {
        id: 'plate-02',
        title: 'Sacred Pheras',
        lightboxTitle: 'Naina & Vikram — Sacred Pheras',
        plateNumber: 'Photo 02',
        meta: '02 / JAIPUR / MEDIUM FORMAT',
        location: 'Samode Palace, Jaipur',
        category: 'ceremonies',
        aspect: '4/3',
        image: 'assets/images/sacred-pheras.png',
        alt: 'Outdoor wedding pheras in heritage courtyard'
      },
      {
        id: 'plate-03',
        title: 'Bridal Study',
        lightboxTitle: 'Meera — Morning Jharokha Study',
        plateNumber: 'Photo 03',
        meta: '03 / JODHPUR / MEDIUM FORMAT',
        location: 'Raas Haveli, Jodhpur',
        category: 'portraits',
        aspect: '3/4',
        image: 'assets/images/bridal-jharokha.png',
        alt: 'Editorial bridal portrait near arched jharokha window'
      },
      {
        id: 'plate-04',
        title: 'Diya & Marigold',
        lightboxTitle: 'Kavya & Rohan — Diya & Marigold',
        plateNumber: 'Photo 04',
        meta: '04 / UDAIPUR / 35MM FILM',
        location: 'Taj Lake Palace, Udaipur',
        category: 'details',
        aspect: '4/3',
        image: 'assets/images/sangeet-diyas.png',
        alt: 'Candlelit Sangeet dinner table at twilight'
      },
      {
        id: 'plate-05',
        title: 'Terrace Wind',
        lightboxTitle: 'Ananya & Kabir — Terrace Wind',
        plateNumber: 'Photo 05',
        meta: '05 / GOA / 35MM FILM',
        location: 'Assagao Villa, Goa',
        category: 'portraits',
        aspect: '3/4',
        image: 'assets/images/coastal-terrace.png',
        alt: 'Couple laughing on coastal heritage terrace'
      },
      {
        id: 'plate-06',
        title: 'Varmala & Haldi',
        lightboxTitle: 'Still Life — Varmala & Haldi',
        plateNumber: 'Photo 06',
        meta: '06 / JAIPUR / MEDIUM FORMAT',
        location: 'Rambagh Palace, Jaipur',
        category: 'details',
        aspect: 'square',
        image: 'assets/images/varmala-haldi.png',
        alt: 'Floral varmala garlands beside handwritten ceremony notes'
      },
      {
        id: 'plate-07',
        title: 'Baraat & Vidai',
        lightboxTitle: 'Tara & Siddharth — Baraat & Vidai',
        plateNumber: 'Photo 07',
        meta: '07 / MUMBAI / 35MM FILM',
        location: 'Ballard Estate, Mumbai',
        category: 'ceremonies',
        aspect: '4/3',
        image: 'assets/images/baraat-vidai.png',
        alt: 'Bride and groom stepping out of heritage Mumbai building'
      },
      {
        id: 'plate-08',
        title: 'Haldi Courtyard',
        lightboxTitle: 'Aarav & Meera — Haldi Courtyard',
        plateNumber: 'Photo 08',
        meta: '08 / UDAIPUR / 35MM FILM',
        location: 'Jagmandir, Udaipur',
        category: 'ceremonies',
        aspect: '4/3',
        image: 'assets/images/courtyard-walk.png',
        alt: 'Morning haldi walk in sunlit Udaipur courtyard'
      },
      {
        id: 'plate-09',
        title: 'Mehendi Afternoon',
        lightboxTitle: 'Kavya — Mehendi Afternoon',
        plateNumber: 'Photo 09',
        meta: '09 / JAIPUR / MEDIUM FORMAT',
        location: 'Samode Palace, Jaipur',
        category: 'portraits',
        aspect: '3/4',
        image: 'assets/images/bridal-jharokha.png',
        alt: 'Bride seated by sandstone jharokha during mehendi'
      },
      {
        id: 'plate-10',
        title: 'Mandap Diyas',
        lightboxTitle: 'Naina & Vikram — Mandap Diyas',
        plateNumber: 'Photo 10',
        meta: '10 / JODHPUR / 35MM FILM',
        location: 'Raas Haveli, Jodhpur',
        category: 'details',
        aspect: '4/3',
        image: 'assets/images/sangeet-diyas.png',
        alt: 'Brass diyas lit around evening wedding mandap'
      },
      {
        id: 'plate-11',
        title: 'Sangeet Terrace',
        lightboxTitle: 'Ananya & Kabir — Sangeet Terrace',
        plateNumber: 'Photo 11',
        meta: '11 / GOA / 35MM FILM',
        location: 'Assagao Villa, Goa',
        category: 'portraits',
        aspect: '3/4',
        image: 'assets/images/coastal-terrace.png',
        alt: 'Couple laughing on heritage terrace before sangeet'
      },
      {
        id: 'plate-12',
        title: 'Agni & Vows',
        lightboxTitle: 'Tara & Siddharth — Agni & Vows',
        plateNumber: 'Photo 12',
        meta: '12 / MUMBAI / MEDIUM FORMAT',
        location: 'Colaba Courtyard, Mumbai',
        category: 'ceremonies',
        aspect: '4/3',
        image: 'assets/images/sacred-pheras.png',
        alt: 'Seven pheras around the sacred fire'
      },
      {
        id: 'plate-13',
        title: 'Lake Pichola Walk',
        lightboxTitle: 'Aarav & Meera — Lake Pichola Walk',
        plateNumber: 'Photo 13',
        meta: '13 / UDAIPUR / 35MM FILM',
        location: 'City Palace, Udaipur',
        category: 'portraits',
        aspect: '3/4',
        image: 'assets/images/courtyard-walk.png',
        alt: 'Newlyweds walking along Udaipur palace steps'
      },
      {
        id: 'plate-14',
        title: 'Palace Exit',
        lightboxTitle: 'Tara & Siddharth — Palace Exit',
        plateNumber: 'Photo 14',
        meta: '14 / MUMBAI / 35MM FILM',
        location: 'Horniman Circle, Mumbai',
        category: 'ceremonies',
        aspect: '4/3',
        image: 'assets/images/baraat-vidai.png',
        alt: 'Couple exiting heritage archway after ceremony'
      },
      {
        id: 'plate-15',
        title: 'Sangeet Supper',
        lightboxTitle: 'Kavya & Rohan — Sangeet Supper',
        plateNumber: 'Photo 15',
        meta: '15 / JAIPUR / ILFORD HP5',
        location: 'Amer Road, Jaipur',
        category: 'details',
        aspect: '4/3',
        image: 'assets/images/sangeet-diyas.png',
        alt: 'Candlelit courtyard dinner table in Jaipur'
      },
      {
        id: 'plate-16',
        title: 'Veranda Breeze',
        lightboxTitle: 'Ananya & Kabir — Veranda Breeze',
        plateNumber: 'Photo 16',
        meta: '16 / GOA / 35MM FILM',
        location: 'Assagao, Goa',
        category: 'portraits',
        aspect: '3/4',
        image: 'assets/images/coastal-terrace.png',
        alt: 'Golden hour portrait on laterite veranda'
      },
      {
        id: 'plate-17',
        title: 'Marwari Pheras',
        lightboxTitle: 'Naina & Vikram — Marwari Pheras',
        plateNumber: 'Photo 17',
        meta: '17 / JODHPUR / MEDIUM FORMAT',
        location: 'Mehrangarh Foothills, Jodhpur',
        category: 'ceremonies',
        aspect: '4/3',
        image: 'assets/images/sacred-pheras.png',
        alt: 'Family gathered for traditional Marwari pheras'
      },
      {
        id: 'plate-18',
        title: 'Mogra & Brass',
        lightboxTitle: 'Still Life — Mogra & Brass',
        plateNumber: 'Photo 18',
        meta: '18 / JAIPUR / MEDIUM FORMAT',
        location: 'Rambagh Palace, Jaipur',
        category: 'details',
        aspect: 'square',
        image: 'assets/images/varmala-haldi.png',
        alt: 'Fresh jasmine garlands beside handwritten notes'
      },
      {
        id: 'plate-19',
        title: 'Jharokha Light',
        lightboxTitle: 'Meera — Jharokha Light',
        plateNumber: 'Photo 19',
        meta: '19 / UDAIPUR / MEDIUM FORMAT',
        location: 'City Palace, Udaipur',
        category: 'portraits',
        aspect: '3/4',
        image: 'assets/images/bridal-jharokha.png',
        alt: 'Bride standing in soft morning window light'
      },
      {
        id: 'plate-20',
        title: 'Twilight Aashirwad',
        lightboxTitle: 'Kavya & Rohan — Twilight Aashirwad',
        plateNumber: 'Photo 20',
        meta: '20 / JAIPUR / 35MM FILM',
        location: 'Samode Palace, Jaipur',
        category: 'ceremonies',
        aspect: '4/3',
        image: 'assets/images/sangeet-diyas.png',
        alt: 'Evening blessings under candlelit arches'
      }
    ],
    storyHighlights: [
      {
        id: 'hl-haldi',
        title: 'Haldi',
        cover: 'assets/images/courtyard-walk.png',
        slides: [
          { image: 'assets/images/courtyard-walk.png', caption: 'Morning Haldi in Udaipur — brass urulis & marigold' },
          { image: 'assets/images/varmala-haldi.png', caption: 'Fresh mogra & turmeric ceremony details' },
          { image: 'assets/images/courtyard-walk.png', caption: 'Sunlit courtyard laughter before noon' }
        ]
      },
      {
        id: 'hl-mehendi',
        title: 'Mehendi',
        cover: 'assets/images/bridal-jharokha.png',
        slides: [
          { image: 'assets/images/bridal-jharokha.png', caption: 'Quiet bridal study by the jharokha window' },
          { image: 'assets/images/coastal-terrace.png', caption: 'Afternoon folk music on the terrace' }
        ]
      },
      {
        id: 'hl-sangeet',
        title: 'Sangeet',
        cover: 'assets/images/sangeet-diyas.png',
        slides: [
          { image: 'assets/images/sangeet-diyas.png', caption: 'Candlelit sangeet dinner beside Lake Pichola' },
          { image: 'assets/images/sangeet-diyas.png', caption: 'Warm diyas under carved stone arches' }
        ]
      },
      {
        id: 'hl-baraat',
        title: 'Baraat',
        cover: 'assets/images/baraat-vidai.png',
        slides: [
          { image: 'assets/images/baraat-vidai.png', caption: 'Baraat arrival at Ballard Estate, Mumbai' },
          { image: 'assets/images/baraat-vidai.png', caption: 'Stepping out into historic streets' }
        ]
      },
      {
        id: 'hl-pheras',
        title: 'Pheras',
        cover: 'assets/images/sacred-pheras.png',
        slides: [
          { image: 'assets/images/sacred-pheras.png', caption: 'Sacred pheras in Samode Palace, Jaipur' },
          { image: 'assets/images/sacred-pheras.png', caption: 'Seven vows around the sacred fire' }
        ]
      },
      {
        id: 'hl-vidai',
        title: 'Vidai',
        cover: 'assets/images/coastal-terrace.png',
        slides: [
          { image: 'assets/images/coastal-terrace.png', caption: 'Golden hour farewell in Assagao, Goa' },
          { image: 'assets/images/coastal-terrace.png', caption: 'Quiet moments after the ceremony' }
        ]
      }
    ],
    stories: [
      {
        id: 'aarav-meera',
        featured: true,
        couple: 'Aarav & Meera',
        city: 'Udaipur',
        date: '18 Nov 2026',
        location: 'City Palace & Jagmandir, Udaipur',
        platesCount: '64 Photos',
        meta: '18 NOV 2026 / CITY PALACE, UDAIPUR / 64 Photos',
        summary: 'Over three winter days in Udaipur, Aarav and Meera gathered close family for morning haldi in the courtyard, folk music by Lake Pichola, and sunset pheras framed by sandstone arches.',
        essay: 'Aarav and Meera first met at a monsoon architecture lecture in Mumbai, bonding over old courtyard sketches and shared filter coffee after the rain. For their three-day Udaipur wedding, we chose to portray them without staging a single pose—capturing the unhurried haldi morning with brass urulis and marigold petals, Meera’s quiet calm by the jharokha window, and the warmth between them as sunset pheras unfolded beside Lake Pichola on medium-format film.',
        day1: 'Haldi morning & Mehendi courtyard',
        day2: 'Sangeet, Baraat & Sunset Pheras',
        days: [
          { label: 'Day 01', text: 'Haldi morning & Mehendi courtyard' },
          { label: 'Day 02', text: 'Sangeet, Baraat & Sunset Pheras' }
        ],
        filmStock: 'Kodak Portra 400 / Ilford HP5',
        image: 'assets/images/courtyard-walk.png',
        alt: 'Aarav and Meera walking through Udaipur courtyard',
        collage: [
          { image: 'assets/images/courtyard-walk.png', layout: 'full', caption: 'Morning light across the Udaipur sandstone courtyard' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'diptych', caption: 'Quiet bridal study before the haldi rasam' },
          { image: 'assets/images/varmala-haldi.png', layout: 'diptych', caption: 'Fresh mogra varmala and ceremony notes' },
          { image: 'assets/images/sacred-pheras.png', layout: 'full', caption: 'Sacred pheras beneath the courtyard mandap' },
          { image: 'assets/images/courtyard-walk.png', layout: 'diptych', caption: 'Walking together through the palace colonnade' },
          { image: 'assets/images/coastal-terrace.png', layout: 'diptych', caption: 'Late afternoon breeze on the upper terrace' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Candlelit sangeet supper beside Lake Pichola' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'diptych', caption: 'Brass diyas along the long reception tables' },
          { image: 'assets/images/baraat-vidai.png', layout: 'diptych', caption: 'Emotional vidai at the palace steps' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Evening toasts under carved stone arches' },
          { image: 'assets/images/sacred-pheras.png', layout: 'diptych', caption: 'Family gathered around the sacred fire' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'diptych', caption: 'Dupatta and heirloom jewellery detail' },
          { image: 'assets/images/baraat-vidai.png', layout: 'full', caption: 'Stepping out after the morning rituals' },
          { image: 'assets/images/coastal-terrace.png', layout: 'diptych', caption: 'Last winter light over the Aravalli hills' },
          { image: 'assets/images/courtyard-walk.png', layout: 'diptych', caption: 'Final quiet walk through the courtyard' }
        ]
      },
      {
        id: 'tara-siddharth',
        featured: false,
        couple: 'Tara & Siddharth',
        city: 'Mumbai, 2026',
        date: '04 Dec 2026',
        location: 'Ballard Estate, Mumbai',
        platesCount: '58 Photos',
        meta: '04 DEC 2026 / BALLARD ESTATE, MUMBAI / 58 Photos',
        summary: 'An intimate South Mumbai morning ceremony followed by filter coffee, jaimala in the courtyard, and a candlelit family dinner.',
        essay: 'Tara and Siddharth met as neighbours in South Mumbai, crossing paths on morning walks through Ballard Estate years before they ever spoke. Wanting their wedding photographs to reflect that quiet familiarity, we portrayed them in motion along the very Art Deco stone colonnades where their story began—documenting the morning muhurat, a joyful brass-band baraat, and candlelit family toasts with gentle, observational framing.',
        day1: '',
        day2: '',
        filmStock: 'Kodak Portra 400',
        image: 'assets/images/baraat-vidai.png',
        alt: 'Tara and Siddharth exiting heritage Mumbai building',
        collage: [
          { image: 'assets/images/baraat-vidai.png', layout: 'full', caption: 'Stepping out into Ballard Estate after the ceremony' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'diptych', caption: 'Morning light through vintage teak shutters' },
          { image: 'assets/images/varmala-haldi.png', layout: 'diptych', caption: 'Varmala garlands and brass thali' },
          { image: 'assets/images/baraat-vidai.png', layout: 'full', caption: 'Walking through historic South Mumbai streets' },
          { image: 'assets/images/courtyard-walk.png', layout: 'diptych', caption: 'Quiet pause in the stone courtyard' },
          { image: 'assets/images/coastal-terrace.png', layout: 'diptych', caption: 'Evening breeze on the heritage terrace' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Long family tables lit by tapered candles' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Intimate reception dinner under stone arches' },
          { image: 'assets/images/sacred-pheras.png', layout: 'diptych', caption: 'Elders blessing the couple during pheras' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'diptych', caption: 'Late evening celebration by candlelight' },
          { image: 'assets/images/courtyard-walk.png', layout: 'full', caption: 'Sunlit colonnade portraits in Fort' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'diptych', caption: 'Chanderi veil detail before jaimala' },
          { image: 'assets/images/sacred-pheras.png', layout: 'diptych', caption: 'Ceremony seating in the inner garden' },
          { image: 'assets/images/coastal-terrace.png', layout: 'full', caption: 'Golden hour above Mumbai rooftops' },
          { image: 'assets/images/coastal-terrace.png', layout: 'full', caption: 'Closing frames at dusk' }
        ]
      },
      {
        id: 'kavya-rohan',
        featured: false,
        couple: 'Kavya & Rohan',
        city: 'Jaipur, 2027',
        date: '22 Jan 2027',
        location: 'Samode Palace, Jaipur',
        platesCount: '72 Photos',
        meta: '22 JAN 2027 / SAMODE PALACE, JAIPUR / 72 Photos',
        summary: 'A three-day winter celebration in Jaipur—haldi under neem trees, a royal sangeet courtyard, and starlit pheras.',
        essay: 'Kavya and Rohan first connected in Delhi over a mutual friend’s book launch, and spent the next two years travelling between Jaipur and Bombay. Set in the Aravalli hills at Samode Palace, we photographed their celebration with a focus on quiet intimacy amidst grandeur—framing morning chooda rituals in soft winter light, Manganiyar folk music under painted arches, and candid laughter around the midnight pheras.',
        day1: '',
        day2: '',
        filmStock: 'Ilford HP5',
        image: 'assets/images/sangeet-diyas.png',
        alt: 'Candlelit Sangeet dinner in Jaipur',
        collage: [
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Candlelit sangeet supper at Samode Palace' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'diptych', caption: 'Diyas and brassware along the courtyard table' },
          { image: 'assets/images/varmala-haldi.png', layout: 'diptych', caption: 'Marigold and mogra floral details' },
          { image: 'assets/images/sacred-pheras.png', layout: 'full', caption: 'Morning pheras beneath the sandstone pavilion' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'full', caption: 'Quiet bridal portrait before the baraat' },
          { image: 'assets/images/coastal-terrace.png', layout: 'diptych', caption: 'Winter sun across the palace ramparts' },
          { image: 'assets/images/courtyard-walk.png', layout: 'diptych', caption: 'Walking the carved stone loggia' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Four-hour sangeet dinner by ambient candlelight' },
          { image: 'assets/images/sacred-pheras.png', layout: 'diptych', caption: 'Guests gathered under painted arches' },
          { image: 'assets/images/sacred-pheras.png', layout: 'diptych', caption: 'Midnight pheras and aashirwad' },
          { image: 'assets/images/courtyard-walk.png', layout: 'full', caption: 'Afternoon walk in late January sun' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'diptych', caption: 'Morning calm inside the haveli' },
          { image: 'assets/images/baraat-vidai.png', layout: 'diptych', caption: 'Baraat arrival at the palace gate' },
          { image: 'assets/images/coastal-terrace.png', layout: 'full', caption: 'Laughter after the sindoor ceremony' },
          { image: 'assets/images/baraat-vidai.png', layout: 'full', caption: 'Vidai farewell at dawn' }
        ]
      },
      {
        id: 'ananya-kabir',
        featured: false,
        couple: 'Ananya & Kabir',
        city: 'Goa, 2027',
        date: '14 Feb 2027',
        location: 'Assagao Heritage Villa, Goa',
        platesCount: '52 Photos',
        meta: '14 FEB 2027 / ASSAGAO, GOA / 52 Photos',
        summary: 'Golden-hour pheras on a quiet laterite veranda in North Goa, followed by coastal fare and vinyl records.',
        essay: 'Ananya and Kabir met while restoring an old vinyl listening room in Bandra, drawn together by a shared love for jazz and coastal slow living. At their Assagao villa wedding in Goa, we portrayed them with effortless, wind-swept energy—letting the sea breeze lift Ananya’s organza pallu during the jaimala and capturing unguarded glances across a candlelit table for fifty.',
        day1: '',
        day2: '',
        filmStock: 'Kodak Portra 400',
        image: 'assets/images/coastal-terrace.png',
        alt: 'Ananya and Kabir in Goa',
        collage: [
          { image: 'assets/images/coastal-terrace.png', layout: 'full', caption: 'Coastal breeze across the Assagao veranda' },
          { image: 'assets/images/coastal-terrace.png', layout: 'diptych', caption: 'Golden hour on the heritage terrace' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'diptych', caption: 'Bridal study by the arched window' },
          { image: 'assets/images/sacred-pheras.png', layout: 'full', caption: 'Vows overlooking the palm-lined garden' },
          { image: 'assets/images/varmala-haldi.png', layout: 'full', caption: 'Minimalist florals and ceremony vows' },
          { image: 'assets/images/courtyard-walk.png', layout: 'diptych', caption: 'Stepping onto the sunlit laterite steps' },
          { image: 'assets/images/baraat-vidai.png', layout: 'diptych', caption: 'Afternoon walk through quiet Goa lanes' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Vinyl records and candlelit coastal supper' },
          { image: 'assets/images/baraat-vidai.png', layout: 'diptych', caption: 'Evening exit through historic archways' },
          { image: 'assets/images/coastal-terrace.png', layout: 'diptych', caption: 'Last light over terracotta roofs' },
          { image: 'assets/images/sacred-pheras.png', layout: 'full', caption: 'Intimate pheras under banyan shade' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'full', caption: 'Quiet morning portrait before mehendi' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'diptych', caption: 'Twilight table set for fifty guests' },
          { image: 'assets/images/courtyard-walk.png', layout: 'diptych', caption: 'Walking hand-in-hand through the courtyard' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Candlelit toasts into the night' }
        ]
      },
      {
        id: 'naina-vikram',
        featured: false,
        couple: 'Naina & Vikram',
        city: 'Jodhpur, 2026',
        date: '28 Nov 2026',
        location: 'Raas Haveli, Jodhpur',
        platesCount: '68 Photos',
        meta: '28 NOV 2026 / RAAS HAVELI, JODHPUR / 68 Photos',
        summary: 'Sixty close friends gathered beneath Mehrangarh Fort for morning haldi, mehendi, and starlit Marwari rasams.',
        essay: 'Naina and Vikram met during a winter trek in Ladakh, where a delayed mountain flight turned into hours of conversation. Framed by the red sandstone walls of Raas Haveli in Jodhpur, we portrayed their warmth and ease with each other—from sun-drenched haldi laughter in the garden to traditional Marwari bhaat and starlit pheras beneath Mehrangarh Fort.',
        day1: '',
        day2: '',
        filmStock: 'Kodak Portra 400',
        image: 'assets/images/sacred-pheras.png',
        alt: 'Naina and Vikram ceremony in Jodhpur',
        collage: [
          { image: 'assets/images/sacred-pheras.png', layout: 'full', caption: 'Ceremony beneath red sandstone arches in Jodhpur' },
          { image: 'assets/images/sacred-pheras.png', layout: 'diptych', caption: 'Morning mandap in the haveli garden' },
          { image: 'assets/images/varmala-haldi.png', layout: 'diptych', caption: 'Turmeric, rose petals, and ceremony garlands' },
          { image: 'assets/images/courtyard-walk.png', layout: 'full', caption: 'Quiet walk after the morning pheras' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'full', caption: 'Afternoon light inside the sandstone haveli' },
          { image: 'assets/images/coastal-terrace.png', layout: 'diptych', caption: 'Desert breeze before evening sangeet' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'diptych', caption: 'Long wooden tables under the courtyard' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Candlelight and folk music until midnight' },
          { image: 'assets/images/courtyard-walk.png', layout: 'diptych', caption: 'Weekend portraits in warm Jodhpur light' },
          { image: 'assets/images/sacred-pheras.png', layout: 'diptych', caption: 'Family gathered in the courtyard' },
          { image: 'assets/images/bridal-jharokha.png', layout: 'full', caption: 'Stillness before the afternoon rituals' },
          { image: 'assets/images/coastal-terrace.png', layout: 'diptych', caption: 'Golden hour beneath Mehrangarh Fort' },
          { image: 'assets/images/baraat-vidai.png', layout: 'diptych', caption: 'Stepping out into the evening air' },
          { image: 'assets/images/sangeet-diyas.png', layout: 'full', caption: 'Tapered candles across the stone terrace' },
          { image: 'assets/images/baraat-vidai.png', layout: 'full', caption: 'Final morning farewell in Jodhpur' }
        ]
      }
    ]
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getStudioData() {
    var fallback = deepClone(DEFAULT_STUDIO_DATA);
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      var stories = Array.isArray(parsed.stories) ? parsed.stories : fallback.stories;
      stories = stories.map(function (st) {
        if (!Array.isArray(st.collage) || st.collage.length === 0) {
          var defMatch = fallback.stories.find(function (d) { return d.id === st.id; });
          st.collage = defMatch && defMatch.collage ? deepClone(defMatch.collage) : [
            { image: st.image || 'assets/images/courtyard-walk.png', layout: 'full', caption: st.summary || '' }
          ];
        }
        return st;
      });
      return {
        homeHeader: Object.assign({}, fallback.homeHeader, parsed.homeHeader || {}),
        calendar: Array.isArray(parsed.calendar) ? parsed.calendar : fallback.calendar,
        enquirePage: Object.assign({}, fallback.enquirePage, parsed.enquirePage || {}),
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
        homeFrames: Object.assign({}, fallback.homeFrames, parsed.homeFrames || {}),
        aboutFrame: Object.assign({}, fallback.aboutFrame, parsed.aboutFrame || {}),
        aboutPage: Object.assign({}, fallback.aboutPage, parsed.aboutPage || {}),
        galleryPlates: Array.isArray(parsed.galleryPlates) ? parsed.galleryPlates : fallback.galleryPlates,
        storyHighlights: Array.isArray(parsed.storyHighlights) ? parsed.storyHighlights : fallback.storyHighlights,
        stories: stories
      };
    } catch (e) {
      return fallback;
    }
  }

  function saveStudioData(data) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetStudioData() {
    try {
      global.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore
    }
    return deepClone(DEFAULT_STUDIO_DATA);
  }

  function resolveAssetPath(src, prefixToRoot) {
    if (!src) return '';
    if (/^(https?:|data:|blob:|\/)/i.test(src)) return src;
    var normalized = src.replace(/^\.?\//, '');
    if (LEGACY_IMAGE_MAP[normalized]) normalized = LEGACY_IMAGE_MAP[normalized];
    if (!prefixToRoot || prefixToRoot === '.') return normalized;
    return prefixToRoot.replace(/\/$/, '') + '/' + normalized;
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getAnalytics() {
    var empty = { totalViews: 0, pageViews: {}, storyViews: {}, plateClicks: {} };
    try {
      var raw = global.localStorage.getItem(ANALYTICS_KEY);
      if (!raw) return empty;
      return Object.assign(empty, JSON.parse(raw));
    } catch (e) {
      return empty;
    }
  }

  function saveAnalytics(a) {
    try {
      global.localStorage.setItem(ANALYTICS_KEY, JSON.stringify(a));
    } catch (e) {}
  }

  function trackPageView(pageName) {
    var a = getAnalytics();
    a.totalViews = (a.totalViews || 0) + 1;
    a.pageViews[pageName] = (a.pageViews[pageName] || 0) + 1;
    saveAnalytics(a);
  }

  function trackStoryView(storyTitle) {
    var a = getAnalytics();
    a.storyViews[storyTitle] = (a.storyViews[storyTitle] || 0) + 1;
    saveAnalytics(a);
  }

  function trackPlateClick(plateTitle) {
    var a = getAnalytics();
    a.plateClicks[plateTitle] = (a.plateClicks[plateTitle] || 0) + 1;
    saveAnalytics(a);
  }

  function addEnquiry(entry) {
    var d = getStudioData();
    d.enquiries = Array.isArray(d.enquiries) ? d.enquiries : [];
    d.enquiries.unshift(Object.assign({
      id: 'enq-' + Date.now(),
      status: 'New',
      createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    }, entry));
    saveStudioData(d);
  }

  function getViewedHighlights() {
    try {
      var raw = global.localStorage.getItem(VIEWED_HIGHLIGHTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function markHighlightViewed(id) {
    try {
      var list = getViewedHighlights();
      if (list.indexOf(id) === -1) {
        list.push(id);
        global.localStorage.setItem(VIEWED_HIGHLIGHTS_KEY, JSON.stringify(list));
      }
    } catch (e) {}
  }

  function resetAnalytics() {
    try { global.localStorage.removeItem(ANALYTICS_KEY); } catch (e) {}
  }

  function getStoryDays(story) {
    if (!story) return [];
    if (Array.isArray(story.days)) {
      return story.days
        .map(function (d, idx) {
          var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
          var label = (d && d.label !== undefined ? String(d.label) : '').trim() || ('Day ' + num);
          var text = (d && d.text !== undefined ? String(d.text) : '').trim();
          return { label: label, text: text };
        })
        .filter(function (d) { return d.text.length > 0; });
    }
    var legacy = [];
    if (story.day1 && String(story.day1).trim()) legacy.push({ label: 'Day 01', text: String(story.day1).trim() });
    if (story.day2 && String(story.day2).trim()) legacy.push({ label: 'Day 02', text: String(story.day2).trim() });
    return legacy;
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    MEDIA_LIBRARY: STUDIO_MEDIA_LIBRARY,
    DEFAULT_DATA: DEFAULT_STUDIO_DATA,
    getData: getStudioData,
    saveData: saveStudioData,
    resetData: resetStudioData,
    resolveAssetPath: resolveAssetPath,
    getStoryDays: getStoryDays,
    getAnalytics: getAnalytics,
    trackPageView: trackPageView,
    trackStoryView: trackStoryView,
    trackPlateClick: trackPlateClick,
    addEnquiry: addEnquiry,
    resetAnalytics: resetAnalytics,
    getViewedHighlights: getViewedHighlights,
    markHighlightViewed: markHighlightViewed
  ,
    LEGACY_IMAGE_MAP: LEGACY_IMAGE_MAP,
    escapeHtml: escapeHtml
  };
  global.AzitStudio = api;
  global.MarenStudio = api;
})(window);
