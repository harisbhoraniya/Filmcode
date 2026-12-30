export type SubProject = {
  title: string
  client?: string
  year?: string
  image?: string
  videoUrl?: string
}

export type Project = {
  slug: string
  title: string
  client: string
  year: string
  tagline: string
  tags: string[]
  wideImg: string
  portraitImg: string
  subProjects?: SubProject[]
}
export const projects: Project[] = [
  {
    slug: "concept-art",
    title: "Concept Art",
    client: "Pyramid Studio7",
    year: "2026",
    tagline: "Visualizing worlds before they are built.",
    tags: ["Concept Art", "Illustration", "Pre-Production"],
    wideImg: "/assets/img/projects/custom/concept-art.jpg",
    portraitImg: "/assets/img/projects/custom/concept-art.jpg",
    subProjects: [
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469392917_8810772375678269_3494216027706600044_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469402905_8810771359011704_3604249123187593348_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469439547_8810773059011534_5441404649523200357_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469482519_8810725852349588_1273039599297308253_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469515380_8810769419011898_1651692054557534650_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469528935_8810726075682899_1998500903813156681_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469593474_8810726585682848_5105030806245707823_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469601873_8810771019011738_5279120153185807994_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/469686147_8810772712344902_6563483581030738131_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/475093477_9080200292068808_4767593010738159165_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/475120889_9080200288735475_6295138504066452422_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/475167007_9080200285402142_4954699497249972572_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/475181879_9080200282068809_7095725898297156809_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/475286659_9080200278735476_8463599127824449923_n.jpg" },
      { title: "Alian Online", client: "Concept Art", image: "/assets/img/projects/concept-art/Alian Online/475318468_9080200295402141_5990491833089121586_n.jpg" },
      { title: "Baby Diaper", client: "Concept Art", image: "/assets/img/projects/concept-art/Baby Diaper/649833300_26094399263555645_1310969597247130060_n.jpg" },
      { title: "Baby Diaper", client: "Concept Art", image: "/assets/img/projects/concept-art/Baby Diaper/650312678_26094399693555602_5501162779581985642_n.jpg" },
      { title: "Baby Diaper", client: "Concept Art", image: "/assets/img/projects/concept-art/Baby Diaper/651246812_26094400636888841_2959141334978232543_n (1).jpg" },
      { title: "Baby Diaper", client: "Concept Art", image: "/assets/img/projects/concept-art/Baby Diaper/651246812_26094400636888841_2959141334978232543_n.jpg" },
      { title: "Baby Diaper", client: "Concept Art", image: "/assets/img/projects/concept-art/Baby Diaper/651326183_26094399363555635_9201345733146394068_n.jpg" },
      { title: "Baby Diaper", client: "Concept Art", image: "/assets/img/projects/concept-art/Baby Diaper/651675044_26094399660222272_7426092434809430329_n.jpg" },
      { title: "Baby Diaper", client: "Concept Art", image: "/assets/img/projects/concept-art/Baby Diaper/651710012_26094399696888935_2774258284437828863_n (1).jpg" },
      { title: "Baby Diaper", client: "Concept Art", image: "/assets/img/projects/concept-art/Baby Diaper/651710012_26094399696888935_2774258284437828863_n.jpg" },
      { title: "Cookie App", client: "Concept Art", image: "/assets/img/projects/concept-art/Cookie app/645314536_25968303152831924_360481011330304552_n.jpg" },
      { title: "Cookie App", client: "Concept Art", image: "/assets/img/projects/concept-art/Cookie app/645471295_25968303412831898_5510436107646747062_n.jpg" },
      { title: "Cookie App", client: "Concept Art", image: "/assets/img/projects/concept-art/Cookie app/645534441_25968303182831921_4240910116915434071_n.jpg" },
      { title: "Cyber Cafe", client: "Concept Art", image: "/assets/img/projects/concept-art/Cyber Cafe/475006398_9080160952072742_1692042048223395016_n.jpg" },
      { title: "Cyber Cafe", client: "Concept Art", image: "/assets/img/projects/concept-art/Cyber Cafe/475065489_9080160958739408_7074076342360828545_n.jpg" },
      { title: "Cyber Cafe", client: "Concept Art", image: "/assets/img/projects/concept-art/Cyber Cafe/475165658_9080160955406075_8232783029694933580_n.jpg" },
      { title: "Cyber Cafe", client: "Concept Art", image: "/assets/img/projects/concept-art/Cyber Cafe/475206315_9080160948739409_596790681732000823_n.jpg" },
      { title: "Cyber Cafe", client: "Concept Art", image: "/assets/img/projects/concept-art/Cyber Cafe/475208976_9080160962072741_8593294463413299322_n.jpg" },
      { title: "General", client: "Concept Art", image: "/assets/img/projects/concept-art/General/486855219_9441545142600986_8279513503606702338_n.jpg" },
      { title: "General", client: "Concept Art", image: "/assets/img/projects/concept-art/General/486944102_9441545252600975_128404911683539496_n.jpg" },
      { title: "General", client: "Concept Art", image: "/assets/img/projects/concept-art/General/487136049_9441545272600973_8864103123902582187_n.jpg" },
      { title: "General", client: "Concept Art", image: "/assets/img/projects/concept-art/General/487189247_9441545405934293_8514297726013220798_n.jpg" },
      { title: "General", client: "Concept Art", image: "/assets/img/projects/concept-art/General/487203485_9441545255934308_3142421237259483092_n.jpg" },
      { title: "General", client: "Concept Art", image: "/assets/img/projects/concept-art/General/487203858_9441545149267652_8473507809861507046_n.jpg" },
      { title: "General", client: "Concept Art", image: "/assets/img/projects/concept-art/General/487217713_9441545155934318_8671877835934705659_n.jpg" },
      { title: "Good Night", client: "Concept Art", image: "/assets/img/projects/concept-art/Good night/484033662_9370434489712052_8132870070279820391_n (1).jpg" },
      { title: "Good Night", client: "Concept Art", image: "/assets/img/projects/concept-art/Good night/484033662_9370434489712052_8132870070279820391_n.jpg" },
      { title: "Good Night", client: "Concept Art", image: "/assets/img/projects/concept-art/Good night/484096639_9370434499712051_1983682798427340043_n.jpg" },
      { title: "Good Night", client: "Concept Art", image: "/assets/img/projects/concept-art/Good night/484312862_9370435939711907_7880993246960309454_n.jpg" },
      { title: "Jolly Ranchor", client: "Concept Art", image: "/assets/img/projects/concept-art/Jolly Ranchor/641492724_25930878799907693_4047898954451259880_n.jpg" },
      { title: "Jolly Ranchor", client: "Concept Art", image: "/assets/img/projects/concept-art/Jolly Ranchor/641625567_25930878943241012_1392706335497575128_n.jpg" },
      { title: "Jolly Ranchor", client: "Concept Art", image: "/assets/img/projects/concept-art/Jolly Ranchor/642216373_25930878953241011_5147590474873021977_n.jpg" },
      { title: "Jolly Ranchor", client: "Concept Art", image: "/assets/img/projects/concept-art/Jolly Ranchor/642932222_25930878929907680_1081672651232876050_n.jpg" },
      { title: "KIA", client: "Concept Art", image: "/assets/img/projects/concept-art/KIA/488187971_9486909931397840_3701309249749740373_n.jpg" },
      { title: "KIA", client: "Concept Art", image: "/assets/img/projects/concept-art/KIA/488651574_9486910251397808_3309299001499878226_n.jpg" },
      { title: "KIA", client: "Concept Art", image: "/assets/img/projects/concept-art/KIA/488790272_9486909804731186_1537912000138817972_n.jpg" },
      { title: "KIA", client: "Concept Art", image: "/assets/img/projects/concept-art/KIA/489305069_9486909898064510_457171837580952046_n.jpg" },
      { title: "KIA", client: "Concept Art", image: "/assets/img/projects/concept-art/KIA/489446289_9486910211397812_7549620251838051968_n.jpg" },
      { title: "Red Label Tea", client: "Concept Art", image: "/assets/img/projects/concept-art/Red label Tea/484517853_9370434466378721_3138611543727963352_n.jpg" },
      { title: "Red Label Tea", client: "Concept Art", image: "/assets/img/projects/concept-art/Red label Tea/484758653_9370434676378700_4050434828756487232_n.jpg" },
      { title: "Red Label Tea", client: "Concept Art", image: "/assets/img/projects/concept-art/Red label Tea/484848843_9370434686378699_6807365179802253755_n.jpg" },
      { title: "Red Label Tea", client: "Concept Art", image: "/assets/img/projects/concept-art/Red label Tea/485082681_9370434469712054_5940455451349150677_n (1).jpg" },
      { title: "Red Label Tea", client: "Concept Art", image: "/assets/img/projects/concept-art/Red label Tea/485082681_9370434469712054_5940455451349150677_n.jpg" },
    ],
  },
  {
    slug: "film",
    title: "Film",
    client: "ZEE5 Original",
    year: "2024",
    tagline: "Espionage thriller set in 1990s New Delhi.",
    tags: ["Feature Film", "Production Design", "Set Design"],
    wideImg: "/assets/img/projects/custom/berlin.jpg",
    portraitImg: "/assets/img/projects/custom/berlin.jpg",
    subProjects: [
      {
        title: "Film — Showreel",
        client: "Feature Film",
        videoUrl: "https://www.youtube.com/watch?v=ZNggGchubZQ",
      },
      ...Array.from({ length: 130 }, (_, i) => ({
        title: `Chandrakanta ${String(i + 1).padStart(2, "0")}`,
        client: "Film",
        image: `/assets/img/projects/film/chandrakanta-${String(i + 1).padStart(3, "0")}.webp`,
      })),
    ],
  },
  {
    slug: "miniature",
    title: "Miniature",
    client: "Pyramid Studio7",
    year: "2026",
    tagline: "Handcrafted scale models with cinematic precision.",
    tags: ["Miniature", "Scale Model", "Art Direction"],
    wideImg: "/assets/img/projects/custom/miniature.jpg",
    portraitImg: "/assets/img/projects/custom/miniature.jpg",
    subProjects: [
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/641553574_25930878873241019_5761770042985754501_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/641642316_25930878803241026_3022330735760091849_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/641719848_25930878689907704_7156483108429873039_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/642281666_25930878916574348_3553677423613495539_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/642457203_25930879329907640_7300170009474751161_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/642519429_25930879033241003_2622005421600765997_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/642811235_25930878839907689_4910323153707081554_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/643405324_25930879089907664_5905448776511775680_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/643453881_25930879083240998_112079421076707534_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/643491355_25930878993241007_6437292429721896019_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/644321760_25930878893241017_320137993681382386_n.jpg" },
      { title: "Miniature", client: "Scale Model", image: "/assets/img/projects/miniature/New folder/644485567_25930879319907641_4265479992188253557_n.jpg" },
    ],
  },
  {
    slug: "reality-show-traitors",
    title: "Reality Show (Traitors)",
    client: "Prime Video",
    year: "2025",
    tagline: "Grand palace set design for high-stakes reality.",
    tags: ["Reality Show", "Set Design", "Architecture"],
    wideImg: "/assets/img/projects/custom/traitors.jpg",
    portraitImg: "/assets/img/projects/custom/traitors.jpg",
    subProjects: [
      {
        title: "The Traitors — Colour Palette & Facade Reference",
        client: "Prime Video",
        year: "2025",
        image: "/assets/img/projects/custom/traitors-moodboard.jpg",
      },
    ],
  },
  {
    slug: "short-film-tokari",
    title: "Short Film (Tokari)",
    client: "Pyramid Studio7",
    year: "2025",
    tagline: "Intricate miniature streetscapes for storytelling.",
    tags: ["Short Film", "Miniature", "Art Direction"],
    wideImg: "/assets/img/projects/custom/tokari.jpg",
    portraitImg: "/assets/img/projects/custom/tokari.jpg",
    subProjects: [
      {
        title: "Tokari — Still",
        client: "Short Film",
        year: "2025",
        image: "/assets/img/projects/short-film/Tokari _Short film/468761256_10164502346869816_1454100950682843656_n.jpg",
      },
      {
        title: "Tokari — Clip 01",
        client: "Short Film",
        year: "2025",
        videoUrl: "/assets/img/projects/short-film/Tokari _Short film/AQMHHJKzhzYpcZnuBHYu5VbFEPeQfD9mAgIMbC7cbfvJzsl76Z_MbVhfW6ifQEov_UyEfCMey-NUQ0SV6AecgGCf.mp4",
      },
      {
        title: "Tokari — Clip 02",
        client: "Short Film",
        year: "2025",
        videoUrl: "/assets/img/projects/short-film/Tokari _Short film/AQNbjrmB2Yvl5CA-N2aExYCKdX0w1B7ja1VCy9L_p2y3xRZEgiRFp1QLj8dB-QsIz4lk6hib7L-oGppLBi-CwnW4gwPRfhpfhIswWlRPXkvElw.mp4",
      },
      {
        title: "Tokari — Clip 03",
        client: "Short Film",
        year: "2025",
        videoUrl: "/assets/img/projects/short-film/Tokari _Short film/AQNmFLzmyL4ofVyM13vF01BSzK4uZqXWQ8RRftB3iGtXqcjfelZMyF86BPOe9siVLBYqkpqiulvc7oFcO_Zq3x9v.mp4",
      },
    ],
  },
  {
    slug: "tvc-dhan",
    title: "TVC (Dhan)",
    client: "Dhan",
    year: "2025",
    tagline: "Commercial set design for modern trading.",
    tags: ["TVC", "Commercial", "Set Design"],
    wideImg: "/assets/img/projects/custom/dhan.jpg",
    portraitImg: "/assets/img/projects/custom/dhan.jpg",
    subProjects: [
      { title: "Dhan", client: "TVC", videoUrl: "https://www.facebook.com/reel/3209229352660576" },
      { title: "5 Star Mush Decteor", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=iHb89zlOgDU" },
      { title: "Alian Online", client: "TVC", videoUrl: "https://www.facebook.com/reel/1259481935272413" },
      { title: "Bajaj Electrical", client: "TVC", videoUrl: "https://www.facebook.com/reel/10155951452477874" },
      { title: "Big Bazaar", client: "TVC", videoUrl: "https://www.facebook.com/100064193133123/videos/t.100002367825704/946417815486113" },
      { title: "Cafe Nilofar (Tea)", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=KopuS6SZvsY" },
      { title: "Fevicoal", client: "TVC", videoUrl: "https://www.facebook.com/574457873/videos/pcb.10155432643407874/10155432630127874" },
      { title: "Free Charge", client: "TVC", videoUrl: "https://www.facebook.com/reel/423516116425414" },
      { title: "Genaral", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=xHlKu_O7Ups" },
      { title: "Jolly Rancher", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=JF9k_3TueyU" },
      { title: "KIA", client: "TVC", videoUrl: "https://vimeo.com/978323494" },
      { title: "KIA 2", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=LmZko--zqN4" },
      { title: "KIT KAT", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=X7dLrDJn_XY" },
      { title: "Kotak Mutual Fund", client: "TVC", videoUrl: "https://www.facebook.com/reel/1030694030879245" },
      { title: "Lux Classic Underware", client: "TVC", videoUrl: "https://www.facebook.com/reel/6197171983677052" },
      { title: "Maruti WagonR", client: "TVC", videoUrl: "https://www.facebook.com/reel/835566107467726" },
      { title: "Nerolac Excel", client: "TVC", videoUrl: "https://www.facebook.com/100063680515749/videos/t.100002367825704/965246690246282" },
      { title: "Netflix Home", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=hotSvOdJ9K4" },
      { title: "Netflix Cafe", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=8eoorx_SDRM" },
      { title: "Paranjpe Developer", client: "TVC", videoUrl: "https://www.facebook.com/reel/1068278499869984" },
      { title: "Revital", client: "TVC", videoUrl: "https://www.facebook.com/share/v/1PpAUru99M/" },
      { title: "Scotch Brite", client: "TVC", videoUrl: "https://www.facebook.com/574457873/videos/pcb.10155653267927874/10155653261712874" },
      { title: "Suhana Masale", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=iHxcLl8R23c" },
      { title: "Ultratech Cement", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=WAlxp_5Abl4" },
      { title: "Zomato", client: "TVC", videoUrl: "https://www.youtube.com/watch?v=Zi8Sj_WC-Sc" },
    ],
  },
]

interface Article {
  slug: string
  date: string
  title: string
  image: string
}

export const articles: Article[] = [
  {
    slug: "digital-product-details",
    date: "February 20, 2026",
    title: "The Details That Shape Great Digital Products",
    image: "/assets/img/blogPosts/1.webp",
  },
  {
    slug: "simplicity-in-design",
    date: "March 31, 2026",
    title: "Why Simplicity Is the Hardest Design Decision",
    image: "/assets/img/blogPosts/2.webp",
  },
  {
    slug: "concept-to-launch",
    date: "May 04, 2026",
    title: "From Concept to Launch: Our Creative Process",
    image: "/assets/img/blogPosts/4.webp",
  },
  {
    slug: "behind-the-process",
    date: "May 18, 2026",
    title: "Making Ideas Work: A Look Behind the Process",
    image: "/assets/img/blogPosts/3.webp",
  },
]
