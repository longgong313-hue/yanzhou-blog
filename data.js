// YanZhou Blog · Categories and video entries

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
    name: "Animation",
    shortName: "Animation",
    page: "comedy.html",
    description: "Stickman stories, quiet lessons, and animated shorts",
    icon: "smile"
  },
  {
    id: "tech",
    name: "Tech",
    shortName: "Tech",
    page: "tech.html",
    description: "Chips, clean energy, and the engineering shaping tomorrow",
    icon: "cpu"
  },
  {
    id: "documentary",
    name: "Documentaries",
    shortName: "Docs",
    page: "documentaries.html",
    description: "History, maps, and long-form stories told with care",
    icon: "film"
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
    id: "post-doc-history",
    title: "Castles, Market Towns & Everyday Life: A 90-Second Excerpt from The Entire History of the World",
    category: "documentary",
    duration: "01:30",
    date: "2026-12-27",
    views: 48200,
    likes: 3420,
    author: "YanZhou",
    featured: true,
    video: "assets/videos/history-of-the-world.mp4",
    cover: "assets/covers/history-of-the-world.jpg",
    summary: "A ninety-second excerpt from the four-hour 4K documentary The Entire History of the World — medieval castle towns, market streets, and the quiet machinery of everyday life.",
    article: [
      "History is usually told through kings and battles, but the most lasting changes often happen in the lanes between them: a wall going up around a market town, a mill turning, a field being sown for the next season.",
      "This excerpt, taken from the medieval chapter of The Entire History of the World (NO AI), lingers on a fortified town and the ordinary rhythms that kept it alive.",
      "Put it on full screen for a minute and a half and let the slow camera do the storytelling."
    ],
    tags: ["Documentary", "History", "Medieval", "4K"],
    comments: [
      {
        id: "c1",
        author: "Harbor Mist",
        time: "2 hours ago",
        text: "The aerial shot over the castle walls is gorgeous. Hard to believe this is a history channel upload."
      },
      {
        id: "c2",
        author: "Daniel K.",
        time: "Yesterday",
        text: "Watched this twice — the pacing is so calm compared with most history videos."
      }
    ]
  },
  {
    id: "post-doc-france-1",
    title: "The Evolution of France — Part 1: From a Tiny Kingdom to 1349",
    category: "documentary",
    duration: "01:30",
    date: "2026-12-26",
    views: 31800,
    likes: 2610,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/evolution-of-france-part1.mp4",
    cover: "assets/covers/evolution-of-france-part1.jpg",
    summary: "Part one of a two-part map animation tracing how a small kingdom around Paris slowly grew into the most powerful realm in Western Europe, from 987 to the eve of the Hundred Years' War.",
    article: [
      "Starting in 987 with a modest royal domain, the map fills in century by century: marriages, inheritances and conquests redraw the borders until the kingdom of France begins to take its familiar shape.",
      "This first episode follows the story up to 1349, just before the long shadow of the Hundred Years' War falls across the country.",
      "Part two picks up the story in 1429 and carries it through to 1792."
    ],
    tags: ["Documentary", "France", "History", "Maps"],
    comments: [
      {
        id: "c3",
        author: "Claire M.",
        time: "5 hours ago",
        text: "Watching the borders change on a map makes a thousand years of history click instantly."
      }
    ]
  },
  {
    id: "post-doc-france-2",
    title: "The Evolution of France — Part 2: From Joan of Arc to the Revolution (1429–1792)",
    category: "documentary",
    duration: "01:29",
    date: "2026-12-26",
    views: 27400,
    likes: 2240,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/evolution-of-france-part2.mp4",
    cover: "assets/covers/evolution-of-france-part2.jpg",
    summary: "The second half of the map story: a fractured kingdom pulls itself together under the Valois and Bourbon kings, expands toward the Alps and the Pyrenees, and arrives at the threshold of 1792.",
    article: [
      "When part two opens in 1429, France is divided and exhausted. Over the next three centuries the crown steadily absorbs its great rivals, and the blue of the royal domain spreads across the map.",
      "The episode ends in 1792, on the eve of the Revolution that would reshape the country once again.",
      "Watch part one first if you want the full sweep from 987."
    ],
    tags: ["Documentary", "France", "History", "Maps"],
    comments: []
  },
  {
    id: "post-animal-01",
    title: "Amazing Animals You've Never Seen Before: A 20-Second Animal World Tour",
    category: "animal",
    duration: "00:20",
    date: "2026-12-25",
    views: 38900,
    likes: 3120,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/amazing-animals.mp4",
    cover: "assets/covers/amazing-animals.jpg",
    summary: "A quick-fire montage of creatures most of us have never seen in person — brilliant plumage, strange silhouettes and quiet moments in the undergrowth.",
    article: [
      "Sometimes twenty seconds is enough. This short montage hops from a scarlet macaw to a shy woodland mammal and on through a handful of other remarkable animals, each one stranger and more beautiful than the last.",
      "It is a tiny reminder of how much of the living world still feels like a secret."
    ],
    tags: ["Wildlife", "Nature", "Shorts"],
    comments: [
      {
        id: "c4",
        author: "Sophie L.",
        time: "3 hours ago",
        text: "The deer in the forest at the end is so calm. Saved!"
      }
    ]
  },
  {
    id: "post-animal-02",
    title: "Top 10 Funniest Parrot Moments: Talking Birds Being Unreasonably Charming",
    category: "animal",
    duration: "00:55",
    date: "2026-12-24",
    views: 44100,
    likes: 3650,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/funny-parrots.mp4",
    cover: "assets/covers/funny-parrots.jpg",
    summary: "A full minute of parrots and cockatiels being loud, curious and completely unaware of how funny they are — from a yellow cockatiel perched on a hand to a bird investigating a snack.",
    article: [
      "Parrots have the emotional range of a very dramatic toddler and the vocal range of a small orchestra. This compilation collects ten of the internet's favourite bird moments.",
      "Highlights include a cockatiel leaning into a head scratch, a parrot politely inspecting someone's drink, and a bird that clearly believes the camera is food.",
      "Turn the sound on — half the charm is in the chatter."
    ],
    tags: ["Parrots", "Birds", "Funny Pets"],
    comments: [
      {
        id: "c5",
        author: "Hannah B.",
        time: "1 day ago",
        text: "The yellow cockatiel closing its eyes during the head scratch is pure happiness."
      }
    ]
  },
  {
    id: "post-funny-01",
    title: "He Built Every Step For Me… I Only Saw It At The Top",
    category: "funny",
    duration: "01:30",
    date: "2026-12-23",
    views: 62500,
    likes: 5180,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/built-every-step.mp4",
    cover: "assets/covers/built-every-step.jpg",
    summary: "A ninety-second stickman short about a long climb up a staircase of boxes: one figure keeps building the next step, while another only notices the finished path when the flag is already in sight.",
    article: [
      "The whole film is one staircase. A small figure keeps lifting boxes into place, step after step, while the camera follows the slow, steady rhythm of the climb.",
      "It is a simple metaphor, but the timing lands: the people who make our progress possible are rarely the ones standing at the top when the view finally opens up.",
      "Watch it once for the story, then again for the quiet details in the background."
    ],
    tags: ["Stickman", "Animation", "Short Story", "Motivation"],
    comments: [
      {
        id: "c6",
        author: "Ethan R.",
        time: "2 days ago",
        text: "Did not expect a stickman video to make me think about my parents. Wow."
      }
    ]
  },
  {
    id: "post-funny-02",
    title: "The One Who Stayed: When Everyone Else Left the Stands",
    category: "funny",
    duration: "00:49",
    date: "2026-12-22",
    views: 35200,
    likes: 2980,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/the-one-who-stayed.mp4",
    cover: "assets/covers/the-one-who-stayed.jpg",
    summary: "In a packed stadium of grey figures, one white stickman keeps climbing the steps when the crowd starts to leave — a short animated story about the friend who stays.",
    article: [
      "The stadium is full of identical grey spectators, and when things get hard almost all of them drift away. Only one figure in white keeps walking up the steps beside the person who is struggling.",
      "The \"THAT'S NOTHING!\" line is the turning point of the whole short: encouragement is often just someone refusing to leave.",
      "Under a minute long, and it sticks with you a lot longer than that."
    ],
    tags: ["Stickman", "Animation", "Friendship", "Short Story"],
    comments: []
  },
  {
    id: "post-tech-01",
    title: "China Just Built a Microchip That Transmits Data Using Laser Light",
    category: "tech",
    duration: "00:49",
    date: "2026-12-21",
    views: 27400,
    likes: 1940,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/laser-microchip.mp4",
    cover: "assets/covers/laser-microchip.jpg",
    summary: "A short news explainer on an optical interconnect chip that moves data with light instead of electrons — and why faster links between chips matter for 5G, 6G and data centres.",
    article: [
      "For years, the bottleneck inside computers has not been the processors themselves but the copper wires linking them. This clip walks through a new chip design that swaps those electrical signals for laser light.",
      "The video touches on the data, 5G and 6G networking, and even the streaming traffic behind a Netflix binge to show how much bandwidth is at stake.",
      "It is a fast, visual primer on where chip design is heading next."
    ],
    tags: ["Chips", "Photonics", "Networking", "Explainer"],
    comments: [
      {
        id: "c7",
        author: "Leo Vance",
        time: "3 days ago",
        text: "Optical interconnects are such an underrated topic. Great short summary."
      }
    ]
  },
  {
    id: "post-tech-02",
    title: "Inside ITER: The Most Complex Megaproject Ever Built to Bottle the Power of the Sun",
    category: "tech",
    duration: "00:47",
    date: "2026-12-20",
    views: 30100,
    likes: 2260,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/iter-fusion.mp4",
    cover: "assets/covers/iter-fusion.jpg",
    summary: "What is ITER? A 47-second tour of the international fusion reactor in southern France — a machine the size of a stadium that aims to prove fusion power is possible.",
    article: [
      "ITER is a collaboration of dozens of countries building a tokamak in Cadarache, France, to demonstrate that fusion can produce more energy than it takes to start.",
      "The clip introduces the project, the scale of its components and the partner nations behind it.",
      "If you have ever wondered why fusion is always \"thirty years away\", this is a good place to start understanding the engineering."
    ],
    tags: ["Fusion", "Energy", "Engineering", "Megaprojects"],
    comments: []
  },
  {
    id: "post-food-01",
    title: "Crispy Shredded Potato Pancake — Part 1: Shredding & Mixing",
    category: "food",
    duration: "00:59",
    date: "2026-12-19",
    views: 29100,
    likes: 2430,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/potato-pancake-part1.mp4",
    cover: "assets/covers/potato-pancake-part1.jpg",
    summary: "Part one of a two-part home-cooking short: potatoes are shredded, mixed with a little flour and seasoning, and folded into a golden batter ready for the pan.",
    article: [
      "This is one of those recipes that needs almost nothing: potatoes, a little flour, an egg and the patience to squeeze out the extra moisture.",
      "In this first episode, the potatoes are cut into thin matchsticks, combined in a bowl and mixed by hand until the batter just holds together.",
      "Part two takes the mixture to a hot pan."
    ],
    tags: ["Home Cooking", "Potato", "Recipe", "Series"],
    comments: [
      {
        id: "c8",
        author: "Noah P.",
        time: "4 days ago",
        text: "Simple and satisfying. Made these tonight with a little extra pepper."
      }
    ]
  },
  {
    id: "post-food-02",
    title: "Crispy Shredded Potato Pancake — Part 2: Pan-Frying to Golden Crisp",
    category: "food",
    duration: "00:59",
    date: "2026-12-18",
    views: 24800,
    likes: 2070,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/potato-pancake-part2.mp4",
    cover: "assets/covers/potato-pancake-part2.jpg",
    summary: "The batter hits the pan: how to spread it thin, let it set into a crisp golden crust, and finish it with a bright, tangy drizzle.",
    article: [
      "The secret to a crisp potato pancake is a hot pan and resisting the urge to poke it too early. Once the bottom turns deep gold, the whole thing flips in one piece.",
      "The video finishes with the pancake sliced on the plate and dressed with a light sauce.",
      "If you missed the preparation, start with part one."
    ],
    tags: ["Home Cooking", "Potato", "Recipe", "Series"],
    comments: []
  },
  {
    id: "post-food-03",
    title: "Shrimp Wontons from Scratch — Part 1: Cleaning the Shrimp & Blending the Filling",
    category: "food",
    duration: "01:11",
    date: "2026-12-17",
    views: 41300,
    likes: 3290,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/shrimp-wontons-part1.mp4",
    cover: "assets/covers/shrimp-wontons-part1.jpg",
    summary: "A three-part wonton series begins with the filling: fresh shrimp are cleaned and rinsed, then pulsed in a food processor with chicken skin until sticky and springy.",
    article: [
      "Good wontons live or die by the filling. This first episode starts with whole shrimp — peeled, cleaned and rinsed several times until the water runs clear.",
      "The shrimp then go into a food processor with chicken skin, which adds richness and helps the filling bind.",
      "Part two covers seasoning and wrapping."
    ],
    tags: ["Wontons", "Shrimp", "Recipe", "Series"],
    comments: [
      {
        id: "c9",
        author: "Maya Chen",
        time: "1 day ago",
        text: "Rinsing the shrimp properly really does make a difference. Great step-by-step."
      }
    ]
  },
  {
    id: "post-food-04",
    title: "Shrimp Wontons from Scratch — Part 2: Seasoning & Folding by Hand",
    category: "food",
    duration: "01:11",
    date: "2026-12-16",
    views: 36700,
    likes: 2980,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/shrimp-wontons-part2.mp4",
    cover: "assets/covers/shrimp-wontons-part2.jpg",
    summary: "Part two of the wonton series: sesame oil, egg and seasoning go into the shrimp paste, then each wrapper is filled with a spoonful and folded by hand.",
    article: [
      "With the shrimp paste ready, the seasoning goes in: a little sesame oil, egg and salt, mixed until the filling looks glossy.",
      "Then the folding begins — a spoonful of filling in the centre of each wrapper, a dab of water on the edges, and a quick pinch to seal.",
      "The episode ends with a tray of neatly lined-up wontons ready for the pot."
    ],
    tags: ["Wontons", "Shrimp", "Recipe", "Series"],
    comments: []
  },
  {
    id: "post-food-05",
    title: "Shrimp Wontons from Scratch — Part 3: Into the Broth & Onto the Table",
    category: "food",
    duration: "01:10",
    date: "2026-12-15",
    views: 33400,
    likes: 2710,
    author: "YanZhou",
    featured: false,
    video: "assets/videos/shrimp-wontons-part3.mp4",
    cover: "assets/covers/shrimp-wontons-part3.jpg",
    summary: "The finale: a simple broth is seasoned with salt, white pepper and sesame oil, the wontons are boiled until they float, and the bowl is finished with seaweed and greens.",
    article: [
      "The broth is deliberately simple — salt, white pepper, a little sesame oil and hot water — so the shrimp filling stays the star.",
      "The wontons go into boiling water and are ready the moment they float and the wrappers turn translucent.",
      "Served with seaweed and greens, this is the bowl that makes the whole three-part project worthwhile."
    ],
    tags: ["Wontons", "Shrimp", "Recipe", "Series"],
    comments: [
      {
        id: "c10",
        author: "Oliver W.",
        time: "5 days ago",
        text: "Watching the wontons float at the end is so satisfying. Making this on the weekend."
      }
    ]
  }
];
