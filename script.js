const elementMap = {
  Anemo: { zh: "风", color: "#69e0c4" },
  Geo: { zh: "岩", color: "#f0bc55" },
  Electro: { zh: "雷", color: "#c884ff" },
  Dendro: { zh: "草", color: "#a5db55" },
  Hydro: { zh: "水", color: "#5fc9ff" },
  Pyro: { zh: "火", color: "#ff745f" },
  Cryo: { zh: "冰", color: "#9fe8ff" },
  Multi: { zh: "多", color: "#f7cf70" },
  None: { zh: "？", color: "#d8cfbc" },
};

const characters = [
  ["阿贝多", "Albedo", "Geo", "Mondstadt", "Sword", "1.2", "2020-12-23", "炼金术士把星辰藏进岩花，也把蒙德的雪山写成实验诗。"],
  ["艾尔海森", "Alhaitham", "Dendro", "Sumeru", "Sword", "3.4", "2023-01-18", "理性像锋利的草叶，切开知识之城的喧嚣。"],
  ["埃洛伊", "Aloy", "Cryo", "异界", "Bow", "2.1", "2021-09-01", "来自另一个世界的猎手，以冰与弓追踪未知。"],
  ["荒泷一斗", "Arataki Itto", "Geo", "Inazuma", "Claymore", "2.3", "2021-12-14", "鬼族豪气和岩系重击一起登场，热闹得像祭典。"],
  ["阿蕾奇诺", "Arlecchino", "Pyro", "Snezhnaya", "Polearm", "4.6", "2024-04-24", "火焰在冷静外衣下燃烧，壁炉之家也有锋利的温度。"],
  ["白术", "Baizhu", "Dendro", "Liyue", "Catalyst", "3.6", "2023-05-02", "药庐的草木与长生的秘密，都在温和语气里回响。"],
  ["恰斯卡", "Chasca", "Anemo", "Natlan", "Bow", "5.2", "2024-11-20", "风从纳塔高处掠过，她像猎鹰一样划开战场。"],
  ["千织", "Chiori", "Geo", "Inazuma", "Sword", "4.5", "2024-03-13", "针线、岩色和锋芒，被她裁成一件利落的战衣。"],
  ["茜特菈莉", "Citlali", "Cryo", "Natlan", "Catalyst", "5.3", "2025-01-01", "冰冷星辉落在纳塔夜色里，预言和守护同时闪光。"],
  ["克洛琳德", "Clorinde", "Electro", "Fontaine", "Sword", "4.7", "2024-06-05", "决斗代理人的雷光，是枫丹秩序最锐利的一笔。"],
  ["哥伦比娅", "Columbina", "Hydro", "Nod-Krai", "Catalyst", "Luna IV", "2026-01-14", "水色旋律轻轻落下，却让星轨都屏住呼吸。"],
  ["赛诺", "Cyno", "Electro", "Sumeru", "Polearm", "3.1", "2022-09-28", "大风纪官的雷霆审判，总会准时抵达。"],
  ["迪希雅", "Dehya", "Pyro", "Sumeru", "Claymore", "3.5", "2023-03-01", "炽鬃之狮把沙海的烈日握在掌心。"],
  ["迪卢克", "Diluc", "Pyro", "Mondstadt", "Claymore", "1.0", "2020-09-28", "晨曦酒庄的红发贵公子，也是夜色里的火焰。"],
  ["杜林", "Durin", "Pyro", "Mondstadt", "Sword", "Luna III", "2025-12-03", "传说中的名字化作人形，旧梦与火光再次醒来。"],
  ["艾梅莉埃", "Emilie", "Dendro", "Fontaine", "Polearm", "4.8", "2024-08-06", "香氛专家让草木气息在枫丹街巷里安静扩散。"],
  ["爱可菲", "Escoffier", "Cryo", "Fontaine", "Polearm", "5.6", "2025-05-07", "冰霜也可以有料理的节奏，优雅而精准。"],
  ["优菈", "Eula", "Cryo", "Mondstadt", "Claymore", "1.5", "2021-05-18", "浪花骑士以冰与舞步，写下自己的复仇宣言。"],
  ["弗林斯", "Flins", "Electro", "Nod-Krai", "Polearm", "Luna I", "2025-09-30", "雷鸣在边境低语，他的长枪像夜色中的灯。"],
  ["芙宁娜", "Furina", "Hydro", "Fontaine", "Sword", "4.2", "2023-11-08", "舞台、审判与水光，都在她的谢幕里变得盛大。"],
  ["甘雨", "Ganyu", "Cryo", "Liyue", "Bow", "1.2", "2021-01-12", "月海亭的半仙秘书，把璃月千年秩序写进霜华。"],
  ["胡桃", "Hu Tao", "Pyro", "Liyue", "Polearm", "1.3", "2021-03-02", "往生堂堂主把生死看得通透，也把火花玩得漂亮。"],
  ["伊涅法", "Ineffa", "Electro", "Nod-Krai", "Polearm", "5.8", "2025-07-30", "雷光穿过北境机械感的轮廓，冷静又明亮。"],
  ["琴", "Jean", "Anemo", "Mondstadt", "Sword", "1.0", "2020-09-28", "代理团长让风成为责任，也成为蒙德的安稳。"],
  ["枫原万叶", "Kaedehara Kazuha", "Anemo", "Inazuma", "Sword", "1.6", "2021-06-29", "浪人听见风中的诗，也听见刀锋落叶。"],
  ["神里绫华", "Kamisato Ayaka", "Cryo", "Inazuma", "Sword", "2.0", "2021-07-21", "白鹭公主的冰华，像稻妻庭院里的一场雪。"],
  ["神里绫人", "Kamisato Ayato", "Hydro", "Inazuma", "Sword", "2.6", "2022-03-30", "社奉行家主的水刃，总在从容里完成布局。"],
  ["刻晴", "Keqing", "Electro", "Liyue", "Sword", "1.0", "2020-09-28", "玉衡星相信行动，比雷光更快的是她的判断。"],
  ["基尼奇", "Kinich", "Dendro", "Natlan", "Claymore", "5.0", "2024-09-17", "纳塔猎手跃过林冠，草元素也带着速度感。"],
  ["可莉", "Klee", "Pyro", "Mondstadt", "Catalyst", "1.0", "2020-10-20", "小小火花骑士一出门，蒙德湖边就热闹起来。"],
  ["菈乌玛", "Lauma", "Dendro", "Nod-Krai", "Catalyst", "Luna I", "2025-09-10", "草木与月影在她身边生长，像一段安静仪式。"],
  ["琳妮娅", "Linnea", "Geo", "Nod-Krai", "Bow", "Luna VI", "2026-04-08", "岩色星光凝在弓弦上，北境也有温柔棱角。"],
  ["林尼", "Lyney", "Pyro", "Fontaine", "Bow", "4.0", "2023-08-16", "魔术、火焰与秘密同台，掌声响起时他已经完成谢幕。"],
  ["玛薇卡", "Mavuika", "Pyro", "Natlan", "Claymore", "5.3", "2025-01-01", "纳塔的火焰被她举成旗帜，热烈得像太阳。"],
  ["莫娜", "Mona", "Hydro", "Mondstadt", "Catalyst", "1.0", "2020-09-28", "占星术士在水镜里读命运，也读钱包余额。"],
  ["玛拉妮", "Mualani", "Hydro", "Natlan", "Catalyst", "5.0", "2024-08-28", "海浪、阳光和纳塔节奏，都被她带进冒险。"],
  ["纳西妲", "Nahida", "Dendro", "Sumeru", "Catalyst", "3.2", "2022-11-02", "小吉祥草王把智慧化成温柔，也化成森林回声。"],
  ["娜维娅", "Navia", "Geo", "Fontaine", "Claymore", "4.3", "2023-12-20", "蔷薇会长把岩元素打成礼炮，优雅又利落。"],
  ["奈芙尔", "Nefer", "Dendro", "Nod-Krai", "Catalyst", "Luna II", "2025-10-22", "草色光芒沿着北境纹路延伸，神秘感正好。"],
  ["那维莱特", "Neuvillette", "Hydro", "Fontaine", "Catalyst", "4.1", "2023-09-27", "最高审判官的水流沉静，却拥有压倒性的重量。"],
  ["尼可", "Nicole", "Pyro", "未知", "Catalyst", "Luna VII", "2026-05-20", "火色谜团刚刚入档，像星轨中新亮起的一点。"],
  ["妮露", "Nilou", "Hydro", "Sumeru", "Sword", "3.1", "2022-10-14", "祖拜尔剧场的舞步，让水与花一起绽开。"],
  ["七七", "Qiqi", "Cryo", "Liyue", "Sword", "1.0", "2020-09-28", "小僵尸记性不好，但冰符和认真从不缺席。"],
  ["雷电将军", "Raiden Shogun", "Electro", "Inazuma", "Polearm", "2.1", "2021-09-01", "一心净土外，雷霆把永恒刻进稻妻天空。"],
  ["珊瑚宫心海", "Sangonomiya Kokomi", "Hydro", "Inazuma", "Catalyst", "2.1", "2021-09-21", "海祇岛军师以水为阵，把温柔也变成战术。"],
  ["申鹤", "Shenhe", "Cryo", "Liyue", "Polearm", "2.4", "2022-01-05", "红绳压住孤冷仙缘，也牵住人间烟火。"],
  ["希格雯", "Sigewinne", "Hydro", "Fontaine", "Bow", "4.7", "2024-06-25", "梅洛彼得堡的护士长，把水色关怀递给每个病人。"],
  ["丝柯克", "Skirk", "Cryo", "未知", "Sword", "5.7", "2025-06-18", "深渊之外的剑意冷冽，像看不见尽头的冰。"],
  ["达达利亚", "Tartaglia", "Hydro", "Snezhnaya", "Bow", "1.1", "2020-11-11", "公子把战斗当成邀约，水刃与野心一起展开。"],
  ["提纳里", "Tighnari", "Dendro", "Sumeru", "Bow", "3.0", "2022-08-24", "巡林官的箭矢带着草木知识，也带着雨林秩序。"],
  ["旅行者", "Traveler", "Multi", "未知", "Sword", "1.0", "2020-09-28", "跨越星海而来的旅人，是所有故事的起点。"],
  ["瓦蕾莎", "Varesa", "Electro", "Natlan", "Catalyst", "5.5", "2025-03-26", "雷声像训练场上的鼓点，活力从不缺席。"],
  ["法尔伽", "Varka", "Anemo", "Mondstadt", "Claymore", "Luna V", "2026-02-25", "大团长的风从远征归来，蒙德的传说终于落地。"],
  ["温迪", "Venti", "Anemo", "Mondstadt", "Bow", "1.0", "2020-09-28", "吟游诗人拨动琴弦，风与自由一起起飞。"],
  ["流浪者", "Wanderer", "Anemo", "Sumeru", "Catalyst", "3.3", "2022-12-07", "曾经的雷鸣化作风，名字也由自己重新书写。"],
  ["仙境人偶", "Wonderland Manekin", "None", "未知", "Sword", "Luna II", "2025-10-22", "身份像谜题一样展开，星轨暂时保留空白。"],
  ["莱欧斯利", "Wriothesley", "Cryo", "Fontaine", "Catalyst", "4.1", "2023-10-17", "典狱长的拳套裹着冰，秩序也可以很有压迫感。"],
  ["闲云", "Xianyun", "Anemo", "Liyue", "Catalyst", "4.4", "2024-01-31", "机关与仙术都很讲究，留云借风也懂人间热闹。"],
  ["魈", "Xiao", "Anemo", "Liyue", "Polearm", "1.3", "2021-02-03", "护法夜叉的风声，是璃月夜色里最孤高的守护。"],
  ["希诺宁", "Xilonen", "Geo", "Natlan", "Sword", "5.1", "2024-10-09", "岩石被她打磨成节奏，纳塔的工艺感很亮。"],
  ["八重神子", "Yae Miko", "Electro", "Inazuma", "Catalyst", "2.5", "2022-02-16", "鸣神大社的粉色雷光，总带着一点狡黠笑意。"],
  ["夜兰", "Yelan", "Hydro", "Liyue", "Bow", "2.7", "2022-05-31", "情报与水线交错，她总能提前一步收网。"],
  ["宵宫", "Yoimiya", "Pyro", "Inazuma", "Bow", "2.0", "2021-08-10", "长野原烟花的火光，把夏夜变成永恒瞬间。"],
  ["梦见月瑞希", "Yumemizuki Mizuki", "Anemo", "Inazuma", "Catalyst", "5.4", "2025-02-12", "梦与风绕成轻软轨迹，像一场醒着的幻境。"],
  ["钟离", "Zhongli", "Geo", "Liyue", "Polearm", "1.1", "2020-12-01", "岩王帝君放下神位，仍把契约写得稳如山岳。"],
  ["子白", "Zibai", "Geo", "Liyue", "Sword", "Luna IV", "2026-02-03", "璃月岩光再添新影，剑意像玉石一样温润。"],
].map(([zh, en, element, region, weapon, version, release, tagline]) => ({
  id: en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  zh,
  en,
  element,
  region,
  weapon,
  version,
  release,
  tagline,
  source: `https://genshin-impact.fandom.com/wiki/${encodeURIComponent(en.replaceAll(" ", "_"))}`,
}));

const wishArtByName = {
  "Albedo": "https://static.wikia.nocookie.net/gensin-impact/images/5/51/Character_Albedo_Full_Wish.png/revision/latest?cb=20220507161942",
  "Alhaitham": "https://static.wikia.nocookie.net/gensin-impact/images/e/e4/Character_Alhaitham_Full_Wish.png/revision/latest?cb=20230118030435",
  "Aloy": "https://static.wikia.nocookie.net/gensin-impact/images/2/2c/Character_Aloy_Full_Wish.png/revision/latest?cb=20220507130247",
  "Arataki Itto": "https://static.wikia.nocookie.net/gensin-impact/images/c/c3/Character_Arataki_Itto_Full_Wish.png/revision/latest?cb=20220507160209",
  "Baizhu": "https://static.wikia.nocookie.net/gensin-impact/images/2/2e/Character_Baizhu_Full_Wish.png/revision/latest?cb=20230504174055",
  "Cyno": "https://static.wikia.nocookie.net/gensin-impact/images/5/55/Character_Cyno_Full_Wish.png/revision/latest?cb=20221007135437",
  "Dehya": "https://static.wikia.nocookie.net/gensin-impact/images/3/35/Character_Dehya_Full_Wish.png/revision/latest?cb=20230301062353",
  "Diluc": "https://static.wikia.nocookie.net/gensin-impact/images/9/91/Character_Diluc_Full_Wish.png/revision/latest?cb=20220507161658",
  "Eula": "https://static.wikia.nocookie.net/gensin-impact/images/6/6d/Character_Eula_Full_Wish.png/revision/latest?cb=20221014023702",
  "Furina": "https://static.wikia.nocookie.net/gensin-impact/images/9/94/Character_Furina_Full_Wish.png/revision/latest?cb=20231108064320",
  "Ganyu": "https://static.wikia.nocookie.net/gensin-impact/images/0/0e/Character_Ganyu_Full_Wish.png/revision/latest?cb=20220713045854",
  "Hu Tao": "https://static.wikia.nocookie.net/gensin-impact/images/5/59/Character_Hu_Tao_Full_Wish.png/revision/latest?cb=20220507160922",
  "Jean": "https://static.wikia.nocookie.net/gensin-impact/images/d/d6/Character_Jean_Full_Wish.png/revision/latest?cb=20221014022733",
  "Kaedehara Kazuha": "https://static.wikia.nocookie.net/gensin-impact/images/5/57/Character_Kaedehara_Kazuha_Full_Wish.png/revision/latest?cb=20220507131548",
  "Kamisato Ayaka": "https://static.wikia.nocookie.net/gensin-impact/images/d/d0/Character_Kamisato_Ayaka_Full_Wish.png/revision/latest?cb=20221014024207",
  "Kamisato Ayato": "https://static.wikia.nocookie.net/gensin-impact/images/c/ce/Character_Kamisato_Ayato_Full_Wish.png/revision/latest?cb=20221014023913",
  "Keqing": "https://static.wikia.nocookie.net/gensin-impact/images/b/be/Character_Keqing_Full_Wish.png/revision/latest?cb=20220507113259",
  "Klee": "https://static.wikia.nocookie.net/gensin-impact/images/8/88/Character_Klee_Full_Wish.png/revision/latest?cb=20220507125530",
  "Lyney": "https://static.wikia.nocookie.net/gensin-impact/images/a/a3/Character_Lyney_Full_Wish.png/revision/latest?cb=20230816123559",
  "Mona": "https://static.wikia.nocookie.net/gensin-impact/images/0/0d/Character_Mona_Full_Wish.png/revision/latest?cb=20230928133923",
  "Nahida": "https://static.wikia.nocookie.net/gensin-impact/images/d/dd/Character_Nahida_Full_Wish.png/revision/latest?cb=20221102032214",
  "Navia": "https://static.wikia.nocookie.net/gensin-impact/images/c/c8/Character_Navia_Full_Wish.png/revision/latest?cb=20231222025727",
  "Neuvillette": "https://static.wikia.nocookie.net/gensin-impact/images/5/5e/Character_Neuvillette_Full_Wish.png/revision/latest?cb=20240119144458",
  "Nilou": "https://static.wikia.nocookie.net/gensin-impact/images/6/61/Character_Nilou_Full_Wish.png/revision/latest?cb=20221014130045",
  "Qiqi": "https://static.wikia.nocookie.net/gensin-impact/images/f/fd/Character_Qiqi_Full_Wish.png/revision/latest?cb=20220507110008",
  "Raiden Shogun": "https://static.wikia.nocookie.net/gensin-impact/images/a/a3/Character_Raiden_Shogun_Full_Wish.png/revision/latest?cb=20220507154003",
  "Sangonomiya Kokomi": "https://static.wikia.nocookie.net/gensin-impact/images/2/24/Character_Sangonomiya_Kokomi_Full_Wish.png/revision/latest?cb=20220507131919",
  "Shenhe": "https://static.wikia.nocookie.net/gensin-impact/images/4/49/Character_Shenhe_Full_Wish.png/revision/latest?cb=20221011032401",
  "Tartaglia": "https://static.wikia.nocookie.net/gensin-impact/images/a/af/Character_Tartaglia_Full_Wish.png/revision/latest?cb=20220507161504",
  "Tighnari": "https://static.wikia.nocookie.net/gensin-impact/images/c/ce/Character_Tighnari_Full_Wish.png/revision/latest?cb=20220824042927",
  "Venti": "https://static.wikia.nocookie.net/gensin-impact/images/2/2d/Character_Venti_Full_Wish.png/revision/latest?cb=20220507131746",
  "Wanderer": "https://static.wikia.nocookie.net/gensin-impact/images/d/de/Character_Wanderer_Full_Wish.png/revision/latest?cb=20221209194443",
  "Wriothesley": "https://static.wikia.nocookie.net/gensin-impact/images/5/50/Character_Wriothesley_Full_Wish.png/revision/latest?cb=20231018144847",
  "Xianyun": "https://static.wikia.nocookie.net/gensin-impact/images/0/0b/Character_Xianyun_Full_Wish.png/revision/latest?cb=20240202103809",
  "Xiao": "https://static.wikia.nocookie.net/gensin-impact/images/5/5d/Character_Xiao_Full_Wish.png/revision/latest?cb=20220507154523",
  "Yae Miko": "https://static.wikia.nocookie.net/gensin-impact/images/4/49/Character_Yae_Miko_Full_Wish.png/revision/latest?cb=20220507110641",
  "Yelan": "https://static.wikia.nocookie.net/gensin-impact/images/2/23/Character_Yelan_Full_Wish.png/revision/latest?cb=20220531085912",
  "Yoimiya": "https://static.wikia.nocookie.net/gensin-impact/images/8/89/Character_Yoimiya_Full_Wish.png/revision/latest?cb=20220507125627",
  "Zhongli": "https://static.wikia.nocookie.net/gensin-impact/images/c/c4/Character_Zhongli_Full_Wish.png/revision/latest?cb=20220507161902",
};

function fallbackWishArtUrl(name) {
  const fileName = `Character_${name.replaceAll(" ", "_")}_Full_Wish.png`;
  return `https://genshin-impact.fandom.com/wiki/Special:FilePath/${encodeURIComponent(fileName)}`;
}

characters.forEach((character) => {
  character.remoteArt = wishArtByName[character.en] || fallbackWishArtUrl(character.en);
  character.art = `assets/characters/${character.id}.webp`;
});

const weaponZh = {
  Sword: "单手剑",
  Claymore: "双手剑",
  Polearm: "长柄武器",
  Bow: "弓",
  Catalyst: "法器",
};

const selected = new Set();
let filters = { query: "", element: "all", region: "all", weapon: "all" };

const characterGrid = document.querySelector("#characterGrid");
const resultCount = document.querySelector("#resultCount");
const searchInput = document.querySelector("#searchInput");
const elementFilter = document.querySelector("#elementFilter");
const regionFilter = document.querySelector("#regionFilter");
const weaponFilter = document.querySelector("#weaponFilter");
const resetFilters = document.querySelector("#resetFilters");
const statsGrid = document.querySelector("#statsGrid");
const compareDesk = document.querySelector("#compareDesk");
const heroBars = document.querySelector("#heroBars");
const heroTotal = document.querySelector("#heroTotal");
const detailDialog = document.querySelector("#detailDialog");
const detailShell = document.querySelector("#detailShell");
const closeDetail = document.querySelector("#closeDetail");

function uniqueBy(key) {
  return [...new Set(characters.map((character) => character[key]))].sort((a, b) => a.localeCompare(b, "zh-CN"));
}

function populateSelect(select, values, allLabel, formatter = (value) => value) {
  select.innerHTML = [
    `<option value="all">${allLabel}</option>`,
    ...values.map((value) => `<option value="${value}">${formatter(value)}</option>`),
  ].join("");
}

function getFilteredCharacters() {
  const query = filters.query.trim().toLowerCase();
  return characters.filter((character) => {
    const matchesQuery =
      !query ||
      [character.zh, character.en, character.element, elementMap[character.element]?.zh, character.region, character.weapon, weaponZh[character.weapon]]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    const matchesElement = filters.element === "all" || character.element === filters.element;
    const matchesRegion = filters.region === "all" || character.region === filters.region;
    const matchesWeapon = filters.weapon === "all" || character.weapon === filters.weapon;
    return matchesQuery && matchesElement && matchesRegion && matchesWeapon;
  });
}

function renderHeroBars() {
  const counts = countBy(characters, "element");
  const max = Math.max(...Object.values(counts));
  heroBars.innerHTML = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([element, count]) => {
      const meta = elementMap[element];
      return `<div class="mini-bar"><span>${meta.zh}</span><span style="--w:${(count / max) * 100}%; --c:${meta.color}"></span><span>${count}</span></div>`;
    })
    .join("");
}

function countBy(list, key) {
  return list.reduce((counts, item) => {
    counts[item[key]] = (counts[item[key]] || 0) + 1;
    return counts;
  }, {});
}

function renderStats() {
  const filtered = getFilteredCharacters();
  const elementCounts = countBy(filtered, "element");
  const regionCounts = countBy(filtered, "region");
  const topElement = Object.entries(elementCounts).sort((a, b) => b[1] - a[1])[0];
  const topRegion = Object.entries(regionCounts).sort((a, b) => b[1] - a[1])[0];
  const selectedCount = selected.size;
  const latest = [...characters].sort((a, b) => new Date(b.release) - new Date(a.release))[0];
  const cards = [
    ["当前结果", filtered.length, "位五星角色"],
    ["元素最多", topElement ? `${elementMap[topElement[0]].zh} · ${topElement[1]}` : "无", "按当前筛选统计"],
    ["地区最多", topRegion ? `${topRegion[0]} · ${topRegion[1]}` : "无", "按当前筛选统计"],
    ["对比台", selectedCount, "最多可选 3 位"],
    ["最新入档", latest.zh, `${latest.release} · ${latest.version}`],
    ["资料口径", characters.length, "截至 2026-06-08"],
    ["元素类型", Object.keys(countBy(characters, "element")).length, "含多元素/未知"],
    ["地区类型", Object.keys(countBy(characters, "region")).length, "含未知与异界"],
  ];

  statsGrid.innerHTML = cards
    .map(([label, value, note]) => `<article class="stat-card"><span>${label}</span><strong>${value}</strong><span>${note}</span></article>`)
    .join("");
}

function renderCharacters() {
  const filtered = getFilteredCharacters();
  resultCount.textContent = `${filtered.length} 位角色`;
  characterGrid.innerHTML = filtered
    .map((character) => {
      const meta = elementMap[character.element];
      const isSelected = selected.has(character.id);
      return `
        <article class="character-card ${isSelected ? "is-selected" : ""}" data-id="${character.id}" style="--element-color:${meta.color}" tabindex="0">
          <div class="portrait-frame" aria-hidden="true">
            <img class="portrait-img" src="${character.art}" data-fallback-src="${character.remoteArt}" alt="${character.zh} 角色立绘" loading="lazy" />
            <div class="portrait-fallback"><span>${meta.zh}</span></div>
          </div>
          <div class="card-content">
            <div class="card-top">
              <div>
                <p class="character-element">${meta.zh} · ${character.element}</p>
                <span class="stars">★★★★★</span>
              </div>
              <div class="vision" aria-hidden="true">${meta.zh}</div>
            </div>
            <h3>${character.zh}</h3>
            <span class="english-name">${character.en}</span>
            <div class="card-meta">
              <span class="pill">${character.region}</span>
              <span class="pill">${weaponZh[character.weapon] || character.weapon}</span>
              <span class="pill">${character.version}</span>
            </div>
            <p class="tagline">${character.tagline}</p>
            <div class="card-actions">
              <button class="card-action" type="button" data-action="detail" data-id="${character.id}">详情</button>
              <button class="card-action" type="button" data-action="select" data-id="${character.id}">${isSelected ? "移出对比" : "加入对比"}</button>
            </div>
          </div>
        </article>`;
    })
    .join("");
  renderStats();
}

function renderCompare() {
  const selectedCharacters = characters.filter((character) => selected.has(character.id));
  if (!selectedCharacters.length) {
    compareDesk.innerHTML = `<p class="compare-empty">还没有选择角色。点击任意角色卡上的“加入对比”，这里会亮起来。</p>`;
    renderStats();
    return;
  }

  compareDesk.innerHTML = `
    <div class="compare-grid">
      ${selectedCharacters
        .map((character) => {
          const meta = elementMap[character.element];
          return `
            <article class="compare-card" style="--element-color:${meta.color}">
              <h3>${character.zh}</h3>
              <dl>
                <div><dt>元素</dt><dd>${meta.zh} ${character.element}</dd></div>
                <div><dt>国家</dt><dd>${character.region}</dd></div>
                <div><dt>武器</dt><dd>${weaponZh[character.weapon] || character.weapon}</dd></div>
                <div><dt>版本</dt><dd>${character.version}</dd></div>
              </dl>
              <button class="compare-remove" type="button" data-action="select" data-id="${character.id}">移出</button>
            </article>`;
        })
        .join("")}
    </div>`;
  renderStats();
}

function toggleSelected(id) {
  if (selected.has(id)) {
    selected.delete(id);
  } else if (selected.size < 3) {
    selected.add(id);
  } else {
    const first = selected.values().next().value;
    selected.delete(first);
    selected.add(id);
  }
  renderCharacters();
  renderCompare();
}

function openDetail(id) {
  const character = characters.find((item) => item.id === id);
  if (!character) return;
  const meta = elementMap[character.element];
  detailShell.style.setProperty("--element-color", meta.color);
  detailShell.innerHTML = `
    <div class="detail-art" aria-hidden="true">
      <img class="portrait-img" src="${character.art}" data-fallback-src="${character.remoteArt}" alt="${character.zh} 角色立绘" />
      <div class="portrait-fallback"><span>${meta.zh}</span></div>
    </div>
    <div class="detail-body">
      <p class="character-element">${meta.zh} · ${character.element} · ★★★★★</p>
      <h2>${character.zh} <span class="english-name">${character.en}</span></h2>
      <p>${character.tagline}</p>
      <dl class="detail-list">
        <div><dt>属性</dt><dd>${meta.zh} ${character.element}</dd></div>
        <div><dt>国家/地区</dt><dd>${character.region}</dd></div>
        <div><dt>武器</dt><dd>${weaponZh[character.weapon] || character.weapon}</dd></div>
        <div><dt>上线版本</dt><dd>${character.version}</dd></div>
        <div><dt>上线日期</dt><dd>${character.release}</dd></div>
        <div><dt>收录口径</dt><dd>已可玩五星</dd></div>
      </dl>
      <a class="source-jump" href="${character.source}" target="_blank" rel="noreferrer">查看资料来源页面</a>
    </div>`;
  if (typeof detailDialog.showModal === "function") {
    detailDialog.showModal();
  } else {
    detailDialog.setAttribute("open", "");
  }
}

function resetAllFilters() {
  filters = { query: "", element: "all", region: "all", weapon: "all" };
  searchInput.value = "";
  elementFilter.value = "all";
  regionFilter.value = "all";
  weaponFilter.value = "all";
  renderCharacters();
}

function init() {
  heroTotal.textContent = characters.length;
  populateSelect(elementFilter, uniqueBy("element"), "全部元素", (value) => `${elementMap[value].zh} · ${value}`);
  populateSelect(regionFilter, uniqueBy("region"), "全部国家/地区");
  populateSelect(weaponFilter, uniqueBy("weapon"), "全部武器", (value) => weaponZh[value] || value);
  renderHeroBars();
  renderCharacters();
  renderCompare();
}

searchInput.addEventListener("input", (event) => {
  filters.query = event.target.value;
  renderCharacters();
});

elementFilter.addEventListener("change", (event) => {
  filters.element = event.target.value;
  renderCharacters();
});

regionFilter.addEventListener("change", (event) => {
  filters.region = event.target.value;
  renderCharacters();
});

weaponFilter.addEventListener("change", (event) => {
  filters.weapon = event.target.value;
  renderCharacters();
});

resetFilters.addEventListener("click", resetAllFilters);

document.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]");
  if (action) {
    event.stopPropagation();
    if (action.dataset.action === "select") toggleSelected(action.dataset.id);
    if (action.dataset.action === "detail") openDetail(action.dataset.id);
    return;
  }

  const card = event.target.closest(".character-card");
  if (card) openDetail(card.dataset.id);
});

document.addEventListener(
  "error",
  (event) => {
    if (!event.target.matches(".portrait-img")) return;
    const image = event.target;
    if (image.dataset.fallbackSrc && image.src !== image.dataset.fallbackSrc) {
      image.src = image.dataset.fallbackSrc;
      image.dataset.fallbackSrc = "";
      return;
    }
    image.closest(".character-card, .detail-shell")?.classList.add("portrait-missing");
  },
  true
);

characterGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".character-card");
  if (!card) return;
  event.preventDefault();
  openDetail(card.dataset.id);
});

closeDetail.addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});

init();
