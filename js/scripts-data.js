// ===================================
// ANUBIS SCRIPTS DATABASE
// Real scripts from rscripts.net/@Anubis
// thumb/iconImg: game pictures from Roblox (links live ~180 days; on expiry the card falls back to the emoji icon)
// ===================================

const anubisScripts = [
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
        code: `loadstring(game:HttpGet('https://raw.githubusercontent.com/biokiller59/Blueburdj/refs/heads/main/bluebirdjunky.lua'))()`
    },
    {
        id: 5,
        title: "Trade Strength Simulator",
        description: "Auto-training, auto-collect rewards, and teleportation features for fast progression.",
        category: "Economy",
        icon: "💪",
        rating: 4.7,
        downloads: "290K",
        game: "Trade Strength Simulator",
        universeId: 4072828011,
        thumb: "https://tr.rbxcdn.com/180DAY-1ad2839e162db2a48e1da124818f478c/768/432/Image/Webp/noFilter",
        iconImg: "https://tr.rbxcdn.com/180DAY-2ba67f5cbac71e376dca975f05bd8df4/150/150/Image/Webp/noFilter",
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/biokiller59/tts/refs/heads/main/tts.lua"))()`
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
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/biokiller59/CutTrees/refs/heads/main/Trees.lua"))()`
    }
];

// Export for use in other files
window.scriptsData = anubisScripts;

if (typeof module !== 'undefined' && module.exports) {
    module.exports = anubisScripts;
}
