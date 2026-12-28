// YanZhou Blog · Categories and video entries
// Posts that belong to a multi-part video share a `series` id, a `seriesTitle`
// and an `episode` number (1-based). Listings only show episode 1; the rest
// are reached from the series page (series.html?series=<id>&ep=<n>).

const CATEGORIES = [
  {
    "id": "all",
    "name": "All Stories",
    "shortName": "All",
    "page": "index.html",
    "description": "Browse every video and visual essay on YanZhou Blog",
    "icon": "grid"
  },
  {
    "id": "animal",
    "name": "Animals",
    "shortName": "Animals",
    "page": "animals.html",
    "description": "Wildlife, cozy pets, and gentle moments from nature",
    "icon": "paw"
  },
  {
    "id": "funny",
    "name": "Animation",
    "shortName": "Animation",
    "page": "comedy.html",
    "description": "Stickman stories, quiet lessons, and animated shorts",
    "icon": "smile"
  },
  {
    "id": "tech",
    "name": "Tech",
    "shortName": "Tech",
    "page": "tech.html",
    "description": "Chips, clean energy, and the engineering shaping tomorrow",
    "icon": "cpu"
  },
  {
    "id": "documentary",
    "name": "Documentaries",
    "shortName": "Docs",
    "page": "documentaries.html",
    "description": "History, maps, and long-form stories told with care",
    "icon": "film"
  },
  {
    "id": "food",
    "name": "Food",
    "shortName": "Food",
    "page": "food.html",
    "description": "Steaming bowls, home cooking, and comforting rituals",
    "icon": "coffee"
  }
];

const INITIAL_POSTS = [
  {
    "id": "post-cats-christmas-chaos-ep1",
    "title": "Cats, Christmas Tree & Food: Pure Chaos at Home — Part 1",
    "category": "animal",
    "duration": "00:55",
    "date": "2026-12-28",
    "views": 41200,
    "likes": 3280,
    "author": "YanZhou",
    "featured": false,
    "series": "cats-christmas-chaos",
    "seriesTitle": "Cats, Christmas Tree & Food: Pure Chaos at Home",
    "episode": 1,
    "video": "assets/videos/cats-christmas-chaos-part1.mp4",
    "cover": "assets/covers/cats-christmas-chaos-part1.jpg",
    "summary": "Three cats, one decorated Christmas tree and a table full of holiday food — a three-part compilation of pure festive chaos at home.",
    "article": [
      "The tree goes up, the ornaments go on, and within minutes the cats have decided the whole thing is a climbing frame built just for them.",
      "Across three short parts the camera catches the familiar holiday routine: a paw reaching for a low-hanging bauble, a cat discovering the buffet, and someone deciding the tree skirt makes a fine bed.",
      "Nothing is staged and nobody learns a lesson — it is just cats being cats while the family tries to celebrate Christmas."
    ],
    "tags": [
      "Cats",
      "Pets",
      "Christmas",
      "Funny Pets",
      "Compilation"
    ],
    "comments": []
  },
  {
    "id": "post-cats-christmas-chaos-ep2",
    "title": "Cats, Christmas Tree & Food: Pure Chaos at Home — Part 2",
    "category": "animal",
    "duration": "00:55",
    "date": "2026-12-28",
    "views": 18600,
    "likes": 1310,
    "author": "YanZhou",
    "featured": false,
    "series": "cats-christmas-chaos",
    "seriesTitle": "Cats, Christmas Tree & Food: Pure Chaos at Home",
    "episode": 2,
    "video": "assets/videos/cats-christmas-chaos-part2.mp4",
    "cover": "assets/covers/cats-christmas-chaos-part2.jpg",
    "summary": "Three cats, one decorated Christmas tree and a table full of holiday food — a three-part compilation of pure festive chaos at home.",
    "article": [
      "The tree goes up, the ornaments go on, and within minutes the cats have decided the whole thing is a climbing frame built just for them.",
      "Across three short parts the camera catches the familiar holiday routine: a paw reaching for a low-hanging bauble, a cat discovering the buffet, and someone deciding the tree skirt makes a fine bed.",
      "Nothing is staged and nobody learns a lesson — it is just cats being cats while the family tries to celebrate Christmas."
    ],
    "tags": [
      "Cats",
      "Pets",
      "Christmas",
      "Funny Pets",
      "Compilation"
    ],
    "comments": []
  },
  {
    "id": "post-cats-christmas-chaos-ep3",
    "title": "Cats, Christmas Tree & Food: Pure Chaos at Home — Part 3",
    "category": "animal",
    "duration": "00:55",
    "date": "2026-12-28",
    "views": 15900,
    "likes": 1120,
    "author": "YanZhou",
    "featured": false,
    "series": "cats-christmas-chaos",
    "seriesTitle": "Cats, Christmas Tree & Food: Pure Chaos at Home",
    "episode": 3,
    "video": "assets/videos/cats-christmas-chaos-part3.mp4",
    "cover": "assets/covers/cats-christmas-chaos-part3.jpg",
    "summary": "Three cats, one decorated Christmas tree and a table full of holiday food — a three-part compilation of pure festive chaos at home.",
    "article": [
      "The tree goes up, the ornaments go on, and within minutes the cats have decided the whole thing is a climbing frame built just for them.",
      "Across three short parts the camera catches the familiar holiday routine: a paw reaching for a low-hanging bauble, a cat discovering the buffet, and someone deciding the tree skirt makes a fine bed.",
      "Nothing is staged and nobody learns a lesson — it is just cats being cats while the family tries to celebrate Christmas."
    ],
    "tags": [
      "Cats",
      "Pets",
      "Christmas",
      "Funny Pets",
      "Compilation"
    ],
    "comments": []
  },
  {
    "id": "post-xiaolongbao-ep1",
    "title": "Soup Dumplings from Scratch (Xiao Long Bao) — Part 1",
    "category": "food",
    "duration": "01:06",
    "date": "2026-12-28",
    "views": 38600,
    "likes": 3120,
    "author": "YanZhou",
    "featured": false,
    "series": "xiaolongbao",
    "seriesTitle": "Soup Dumplings from Scratch (Xiao Long Bao)",
    "episode": 1,
    "video": "assets/videos/xiaolongbao-part1.mp4",
    "cover": "assets/covers/xiaolongbao-part1.jpg",
    "summary": "A five-part home-cooking series on making xiao long bao from scratch: dough, filling, pleating and steaming, one short episode at a time.",
    "article": [
      "Xiao long bao live or die by two things: a thin, elastic wrapper and a filling that releases hot soup when you bite into it.",
      "This five-part series follows the whole process at home, from mixing and resting the dough to folding the pleats and steaming the baskets.",
      "Each episode is about a minute long — start with part one and follow along."
    ],
    "tags": [
      "Xiao Long Bao",
      "Dumplings",
      "Chinese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-xiaolongbao-ep2",
    "title": "Soup Dumplings from Scratch (Xiao Long Bao) — Part 2",
    "category": "food",
    "duration": "01:06",
    "date": "2026-12-28",
    "views": 17400,
    "likes": 1240,
    "author": "YanZhou",
    "featured": false,
    "series": "xiaolongbao",
    "seriesTitle": "Soup Dumplings from Scratch (Xiao Long Bao)",
    "episode": 2,
    "video": "assets/videos/xiaolongbao-part2.mp4",
    "cover": "assets/covers/xiaolongbao-part2.jpg",
    "summary": "A five-part home-cooking series on making xiao long bao from scratch: dough, filling, pleating and steaming, one short episode at a time.",
    "article": [
      "Xiao long bao live or die by two things: a thin, elastic wrapper and a filling that releases hot soup when you bite into it.",
      "This five-part series follows the whole process at home, from mixing and resting the dough to folding the pleats and steaming the baskets.",
      "Each episode is about a minute long — start with part one and follow along."
    ],
    "tags": [
      "Xiao Long Bao",
      "Dumplings",
      "Chinese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-xiaolongbao-ep3",
    "title": "Soup Dumplings from Scratch (Xiao Long Bao) — Part 3",
    "category": "food",
    "duration": "01:06",
    "date": "2026-12-28",
    "views": 14800,
    "likes": 990,
    "author": "YanZhou",
    "featured": false,
    "series": "xiaolongbao",
    "seriesTitle": "Soup Dumplings from Scratch (Xiao Long Bao)",
    "episode": 3,
    "video": "assets/videos/xiaolongbao-part3.mp4",
    "cover": "assets/covers/xiaolongbao-part3.jpg",
    "summary": "A five-part home-cooking series on making xiao long bao from scratch: dough, filling, pleating and steaming, one short episode at a time.",
    "article": [
      "Xiao long bao live or die by two things: a thin, elastic wrapper and a filling that releases hot soup when you bite into it.",
      "This five-part series follows the whole process at home, from mixing and resting the dough to folding the pleats and steaming the baskets.",
      "Each episode is about a minute long — start with part one and follow along."
    ],
    "tags": [
      "Xiao Long Bao",
      "Dumplings",
      "Chinese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-xiaolongbao-ep4",
    "title": "Soup Dumplings from Scratch (Xiao Long Bao) — Part 4",
    "category": "food",
    "duration": "01:06",
    "date": "2026-12-28",
    "views": 13200,
    "likes": 860,
    "author": "YanZhou",
    "featured": false,
    "series": "xiaolongbao",
    "seriesTitle": "Soup Dumplings from Scratch (Xiao Long Bao)",
    "episode": 4,
    "video": "assets/videos/xiaolongbao-part4.mp4",
    "cover": "assets/covers/xiaolongbao-part4.jpg",
    "summary": "A five-part home-cooking series on making xiao long bao from scratch: dough, filling, pleating and steaming, one short episode at a time.",
    "article": [
      "Xiao long bao live or die by two things: a thin, elastic wrapper and a filling that releases hot soup when you bite into it.",
      "This five-part series follows the whole process at home, from mixing and resting the dough to folding the pleats and steaming the baskets.",
      "Each episode is about a minute long — start with part one and follow along."
    ],
    "tags": [
      "Xiao Long Bao",
      "Dumplings",
      "Chinese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-xiaolongbao-ep5",
    "title": "Soup Dumplings from Scratch (Xiao Long Bao) — Part 5",
    "category": "food",
    "duration": "01:06",
    "date": "2026-12-28",
    "views": 12100,
    "likes": 770,
    "author": "YanZhou",
    "featured": false,
    "series": "xiaolongbao",
    "seriesTitle": "Soup Dumplings from Scratch (Xiao Long Bao)",
    "episode": 5,
    "video": "assets/videos/xiaolongbao-part5.mp4",
    "cover": "assets/covers/xiaolongbao-part5.jpg",
    "summary": "A five-part home-cooking series on making xiao long bao from scratch: dough, filling, pleating and steaming, one short episode at a time.",
    "article": [
      "Xiao long bao live or die by two things: a thin, elastic wrapper and a filling that releases hot soup when you bite into it.",
      "This five-part series follows the whole process at home, from mixing and resting the dough to folding the pleats and steaming the baskets.",
      "Each episode is about a minute long — start with part one and follow along."
    ],
    "tags": [
      "Xiao Long Bao",
      "Dumplings",
      "Chinese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-onthisday-clip1-ep1",
    "title": "On This Day: The Sea-Crossing Mega Project — Part 1",
    "category": "tech",
    "duration": "00:55",
    "date": "2026-12-28",
    "views": 27300,
    "likes": 2110,
    "author": "YanZhou",
    "featured": false,
    "series": "onthisday-clip1",
    "seriesTitle": "On This Day: The Sea-Crossing Mega Project — Tunnel, Islands & Bridge",
    "episode": 1,
    "video": "assets/videos/onthisday-clip1-part1.mp4",
    "cover": "assets/covers/onthisday-clip1-part1.jpg",
    "summary": "A two-part curiosity short about a huge sea-crossing link: an immersed tunnel between two artificial islands, joined to a suspension bridge above the water — and the contrast with infrastructure that is falling apart elsewhere.",
    "article": [
      "The clip opens on the project as a whole: a tunnel under the water, two artificial islands rising out of the sea, and a long bridge carrying traffic above it.",
      "Part two turns to the other side of the story — an ageing highway interchange and the word \"crumbles\" — a reminder of how expensive it is to keep big infrastructure alive.",
      "A fast, visual explainer for anyone who likes megaprojects."
    ],
    "tags": [
      "Megaprojects",
      "Engineering",
      "Bridges",
      "Tunnels"
    ],
    "comments": []
  },
  {
    "id": "post-onthisday-clip1-ep2",
    "title": "On This Day: The Sea-Crossing Mega Project — Part 2",
    "category": "tech",
    "duration": "00:55",
    "date": "2026-12-28",
    "views": 12400,
    "likes": 870,
    "author": "YanZhou",
    "featured": false,
    "series": "onthisday-clip1",
    "seriesTitle": "On This Day: The Sea-Crossing Mega Project — Tunnel, Islands & Bridge",
    "episode": 2,
    "video": "assets/videos/onthisday-clip1-part2.mp4",
    "cover": "assets/covers/onthisday-clip1-part2.jpg",
    "summary": "A two-part curiosity short about a huge sea-crossing link: an immersed tunnel between two artificial islands, joined to a suspension bridge above the water — and the contrast with infrastructure that is falling apart elsewhere.",
    "article": [
      "The clip opens on the project as a whole: a tunnel under the water, two artificial islands rising out of the sea, and a long bridge carrying traffic above it.",
      "Part two turns to the other side of the story — an ageing highway interchange and the word \"crumbles\" — a reminder of how expensive it is to keep big infrastructure alive.",
      "A fast, visual explainer for anyone who likes megaprojects."
    ],
    "tags": [
      "Megaprojects",
      "Engineering",
      "Bridges",
      "Tunnels"
    ],
    "comments": []
  },
  {
    "id": "post-i-need-to-win",
    "title": "I Need To Win",
    "category": "funny",
    "duration": "00:42",
    "date": "2026-12-28",
    "views": 18900,
    "likes": 1620,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/i-need-to-win.mp4",
    "cover": "assets/covers/i-need-to-win.jpg",
    "summary": "A lone stickman cyclist pushes through lap after lap on a floodlit track while the stands watch — a short animated story about the hunger to win.",
    "article": [
      "The track is dark, the crowd is a blur of grey figures, and only the rider in the orange jersey is lit.",
      "Each lap costs a little more. The short asks what is actually driving him: the trophy, the audience, or the fear of finishing second.",
      "Forty seconds of motion and mood, told with almost no words."
    ],
    "tags": [
      "Stickman",
      "Animation",
      "Sports",
      "Short Story"
    ],
    "comments": []
  },
  {
    "id": "post-not-in-the-mood",
    "title": "I'm NOT In The Mood — He Snapped!",
    "category": "animal",
    "duration": "00:15",
    "date": "2026-12-27",
    "views": 22800,
    "likes": 1890,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/not-in-the-mood.mp4",
    "cover": "assets/covers/not-in-the-mood.jpg",
    "summary": "A white cat minds her own business in a basket while a grumpy ginger kitten stands up on two legs to make his mood very clear.",
    "article": [
      "The little ginger Scottish Fold has had enough. He stands up on his hind legs, paws clenched, and delivers a very serious speech to the cat in the basket.",
      "She, wearing a pink bow and clearly unbothered, barely lifts her head.",
      "Fifteen seconds of pure feline attitude — sound on for the full effect."
    ],
    "tags": [
      "Cats",
      "Kittens",
      "Funny Pets",
      "Shorts"
    ],
    "comments": []
  },
  {
    "id": "post-psiquantum",
    "title": "PsiQuantum Is Building the World's First Useful Quantum Computer Using Light",
    "category": "tech",
    "duration": "00:32",
    "date": "2026-12-27",
    "views": 20100,
    "likes": 1540,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/psiquantum.mp4",
    "cover": "assets/covers/psiquantum.jpg",
    "summary": "A 30-second look inside the gold-plated cryostat of a photonic quantum computer, where particles of light — not electrons — carry the computation.",
    "article": [
      "PsiQuantum's approach is different from most quantum startups: instead of superconducting circuits, it uses photons travelling through silicon photonics.",
      "The machine is kept at cryogenic temperatures inside a gold-plated dilution refrigerator, with thousands of components wrapped around the core.",
      "The company's goal is a million-qubit, fault-tolerant machine — and this clip is a quick look at the hardware it hopes will get there."
    ],
    "tags": [
      "Quantum Computing",
      "Photonics",
      "Hardware",
      "Explainer"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep1",
    "title": "Japanese Cotton Cheesecake — Part 1",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 33400,
    "likes": 2860,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 1,
    "video": "assets/videos/japanese-cheesecake-part1.mp4",
    "cover": "assets/covers/japanese-cheesecake-part1.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep2",
    "title": "Japanese Cotton Cheesecake — Part 2",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 14100,
    "likes": 980,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 2,
    "video": "assets/videos/japanese-cheesecake-part2.mp4",
    "cover": "assets/covers/japanese-cheesecake-part2.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep3",
    "title": "Japanese Cotton Cheesecake — Part 3",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 12800,
    "likes": 840,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 3,
    "video": "assets/videos/japanese-cheesecake-part3.mp4",
    "cover": "assets/covers/japanese-cheesecake-part3.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep4",
    "title": "Japanese Cotton Cheesecake — Part 4",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 11700,
    "likes": 720,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 4,
    "video": "assets/videos/japanese-cheesecake-part4.mp4",
    "cover": "assets/covers/japanese-cheesecake-part4.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep5",
    "title": "Japanese Cotton Cheesecake — Part 5",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 10900,
    "likes": 650,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 5,
    "video": "assets/videos/japanese-cheesecake-part5.mp4",
    "cover": "assets/covers/japanese-cheesecake-part5.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep6",
    "title": "Japanese Cotton Cheesecake — Part 6",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 10200,
    "likes": 590,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 6,
    "video": "assets/videos/japanese-cheesecake-part6.mp4",
    "cover": "assets/covers/japanese-cheesecake-part6.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep7",
    "title": "Japanese Cotton Cheesecake — Part 7",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 9600,
    "likes": 540,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 7,
    "video": "assets/videos/japanese-cheesecake-part7.mp4",
    "cover": "assets/covers/japanese-cheesecake-part7.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep8",
    "title": "Japanese Cotton Cheesecake — Part 8",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 9100,
    "likes": 500,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 8,
    "video": "assets/videos/japanese-cheesecake-part8.mp4",
    "cover": "assets/covers/japanese-cheesecake-part8.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep9",
    "title": "Japanese Cotton Cheesecake — Part 9",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 8700,
    "likes": 470,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 9,
    "video": "assets/videos/japanese-cheesecake-part9.mp4",
    "cover": "assets/covers/japanese-cheesecake-part9.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-japanese-cheesecake-ep10",
    "title": "Japanese Cotton Cheesecake — Part 10",
    "category": "food",
    "duration": "01:05",
    "date": "2026-12-27",
    "views": 8300,
    "likes": 440,
    "author": "YanZhou",
    "featured": false,
    "series": "japanese-cheesecake",
    "seriesTitle": "Japanese Cotton Cheesecake",
    "episode": 10,
    "video": "assets/videos/japanese-cheesecake-part10.mp4",
    "cover": "assets/covers/japanese-cheesecake-part10.jpg",
    "summary": "A ten-part recipe series for Japanese cotton cheesecake — the light, jiggly, soufflé-style cake that bakes in a water bath without cracking or collapsing.",
    "article": [
      "Japanese cotton cheesecake gets its airy texture from whipped egg whites folded into a cream cheese batter, then baked gently in a water bath.",
      "The series goes step by step: separating eggs, mixing the batter, whipping the meringue, folding, baking and cooling — with a timer on screen so you can follow the timing at home.",
      "Each part is about a minute long; together they cover the full recipe."
    ],
    "tags": [
      "Cheesecake",
      "Baking",
      "Japanese Food",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-doc-history",
    "title": "Castles, Market Towns & Everyday Life: A 90-Second Excerpt from The Entire History of the World",
    "category": "documentary",
    "duration": "01:30",
    "date": "2026-12-27",
    "views": 48200,
    "likes": 3420,
    "author": "YanZhou",
    "featured": true,
    "video": "assets/videos/history-of-the-world.mp4",
    "cover": "assets/covers/history-of-the-world.jpg",
    "summary": "A ninety-second excerpt from the four-hour 4K documentary The Entire History of the World — medieval castle towns, market streets, and the quiet machinery of everyday life.",
    "article": [
      "History is usually told through kings and battles, but the most lasting changes often happen in the lanes between them: a wall going up around a market town, a mill turning, a field being sown for the next season.",
      "This excerpt, taken from the medieval chapter of The Entire History of the World (NO AI), lingers on a fortified town and the ordinary rhythms that kept it alive.",
      "Put it on full screen for a minute and a half and let the slow camera do the storytelling."
    ],
    "tags": [
      "Documentary",
      "History",
      "Medieval",
      "4K"
    ],
    "comments": [
      {
        "id": "c1",
        "author": "Harbor Mist",
        "time": "2 hours ago",
        "text": "The aerial shot over the castle walls is gorgeous. Hard to believe this is a history channel upload."
      },
      {
        "id": "c2",
        "author": "Daniel K.",
        "time": "Yesterday",
        "text": "Watched this twice — the pacing is so calm compared with most history videos."
      }
    ]
  },
  {
    "id": "post-macaron-ep1",
    "title": "French Macarons from Scratch — Part 1",
    "category": "food",
    "duration": "01:07",
    "date": "2026-12-26",
    "views": 31200,
    "likes": 2540,
    "author": "YanZhou",
    "featured": false,
    "series": "macaron",
    "seriesTitle": "French Macarons from Scratch",
    "episode": 1,
    "video": "assets/videos/macaron-part1.mp4",
    "cover": "assets/covers/macaron-part1.jpg",
    "summary": "An eight-part baking series on French macarons: separating eggs, whipping the meringue, folding the batter, piping shells and making the filling.",
    "article": [
      "Macarons are fussy on purpose: the meringue has to be just stiff enough, the batter folded to the right \"lava\" consistency, and the shells rested before baking.",
      "This eight-part series walks through each stage in about a minute per episode, from egg whites to sandwiched cookies.",
      "Start with part one; the whole recipe takes a little under ten minutes to watch."
    ],
    "tags": [
      "Macarons",
      "Baking",
      "French Desserts",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-macaron-ep2",
    "title": "French Macarons from Scratch — Part 2",
    "category": "food",
    "duration": "01:07",
    "date": "2026-12-26",
    "views": 13900,
    "likes": 960,
    "author": "YanZhou",
    "featured": false,
    "series": "macaron",
    "seriesTitle": "French Macarons from Scratch",
    "episode": 2,
    "video": "assets/videos/macaron-part2.mp4",
    "cover": "assets/covers/macaron-part2.jpg",
    "summary": "An eight-part baking series on French macarons: separating eggs, whipping the meringue, folding the batter, piping shells and making the filling.",
    "article": [
      "Macarons are fussy on purpose: the meringue has to be just stiff enough, the batter folded to the right \"lava\" consistency, and the shells rested before baking.",
      "This eight-part series walks through each stage in about a minute per episode, from egg whites to sandwiched cookies.",
      "Start with part one; the whole recipe takes a little under ten minutes to watch."
    ],
    "tags": [
      "Macarons",
      "Baking",
      "French Desserts",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-macaron-ep3",
    "title": "French Macarons from Scratch — Part 3",
    "category": "food",
    "duration": "01:07",
    "date": "2026-12-26",
    "views": 12400,
    "likes": 810,
    "author": "YanZhou",
    "featured": false,
    "series": "macaron",
    "seriesTitle": "French Macarons from Scratch",
    "episode": 3,
    "video": "assets/videos/macaron-part3.mp4",
    "cover": "assets/covers/macaron-part3.jpg",
    "summary": "An eight-part baking series on French macarons: separating eggs, whipping the meringue, folding the batter, piping shells and making the filling.",
    "article": [
      "Macarons are fussy on purpose: the meringue has to be just stiff enough, the batter folded to the right \"lava\" consistency, and the shells rested before baking.",
      "This eight-part series walks through each stage in about a minute per episode, from egg whites to sandwiched cookies.",
      "Start with part one; the whole recipe takes a little under ten minutes to watch."
    ],
    "tags": [
      "Macarons",
      "Baking",
      "French Desserts",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-macaron-ep4",
    "title": "French Macarons from Scratch — Part 4",
    "category": "food",
    "duration": "01:07",
    "date": "2026-12-26",
    "views": 11300,
    "likes": 700,
    "author": "YanZhou",
    "featured": false,
    "series": "macaron",
    "seriesTitle": "French Macarons from Scratch",
    "episode": 4,
    "video": "assets/videos/macaron-part4.mp4",
    "cover": "assets/covers/macaron-part4.jpg",
    "summary": "An eight-part baking series on French macarons: separating eggs, whipping the meringue, folding the batter, piping shells and making the filling.",
    "article": [
      "Macarons are fussy on purpose: the meringue has to be just stiff enough, the batter folded to the right \"lava\" consistency, and the shells rested before baking.",
      "This eight-part series walks through each stage in about a minute per episode, from egg whites to sandwiched cookies.",
      "Start with part one; the whole recipe takes a little under ten minutes to watch."
    ],
    "tags": [
      "Macarons",
      "Baking",
      "French Desserts",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-macaron-ep5",
    "title": "French Macarons from Scratch — Part 5",
    "category": "food",
    "duration": "01:07",
    "date": "2026-12-26",
    "views": 10400,
    "likes": 620,
    "author": "YanZhou",
    "featured": false,
    "series": "macaron",
    "seriesTitle": "French Macarons from Scratch",
    "episode": 5,
    "video": "assets/videos/macaron-part5.mp4",
    "cover": "assets/covers/macaron-part5.jpg",
    "summary": "An eight-part baking series on French macarons: separating eggs, whipping the meringue, folding the batter, piping shells and making the filling.",
    "article": [
      "Macarons are fussy on purpose: the meringue has to be just stiff enough, the batter folded to the right \"lava\" consistency, and the shells rested before baking.",
      "This eight-part series walks through each stage in about a minute per episode, from egg whites to sandwiched cookies.",
      "Start with part one; the whole recipe takes a little under ten minutes to watch."
    ],
    "tags": [
      "Macarons",
      "Baking",
      "French Desserts",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-macaron-ep6",
    "title": "French Macarons from Scratch — Part 6",
    "category": "food",
    "duration": "01:07",
    "date": "2026-12-26",
    "views": 9800,
    "likes": 560,
    "author": "YanZhou",
    "featured": false,
    "series": "macaron",
    "seriesTitle": "French Macarons from Scratch",
    "episode": 6,
    "video": "assets/videos/macaron-part6.mp4",
    "cover": "assets/covers/macaron-part6.jpg",
    "summary": "An eight-part baking series on French macarons: separating eggs, whipping the meringue, folding the batter, piping shells and making the filling.",
    "article": [
      "Macarons are fussy on purpose: the meringue has to be just stiff enough, the batter folded to the right \"lava\" consistency, and the shells rested before baking.",
      "This eight-part series walks through each stage in about a minute per episode, from egg whites to sandwiched cookies.",
      "Start with part one; the whole recipe takes a little under ten minutes to watch."
    ],
    "tags": [
      "Macarons",
      "Baking",
      "French Desserts",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-macaron-ep7",
    "title": "French Macarons from Scratch — Part 7",
    "category": "food",
    "duration": "01:07",
    "date": "2026-12-26",
    "views": 9300,
    "likes": 510,
    "author": "YanZhou",
    "featured": false,
    "series": "macaron",
    "seriesTitle": "French Macarons from Scratch",
    "episode": 7,
    "video": "assets/videos/macaron-part7.mp4",
    "cover": "assets/covers/macaron-part7.jpg",
    "summary": "An eight-part baking series on French macarons: separating eggs, whipping the meringue, folding the batter, piping shells and making the filling.",
    "article": [
      "Macarons are fussy on purpose: the meringue has to be just stiff enough, the batter folded to the right \"lava\" consistency, and the shells rested before baking.",
      "This eight-part series walks through each stage in about a minute per episode, from egg whites to sandwiched cookies.",
      "Start with part one; the whole recipe takes a little under ten minutes to watch."
    ],
    "tags": [
      "Macarons",
      "Baking",
      "French Desserts",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-macaron-ep8",
    "title": "French Macarons from Scratch — Part 8",
    "category": "food",
    "duration": "01:07",
    "date": "2026-12-26",
    "views": 8900,
    "likes": 480,
    "author": "YanZhou",
    "featured": false,
    "series": "macaron",
    "seriesTitle": "French Macarons from Scratch",
    "episode": 8,
    "video": "assets/videos/macaron-part8.mp4",
    "cover": "assets/covers/macaron-part8.jpg",
    "summary": "An eight-part baking series on French macarons: separating eggs, whipping the meringue, folding the batter, piping shells and making the filling.",
    "article": [
      "Macarons are fussy on purpose: the meringue has to be just stiff enough, the batter folded to the right \"lava\" consistency, and the shells rested before baking.",
      "This eight-part series walks through each stage in about a minute per episode, from egg whites to sandwiched cookies.",
      "Start with part one; the whole recipe takes a little under ten minutes to watch."
    ],
    "tags": [
      "Macarons",
      "Baking",
      "French Desserts",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-ai-investment",
    "title": "Nvidia's CEO on the Next Wave of AI: Beyond GPUs",
    "category": "tech",
    "duration": "01:21",
    "date": "2026-12-26",
    "views": 25400,
    "likes": 1860,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/ai-investment.mp4",
    "cover": "assets/covers/ai-investment.jpg",
    "summary": "A slide from Nvidia's CEO puts a red cross through GPUs and points to what comes next — electricity, memory, and a third box still marked with question marks.",
    "article": [
      "The graphic is blunt: GPUs are crossed out, and an arrow labelled with dollar signs moves toward power, memory and an unknown category.",
      "It is a talking point about where the next trillion dollars of AI spending may go once chips stop being the only bottleneck.",
      "Eighty seconds on the investment question everyone in tech is arguing about."
    ],
    "tags": [
      "AI",
      "Nvidia",
      "Semiconductors",
      "Investing"
    ],
    "comments": []
  },
  {
    "id": "post-great-things-start-small",
    "title": "Great Things Always Start Small: Intensity vs Consistency",
    "category": "funny",
    "duration": "00:34",
    "date": "2026-12-26",
    "views": 21600,
    "likes": 1980,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/great-things-start-small.mp4",
    "cover": "assets/covers/great-things-start-small.jpg",
    "summary": "Two campfires, two approaches: one blazes bright and burns out, the other is tended patiently and lasts the whole night.",
    "article": [
      "On the left, a figure labelled INTENSITY throws everything onto the fire at once and watches it flare — then die down.",
      "On the right, a figure labelled CONSISTENCY feeds a small flame one stick at a time and keeps it steady.",
      "The lesson is simple: big bursts feel impressive, but small habits are what keep the fire going."
    ],
    "tags": [
      "Stickman",
      "Animation",
      "Motivation",
      "Habits"
    ],
    "comments": []
  },
  {
    "id": "post-doc-france-1",
    "title": "The Evolution of France — Part 1: From a Tiny Kingdom to 1349",
    "category": "documentary",
    "duration": "01:30",
    "date": "2026-12-26",
    "views": 31800,
    "likes": 2610,
    "author": "YanZhou",
    "featured": false,
    "series": "evolution-of-france",
    "seriesTitle": "The Evolution of France",
    "episode": 1,
    "video": "assets/videos/evolution-of-france-part1.mp4",
    "cover": "assets/covers/evolution-of-france-part1.jpg",
    "summary": "Part one of a two-part map animation tracing how a small kingdom around Paris slowly grew into the most powerful realm in Western Europe, from 987 to the eve of the Hundred Years' War.",
    "article": [
      "Starting in 987 with a modest royal domain, the map fills in century by century: marriages, inheritances and conquests redraw the borders until the kingdom of France begins to take its familiar shape.",
      "This first episode follows the story up to 1349, just before the long shadow of the Hundred Years' War falls across the country.",
      "Part two picks up the story in 1429 and carries it through to 1792."
    ],
    "tags": [
      "Documentary",
      "France",
      "History",
      "Maps"
    ],
    "comments": [
      {
        "id": "c3",
        "author": "Claire M.",
        "time": "5 hours ago",
        "text": "Watching the borders change on a map makes a thousand years of history click instantly."
      }
    ]
  },
  {
    "id": "post-doc-france-2",
    "title": "The Evolution of France — Part 2: From Joan of Arc to the Revolution (1429–1792)",
    "category": "documentary",
    "duration": "01:29",
    "date": "2026-12-26",
    "views": 27400,
    "likes": 2240,
    "author": "YanZhou",
    "featured": false,
    "series": "evolution-of-france",
    "seriesTitle": "The Evolution of France",
    "episode": 2,
    "video": "assets/videos/evolution-of-france-part2.mp4",
    "cover": "assets/covers/evolution-of-france-part2.jpg",
    "summary": "The second half of the map story: a fractured kingdom pulls itself together under the Valois and Bourbon kings, expands toward the Alps and the Pyrenees, and arrives at the threshold of 1792.",
    "article": [
      "When part two opens in 1429, France is divided and exhausted. Over the next three centuries the crown steadily absorbs its great rivals, and the blue of the royal domain spreads across the map.",
      "The episode ends in 1792, on the eve of the Revolution that would reshape the country once again.",
      "Watch part one first if you want the full sweep from 987."
    ],
    "tags": [
      "Documentary",
      "France",
      "History",
      "Maps"
    ],
    "comments": []
  },
  {
    "id": "post-engineer-cat-dad",
    "title": "This Is What an Engineer Cat Dad Looks Like",
    "category": "animal",
    "duration": "00:15",
    "date": "2026-12-25",
    "views": 19500,
    "likes": 1740,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/engineer-cat-dad.mp4",
    "cover": "assets/covers/engineer-cat-dad.jpg",
    "summary": "A handy cat dad turns the staircase into a cardboard ramp and slide, complete with a box cart, so the cats can ride from the top floor to the bottom.",
    "article": [
      "Cardboard, tape and a clear plan: a long ramp is built along the staircase wall, with a chute that lets the cats slide down from one landing to the next.",
      "The best test pilot is a cat who climbs into the cardboard cart without being asked twice.",
      "It is over-engineered, completely unnecessary and absolutely the kind of project a cat dad builds on a weekend."
    ],
    "tags": [
      "Cats",
      "DIY",
      "Funny Pets",
      "Shorts"
    ],
    "comments": []
  },
  {
    "id": "post-fake-friend-real-friend",
    "title": "Fake Friend vs Real Friend: Who Stays When You Fall?",
    "category": "funny",
    "duration": "00:59",
    "date": "2026-12-25",
    "views": 30400,
    "likes": 2650,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/fake-friend-real-friend.mp4",
    "cover": "assets/covers/fake-friend-real-friend.jpg",
    "summary": "A stickman short about the difference between the friend who laughs when you stumble and the one who stays to help you back up.",
    "article": [
      "It starts with a fall on a dark street. One figure stands over the other — and the caption says it all: FAKE FRIEND.",
      "The story then shows what a real friend does in the same moment: no audience, no laughter, just a hand.",
      "Under a minute, and it lands its point without saying much at all."
    ],
    "tags": [
      "Stickman",
      "Animation",
      "Friendship",
      "Short Story"
    ],
    "comments": []
  },
  {
    "id": "post-animal-01",
    "title": "Amazing Animals You've Never Seen Before: A 20-Second Animal World Tour",
    "category": "animal",
    "duration": "00:20",
    "date": "2026-12-25",
    "views": 38900,
    "likes": 3120,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/amazing-animals.mp4",
    "cover": "assets/covers/amazing-animals.jpg",
    "summary": "A quick-fire montage of creatures most of us have never seen in person — brilliant plumage, strange silhouettes and quiet moments in the undergrowth.",
    "article": [
      "Sometimes twenty seconds is enough. This short montage hops from a scarlet macaw to a shy woodland mammal and on through a handful of other remarkable animals, each one stranger and more beautiful than the last.",
      "It is a tiny reminder of how much of the living world still feels like a secret."
    ],
    "tags": [
      "Wildlife",
      "Nature",
      "Shorts"
    ],
    "comments": [
      {
        "id": "c4",
        "author": "Sophie L.",
        "time": "3 hours ago",
        "text": "The deer in the forest at the end is so calm. Saved!"
      }
    ]
  },
  {
    "id": "post-toddler-baby-monkey",
    "title": "When a Toddler Meets a Baby Monkey at the Zoo",
    "category": "animal",
    "duration": "00:10",
    "date": "2026-12-24",
    "views": 26100,
    "likes": 2300,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/toddler-baby-monkey.mp4",
    "cover": "assets/covers/toddler-baby-monkey.jpg",
    "summary": "A toddler and a baby monkey come face to face through the glass — hands up, eyes wide, and a very quiet conversation between two little ones.",
    "article": [
      "Two tiny primates, one on each side of the glass, copy each other's gestures while the grown-ups watch.",
      "The moment lasts only a few seconds, but the curiosity is mutual and completely charming."
    ],
    "tags": [
      "Zoo",
      "Monkey",
      "Toddler",
      "Cute"
    ],
    "comments": []
  },
  {
    "id": "post-drone-intro",
    "title": "Drone Product Introduction — Xuanyuan Technology (English Version)",
    "category": "tech",
    "duration": "01:22",
    "date": "2026-12-24",
    "views": 11200,
    "likes": 760,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/drone-intro.mp4",
    "cover": "assets/covers/drone-intro.jpg",
    "summary": "An 80-second English-language product film from Xuanyuan Technology showing its industrial drone flying mapping missions over steep terrain and rocky slopes.",
    "article": [
      "The drone is built for survey and inspection work: its camera payload captures high-resolution imagery that is ideal for 2D terrain mapping and 3D modelling.",
      "The film follows it over steep, dusty slopes and exposed rock faces — the kind of terrain that is slow and dangerous for people to survey on foot.",
      "A short, clean showcase of what modern commercial drones can do."
    ],
    "tags": [
      "Drones",
      "Mapping",
      "Robotics",
      "Product Film"
    ],
    "comments": []
  },
  {
    "id": "post-onthisday-clip2",
    "title": "On This Day: Turning River Water into Drinking Water — Without Chlorine",
    "category": "tech",
    "duration": "00:36",
    "date": "2026-12-24",
    "views": 16800,
    "likes": 1320,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/onthisday-clip2.mp4",
    "cover": "assets/covers/onthisday-clip2.jpg",
    "summary": "A curiosity short about a solar-powered setup that turns muddy river water into clean drinking water without dosing it with chlorine.",
    "article": [
      "The clip starts with river water and a simple container unit, with solar panels doing the work.",
      "Instead of chlorine, the process separates the salt and impurities out of the water, leaving something clean enough to drink.",
      "Thirty-six seconds, one big idea: clean water does not have to come from a chemical plant."
    ],
    "tags": [
      "Clean Water",
      "Solar",
      "Science",
      "Explainer"
    ],
    "comments": []
  },
  {
    "id": "post-animal-02",
    "title": "Top 10 Funniest Parrot Moments: Talking Birds Being Unreasonably Charming",
    "category": "animal",
    "duration": "00:55",
    "date": "2026-12-24",
    "views": 44100,
    "likes": 3650,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/funny-parrots.mp4",
    "cover": "assets/covers/funny-parrots.jpg",
    "summary": "A full minute of parrots and cockatiels being loud, curious and completely unaware of how funny they are — from a yellow cockatiel perched on a hand to a bird investigating a snack.",
    "article": [
      "Parrots have the emotional range of a very dramatic toddler and the vocal range of a small orchestra. This compilation collects ten of the internet's favourite bird moments.",
      "Highlights include a cockatiel leaning into a head scratch, a parrot politely inspecting someone's drink, and a bird that clearly believes the camera is food.",
      "Turn the sound on — half the charm is in the chatter."
    ],
    "tags": [
      "Parrots",
      "Birds",
      "Funny Pets"
    ],
    "comments": [
      {
        "id": "c5",
        "author": "Hannah B.",
        "time": "1 day ago",
        "text": "The yellow cockatiel closing its eyes during the head scratch is pure happiness."
      }
    ]
  },
  {
    "id": "post-wwii-every-battle-ep1",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 1",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 11940,
    "likes": 931,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 1,
    "video": "assets/videos/wwii-every-battle-part1.mp4",
    "cover": "assets/covers/wwii-every-battle-part1.jpg",
    "summary": "Part 1 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 1 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep2",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 2",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 11800,
    "likes": 920,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 2,
    "video": "assets/videos/wwii-every-battle-part2.mp4",
    "cover": "assets/covers/wwii-every-battle-part2.jpg",
    "summary": "Part 2 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 2 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep3",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 3",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 11660,
    "likes": 909,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 3,
    "video": "assets/videos/wwii-every-battle-part3.mp4",
    "cover": "assets/covers/wwii-every-battle-part3.jpg",
    "summary": "Part 3 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 3 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep4",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 4",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 11520,
    "likes": 898,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 4,
    "video": "assets/videos/wwii-every-battle-part4.mp4",
    "cover": "assets/covers/wwii-every-battle-part4.jpg",
    "summary": "Part 4 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 4 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep5",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 5",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 11380,
    "likes": 887,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 5,
    "video": "assets/videos/wwii-every-battle-part5.mp4",
    "cover": "assets/covers/wwii-every-battle-part5.jpg",
    "summary": "Part 5 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 5 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep6",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 6",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 11240,
    "likes": 876,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 6,
    "video": "assets/videos/wwii-every-battle-part6.mp4",
    "cover": "assets/covers/wwii-every-battle-part6.jpg",
    "summary": "Part 6 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 6 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep7",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 7",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 11100,
    "likes": 865,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 7,
    "video": "assets/videos/wwii-every-battle-part7.mp4",
    "cover": "assets/covers/wwii-every-battle-part7.jpg",
    "summary": "Part 7 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 7 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep8",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 8",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 10960,
    "likes": 854,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 8,
    "video": "assets/videos/wwii-every-battle-part8.mp4",
    "cover": "assets/covers/wwii-every-battle-part8.jpg",
    "summary": "Part 8 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 8 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep9",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 9",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 10820,
    "likes": 843,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 9,
    "video": "assets/videos/wwii-every-battle-part9.mp4",
    "cover": "assets/covers/wwii-every-battle-part9.jpg",
    "summary": "Part 9 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 9 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep10",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 10",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 10680,
    "likes": 832,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 10,
    "video": "assets/videos/wwii-every-battle-part10.mp4",
    "cover": "assets/covers/wwii-every-battle-part10.jpg",
    "summary": "Part 10 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 10 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep11",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 11",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 10540,
    "likes": 821,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 11,
    "video": "assets/videos/wwii-every-battle-part11.mp4",
    "cover": "assets/covers/wwii-every-battle-part11.jpg",
    "summary": "Part 11 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 11 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep12",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 12",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 10400,
    "likes": 810,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 12,
    "video": "assets/videos/wwii-every-battle-part12.mp4",
    "cover": "assets/covers/wwii-every-battle-part12.jpg",
    "summary": "Part 12 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 12 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep13",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 13",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 10260,
    "likes": 799,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 13,
    "video": "assets/videos/wwii-every-battle-part13.mp4",
    "cover": "assets/covers/wwii-every-battle-part13.jpg",
    "summary": "Part 13 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 13 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep14",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 14",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 10120,
    "likes": 788,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 14,
    "video": "assets/videos/wwii-every-battle-part14.mp4",
    "cover": "assets/covers/wwii-every-battle-part14.jpg",
    "summary": "Part 14 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 14 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep15",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 15",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 9980,
    "likes": 777,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 15,
    "video": "assets/videos/wwii-every-battle-part15.mp4",
    "cover": "assets/covers/wwii-every-battle-part15.jpg",
    "summary": "Part 15 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 15 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep16",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 16",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 9840,
    "likes": 766,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 16,
    "video": "assets/videos/wwii-every-battle-part16.mp4",
    "cover": "assets/covers/wwii-every-battle-part16.jpg",
    "summary": "Part 16 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 16 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep17",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 17",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 9700,
    "likes": 755,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 17,
    "video": "assets/videos/wwii-every-battle-part17.mp4",
    "cover": "assets/covers/wwii-every-battle-part17.jpg",
    "summary": "Part 17 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 17 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep18",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 18",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 9560,
    "likes": 744,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 18,
    "video": "assets/videos/wwii-every-battle-part18.mp4",
    "cover": "assets/covers/wwii-every-battle-part18.jpg",
    "summary": "Part 18 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 18 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep19",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 19",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 9420,
    "likes": 733,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 19,
    "video": "assets/videos/wwii-every-battle-part19.mp4",
    "cover": "assets/covers/wwii-every-battle-part19.jpg",
    "summary": "Part 19 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 19 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep20",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 20",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 9280,
    "likes": 722,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 20,
    "video": "assets/videos/wwii-every-battle-part20.mp4",
    "cover": "assets/covers/wwii-every-battle-part20.jpg",
    "summary": "Part 20 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 20 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep21",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 21",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 9140,
    "likes": 711,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 21,
    "video": "assets/videos/wwii-every-battle-part21.mp4",
    "cover": "assets/covers/wwii-every-battle-part21.jpg",
    "summary": "Part 21 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 21 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep22",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 22",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 9000,
    "likes": 700,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 22,
    "video": "assets/videos/wwii-every-battle-part22.mp4",
    "cover": "assets/covers/wwii-every-battle-part22.jpg",
    "summary": "Part 22 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 22 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep23",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 23",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 8860,
    "likes": 689,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 23,
    "video": "assets/videos/wwii-every-battle-part23.mp4",
    "cover": "assets/covers/wwii-every-battle-part23.jpg",
    "summary": "Part 23 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 23 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep24",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 24",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 8720,
    "likes": 678,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 24,
    "video": "assets/videos/wwii-every-battle-part24.mp4",
    "cover": "assets/covers/wwii-every-battle-part24.jpg",
    "summary": "Part 24 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 24 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep25",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 25",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 8580,
    "likes": 667,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 25,
    "video": "assets/videos/wwii-every-battle-part25.mp4",
    "cover": "assets/covers/wwii-every-battle-part25.jpg",
    "summary": "Part 25 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 25 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep26",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 26",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 8440,
    "likes": 656,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 26,
    "video": "assets/videos/wwii-every-battle-part26.mp4",
    "cover": "assets/covers/wwii-every-battle-part26.jpg",
    "summary": "Part 26 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 26 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep27",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 27",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 8300,
    "likes": 645,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 27,
    "video": "assets/videos/wwii-every-battle-part27.mp4",
    "cover": "assets/covers/wwii-every-battle-part27.jpg",
    "summary": "Part 27 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 27 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep28",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 28",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 8160,
    "likes": 634,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 28,
    "video": "assets/videos/wwii-every-battle-part28.mp4",
    "cover": "assets/covers/wwii-every-battle-part28.jpg",
    "summary": "Part 28 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 28 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep29",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 29",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 8020,
    "likes": 623,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 29,
    "video": "assets/videos/wwii-every-battle-part29.mp4",
    "cover": "assets/covers/wwii-every-battle-part29.jpg",
    "summary": "Part 29 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 29 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep30",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 30",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 7880,
    "likes": 612,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 30,
    "video": "assets/videos/wwii-every-battle-part30.mp4",
    "cover": "assets/covers/wwii-every-battle-part30.jpg",
    "summary": "Part 30 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 30 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep31",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 31",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 7740,
    "likes": 601,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 31,
    "video": "assets/videos/wwii-every-battle-part31.mp4",
    "cover": "assets/covers/wwii-every-battle-part31.jpg",
    "summary": "Part 31 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 31 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep32",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 32",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 7600,
    "likes": 590,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 32,
    "video": "assets/videos/wwii-every-battle-part32.mp4",
    "cover": "assets/covers/wwii-every-battle-part32.jpg",
    "summary": "Part 32 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 32 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep33",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 33",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 7460,
    "likes": 579,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 33,
    "video": "assets/videos/wwii-every-battle-part33.mp4",
    "cover": "assets/covers/wwii-every-battle-part33.jpg",
    "summary": "Part 33 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 33 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep34",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 34",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 7320,
    "likes": 568,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 34,
    "video": "assets/videos/wwii-every-battle-part34.mp4",
    "cover": "assets/covers/wwii-every-battle-part34.jpg",
    "summary": "Part 34 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 34 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep35",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 35",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 7180,
    "likes": 557,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 35,
    "video": "assets/videos/wwii-every-battle-part35.mp4",
    "cover": "assets/covers/wwii-every-battle-part35.jpg",
    "summary": "Part 35 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 35 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep36",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 36",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 7040,
    "likes": 546,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 36,
    "video": "assets/videos/wwii-every-battle-part36.mp4",
    "cover": "assets/covers/wwii-every-battle-part36.jpg",
    "summary": "Part 36 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 36 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep37",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 37",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 6900,
    "likes": 535,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 37,
    "video": "assets/videos/wwii-every-battle-part37.mp4",
    "cover": "assets/covers/wwii-every-battle-part37.jpg",
    "summary": "Part 37 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 37 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep38",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 38",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 6760,
    "likes": 524,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 38,
    "video": "assets/videos/wwii-every-battle-part38.mp4",
    "cover": "assets/covers/wwii-every-battle-part38.jpg",
    "summary": "Part 38 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 38 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep39",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 39",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 6620,
    "likes": 513,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 39,
    "video": "assets/videos/wwii-every-battle-part39.mp4",
    "cover": "assets/covers/wwii-every-battle-part39.jpg",
    "summary": "Part 39 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 39 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep40",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 40",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 6480,
    "likes": 502,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 40,
    "video": "assets/videos/wwii-every-battle-part40.mp4",
    "cover": "assets/covers/wwii-every-battle-part40.jpg",
    "summary": "Part 40 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 40 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep41",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 41",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 6340,
    "likes": 491,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 41,
    "video": "assets/videos/wwii-every-battle-part41.mp4",
    "cover": "assets/covers/wwii-every-battle-part41.jpg",
    "summary": "Part 41 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 41 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep42",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 42",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 6200,
    "likes": 480,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 42,
    "video": "assets/videos/wwii-every-battle-part42.mp4",
    "cover": "assets/covers/wwii-every-battle-part42.jpg",
    "summary": "Part 42 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 42 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep43",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 43",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 6060,
    "likes": 469,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 43,
    "video": "assets/videos/wwii-every-battle-part43.mp4",
    "cover": "assets/covers/wwii-every-battle-part43.jpg",
    "summary": "Part 43 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 43 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep44",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 44",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 5920,
    "likes": 458,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 44,
    "video": "assets/videos/wwii-every-battle-part44.mp4",
    "cover": "assets/covers/wwii-every-battle-part44.jpg",
    "summary": "Part 44 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 44 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep45",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 45",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 5780,
    "likes": 447,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 45,
    "video": "assets/videos/wwii-every-battle-part45.mp4",
    "cover": "assets/covers/wwii-every-battle-part45.jpg",
    "summary": "Part 45 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 45 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep46",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 46",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 5640,
    "likes": 436,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 46,
    "video": "assets/videos/wwii-every-battle-part46.mp4",
    "cover": "assets/covers/wwii-every-battle-part46.jpg",
    "summary": "Part 46 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 46 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep47",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 47",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 5500,
    "likes": 425,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 47,
    "video": "assets/videos/wwii-every-battle-part47.mp4",
    "cover": "assets/covers/wwii-every-battle-part47.jpg",
    "summary": "Part 47 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 47 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep48",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 48",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 5360,
    "likes": 414,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 48,
    "video": "assets/videos/wwii-every-battle-part48.mp4",
    "cover": "assets/covers/wwii-every-battle-part48.jpg",
    "summary": "Part 48 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 48 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep49",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 49",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 5220,
    "likes": 403,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 49,
    "video": "assets/videos/wwii-every-battle-part49.mp4",
    "cover": "assets/covers/wwii-every-battle-part49.jpg",
    "summary": "Part 49 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 49 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep50",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 50",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 5080,
    "likes": 392,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 50,
    "video": "assets/videos/wwii-every-battle-part50.mp4",
    "cover": "assets/covers/wwii-every-battle-part50.jpg",
    "summary": "Part 50 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 50 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep51",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 51",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 4940,
    "likes": 381,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 51,
    "video": "assets/videos/wwii-every-battle-part51.mp4",
    "cover": "assets/covers/wwii-every-battle-part51.jpg",
    "summary": "Part 51 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 51 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep52",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 52",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 4800,
    "likes": 370,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 52,
    "video": "assets/videos/wwii-every-battle-part52.mp4",
    "cover": "assets/covers/wwii-every-battle-part52.jpg",
    "summary": "Part 52 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 52 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep53",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 53",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 4660,
    "likes": 359,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 53,
    "video": "assets/videos/wwii-every-battle-part53.mp4",
    "cover": "assets/covers/wwii-every-battle-part53.jpg",
    "summary": "Part 53 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 53 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep54",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 54",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 4520,
    "likes": 348,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 54,
    "video": "assets/videos/wwii-every-battle-part54.mp4",
    "cover": "assets/covers/wwii-every-battle-part54.jpg",
    "summary": "Part 54 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 54 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep55",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 55",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 4380,
    "likes": 337,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 55,
    "video": "assets/videos/wwii-every-battle-part55.mp4",
    "cover": "assets/covers/wwii-every-battle-part55.jpg",
    "summary": "Part 55 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 55 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep56",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 56",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 4240,
    "likes": 326,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 56,
    "video": "assets/videos/wwii-every-battle-part56.mp4",
    "cover": "assets/covers/wwii-every-battle-part56.jpg",
    "summary": "Part 56 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 56 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep57",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 57",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 4100,
    "likes": 315,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 57,
    "video": "assets/videos/wwii-every-battle-part57.mp4",
    "cover": "assets/covers/wwii-every-battle-part57.jpg",
    "summary": "Part 57 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 57 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep58",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 58",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 3960,
    "likes": 304,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 58,
    "video": "assets/videos/wwii-every-battle-part58.mp4",
    "cover": "assets/covers/wwii-every-battle-part58.jpg",
    "summary": "Part 58 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 58 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep59",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 59",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 3820,
    "likes": 293,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 59,
    "video": "assets/videos/wwii-every-battle-part59.mp4",
    "cover": "assets/covers/wwii-every-battle-part59.jpg",
    "summary": "Part 59 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 59 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep60",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 60",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 3680,
    "likes": 282,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 60,
    "video": "assets/videos/wwii-every-battle-part60.mp4",
    "cover": "assets/covers/wwii-every-battle-part60.jpg",
    "summary": "Part 60 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 60 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep61",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 61",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 3540,
    "likes": 271,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 61,
    "video": "assets/videos/wwii-every-battle-part61.mp4",
    "cover": "assets/covers/wwii-every-battle-part61.jpg",
    "summary": "Part 61 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 61 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep62",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 62",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 3400,
    "likes": 260,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 62,
    "video": "assets/videos/wwii-every-battle-part62.mp4",
    "cover": "assets/covers/wwii-every-battle-part62.jpg",
    "summary": "Part 62 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 62 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep63",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 63",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 3260,
    "likes": 249,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 63,
    "video": "assets/videos/wwii-every-battle-part63.mp4",
    "cover": "assets/covers/wwii-every-battle-part63.jpg",
    "summary": "Part 63 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 63 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep64",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 64",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 3120,
    "likes": 238,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 64,
    "video": "assets/videos/wwii-every-battle-part64.mp4",
    "cover": "assets/covers/wwii-every-battle-part64.jpg",
    "summary": "Part 64 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 64 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep65",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 65",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 2980,
    "likes": 227,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 65,
    "video": "assets/videos/wwii-every-battle-part65.mp4",
    "cover": "assets/covers/wwii-every-battle-part65.jpg",
    "summary": "Part 65 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 65 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep66",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 66",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 2840,
    "likes": 216,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 66,
    "video": "assets/videos/wwii-every-battle-part66.mp4",
    "cover": "assets/covers/wwii-every-battle-part66.jpg",
    "summary": "Part 66 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 66 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep67",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 67",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 2700,
    "likes": 205,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 67,
    "video": "assets/videos/wwii-every-battle-part67.mp4",
    "cover": "assets/covers/wwii-every-battle-part67.jpg",
    "summary": "Part 67 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 67 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep68",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 68",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 2560,
    "likes": 194,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 68,
    "video": "assets/videos/wwii-every-battle-part68.mp4",
    "cover": "assets/covers/wwii-every-battle-part68.jpg",
    "summary": "Part 68 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 68 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep69",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 69",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 2420,
    "likes": 183,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 69,
    "video": "assets/videos/wwii-every-battle-part69.mp4",
    "cover": "assets/covers/wwii-every-battle-part69.jpg",
    "summary": "Part 69 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 69 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep70",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 70",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 2280,
    "likes": 172,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 70,
    "video": "assets/videos/wwii-every-battle-part70.mp4",
    "cover": "assets/covers/wwii-every-battle-part70.jpg",
    "summary": "Part 70 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 70 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep71",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 71",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 2140,
    "likes": 161,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 71,
    "video": "assets/videos/wwii-every-battle-part71.mp4",
    "cover": "assets/covers/wwii-every-battle-part71.jpg",
    "summary": "Part 71 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 71 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep72",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 72",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 2000,
    "likes": 150,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 72,
    "video": "assets/videos/wwii-every-battle-part72.mp4",
    "cover": "assets/covers/wwii-every-battle-part72.jpg",
    "summary": "Part 72 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 72 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep73",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 73",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 1860,
    "likes": 139,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 73,
    "video": "assets/videos/wwii-every-battle-part73.mp4",
    "cover": "assets/covers/wwii-every-battle-part73.jpg",
    "summary": "Part 73 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 73 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep74",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 74",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 1720,
    "likes": 128,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 74,
    "video": "assets/videos/wwii-every-battle-part74.mp4",
    "cover": "assets/covers/wwii-every-battle-part74.jpg",
    "summary": "Part 74 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 74 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep75",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 75",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 1580,
    "likes": 117,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 75,
    "video": "assets/videos/wwii-every-battle-part75.mp4",
    "cover": "assets/covers/wwii-every-battle-part75.jpg",
    "summary": "Part 75 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 75 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep76",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 76",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 1440,
    "likes": 106,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 76,
    "video": "assets/videos/wwii-every-battle-part76.mp4",
    "cover": "assets/covers/wwii-every-battle-part76.jpg",
    "summary": "Part 76 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 76 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep77",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 77",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 1300,
    "likes": 95,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 77,
    "video": "assets/videos/wwii-every-battle-part77.mp4",
    "cover": "assets/covers/wwii-every-battle-part77.jpg",
    "summary": "Part 77 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 77 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-wwii-every-battle-ep78",
    "title": "World War II — Every Battle Mapped (1939–1945) · Part 78",
    "category": "documentary",
    "duration": "01:10",
    "date": "2026-12-23",
    "views": 1160,
    "likes": 84,
    "author": "YanZhou",
    "featured": false,
    "series": "wwii-every-battle",
    "seriesTitle": "World War II — Every Battle Mapped (1939–1945)",
    "episode": 78,
    "video": "assets/videos/wwii-every-battle-part78.mp4",
    "cover": "assets/covers/wwii-every-battle-part78.jpg",
    "summary": "Part 78 of 78 — a 70-second excerpt from the 91-minute map documentary that charts every major battle of World War II, from the invasion of Poland to the end of the war in 1945.",
    "article": [
      "The full film is a 91-minute map animation: every front, every offensive and every campaign of the Second World War, drawn out on the map in sequence.",
      "This is part 78 of 78 — about 70 seconds of the film. Use \"Next episode\" to keep following the war in order.",
      "Best watched in order from part 1; the whole series runs just over 90 minutes."
    ],
    "tags": [
      "World War II",
      "History",
      "Maps",
      "Documentary",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-funny-01",
    "title": "He Built Every Step For Me… I Only Saw It At The Top",
    "category": "funny",
    "duration": "01:30",
    "date": "2026-12-23",
    "views": 62500,
    "likes": 5180,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/built-every-step.mp4",
    "cover": "assets/covers/built-every-step.jpg",
    "summary": "A ninety-second stickman short about a long climb up a staircase of boxes: one figure keeps building the next step, while another only notices the finished path when the flag is already in sight.",
    "article": [
      "The whole film is one staircase. A small figure keeps lifting boxes into place, step after step, while the camera follows the slow, steady rhythm of the climb.",
      "It is a simple metaphor, but the timing lands: the people who make our progress possible are rarely the ones standing at the top when the view finally opens up.",
      "Watch it once for the story, then again for the quiet details in the background."
    ],
    "tags": [
      "Stickman",
      "Animation",
      "Short Story",
      "Motivation"
    ],
    "comments": [
      {
        "id": "c6",
        "author": "Ethan R.",
        "time": "2 days ago",
        "text": "Did not expect a stickman video to make me think about my parents. Wow."
      }
    ]
  },
  {
    "id": "post-funny-02",
    "title": "The One Who Stayed: When Everyone Else Left the Stands",
    "category": "funny",
    "duration": "00:49",
    "date": "2026-12-22",
    "views": 35200,
    "likes": 2980,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/the-one-who-stayed.mp4",
    "cover": "assets/covers/the-one-who-stayed.jpg",
    "summary": "In a packed stadium of grey figures, one white stickman keeps climbing the steps when the crowd starts to leave — a short animated story about the friend who stays.",
    "article": [
      "The stadium is full of identical grey spectators, and when things get hard almost all of them drift away. Only one figure in white keeps walking up the steps beside the person who is struggling.",
      "The \"THAT'S NOTHING!\" line is the turning point of the whole short: encouragement is often just someone refusing to leave.",
      "Under a minute long, and it sticks with you a lot longer than that."
    ],
    "tags": [
      "Stickman",
      "Animation",
      "Friendship",
      "Short Story"
    ],
    "comments": []
  },
  {
    "id": "post-tech-01",
    "title": "China Just Built a Microchip That Transmits Data Using Laser Light",
    "category": "tech",
    "duration": "00:49",
    "date": "2026-12-21",
    "views": 27400,
    "likes": 1940,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/laser-microchip.mp4",
    "cover": "assets/covers/laser-microchip.jpg",
    "summary": "A short news explainer on an optical interconnect chip that moves data with light instead of electrons — and why faster links between chips matter for 5G, 6G and data centres.",
    "article": [
      "For years, the bottleneck inside computers has not been the processors themselves but the copper wires linking them. This clip walks through a new chip design that swaps those electrical signals for laser light.",
      "The video touches on the data, 5G and 6G networking, and even the streaming traffic behind a Netflix binge to show how much bandwidth is at stake.",
      "It is a fast, visual primer on where chip design is heading next."
    ],
    "tags": [
      "Chips",
      "Photonics",
      "Networking",
      "Explainer"
    ],
    "comments": [
      {
        "id": "c7",
        "author": "Leo Vance",
        "time": "3 days ago",
        "text": "Optical interconnects are such an underrated topic. Great short summary."
      }
    ]
  },
  {
    "id": "post-tech-02",
    "title": "Inside ITER: The Most Complex Megaproject Ever Built to Bottle the Power of the Sun",
    "category": "tech",
    "duration": "00:47",
    "date": "2026-12-20",
    "views": 30100,
    "likes": 2260,
    "author": "YanZhou",
    "featured": false,
    "video": "assets/videos/iter-fusion.mp4",
    "cover": "assets/covers/iter-fusion.jpg",
    "summary": "What is ITER? A 47-second tour of the international fusion reactor in southern France — a machine the size of a stadium that aims to prove fusion power is possible.",
    "article": [
      "ITER is a collaboration of dozens of countries building a tokamak in Cadarache, France, to demonstrate that fusion can produce more energy than it takes to start.",
      "The clip introduces the project, the scale of its components and the partner nations behind it.",
      "If you have ever wondered why fusion is always \"thirty years away\", this is a good place to start understanding the engineering."
    ],
    "tags": [
      "Fusion",
      "Energy",
      "Engineering",
      "Megaprojects"
    ],
    "comments": []
  },
  {
    "id": "post-food-01",
    "title": "Crispy Shredded Potato Pancake — Part 1: Shredding & Mixing",
    "category": "food",
    "duration": "00:59",
    "date": "2026-12-19",
    "views": 29100,
    "likes": 2430,
    "author": "YanZhou",
    "featured": false,
    "series": "potato-pancake",
    "seriesTitle": "Crispy Shredded Potato Pancake",
    "episode": 1,
    "video": "assets/videos/potato-pancake-part1.mp4",
    "cover": "assets/covers/potato-pancake-part1.jpg",
    "summary": "Part one of a two-part home-cooking short: potatoes are shredded, mixed with a little flour and seasoning, and folded into a golden batter ready for the pan.",
    "article": [
      "This is one of those recipes that needs almost nothing: potatoes, a little flour, an egg and the patience to squeeze out the extra moisture.",
      "In this first episode, the potatoes are cut into thin matchsticks, combined in a bowl and mixed by hand until the batter just holds together.",
      "Part two takes the mixture to a hot pan."
    ],
    "tags": [
      "Home Cooking",
      "Potato",
      "Recipe",
      "Series"
    ],
    "comments": [
      {
        "id": "c8",
        "author": "Noah P.",
        "time": "4 days ago",
        "text": "Simple and satisfying. Made these tonight with a little extra pepper."
      }
    ]
  },
  {
    "id": "post-food-02",
    "title": "Crispy Shredded Potato Pancake — Part 2: Pan-Frying to Golden Crisp",
    "category": "food",
    "duration": "00:59",
    "date": "2026-12-18",
    "views": 24800,
    "likes": 2070,
    "author": "YanZhou",
    "featured": false,
    "series": "potato-pancake",
    "seriesTitle": "Crispy Shredded Potato Pancake",
    "episode": 2,
    "video": "assets/videos/potato-pancake-part2.mp4",
    "cover": "assets/covers/potato-pancake-part2.jpg",
    "summary": "The batter hits the pan: how to spread it thin, let it set into a crisp golden crust, and finish it with a bright, tangy drizzle.",
    "article": [
      "The secret to a crisp potato pancake is a hot pan and resisting the urge to poke it too early. Once the bottom turns deep gold, the whole thing flips in one piece.",
      "The video finishes with the pancake sliced on the plate and dressed with a light sauce.",
      "If you missed the preparation, start with part one."
    ],
    "tags": [
      "Home Cooking",
      "Potato",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-food-03",
    "title": "Shrimp Wontons from Scratch — Part 1: Cleaning the Shrimp & Blending the Filling",
    "category": "food",
    "duration": "01:11",
    "date": "2026-12-17",
    "views": 41300,
    "likes": 3290,
    "author": "YanZhou",
    "featured": false,
    "series": "shrimp-wontons",
    "seriesTitle": "Shrimp Wontons from Scratch",
    "episode": 1,
    "video": "assets/videos/shrimp-wontons-part1.mp4",
    "cover": "assets/covers/shrimp-wontons-part1.jpg",
    "summary": "A three-part wonton series begins with the filling: fresh shrimp are cleaned and rinsed, then pulsed in a food processor with chicken skin until sticky and springy.",
    "article": [
      "Good wontons live or die by the filling. This first episode starts with whole shrimp — peeled, cleaned and rinsed several times until the water runs clear.",
      "The shrimp then go into a food processor with chicken skin, which adds richness and helps the filling bind.",
      "Part two covers seasoning and wrapping."
    ],
    "tags": [
      "Wontons",
      "Shrimp",
      "Recipe",
      "Series"
    ],
    "comments": [
      {
        "id": "c9",
        "author": "Maya Chen",
        "time": "1 day ago",
        "text": "Rinsing the shrimp properly really does make a difference. Great step-by-step."
      }
    ]
  },
  {
    "id": "post-food-04",
    "title": "Shrimp Wontons from Scratch — Part 2: Seasoning & Folding by Hand",
    "category": "food",
    "duration": "01:11",
    "date": "2026-12-16",
    "views": 36700,
    "likes": 2980,
    "author": "YanZhou",
    "featured": false,
    "series": "shrimp-wontons",
    "seriesTitle": "Shrimp Wontons from Scratch",
    "episode": 2,
    "video": "assets/videos/shrimp-wontons-part2.mp4",
    "cover": "assets/covers/shrimp-wontons-part2.jpg",
    "summary": "Part two of the wonton series: sesame oil, egg and seasoning go into the shrimp paste, then each wrapper is filled with a spoonful and folded by hand.",
    "article": [
      "With the shrimp paste ready, the seasoning goes in: a little sesame oil, egg and salt, mixed until the filling looks glossy.",
      "Then the folding begins — a spoonful of filling in the centre of each wrapper, a dab of water on the edges, and a quick pinch to seal.",
      "The episode ends with a tray of neatly lined-up wontons ready for the pot."
    ],
    "tags": [
      "Wontons",
      "Shrimp",
      "Recipe",
      "Series"
    ],
    "comments": []
  },
  {
    "id": "post-food-05",
    "title": "Shrimp Wontons from Scratch — Part 3: Into the Broth & Onto the Table",
    "category": "food",
    "duration": "01:10",
    "date": "2026-12-15",
    "views": 33400,
    "likes": 2710,
    "author": "YanZhou",
    "featured": false,
    "series": "shrimp-wontons",
    "seriesTitle": "Shrimp Wontons from Scratch",
    "episode": 3,
    "video": "assets/videos/shrimp-wontons-part3.mp4",
    "cover": "assets/covers/shrimp-wontons-part3.jpg",
    "summary": "The finale: a simple broth is seasoned with salt, white pepper and sesame oil, the wontons are boiled until they float, and the bowl is finished with seaweed and greens.",
    "article": [
      "The broth is deliberately simple — salt, white pepper, a little sesame oil and hot water — so the shrimp filling stays the star.",
      "The wontons go into boiling water and are ready the moment they float and the wrappers turn translucent.",
      "Served with seaweed and greens, this is the bowl that makes the whole three-part project worthwhile."
    ],
    "tags": [
      "Wontons",
      "Shrimp",
      "Recipe",
      "Series"
    ],
    "comments": [
      {
        "id": "c10",
        "author": "Oliver W.",
        "time": "5 days ago",
        "text": "Watching the wontons float at the end is so satisfying. Making this on the weekend."
      }
    ]
  }
];
