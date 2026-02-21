import { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { necklaces } from "@/data/products";

export const metadata: Metadata = {
  title: "Necklaces | Made by Isla",
  description:
    "Handmade necklaces by Isla — beautiful beaded statement pieces, pendants, and layered designs.",
};

export default function NecklacesPage() {
  return (
    <CategoryPage
      title="Necklaces"
      description="Statement pieces that sparkle and shine. From bold beaded designs to delicate pendants, each necklace is crafted by hand."
      products={necklaces}
      accentColor="#A2D2FF"
    />
  );
}
