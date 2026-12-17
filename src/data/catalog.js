export const STORAGE = {
  products: "tawiah.products.v1",
  cart: "tawiah.cart.v1",
  categories: "tawiah.categories.v1"
};

export const CATEGORY_NAMES = ["Cement", "Iron rods", "Nails", "Roofing", "Wood & fittings", "Tools", "Paint", "Other"];

export const seedProduct = (id, name, category, price, unit, variants = [], options = {}) =>
  ({ id, name, category, price, unit, variants, image: "", inStock: true, hidden: false, popular: false, ...options });

export const SEED_PRODUCTS = [
  seedProduct("cement-ghacem", "Ghacem Cement", "Cement", null, "50kg bag", [], { popular: true }),
  seedProduct("cement-super-strong", "Super Strong", "Cement", 116, "50kg bag", [], { popular: true }),
  seedProduct("cement-unicem", "Unicem", "Cement", 85, "50kg bag"),
  seedProduct("cement-super-rapid", "Super Rapid", "Cement", 94, "50kg bag"),
  seedProduct("rod-10mm", "10mm Iron Rod", "Iron rods", 37, "length"),
  seedProduct("rod-11-5mm", "11.5mm Iron Rod", "Iron rods", 46.5, "length"),
  seedProduct("rod-12mm", "12mm Iron Rod", "Iron rods", 56, "length", [], { popular: true }),
  seedProduct("rod-14mm", "14mm Iron Rod", "Iron rods", 73.5, "length"),
  seedProduct("rod-15mm", "15mm Iron Rod", "Iron rods", null, "length"),
  seedProduct("rod-16mm", "16mm Iron Rod", "Iron rods", 98, "length"),
  seedProduct("rod-3-8", "3/8 Iron Rod", "Iron rods", 20, "length"),
  seedProduct("nail-wall", "Wall Nails", "Nails", 98, "box"),
  seedProduct("nail-roofing", "Roofing Nails", "Nails", 50, "box", [], { popular: true }),
  seedProduct("nail-1-inch", "1 inch Nails", "Nails", 70, "box"),
  seedProduct("nail-1-5-inch", "1½ inch Nails", "Nails", 70, "box"),
  seedProduct("nail-4-inch", "4 inch Nails", "Nails", 50, "box"),
  seedProduct("nail-tropical", "Tropical Nails", "Nails", 150, "box"),
  seedProduct("roof-westhill-16", "Westhill T.16", "Roofing", 1400, "sheet", [], { popular: true }),
  seedProduct("roof-westhill-15", "Westhill T.15", "Roofing", 1300, "sheet"),
  seedProduct("roof-1-star", "1 Star Roofing Sheet", "Roofing", 400, "sheet"),
  seedProduct("plywood", "Plywood", "Wood & fittings", 105, "sheet"),
  seedProduct("ceiling-button", "Ceiling Button", "Wood & fittings", 30, "piece"),
  seedProduct("louvre-frame", "Louvre Window Frame", "Wood & fittings", 43, "frame", [{ name: "6 blades", price: 43 }]),
  seedProduct("padlock", "Padlock", "Wood & fittings", null, "piece"),
  seedProduct("head-pan", "Head Pan", "Tools", null, "piece", [{ name: "Black", price: 60 }, { name: "Silver", price: 45 }], { popular: true }),
  seedProduct("shovel", "Shovel", "Tools", 60, "piece"),
  seedProduct("pickaxe", "Pickaxe", "Tools", 70, "piece"),
  seedProduct("wheelbarrow", "Wheelbarrow", "Tools", null, "piece", [{ name: "Blue", price: 700 }, { name: "Silver", price: 600 }, { name: "Blue-black", price: 750 }]),
  seedProduct("leyland-paint", "Leyland Paint", "Paint", null, "tin", [{ name: "White", price: null }, { name: "Other colours", price: null }], { popular: true }),
  seedProduct("black-net", "Black Net", "Other", 150, "roll"),
  seedProduct("binding-wire", "Binding Wire Coil", "Other", null, "coil", [{ name: "Small", price: 60 }, { name: "Big", price: 70 }])
];
