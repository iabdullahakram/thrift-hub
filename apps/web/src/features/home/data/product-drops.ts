import { Armchair, Camera, Handbag, TShirt } from "@phosphor-icons/react";
export const drops = [
  {
    name: "The olive trench",
    kind: "ARCHIVE OUTERWEAR",
    price: "18,500",
    score: "9.4",
    mode: "3D",
    seller: "Nida’s Edit",
    icon: TShirt,
    art: "coat",
    tag: "ONE OF ONE",
  },
  {
    name: "Studio chair, 1978",
    kind: "SLOW LIVING",
    price: "32,000",
    score: "9.1",
    mode: "Lite 2D",
    seller: "Form & Found",
    icon: Armchair,
    art: "chair",
    tag: "FOUND IN GULBERG",
  },
  {
    name: "Pocket film camera",
    kind: "ANALOG OBJECTS",
    price: "12,800",
    score: "9.7",
    mode: "3D",
    seller: "Sunday Supply",
    icon: Camera,
    art: "camera",
    tag: "TESTED & READY",
  },
  {
    name: "Everyday suede tote",
    kind: "GOOD THINGS, AGAIN",
    price: "9,400",
    score: "8.9",
    mode: "Lite 2D",
    seller: "Khaas Archive",
    icon: Handbag,
    art: "tote",
    tag: "JUST DROPPED",
  },
];

export type ProductDrop = (typeof drops)[number];
