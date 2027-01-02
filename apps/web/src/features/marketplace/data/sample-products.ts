export type ProductCondition = "new" | "pre-loved";
export type ProductFilter = "all" | ProductCondition;
export type CategoryId = "apparel" | "footwear" | "tech" | "home" | "bags" | "sports" | "books" | "deals";

export interface Product {
  id: string;
  name: string;
  categoryId: CategoryId;
  kind: string;
  priceAmount: number;
  price: string;
  condition: ProductCondition;
  detail: string;
  image: string;
  alt: string;
  seller: string;
  mode: "2D" | "3D concept";
  description: string;
  conditionNotes: string[];
  specifications: { label: string; value: string }[];
}

const sample = (product: Omit<Product, "price">): Product => ({ ...product, price: product.priceAmount.toLocaleString("en-PK") });

export const products: Product[] = [
  sample({ id: "jacket", name: "Vintage leather jacket", categoryId: "apparel", kind: "Fashion", priceAmount: 6800, condition: "pre-loved", detail: "Very good", image: "/marketplace/leather-jacket.jpg", alt: "Brown leather jacket", seller: "Sunday Supply", mode: "2D", description: "A warm vintage-inspired leather jacket with a clean, everyday silhouette. A second-life piece for cooler days.", conditionNotes: ["Example condition: very good.", "Inspect stitching, lining and surface wear with original seller photographs before purchase."], specifications: [{label:"Category",value:"Outerwear"},{label:"Colour",value:"Warm brown"},{label:"Size",value:"Not specified in demo"}] }),
  sample({ id: "headphones", name: "Wireless headphones", categoryId: "tech", kind: "Tech", priceAmount: 8900, condition: "pre-loved", detail: "Like new", image: "/marketplace/headphones.jpg", alt: "Forest-green over-ear headphones", seller: "Studio Sound", mode: "3D concept", description: "Forest-green over-ear headphones for a quiet commute, a focused workspace or everyday listening. Explore the optional 3D research concept alongside the photo.", conditionNotes: ["Example condition: like new.", "Ask a seller for battery, charging and audio-function evidence; none is verified in this demo."], specifications: [{label:"Form",value:"Over-ear"},{label:"Colour",value:"Forest green"},{label:"Compatibility",value:"Not specified in demo"}] }),
  sample({ id: "sneakers", name: "Everyday sneakers", categoryId: "footwear", kind: "Footwear", priceAmount: 7200, condition: "new", detail: "Unworn", image: "/marketplace/sneakers.jpg", alt: "Cream sneakers with green accents", seller: "Everyday Goods", mode: "2D", description: "Clean, neutral sneakers with green accents, styled for an everyday wardrobe. A fresh-start example from the new collection.", conditionNotes: ["Example condition: unworn.", "Confirm the actual size, sole and packaging with a seller."], specifications: [{label:"Colour",value:"Cream / green"},{label:"Style",value:"Low top"},{label:"Size",value:"Not specified in demo"}] }),
  sample({ id: "lamp", name: "Ceramic table lamp", categoryId: "home", kind: "Home", priceAmount: 5300, condition: "new", detail: "Boxed", image: "/marketplace/ceramic-lamp.jpg", alt: "Olive ceramic lamp with a cream shade", seller: "Form & Found", mode: "2D", description: "An olive-toned ceramic lamp with a soft textile shade, imagined for a calmer corner of the home.", conditionNotes: ["Example condition: boxed.", "Confirm dimensions, plug type and electrical safety before use."], specifications: [{label:"Category",value:"Lighting"},{label:"Colour",value:"Olive / cream"},{label:"Dimensions",value:"Not specified in demo"}] }),
  sample({ id: "chair", name: "Bouclé lounge chair", categoryId: "home", kind: "Home", priceAmount: 24500, condition: "new", detail: "Unused", image: "/marketplace/boucle-chair.jpg", alt: "Cream bouclé armchair", seller: "Form & Found", mode: "2D", description: "A sculptural, cream-textured lounge chair that brings a warm editorial touch to a living room.", conditionNotes: ["Example condition: unused.", "Confirm upholstery, measurements and delivery details."], specifications: [{label:"Category",value:"Seating"},{label:"Colour",value:"Cream"},{label:"Dimensions",value:"Not specified in demo"}] }),
  sample({ id: "bag", name: "Leather shoulder bag", categoryId: "bags", kind: "Accessories", priceAmount: 4900, condition: "pre-loved", detail: "Good", image: "/marketplace/shoulder-bag.jpg", alt: "Brown leather shoulder bag", seller: "Sunday Supply", mode: "2D", description: "A warm brown shoulder bag with a soft silhouette. A useful pre-loved accessory with an understated shape.", conditionNotes: ["Example condition: good.", "Confirm strap, closure and lining condition with original photos."], specifications: [{label:"Category",value:"Shoulder bag"},{label:"Colour",value:"Brown"},{label:"Dimensions",value:"Not specified in demo"}] }),
  sample({ id: "camera", name: "Mirrorless camera", categoryId: "tech", kind: "Tech", priceAmount: 28500, condition: "pre-loved", detail: "Very good", image: "/marketplace/mirrorless-camera.jpg", alt: "Concept studio photograph of a mirrorless camera", seller: "Studio Sound", mode: "2D", description: "A compact photography concept for a creative everyday carry. Inspect the real lens and camera functions before buying.", conditionNotes: ["Example condition: very good.", "Actual sensor, shutter count and functionality are not verified."], specifications: [{label:"Category",value:"Camera"},{label:"Model",value:"Not specified in demo"},{label:"Accessories",value:"Not verified"}] }),
  sample({ id: "denim", name: "Everyday indigo denim", categoryId: "apparel", kind: "Fashion", priceAmount: 4100, condition: "new", detail: "Unworn", image: "/marketplace/denim-jeans.jpg", alt: "Folded dark indigo jeans", seller: "Everyday Goods", mode: "2D", description: "Dark indigo denim with a simple, timeless finish — a wardrobe staple from the new collection.", conditionNotes: ["Example condition: unworn.", "Confirm measurements and fabric care before purchase."], specifications: [{label:"Category",value:"Denim"},{label:"Colour",value:"Indigo"},{label:"Size",value:"Not specified in demo"}] }),
];

export const drops = products.slice(0, 4);
export type ProductDrop = Product;
export function getProduct(id: string) { return products.find((product) => product.id === id); }
export const catalogCategories: { id: CategoryId; label: string }[] = [
  {id:"apparel",label:"Fashion"}, {id:"footwear",label:"Footwear"}, {id:"tech",label:"Tech"}, {id:"home",label:"Home"},
  {id:"bags",label:"Bags & accessories"}, {id:"sports",label:"Sports"}, {id:"books",label:"Books"}, {id:"deals",label:"Offers (planned)"},
];
