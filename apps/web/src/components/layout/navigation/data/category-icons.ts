import type { Icon } from "@phosphor-icons/react";
import type { MegaCategory } from "../types/navigation";
import { Sparkle, TShirt, Sneaker, DeviceMobile, Armchair, BookOpen, Tag, CoatHanger, Dress, Stack, PersonSimpleRun, SneakerMove, Boot, Headphones, Plug, Handbag, Backpack, Wallet, Basketball, Barbell, Mountains, Desk, Lamp, Books, BookOpenText, Camera, Percent } from "@phosphor-icons/react";

export const ICON_MAP = {
  Sparkle,
  TShirt,
  Sneaker,
  DeviceMobile,
  Armchair,
  BookOpen,
  Tag,
  CoatHanger,
  Dress,
  Stack,
  PersonSimpleRun,
  SneakerMove,
  Boot,
  Headphones,
  Plug,
  Handbag,
  Backpack,
  Wallet,
  Basketball,
  Barbell,
  Mountains,
  Desk,
  Lamp,
  Books,
  BookOpenText,
  Camera,
  Percent,
} satisfies Record<MegaCategory["iconName"], Icon>;
