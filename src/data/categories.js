import { PiArmchairLight } from "react-icons/pi";
import {
  GiCookingPot,
  GiLargeDress,
  GiBearFace,
  GiWatch,
  GiCarWheel,
  GiCeilingLight,
} from "react-icons/gi";
import { LuShirt } from "react-icons/lu";
import { MdOutlineElectricalServices } from "react-icons/md";
import { TbCategory2 } from "react-icons/tb";

const categories = [
  {
    title: "Furniture",
    icon: PiArmchairLight,
    children: ["Sofas", "Dining Tables", "Lounge Chairs"],
  },
  {
    title: "Cooking",
    icon: GiCookingPot,
    children: ["Cookware", "Bakeware", "Kitchen Tools"],
  },
  {
    title: "Accessories",
    icon: TbCategory2,
    children: ["Storage", "Decor", "Wall Art"],
  },
  {
    title: "Fashion",
    icon: LuShirt,
    children: ["Men", "Women", "Kids"],
  },
  {
    title: "Clocks",
    icon: GiWatch,
    children: ["Wall Clocks", "Desk Clocks", "Smart Clocks"],
  },
  {
    title: "Lighting",
    icon: GiCeilingLight,
    children: ["Ceiling", "Pendant", "Table Lamps"],
  },
  {
    title: "Toys",
    icon: GiBearFace,
    children: ["Puzzles", "Outdoor", "STEM"],
  },
  {
    title: "Cars",
    icon: GiCarWheel,
    children: ["Parts", "Tools", "Care"],
  },
  {
    title: "Electronics",
    icon: MdOutlineElectricalServices,
    children: ["Audio", "Monitors", "Smart Home"],
  },
  {
    title: "Women",
    icon: GiLargeDress,
    children: ["Dresses", "Bags", "Shoes"],
  },
];

export default categories;
