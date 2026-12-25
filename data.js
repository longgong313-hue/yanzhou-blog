// YanZhou Blog · Categories and initial video entries

const CATEGORIES = [
  {
    id: "all",
    name: "All Stories",
    shortName: "All",
    page: "index.html",
    description: "Browse every video and visual essay on YanZhou Blog",
    icon: "grid"
  },
  {
    id: "animal",
    name: "Animals",
    shortName: "Animals",
    page: "animals.html",
    description: "Wildlife, cozy pets, and gentle moments from nature",
    icon: "paw"
  },
  {
    id: "funny",
    name: "Comedy",
    shortName: "Comedy",
    page: "comedy.html",
    description: "Lighthearted bloopers, funny pets, and everyday laughs",
    icon: "smile"
  },
  {
    id: "tech",
    name: "Tech",
    shortName: "Tech",
    page: "tech.html",
    description: "Minimal desks, creative hardware, and smart experiments",
    icon: "cpu"
  },
  {
    id: "documentary",
    name: "Documentaries",
    shortName: "Docs",
    page: "documentaries.html",
    description: "Slow stories of craft, landscapes, and quiet humanity",
    icon: "film"
  },
  {
    id: "travel",
    name: "Travel",
    shortName: "Travel",
    page: "travel.html",
    description: "Rainy alleys, open roads, and visual notes from afar",
    icon: "compass"
  },
  {
    id: "food",
    name: "Food",
    shortName: "Food",
    page: "food.html",
    description: "Steaming bowls, home cooking, and comforting rituals",
    icon: "coffee"
  }
];

const INITIAL_POSTS = [
  {
    id: "post-hero-01",
    title: "A Solitary Boat at Dawn: Waiting for the Mist Before the Crowds",
    category: "documentary",
    duration: "12:48",
    date: "2026-12-22",
    views: 48200,
    likes: 3420,
    author: "YanZhou",
    featured: true,
    cover: "assets/hero-ink-boat.jpg",
    summary: "At 5:20 AM the valley was still asleep beneath a blanket of silver fog. I set up a tripod and filmed twenty quiet minutes as a wooden boat drifted across mirror-calm water.",
    article: [
      "Along quiet southern rivers, the most unforgettable hour is never bright midday—it is that brief stillness right after dawn when mist breathes softly over the water.",
      "This short film skips heavy narration and leaves room for wooden oars, distant birdsong, and reeds brushing against the morning breeze. Put on headphones and let yourself slow down for a few minutes.",
      "Shot on a 35mm prime lens with gentle tripod pans so every frame lingers long enough to settle—much like ink diffusing slowly across paper."
    ],
    tags: ["Documentary", "Landscape", "Calm", "4K"],
    comments: [
      {
        id: "c1",
        author: "Harbor Mist",
        time: "2 hours ago",
        text: "That opening shot looks like a living watercolor painting. Absolutely serene."
      },
      {
        id: "c2",
        author: "Daniel K.",
        time: "Yesterday",
        text: "Watched this twice with noise-canceling headphones—instant calm after a long day."
      }
    ]
  },
  {
    id: "post-animal-01",
    title: "Red Panda in Morning Mist: Ten Golden Minutes on a Bamboo Branch",
    category: "animal",
    duration: "04:16",
    date: "2026-12-20",
    views: 31600,
    likes: 2890,
    author: "YanZhou",
    featured: false,
    cover: "assets/animal-red-panda.jpg",
    summary: "In the crisp mountain air, this fluffy red panda carefully groomed one paw, sighed deeply, and curled straight into its own striped tail for a morning nap.",
    article: [
      "Filming red pandas is mostly an exercise in patience. They spend long stretches high among mossy firs and bamboo, only shifting posture once warm sunlight breaks through the fog.",
      "This four-minute take is left nearly uncut, letting dappled light drift slowly across its ears. Hopefully its unbothered nap takes a bit of weight off your shoulders today."
    ],
    tags: ["Red Panda", "Nature", "Wholesome"],
    comments: [
      {
        id: "c3",
        author: "Sophie L.",
        time: "3 hours ago",
        text: "The little dangling paw completely melted my heart. Saved to watch again!"
      }
    ]
  },
  {
    id: "post-funny-01",
    title: "Instant Regret: Orange Cat Denies Everything About the Spilled Coffee",
    category: "funny",
    duration: "01:52",
    date: "2026-12-19",
    views: 62500,
    likes: 5180,
    author: "YanZhou",
    featured: false,
    cover: "assets/funny-cat-coffee.jpg",
    summary: "I only wanted a peaceful morning pour-over vlog. I turned around for three seconds, heard a crisp clatter, and returned to the most theatrical innocent face imaginable.",
    article: [
      "The highlight hits at 0:42: caught right beside the evidence, he calmly inspects the table as if checking for gravity anomalies before locking eyes with the camera.",
      "Quick note: the cup only held harmless tinted water as a prop—no cats had caffeine, and he still got a treat once we wiped everything dry."
    ],
    tags: ["Orange Cat", "Funny Pets", "Bloopers"],
    comments: [
      {
        id: "c4",
        author: "Ethan R.",
        time: "5 hours ago",
        text: "That face says: 'Hear me out—the mug clearly jumped off the table on its own.'"
      },
      {
        id: "c5",
        author: "Maya Chen",
        time: "1 day ago",
        text: "I replayed the slow-motion blink ten times and laughed every single time."
      }
    ]
  },
  {
    id: "post-tech-01",
    title: "Robotic Arm Meets Glass Prism: Minimalist Optics in the Studio",
    category: "tech",
    duration: "08:24",
    date: "2026-12-17",
    views: 27400,
    likes: 1940,
    author: "YanZhou",
    featured: false,
    cover: "assets/tech-robot-arm.jpg",
    summary: "Inside an all-white studio, we programmed a precision robotic arm to rotate a translucent prism in 0.2 mm increments—turning motion control into a quiet light show.",
    article: [
      "Hardware videos often focus strictly on specs and benchmarks, yet when precise engineering meets natural daylight, the movement itself becomes surprisingly poetic.",
      "In the second half of the video, I break down the motion interpolation script, flicker-free lighting setup, and how we captured clean spectrum dispersion at 120fps."
    ],
    tags: ["Robotics", "Tech Design", "Studio Lab"],
    comments: [
      {
        id: "c6",
        author: "Leo Vance",
        time: "2 days ago",
        text: "Never thought a robotic arm curve could feel this graceful. Looking forward to the code walkthrough!"
      }
    ]
  },
  {
    id: "post-animal-02",
    title: "Two Emperor Penguin Chicks Seeing the Antarctic Horizon Together",
    category: "animal",
    duration: "06:05",
    date: "2026-12-15",
    views: 38900,
    likes: 3120,
    author: "YanZhou",
    featured: false,
    cover: "assets/animal-penguins.jpg",
    summary: "Under pale pastel sky at minus twenty degrees, two fluffy chicks huddled shoulder to shoulder, tilting their heads in unison at the distant ice shelves.",
    article: [
      "During a brief lull between coastal winds, young penguins waddle carefully toward the ice edge. Our telephoto lens caught these two bumping gently for warmth—and taking one clumsy little tumble.",
      "Audio was lightly filtered for wind so you can still hear the crisp crunch of every tiny step across packed snow."
    ],
    tags: ["Penguins", "Antarctica", "Wildlife"],
    comments: []
  },
  {
    id: "post-funny-02",
    title: "Corgi vs. Soap Bubbles in 240fps: Short Legs, Sky-High Dreams",
    category: "funny",
    duration: "02:18",
    date: "2026-12-13",
    views: 44100,
    likes: 3650,
    author: "YanZhou",
    featured: false,
    cover: "assets/funny-corgi-bubble.jpg",
    summary: "Captured in high-speed slow motion across a sunlit meadow: heroic takeoff, flapping ears, and total disbelief when the bubble pops mid-bite.",
    article: [
      "Right around 4:30 PM when golden light cuts low across the park, iridescent bubbles turn our Pembroke Welsh Corgi into the most determined airborne hunter alive.",
      "Slowed down eight times, every frame—floppy ears, mid-air paws, and startled eyes—is pure instant serotonin."
    ],
    tags: ["Corgi", "Slow Motion", "Joy"],
    comments: [
      {
        id: "c7",
        author: "Hannah B.",
        time: "3 days ago",
        text: "Those ears literally worked like tiny airplane wings!"
      }
    ]
  },
  {
    id: "post-doc-02",
    title: "One Old Inkstone, Three Hours of Grinding: Voices of a Slow Craft",
    category: "documentary",
    duration: "15:10",
    date: "2026-12-11",
    views: 23800,
    likes: 2150,
    author: "YanZhou",
    featured: false,
    cover: "assets/doc-inkstone.svg",
    summary: "Visiting a veteran stone carver in a quiet mountain village to listen to forty years of reflections on patience, grain, water, and letting ink take its time.",
    article: [
      "The spirit behind YanZhou Blog lives right inside this quiet workshop: a writing desk is a small stretch of water, and the inkstone is the boat that carries stories afar.",
      "Close-up microphones record the gentle rhythmic hush of pine-soot ink circling cool dark stone—no frantic cuts, just fifteen calm minutes with a craft built to last."
    ],
    tags: ["Craftsmanship", "Culture", "Short Doc"],
    comments: [
      {
        id: "c8",
        author: "Oliver W.",
        time: "4 days ago",
        text: "The pacing and sound design are wonderful. It really makes you slow down."
      }
    ]
  },
  {
    id: "post-tech-02",
    title: "Minimalist Creator Desk Tour: Light, Keyboard & Calm in One Square Meter",
    category: "tech",
    duration: "09:42",
    date: "2026-12-09",
    views: 35200,
    likes: 2680,
    author: "YanZhou",
    featured: false,
    cover: "assets/tech-desk-setup.svg",
    summary: "No glowing neon strips or crowded arms—just a sunlit oak desk designed for focused editing, clean cable routing, and actually enjoying where you sit.",
    article: [
      "A great workspace isn't a showroom; it's a desk that quietly invites you to make something. This refresh focused on three simple moves: hiding loose cables, leaving open wood space, and matching warm lamp tone to window daylight.",
      "The full gear list and cable management notes are linked in the summary below if you're planning a calm refresh of your own."
    ],
    tags: ["Desk Setup", "Gear", "Productivity"],
    comments: []
  },
  {
    id: "post-travel-01",
    title: "Rainy Night in an Old Canal Alley: Lantern Reflections at Blue Hour",
    category: "travel",
    duration: "07:33",
    date: "2026-12-06",
    views: 29100,
    likes: 2430,
    author: "YanZhou",
    featured: false,
    cover: "assets/travel-jiangnan-rain.svg",
    summary: "Long after daytime crowds left, a soft drizzle slicked the stone walkways. With a compact camera, I followed warm paper lanterns through the quiet dusk.",
    article: [
      "Rainy evenings are quietly the best time to film historic lanes. Wet flagstones act like a subtle dark mirror, stretching soft amber lantern light across the whole frame.",
      "I walked roughly three kilometers with no itinerary—just warm snacks, dripping eaves, and faint tea-house music drifting down the alley."
    ],
    tags: ["Travel", "Blue Hour", "Night Walk"],
    comments: [
      {
        id: "c9",
        author: "Claire M.",
        time: "1 week ago",
        text: "Love the warm-vs-cool balance here—cozy without feeling over-edited."
      }
    ]
  },
  {
    id: "post-food-01",
    title: "Midnight Broth Noodles: When Steam Rises, the Day Finally Softens",
    category: "food",
    duration: "05:27",
    date: "2026-12-03",
    views: 41300,
    likes: 3290,
    author: "YanZhou",
    featured: false,
    cover: "assets/food-broth-noodles.svg",
    summary: "Slow-simmered golden broth, crisp scallions, and a jammy soft-boiled egg in a handmade ceramic bowl—my favorite quiet ritual after a late editing session.",
    article: [
      "There's no complicated chef technique in this episode—just the comforting bowl I make most often when I want something warm in ten minutes.",
      "Backlit steam curls upward over gentle acoustic guitar chords. Consider this a friendly reminder to grab a proper dinner tonight."
    ],
    tags: ["Comfort Food", "Noodles", "Evening Ritual"],
    comments: [
      {
        id: "c10",
        author: "Noah P.",
        time: "1 week ago",
        text: "Watching this at midnight was dangerous. Definitely cooking noodles tomorrow."
      }
    ]
  }
];
