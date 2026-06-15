import { notFound } from "next/navigation";
import { PropertyDemo } from "@/components/PropertyDemo";
import { RestaurantDemo } from "@/components/RestaurantDemo";
import { CafeDemo } from "@/components/CafeDemo";
import { FurnitureDemo } from "@/components/FurnitureDemo";

const demos = {
  property: PropertyDemo,
  restaurant: RestaurantDemo,
  cafe: CafeDemo,
  furniture: FurnitureDemo
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const Component = demos[slug as keyof typeof demos];

  if (!Component) return notFound();

  return (
    <div>
      <Component />
    </div>
  );
}