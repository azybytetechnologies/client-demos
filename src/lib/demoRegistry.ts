import { RestaurantDemo } from "@/components/RestaurantDemo";
import { PropertyDemo } from "@/components/PropertyDemo";
import { GymDemo } from "@/components/GymDemo";
import { CafeDemo } from "@/components/CafeDemo";
import { FurnitureDemo } from "@/components/FurnitureDemo";
import { WeddingDemo } from "@/components/WeddingDemo";

export const demoRegistry = {
  restaurant: {
    title: "Luxury Restaurant Landing Page",
    description: "Fine dining experience demo website",
    component: RestaurantDemo,
  },

  property: {
    title: "Property Booking Platform",
    description: "Luxury villas & apartments booking UI",
    component: PropertyDemo,
  },
  gym: {
  title: "Gym Landing Page",
  description: "Fitness and training website",
  component: GymDemo,
},
  cafe: {
  title: "Cafe Landing Page",
  description: "Cafe website",
  component: CafeDemo,
},
  furniture: {
  title: "Furniture",
  description: "Furniture Ecommerce website",
  component: FurnitureDemo,
},
  wedding: {
  title: "Wedding Invitation",
  description: "Wedding Invitation website",
  component: WeddingDemo,
},

};