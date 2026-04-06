const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// One single call that gets everything we need
app.get("/userinfo/:userId", async (req, res) => {
    const userId = req.params.userId;
    try {
        // Run all fetches at the same time instead of one after another
        const [userRes, avatarRes] = await Promise.all([
            fetch(`https://users.roblox.com/v1/users/${userId}`),
            fetch(`https://avatar.roblox.com/v1/users/${userId}/avatar`)
        ]);

        const userData = await userRes.json();
        const avatarData = await avatarRes.json();

        // Get account age
        const ageDays = Math.floor((new Date() - new Date(userData.created)) / (1000 * 60 * 60 * 24));

        // Get item prices all at the same time too
        const assetIds = avatarData.assets ? avatarData.assets.map(a => a.id) : [];

        const priceResults = await Promise.all(
            assetIds.map(id =>
                fetch(`https://economy.roblox.com/v2/assets/${id}/details`)
                    .then(r => r.json())
                    .catch(() => null)
            )
        );

        const avatarValue = priceResults.reduce((total, item) => {
            if (!item) return total;
            const value = item.RecentAveragePrice || item.PriceInRobux || 0;
            return total + value;
        }, 0);

        res.json({ userId, ageDays, avatarValue });

    } catch (err) {
        res.status(500).json({ error: "Failed", details: err.message });
    }
});

app.listen(PORT, () => console.log("Proxy running on port " + PORT));