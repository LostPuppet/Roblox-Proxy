const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/accountage/:userId", async (req, res) => {
    const userId = req.params.userId;
    try {
        const response = await fetch(`https://users.roblox.com/v1/users/${userId}`);
        const data = await response.json();
        const ageDays = Math.floor((new Date() - new Date(data.created)) / (1000 * 60 * 60 * 24));
        res.json({ userId, ageDays });
    } catch (err) {
        res.status(500).json({ error: "Failed", details: err.message });
    }
});

app.get("/premium/:userId", async (req, res) => {
    const userId = req.params.userId;
    try {
        const response = await fetch(`https://premiumfeatures.roblox.com/v1/users/${userId}/validate-membership`);
        const hasPremium = await response.json();
        res.json({ userId, hasPremium });
    } catch (err) {
        res.status(500).json({ error: "Failed", details: err.message });
    }
});

app.get("/badges/:userId", async (req, res) => {
    const userId = req.params.userId;
    try {
        const response = await fetch(`https://badges.roblox.com/v1/users/${userId}/badges?limit=100`);
        const data = await response.json();
        res.json({ userId, badgeCount: data.data ? data.data.length : 0 });
    } catch (err) {
        res.status(500).json({ error: "Failed", details: err.message });
    }
});

app.get("/friendcount/:userId", async (req, res) => {
    const userId = req.params.userId;
    try {
        const response = await fetch(`https://friends.roblox.com/v1/users/${userId}/friends/count`);
        const data = await response.json();
        res.json({ userId, friendCount: data.count });
    } catch (err) {
        res.status(500).json({ error: "Failed", details: err.message });
    }
});

app.get("/avatar/:userId", async (req, res) => {
    const userId = req.params.userId;
    try {
        const response = await fetch(`https://avatar.roblox.com/v1/users/${userId}/avatar`);
        const data = await response.json();
        const assetIds = data.assets ? data.assets.map(a => a.id) : [];
        res.json({ userId, assetIds });
    } catch (err) {
        res.status(500).json({ error: "Failed", details: err.message });
    }
});

app.get("/itemprice/:assetId", async (req, res) => {
    const assetId = req.params.assetId;
    try {
        const response = await fetch(`https://economy.roblox.com/v2/assets/${assetId}/details`);
        const data = await response.json();
        res.json({
            assetId,
            name: data.Name,
            price: data.PriceInRobux || 0,
            rap: data.RecentAveragePrice || 0,
            isLimited: data.IsLimited || data.IsLimitedUnique || false
        });
    } catch (err) {
        res.status(500).json({ error: "Failed", details: err.message });
    }
});

app.listen(PORT, () => console.log("Proxy running on port " + PORT));