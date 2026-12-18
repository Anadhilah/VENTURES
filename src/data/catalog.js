export const STORAGE = {
  products: "tawiah.products.v1",
  cart: "tawiah.cart.v1",
  categories: "tawiah.categories.v1"
};

export const CATEGORY_NAMES = ["Cement", "Iron rods", "Nails", "Roofing", "Wood & fittings", "Tools", "Paint", "Other"];

import ghacemCement from "../images/ghacemCement.jpg";
import superStrongCement from "../images/superSCement.jpg";
import unicemCement from "../images/unicemCement.jpg";
import superRapidCement from "../images/SuperRCement.jpg";
import portlandCement from "../images/portlandCement.jpg";
import rod10mm from "../images/10mmSRod.jpg";
import rod11mm from "../images/11.5mmSRod.jpg";
import rod12mm from "../images/12mmSRod.jpg";
import rod14mm from "../images/14mmSRod.jpg";
import rod15mm from "../images/15mmSRod.jpg";
import rod16mm from "../images/16mmSRod.jpg";
import wallNails from "../images/wallNails.jpg";
import roofingNails from "../images/roofingNails.jpg";
import plywood from "../images/Plywood.jpg";
import louvreFrame from "../images/LouverWF.jpg";
import ceilingButton from "../images/ceilingutton.jpg";
import backHeadPan from "../images/backHeadPan.jpg";
import silverHeadPan from "../images/silverHeadPan..jpg";
import shovel from "../images/shovel.jpg";
import wheelbarrow from "../images/wheelbarrow.jpg";
import wheelbarrowVariant from "../images/wheelBarrow1.jpg";
import sixBlades from "../images/6Blades.jpg";
import ceilingButtons from "../images/ceilingButtons.jpg";
import blackNet from "../images/Black net.jpg";
import bindingWire from "../images/coilOfBwire.jpg";
import corrugatedRoofing from "../images/corrugatedAluminumRoofingSheet.jpg";
import timber from "../images/ConstructionTimber2x4FramingLumberSoftwood Studs.jpg";
import gypsumPlaster from "../images/gypsumPlaster.jpg";
import hammer from "../images/hammer.jpg";
import padlock from "../images/heavyDutySolidBrassPadlock.jpg";
import leylandPaint from "../images/leylandPaint.jpg";
import masonTrowel from "../images/mason'strowel.jpg";
import pickaxe from "../images/pickAxe.jpg";
import supremePaint from "../images/supremePaint.jpg";
import nail1Inch from "../images/1 niche nail 70gh.jpg";
import nail1HalfInch from "../images/1 half nail  70gh.jpg";
import rod38 from "../images/3by8tod.jpg";
import bindingWireSmall from "../images/Coil of Bwire small 60gh.jpg";
import bindingWireBig from "../images/Coil of Bwire big 70gh.jpg";
import wheelbarrowBlue from "../images/Wheel barrow blue 700gh.jpg";
import wheelbarrowSilver from "../images/Wheel barrow silver 600gh.jpg";
import wheelbarrowBlueBlack from "../images/Wheel barrow blue black color  750gh.jpg";

export const seedProduct = (id, name, category, price, unit, variants = [], options = {}) =>
  ({ id, name, category, price, unit, variants, image: "", inStock: true, hidden: false, popular: false, ...options });

export const SEED_PRODUCTS = [
  seedProduct("cement-ghacem", "Ghacem Cement", "Cement", null, "50kg bag", [], { popular: true, image: ghacemCement }),
  seedProduct("cement-super-strong", "Super Strong", "Cement", 116, "50kg bag", [], { popular: true, image: superStrongCement }),
  seedProduct("cement-unicem", "Unicem", "Cement", 85, "50kg bag", [], { image: unicemCement }),
  seedProduct("cement-super-rapid", "Super Rapid", "Cement", 94, "50kg bag", [], { image: superRapidCement }),
  seedProduct("cement-portland", "Portland Cement", "Cement", null, "50kg bag", [], { image: portlandCement }),
  seedProduct("rod-10mm", "10mm Iron Rod", "Iron rods", 37, "length", [], { image: rod10mm }),
  seedProduct("rod-11-5mm", "11.5mm Iron Rod", "Iron rods", 46.5, "length", [], { image: rod11mm }),
  seedProduct("rod-12mm", "12mm Iron Rod", "Iron rods", 56, "length", [], { popular: true, image: rod12mm }),
  seedProduct("rod-14mm", "14mm Iron Rod", "Iron rods", 73.5, "length", [], { image: rod14mm }),
  seedProduct("rod-15mm", "15mm Iron Rod", "Iron rods", null, "length", [], { image: rod15mm }),
  seedProduct("rod-16mm", "16mm Iron Rod", "Iron rods", 98, "length", [], { image: rod16mm }),
  seedProduct("rod-3-8", "3/8 Iron Rod", "Iron rods", 20, "length", [], { image: rod38 }),
  seedProduct("nail-wall", "Wall Nails", "Nails", 98, "box", [], { image: wallNails }),
  seedProduct("nail-roofing", "Roofing Nails", "Nails", 50, "box", [], { popular: true, image: roofingNails }),
  seedProduct("nail-1-inch", "1 inch Nails", "Nails", 70, "box", [], { image: nail1Inch }),
  seedProduct("nail-1-5-inch", "1½ inch Nails", "Nails", 70, "box", [], { image: nail1HalfInch }),
  seedProduct("nail-4-inch", "4 inch Nails", "Nails", 50, "box", [], { image: roofingNails }),
  seedProduct("nail-tropical", "Tropical Nails", "Nails", 150, "box", [], { image: wallNails }),
  seedProduct("roof-westhill-16", "Westhill T.16", "Roofing", 1400, "sheet", [], { popular: true, image: corrugatedRoofing }),
  seedProduct("roof-westhill-15", "Westhill T.15", "Roofing", 1300, "sheet", [], { image: corrugatedRoofing }),
  seedProduct("roof-1-star", "1 Star Roofing Sheet", "Roofing", 400, "sheet", [], { image: corrugatedRoofing }),
  seedProduct("plywood", "Plywood", "Wood & fittings", 105, "sheet", [], { image: plywood }),
  seedProduct("ceiling-button", "Ceiling Button", "Wood & fittings", 30, "piece", [], { image: ceilingButtons }),
  seedProduct("louvre-frame", "Louvre Window Frame", "Wood & fittings", 43, "frame", [{ name: "6 blades", price: 43 }], { image: sixBlades, variantImages: { "6 blades": sixBlades } }),
  seedProduct("padlock", "Padlock", "Wood & fittings", null, "piece", [], { image: padlock }),
  seedProduct("timber", "Construction Timber 2×4", "Wood & fittings", null, "length", [], { image: timber }),
  seedProduct("gypsum-plaster", "Gypsum Plaster", "Other", null, "bag", [], { image: gypsumPlaster }),
  seedProduct("head-pan", "Head Pan", "Tools", null, "piece", [{ name: "Black", price: 60 }, { name: "Silver", price: 45 }], { popular: true, image: backHeadPan, variantImages: { Black: backHeadPan, Silver: silverHeadPan } }),
  seedProduct("shovel", "Shovel", "Tools", 60, "piece", [], { image: shovel }),
  seedProduct("pickaxe", "Pickaxe", "Tools", 70, "piece", [], { image: pickaxe }),
  seedProduct("hammer", "Hammer", "Tools", null, "piece", [], { image: hammer }),
  seedProduct("mason-trowel", "Mason's Trowel", "Tools", null, "piece", [], { image: masonTrowel }),
  seedProduct("wheelbarrow", "Wheelbarrow", "Tools", null, "piece", [{ name: "Blue", price: 700 }, { name: "Silver", price: 600 }, { name: "Blue-black", price: 750 }], { image: wheelbarrowBlue, variantImages: { Blue: wheelbarrowBlue, Silver: wheelbarrowSilver, "Blue-black": wheelbarrowBlueBlack } }),
  seedProduct("leyland-paint", "Leyland Paint", "Paint", null, "tin", [{ name: "White", price: null }, { name: "Other colours", price: null }], { popular: true, image: leylandPaint }),
  seedProduct("supreme-paint", "Supreme Paint", "Paint", null, "tin", [{ name: "White", price: null }, { name: "Other colours", price: null }], { image: supremePaint }),
  seedProduct("black-net", "Black Net", "Other", 150, "roll", [], { image: blackNet }),
  seedProduct("binding-wire", "Binding Wire Coil", "Other", null, "coil", [{ name: "Small", price: 60 }, { name: "Big", price: 70 }], { image: bindingWireSmall, variantImages: { Small: bindingWireSmall, Big: bindingWireBig } })
];
