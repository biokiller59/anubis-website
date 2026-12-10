// ===================================
// ANUBIS SCRIPTS DATABASE
// Real scripts from rscripts.net/@Anubis
// isNew: new working script (key system, no stats yet); outdated: old script, may not work anymore
// thumb/iconImg: game pictures from Roblox (links live ~180 days; on expiry the card falls back to the emoji icon)
// ===================================

const anubisScripts = [
    {
        id: 5,
        title: "Trade Strength Simulator",
        description: "Auto bosses with safe back-off, auto orbs, auto train, sacrifice + ascension combo, auto stage, auto battles, boosts, King of the Hill, chat quiz answers with reward filter, rare drop alerts to Discord webhook. Mobile friendly.",
        category: "Economy",
        icon: "💪",
        isNew: true,
        game: "Trade Strength Simulator",
        universeId: 4072828011,
        thumb: "https://tr.rbxcdn.com/180DAY-1ad2839e162db2a48e1da124818f478c/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-2ba67f5cbac71e376dca975f05bd8df4/150/150/Image/Webp/noFilter",
        code: `loadstring(game:HttpGet("https://pasteblox.com/raw/jzbh7wurva"))()`
    },
    {
        id: 11,
        title: "Anime Pixel Legends",
        description: "Auto summon, auto best team, auto grade up, auto XP scrolls, auto gear and pets, auto battle with max speed, auto World Boss, daily gifts, quests, achievements, codes and loot bags, rare pull alerts. Mobile friendly.",
        category: "Economy",
        icon: "⚔️",
        isNew: true,
        game: "Anime Pixel Legends",
        universeId: 10774764208,
        thumb: "https://tr.rbxcdn.com/180DAY-b12272c1ef4bd94ead23568fdfb26722/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-15105051c95cacac7c0221159df255e3/150/150/Image/Webp/noFilter",
        code: `loadstring(game:HttpGet("https://pasteblox.com/raw/5qcv7ujqyy"))()`
    },
    {
        id: 8,
        title: "Throw An Egg Into Space",
        description: "Auto throw with perfect timing, lucky throws, auto train, auto hatch, auto sell and favorite, auto rewards, pop-up closer and trade decline. Mobile friendly.",
        category: "Economy",
        icon: "🥚",
        isNew: true,
        game: "Throw An Egg Into Space",
        universeId: 10775691788,
        thumb: "https://tr.rbxcdn.com/180DAY-27abc9b5312dd3548cb4789b22d71b0e/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-514febb090502dc8cc840826df260a14/150/150/Image/Webp/noFilter",
        code: `loadstring(game:HttpGet("https://pasteblox.com/raw/wp4cwucnt4"))()`
    },
    {
        id: 9,
        title: "Super Power Training Simulator",
        description: "Auto train all stats (fist, body, psychic, speed, jump), fly to the best zone, auto quests, auto upgrades, daily and weekly rewards, ESP and server hop. Mobile friendly.",
        category: "Economy",
        icon: "💥",
        isNew: true,
        game: "Super Power Training Simulator",
        universeId: 767752328,
        thumb: "https://tr.rbxcdn.com/180DAY-b3ce52021090b7cd71ba8f54c3e5bbeb/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-04f096e9c526e62ea6be0817bcbac522/150/150/Image/Webp/noFilter",
        code: `loadstring(game:HttpGet("https://pasteblox.com/raw/kndm5angkj"))()`
    },
    {
        id: 10,
        title: "Snipe For Animals",
        description: "Auto hunt that aims the scope by itself and shoots only before the MAX RANGE wall. Auto train range, auto x2 boost, auto equip best, auto sell, auto buy best guns, pop-up closer and ESP. Mobile friendly.",
        category: "Economy",
        icon: "🎯",
        isNew: true,
        game: "Snipe For Animals",
        universeId: 10776692342,
        thumb: "https://tr.rbxcdn.com/180DAY-5aef48540ad485c8193476bed98d1570/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-caff863df90c35293773b276f7f734cf/150/150/Image/Webp/noFilter",
        code: `loadstring(game:HttpGet("https://pasteblox.com/raw/qum8gbhvk6"))()`
    },
    {
        id: 1,
        title: "Murder Mystery 2",
        description: "ESP for murderer, sheriff, and innocents. Auto-collect coins and knife/gun ESP.",
        category: "ESP",
        icon: "🔪",
        rating: 4.8,
        downloads: "310K",
        game: "Murder Mystery 2",
        universeId: 66654135,
        thumb: "https://tr.rbxcdn.com/180DAY-fe7335c3ad752e84323cd81ae38de69a/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-3ac5af325970a745b0156a5358174169/150/150/Image/Webp/noFilter",
        outdated: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/biokiller59/mm2/refs/heads/main/mm2.lua"))()`
    },
    {
        id: 2,
        title: "Blox Fruits",
        description: "Complete auto-farm system with fruit collection, boss farming, and level grinding. Supports all seas and includes ESP features.",
        category: "Economy",
        icon: "🍎",
        rating: 4.9,
        downloads: "450K",
        game: "Blox Fruits",
        universeId: 994732206,
        thumb: "https://tr.rbxcdn.com/180DAY-77b3430ced16006f6da18d6a77b95ea0/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-8c9483d381a2da30608e6b1bce490bef/150/150/Image/Webp/noFilter",
        outdated: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/biokiller59/bf/refs/heads/main/bf.lua"))()`
    },
    {
        id: 3,
        title: "Sailor Piece",
        description: "Auto-farm, quest completion, devil fruit finder, and ESP features for Sailor Piece.",
        category: "Economy",
        icon: "⚓",
        rating: 4.8,
        downloads: "340K",
        game: "Sailor Piece",
        universeId: 9186719164,
        thumb: "https://tr.rbxcdn.com/180DAY-844f83cec3a99263da36a74584e67800/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-b67e4f617b3efdedeebc2474903e3963/150/150/Image/Webp/noFilter",
        outdated: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/biokiller59/Sailor/refs/heads/main/sailor.lua"))()`
    },
    {
        id: 4,
        title: "Defuse Division [ALPHA]",
        description: "Auto-parry system with perfect timing, ESP for ball trajectory, and customizable settings.",
        category: "Combat",
        icon: "💣",
        rating: 4.9,
        downloads: "520K",
        game: "Defuse Division",
        universeId: 7072674902,
        thumb: "https://tr.rbxcdn.com/180DAY-48b6378e3469205fe5c53b16af9eed68/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-7e01e01526c34567e81e66cbb596fd77/150/150/Image/Webp/noFilter",
        outdated: true,
        code: `loadstring(game:HttpGet('https://raw.githubusercontent.com/biokiller59/Blueburdj/refs/heads/main/bluebirdjunky.lua'))()`
    },
    {
        id: 6,
        title: "Blind Shot",
        description: "Auto-aim, ESP, and shooting assistance for competitive gameplay.",
        category: "Combat",
        icon: "🎯",
        rating: 4.8,
        downloads: "360K",
        game: "Blind Shot",
        universeId: 9277195104,
        thumb: "https://tr.rbxcdn.com/180DAY-91fbfdc89707813642ff6beedbedc5ad/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-726d5db1f3319560a31e66285e3876d3/150/150/Image/Webp/noFilter",
        outdated: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/biokiller59/shot/refs/heads/main/shot.lua"))()`
    },
    {
        id: 7,
        title: "Cut Trees",
        description: "Auto-cut trees, auto-sell wood, and teleportation to best farming spots.",
        category: "Economy",
        icon: "🌲",
        rating: 4.6,
        downloads: "280K",
        game: "Cut Trees",
        universeId: 8191429227,
        thumb: "https://tr.rbxcdn.com/180DAY-a07a1fe56553845df0831f18e81a59f5/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-63c7ff8459e815a124868cbccc80e1f7/150/150/Image/Webp/noFilter",
        outdated: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/biokiller59/CutTrees/refs/heads/main/Trees.lua"))()`
    }
];

// Export for use in other files
window.scriptsData = anubisScripts;

if (typeof module !== 'undefined' && module.exports) {
    module.exports = anubisScripts;
}
