import { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { rings } from "@/data/products";

export const metadata: Metadata = {
  title: "Rings | Made by Isla",
  description:
    "Handmade rings by Isla — tiny treasures for every finger, made with beads and love.",
};

export default function RingsPage() {
  return (
    <CategoryPage
      title="Rings"
      description="Tiny treasures for every finger. Sweet, sparkly, and made to make you smile — each ring is a little work of art."
      products={rings}
      accentColor="#B5EAD7"
    />
  );
}
