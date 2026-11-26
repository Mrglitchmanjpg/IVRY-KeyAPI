const express = require("express");
const app = express();

app.use(express.json());

const keys = [
    "IVRY-12345",
    "IVRY-67890"
];

app.post("/api/validate-key", (req, res) => {
    const { key } = req.body;

    if (keys.includes(key)) {
        return res.json({
            valid: true,
            message: "Key Valid"
        });
    }

    res.json({
        valid: false,
        message: "Invalid Key"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});