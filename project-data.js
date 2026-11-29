const image = (id) => `https://framerusercontent.com/images/${id}?scale-down-to=2048`;

window.projectDetails = {
  "fountain-container": { title: "吾茶白品牌设计全案", client: "IP叙事", industry: "多媒介延展", colour: "#cece41", hero: image("bEM9kJPaM08PHYanLrziFTSdiT4.png"), gallery: [image("te9E4WSe6CDb6YJENbkHrvcSjg.png"), image("V0OXjX8irX70TOHVzZXDkNfOE.png"), image("1CPF6qCWoxMq9XXmEou5oaFJyfU.png")], intro: "A film-led digital world for a studio shaping intimate stories with a distinctly cinematic eye.", about: ["Marking the launch of Firepower, we built an interactive experience that challenged fans to make their mark in true Judas Priest fashion. By combining precision, timing, and the band’s signature aesthetic, it delivered an unforgettable way to connect with the music.", "The experience set social media ablaze as devoted fans shared their custom designs, generating a surge of engagement across platforms. By blending music, gaming, and digital craftsmanship, we created a celebration worthy of metal legends, capturing the attention of lifelong Judas Priest followers and new recruits alike."], deliverables: ["Strategy", "Branding", "Motion", "Content"] },
  "paper-moon": { title: "TINY SPROUNT母婴产品包装设计", client: "柔性配色", industry: "童趣表达", colour: "#451010", hero: image("uYdoQODvqHLTOYsGSmQbw2XpIuE.jpg"), gallery: [image("xU8p8YfV32WVCMcamWyB89KJVQ.png"), image("53X55ivWwOODKemVolEHrqmwG0.png"), image("9Bko1bMfOcSe7yd4Bo5jKrUOqIM.png")], intro: "After sundown, Paper Moon turns the city’s restless energy into a vivid editorial experience for culture, sound, and nightlife.", about: ["Paper Moon was created as an immersive editorial platform for a new generation of city-makers, musicians, and night owls. We translated the city’s constant motion into a visual language of electric colour, grain, and kinetic type.", "The result became a living archive of the city’s after-hours culture, giving emerging voices a sharper stage and making discovery feel as dynamic as the streets themselves."], deliverables: ["Identity", "Editorial", "Interactive", "Social"] },
  "field-notes": { title: "MOON COURT香薰包装设计", client: "素雅清寂", industry: "情绪治愈", colour: "#071f27", hero: image("rOJl8nkLRpYOcbIA2nz4Qs8iUw.jpg"), gallery: [image("iCLxH5BZ7Aj0HxxZZRevx5yzu3s.jpg"), image("4LSZKg0rTotODKsfRVQmIjUU.jpg"), image("5ivg8DtO5dPZES2DZhum1rDRzvs.jpg")], intro: "Common Ground’s work sits where ecology, design, and place meet. This is its quieter, more considered digital home.", about: ["Common Ground needed a platform that felt both rigorous and human. We translated their research into a calm, tactile system built around generous typography, field photography, and quiet moments of interaction.", "By treating case studies as stories rather than service pages, Field Notes makes complex ecological work approachable without simplifying its ambition."], deliverables: ["Strategy", "Digital", "Identity", "Editorial"] },
  "common-thread": { title: "虚拟形象设计", client: "Neon Outsiders", industry: "霓虹异类", colour: "#101010", hero: image("lHH1XDTzaRhOxiXkQ6rfpQTowWc.jpg"), gallery: [image("Cg5waPTgOSyzUUJwJTEPy4q9ak.jpg"), image("YgkYZYOAiLjSJ3uHA0gvSmjPYU.jpg"), image("gTmjX68YUY1Af5rYboUh5JE0hDs.jpg")], intro: "Craft takes centre stage at Koru Textiles, where every object carries the hands, materials, and places behind it.", about: ["Koru Textiles wanted to move beyond a conventional catalogue. We built a warmer shopping experience that gives equal weight to the finished object, the maker, and the long history of each technique.", "The experience turns browsing into discovery, helping customers understand why each piece is made slowly and why that matters."], deliverables: ["Commerce", "Branding", "UX", "Storytelling"] },
  "signal-noise": { title: "联名品牌短片", client: "奥德赛x肯德基", industry: "虚拟项目", colour: "#4a342a", hero: "../assets/aodesai.mov", gallery: ["../assets/aodesai-gallery-1.png", "../assets/aodesai-gallery-2.png", "../assets/aodesai-gallery-3.png"], archiveGallery: ["../assets/aodesai-creative-process.png"], archiveContain: true, process: "前期搜集原电影中的人物素材，进行粘土风以及 Q 版处理。为了确保主体人物一致性，生成身体和头部的三视图，之后规划好每个镜头并进行提示词撰写。", processImages: ["../assets/aodesai-performance-data.png", "../assets/aodesai-post-data.png"], performance: "这个短视频在个人账号发布后，获得不小曝光量。截至目前拥有 133532 曝光、26933 浏览、336 点赞。", summary: "借助热门影视剧作品，在短时间内为受众制造笑点，就能获得不小的曝光。", intro: "这是一个虚拟联名,借用奥德赛比较印象深刻的一个桥段——巨人之战,突发奇想要是奥德修斯拿着一桶炸鸡进去会怎样,由此创作这个短片", about: ["故事讲述了独眼巨人进入山洞，本想把奥德修斯一行人全都吃掉，但突如其来的一桶炸鸡让巨人改变心思。这种反差夸张的手法，让这个短片变得更有意思。"], deliverables: [{ label: "风格", value: "3d粘土风" }, { label: "时长", value: "20s" }, { label: "创作平台", value: "libtv" }, { label: "模型", value: "sd2.5" }] },
  "mild-weather": { title: "AI品牌广告片", client: "猫粮产品", industry: "有趣叙事", colour: "#ff5e2c", paper: "#fff6c0", archiveHeroTop: true, hideArchiveImages: true, hero: "../assets/ai-brand-film-final.mp4", videoAspect: "16 / 9", videoWidth: "100%", videoMobileWidth: "100%", galleryPosition: "top", gallery: ["../assets/cat-food-character-1.png", "../assets/cat-food-character-2.png", "../assets/cat-food-character-3.png"], intro: "There’s a little celebration in everything Mild Weather makes: warm bread, familiar rituals, and a neighbourhood worth lingering in.", about: ["以“猫咪增肌幻想”为核心创意，通过肌肉猫军团、健身梗与日常反差，构建轻松荒诞的二次元品牌短片。", "影片以幻想与现实的动作衔接完成反转，最终回到小猫吃撑后仍努力进食的状态，自然带出产品与广告语。"], archiveTitle: "Creative Process & Post-production Editing", summary: "前期对故事、镜头有规划并利用好AI才能做出尽可能优秀的视频", archiveChapters: [{ title: "一、搜集素材与二创", images: ["../assets/cat-process-source.png", "../assets/cat-process-characters.png", "../assets/cat-process-protagonist.png", "../assets/cat-process-packaging.png"] }, { title: "二、与GPT优化脚本与镜头", layout: "stack", images: ["../assets/cat-process-script.png", "../assets/cat-process-shotlist.png"] }], deliverablesLabel: "创作信息", deliverables: [{ label: "风格", value: "二次元动漫" }, { label: "时长", value: "50s" }, { label: "创作平台", value: "LibTV" }, { label: "模型", value: "SD2.5" }] },
  "quiet-atlas": { title: "插画手绘作品", client: "参赛作品", industry: "个人练习", colour: "#655a7c", paper: "#fff3d6", pageLayout: "masonry", archiveTitle: "氛围感及风景插画创作", hero: image("293MtMI6VH4M1mt6VY7btNta1U.jpg"), gallery: [image("BxhRTBxho7nHHGs794HXjrumO3w.jpg"), image("ScxT296PjrZtJGDqlPajMr97Ls.jpg"), image("hmAiOqazVOcrv2pd0W1UJ22M0.jpg")], intro: "Quiet Atlas gives ambitious founders a clear, confident place to meet the people backing their next chapter.", about: ["Orbit House needed to communicate conviction without familiar venture capital language. We built a precise, optimistic platform that puts founders and their ideas at the centre.", "The experience is clear enough for first-time visitors and deep enough for founders looking for a partner who understands the work behind the headline."], deliverables: ["Strategy", "Branding", "Content", "Presentations"] },
  "the-listening-room": { title: "AI叙事影像", client: "概念视觉设计", industry: "情绪化角色创作", colour: "#1a0a1f", hero: image("dNLEpb1drMnKqj2R4qjcxnHQHg.png"), gallery: [image("68QuFWhDsUn4D0u6oninnWO7UvA.png"), image("CHbDJS0R5o60ifeyXpERvBhHE.png"), image("oEeuCgl6xcIwJNed75OfD8gCkIQ.png")], intro: "Press play and stay awhile: Naya Records’ digital home is built like an intimate listening room for artists and releases.", about: ["Naya Records wanted a home that behaved less like a catalogue and more like a room you could return to. We designed an atmospheric archive for artists, releases, liner notes, and live sessions.", "The experience rewards attention: a first visit can be quick and immediate, while deeper paths reveal the stories, influences, and people behind the music."], deliverables: ["Digital", "Branding", "Direction", "Community"] },
  "open-water": { title: "Open Water", client: "Blue Current", industry: "Climate & Science", colour: "#0d2924", hero: image("3qjSxxiQu1dljVD5S2RzGWy9vp8.png"), gallery: [image("8HMNpdtSMBnGZEas0i7Bxuddc7o.png"), image("LWgbwJoCsFkipfy14SS7zorR3f0.png"), image("mPNPrkn5tkvZrkzg2rVkvMq0C0.png")], intro: "Open Water turns marine research into a campaign people can understand, share, and carry into action.", about: ["Blue Current needed to make a complex climate story personal. We translated marine research into an accessible campaign built around evidence, human stories, and tangible next steps.", "Every section was designed to be shared independently, allowing the campaign to travel through classrooms, community groups, and social channels without losing context."], deliverables: ["Campaigns", "Strategy", "Interactive", "Education"] }
};

Object.assign(window.projectDetails["signal-noise"], { hero: "../assets/aodesai-web.mp4" });
Object.assign(window.projectDetails["mild-weather"], { hero: "../assets/ai-brand-film-final-web.mp4" });

window.projectDetails["mild-weather"].intro = "本片讲述的是一群“肌肉男”版的小猫咪聚在一起，对主人发出“讨伐”。即使主人拿出逗猫棒也无动于衷，直到随着哑铃落下，揭示出原来是小黑猫的幻想，从而引出产品——增肌高蛋白猫粮。";
Object.assign(window.projectDetails["the-listening-room"], {
  title: "莫光 / MO GUANG",
  client: "Experimental AI Character Narrative",
  industry: "AI Character Design · Visual Storytelling",
  colour: "#08090B",
  paper: "#D8D2C8",
  hero: "../assets/mo-guang/1.jpg",
  gallery: [
    "../assets/mo-guang/1.jpg",
    "../assets/mo-guang/2.jpg",
    "../assets/mo-guang/3.jpg",
    "../assets/mo-guang/4.jpg",
    "../assets/mo-guang/5.jpg"
  ],
  heroMeta: "Experimental AI Character Narrative"
});

window.projectDetails["mild-weather"].archiveChapters.push(
  {
    title: "三、依据镜头及素材生成镜头",
    layout: "stack",
    images: ["../assets/cat-process-shot-generation.png"]
  },
  {
    title: "四、剪映后期调整",
    layout: "stack",
    images: ["../assets/cat-process-post-production.png"]
  }
);

window.projectDetails["quiet-atlas"].masonryLoop = true;
window.projectDetails["quiet-atlas"].summary = "创作不是为了取悦自己，而是服务用户。";
window.projectDetails["quiet-atlas"].archiveIndex = ["本科时期个人练习", "氛围感插画", "多肌理尝试"];
window.projectDetails["quiet-atlas"].archiveHeroTop = true;
window.projectDetails["quiet-atlas"].subtitle = "研一上八仙系列人物二创";
window.projectDetails["quiet-atlas"].accent = "#ffca6a";
window.projectDetails["quiet-atlas"].detail = "#ffe1aa";
window.projectDetails["quiet-atlas"].pageAlt = "#c454bf";

window.projectDetails["quiet-atlas"].masonryGallery = [
  "../assets/illustration-waterfall-01.jpg",
  "../assets/illustration-waterfall-02.jpg",
  "../assets/illustration-waterfall-03.jpg",
  "../assets/illustration-waterfall-04.jpg",
  "../assets/illustration-waterfall-05.jpg",
  "../assets/illustration-waterfall-06.jpg",
  "../assets/illustration-waterfall-07.jpg",
  "../assets/illustration-waterfall-08.jpg",
  "../assets/illustration-waterfall-09.jpg",
  "../assets/illustration-waterfall-10.jpg"
];

window.projectDetails["quiet-atlas"].archiveMasonryColumns = [
  [
    "../assets/illustration-archive-01.jpg",
    "../assets/illustration-archive-03.jpg",
    "../assets/illustration-archive-05.jpg"
  ],
  [
    "../assets/illustration-archive-02.jpg",
    "../assets/illustration-archive-04.jpg",
    "../assets/illustration-archive-06.jpg",
    "../assets/illustration-archive-07.jpg"
  ],
  [
    "../assets/illustration-archive-08.jpg",
    "../assets/illustration-archive-09.jpg",
    "../assets/illustration-archive-10.jpg"
  ]
];
