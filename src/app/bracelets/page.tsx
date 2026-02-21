import { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { bracelets } from "@/data/products";

export const metadata: Metadata = {
  title: "Bracelets | Made by Isla",
  description:
    "Handmade bracelets by Isla — clay beads, crystal beads, and loom bands. Customise and personalise your own!",
};

export default function BraceletsPage() {
  return (
    <CategoryPage
      title="Bracelets"
      description="Colourful, fun, and made just for you. Each bracelet is handmade with love and care — some can even be personalised with your name!"
      products={bracelets}
      accentColor="#FFB5A7"
    />
  );
}
