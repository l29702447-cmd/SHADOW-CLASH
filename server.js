const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const TOKEN = process.env.SUPERCELL_API_TOKEN;

const PUBLIC_FILES = ["index.html", "style.css", "app.js", "sw.js", "manifest.json", "icon.svg", "sitemap.xml"];
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/sitemap.xml", (req, res) => {
  res.type("application/xml").sendFile(path.join(__dirname, "sitemap.xml"));
});

PUBLIC_FILES.filter(f => f !== "sitemap.xml").forEach((f) => {
  app.get(`/${f}`, (req, res) => res.sendFile(path.join(__dirname, f)));
});

app.get("/api/player/:tag", async (req, res) => {
  if (!TOKEN) return res.status(503).json({ error: "API key is not configured on the server yet." });
  const tag = req.params.tag.replace(/^#/, "").toUpperCase();
  if (!/^[0289PYLQGRJCUV]{3,15}$/.test(tag)) {
    return res.status(400).json({ error: "Player Tag format looks invalid. Check the tag and try again." });
  }
  try {
    const response = await fetch(
      `https://cocproxy.royaleapi.dev/v1/players/%23${encodeURIComponent(tag)}`,
      { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.message || "Supercell API request failed." });
    res.json(data);
  } catch (e) {
    res.status(502).json({ error: "Could not reach the Clash of Clans API." });
  }
});

app.listen(PORT, () => console.log(`SHADOW CLASH running on port ${PORT}`));
