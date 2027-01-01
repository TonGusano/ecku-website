const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Oude adressen van ecku.nl (WordPress) doorsturen naar het juiste onderdeel
const OUDE_ADRESSEN = {
  '/actueel': '/#actueel',
  '/lid-worden': '/#lid-worden',
  '/contact': '/#contact',
  '/over-ons': '/#over-ons',
  '/partners': '/#over-ons',
  '/statuten': '/#over-ons',
  '/energie-besparen': '/#energie-besparen',
  '/presentatie-thuisbatterij': '/#agenda',
  '/nieuwsbrief': '/#nieuwsbrief',
  '/nieuwsbrief-mei-2026': '/#nieuwsbrief',
  '/nieuwsbrief-2026': '/#nieuwsbrief',
  '/nieuwsbrief-december': '/#nieuwsbrief',
  '/nieuwsbrief-augustus-2025': '/#nieuwsbrief',
  // Link in de nieuwsbrief van december 2026 naar een bestand dat niet meer bestaat
  '/wp-content/uploads/2026/11/ecku-nieuwsbrief-2-kort.pdf': '/wp-content/uploads/2026/12/ECKU-Nieuwsbrief-dec26-.pdf',
};
app.use((req, res, next) => {
  const pad = req.path.toLowerCase().replace(/\/+$/, '');
  if (Object.prototype.hasOwnProperty.call(OUDE_ADRESSEN, pad)) return res.redirect(302, OUDE_ADRESSEN[pad]);
  next();
});
app.use(express.static(path.join(__dirname, 'ecku-website')));


app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => console.log(`✅ ECKU website draait op http://localhost:${PORT}`));
