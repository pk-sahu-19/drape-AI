/*
  DrapeAI catalog. Photos live in the "images" folder (next to drapeAI.html).
  "color" must be a name from the website's color lists, and it should match the real color in the photo.
  Men's SHIRTS use the same color names. Men's PANTS use: Khaki, Olive, Chocolate brown, Cream,
  Navy, Charcoal, Gray, Black, Stone.
*/
window.DRESS_CATALOG = [
  /* Women */
  { name: "Teal wrap dress",      file: "images/teal-wrap.jpg",       color: "Teal",       occasion: ["Casual", "Office"], shape: "wrap",     credit: "" },
  { name: "Teal draped gown",     file: "images/teal-wrap2.jpg",      color: "Teal",       occasion: ["Party", "Wedding"], shape: "maxi",     credit: "" },
  { name: "Rust midi dress",      file: "images/rust-midi.jpg",       color: "Rust",       occasion: ["Casual", "Party"],  shape: "aline",    credit: "" },
  { name: "Mustard kurta set",    file: "images/mustard-kurta.jpg",   color: "Mustard",    occasion: ["Casual", "Office"], shape: "kurta",    credit: "" },
  { name: "Royal blue gown",      file: "images/royal-gown.jpg",      color: "Royal blue", occasion: ["Wedding", "Party"], shape: "maxi",     credit: "" },
  { name: "Emerald sheath dress", file: "images/emerald-sheath.jpg",  color: "Emerald",    occasion: ["Office", "Party"],  shape: "sheath",   credit: "" },
  { name: "Rose pink anarkali",   file: "images/rose-anarkali.jpg",   color: "Rose pink",  occasion: ["Wedding", "Party"], shape: "anarkali", credit: "" },
  { name: "Burgundy maxi dress",  file: "images/burgundy-maxi.jpg",   color: "Burgundy",   occasion: ["Party", "Wedding"], shape: "maxi",     credit: "" },
  { name: "Cobalt fit-and-flare", file: "images/cobalt-flare.jpg",    color: "Cobalt",     occasion: ["Party", "Casual"],  shape: "aline",    credit: "" },
  { name: "Hot pink party dress", file: "images/hotpink-party.jpg",   color: "Hot pink",   occasion: ["Party"],            shape: "aline",    credit: "" },
  { name: "Lavender sundress",    file: "images/lavender-sun.jpg",    color: "Lavender",   occasion: ["Casual"],           shape: "aline",    credit: "" },
  { name: "Olive dress",          file: "images/olive-dress.jpg",     color: "Olive",      occasion: ["Casual", "Office"], shape: "aline",    credit: "" },
  { name: "Plum dress",           file: "images/plum-dress.jpg",      color: "Plum",       occasion: ["Party", "Wedding"], shape: "maxi",     credit: "" },

  /* Men: shirts and kurta */
  { name: "Teal formal shirt",    file: "images/men-teal-shirt.jpg",     color: "Teal",     gender: "men", type: "shirt", occasion: ["Office", "Wedding"], shape: "shirt",  credit: "" },
  { name: "Mustard shirt",        file: "images/men-mustard-shirt.jpg",  color: "Mustard",  gender: "men", type: "shirt", occasion: ["Casual", "Party"],   shape: "shirt",  credit: "" },
  { name: "Burgundy kurta",       file: "images/men-burgundy-kurta.jpg", color: "Burgundy", gender: "men", type: "shirt", occasion: ["Wedding", "Party"],  shape: "mkurta", credit: "" },

  /* Men: pants */
  { name: "Khaki chinos",         file: "images/men-khaki-chinos.jpg",   color: "Khaki",    gender: "men", type: "pants", occasion: ["Casual", "Office"],  shape: "pants",  credit: "" },
  { name: "Navy trousers",        file: "images/men-navy-trousers.jpg",  color: "Navy",     gender: "men", type: "pants", occasion: ["Office", "Wedding"], shape: "pants",  credit: "" },
  { name: "Charcoal trousers",    file: "images/men-charcoal-pants.jpg", color: "Charcoal", gender: "men", type: "pants", occasion: ["Office", "Party"],   shape: "pants",  credit: "" },
  { name: "Olive chinos",         file: "images/men-olive-chinos.jpg",   color: "Olive",    gender: "men", type: "pants", occasion: ["Casual", "Office"],  shape: "pants",  credit: "" }
];