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

// BUILD GUIDES (guides.html): paste each guide's checkout link from FEA Create between the quotes.
// While a link is empty, that guide says "Opens soon". Prices are in guides.html.
// Never put the paid PDFs in this repository: anyone can read it. FEA Create delivers them.
const GUIDES = {
  safe: "",
  launcher: "",
  book: ""   // comes with the Two-Kit Builds PDF as a bonus, so deliver both
};
