const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/accountage/:userId", async (req, res) => {
    const userId = req.params.userId;

    try {
        const response = await fetch(`https://users.roblox.com/v1/users/${userId}`);
        const data = await response.json();

        const created = data.created;
        const createdDate = new Date(created);
        const now = new Date();
        const ageDays = Math.floor((now - createdDate) / (1000 * 60 * 60 * 24));

        res.json({ userId: userId, ageDays: ageDays });
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch user data", details: err.message });
    }
});

app.listen(PORT, () => {
    console.log("Proxy running on port " + PORT);
});