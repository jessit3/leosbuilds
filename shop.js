// SHOP SETTINGS: paste checkout links from FEA Create between the quotes.
// "post" = tin + £2 UK postage. "pickup" = free local pickup in Thanet.
// While a tin's "post" link is empty, that tin says "Opens soon". Leave "pickup" empty to hide pickup.
// Prices are in index.html. Change them in FEA Create too, so they match.
const SHOP = {
  original: {
    post: "https://link.feacreate.com/payment-link/6b22a3db2904a980b8888a62",
    pickup: "https://link.feacreate.com/payment-link/6b22a43d2904a980b8888a69"
  },
  christmas: {
    post: "https://link.feacreate.com/payment-link/6b22a40da0430165313aee5d",
    pickup: "https://link.feacreate.com/payment-link/6b22a468a0430165313aee62"
  }
};

// BUILD GUIDES (guides.html): paste each guide's checkout links from FEA Create between the quotes.
// "gbp" = the £3 price. "usd" = the $4 price. While "gbp" is empty, that guide says "Opens soon".
// Prices are also written in guides.html. Change them in FEA Create too, so they match.
// Never put the paid PDFs in this repository: anyone can read it. FEA Create delivers them.
const GUIDES = {
  safe: {
    gbp: "https://link.feacreate.com/payment-link/6b37d2642904a980b888d639",
    usd: "https://link.feacreate.com/payment-link/6b37d290a17ab0498e05b291"
  },
  launcher: {
    gbp: "https://link.feacreate.com/payment-link/6b37d2af2904a980b888d63a",
    usd: "https://link.feacreate.com/payment-link/6b37d2e4a17ab0498e05b292"
  },
  book: {
    gbp: "https://link.feacreate.com/payment-link/6b37d3052904a980b888d63e",
    usd: "https://link.feacreate.com/payment-link/6b37d3232904a980b888d63f"
  }   // one 28-page PDF: the book plus the Two-Kit Builds bonus
};
