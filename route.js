// Order a shopping list by the walking order of one store.
// layout: array of sections in the order you walk them, e.g. ["Produce","Bakery",...]
// keywords: section -> list of words. An item matches the first section (in walk order)
// whose keyword appears in it. "item @Section" forces a section. Unmatched items go last.
const DEFAULT_KEYWORDS = {
  Produce: ["apple", "banana", "lettuce", "tomato", "onion", "potato", "carrot", "lemon", "cucumber", "pepper", "garlic", "spinach"],
  Bakery: ["bread", "bagel", "bun", "roll", "croissant", "cake"],
  Deli: ["ham", "salami", "turkey", "cheese slice", "hummus"],
  Meat: ["chicken", "beef", "mince", "steak", "sausage", "bacon", "fish", "salmon"],
  Pantry: ["rice", "pasta", "flour", "sugar", "oil", "salt", "beans", "sauce", "cereal", "oats", "coffee", "tea"],
  Snacks: ["chips", "biscuit", "cookie", "chocolate", "nuts", "crackers"],
  Drinks: ["water", "juice", "soda", "cola"],
  Dairy: ["milk", "yogurt", "yoghurt", "butter", "eggs", "egg", "cream", "cheese"],
  Frozen: ["frozen", "ice cream", "pizza"],
  Household: ["soap", "detergent", "tissue", "toilet", "sponge", "bag", "shampoo", "toothpaste"],
};
function parseList(text) {
  return text.split(/\r?\n|,/).map((s) => s.trim()).filter(Boolean).map((line) => {
    const m = line.match(/^(.*?)\s*@\s*(.+)$/);
    return m ? { text: m[1].trim(), forced: m[2].trim() } : { text: line, forced: null };
  });
}
function sectionFor(item, layout, keywords) {
  if (item.forced) {
    const f = layout.find((s) => s.toLowerCase() === item.forced.toLowerCase());
    if (f) return f;
  }
  const low = item.text.toLowerCase();
  let best = null, bestLen = 0;
  for (const s of layout) {
    for (const k of keywords[s] || []) {
      const re = new RegExp("\\b" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      if (re.test(low) && k.length > bestLen) { best = s; bestLen = k.length; }
    }
  }
  return best;
}
function plan(text, layout, keywords) {
  keywords = keywords || DEFAULT_KEYWORDS;
  const groups = new Map(layout.map((s) => [s, []]));
  const other = [];
  for (const it of parseList(text)) {
    const s = sectionFor(it, layout, keywords);
    (s ? groups.get(s) : other).push(it.text);
  }
  const route = layout.filter((s) => groups.get(s).length).map((s) => ({ section: s, items: groups.get(s) }));
  if (other.length) route.push({ section: "Not sorted", items: other });
  return route;
}
if (typeof module !== "undefined") module.exports = { plan, parseList, DEFAULT_KEYWORDS };
