import { categories } from "@/Data";
import ProductPageClient from "./ProductPageClient";

// ✅ Dynamic metadata for each product
export async function generateMetadata({ params }) {
  const { productId } = await params;

  const allProducts = categories.flatMap((c) => c.products);
  const product = allProducts.find((p) => p.id === productId);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: product.metaTitle || product.name,
    description: product.metaDescription || product.name,
    openGraph: {
      title: product.metaTitle || product.name,
      description: product.metaDescription || product.name,
      images: product.image?.map((image) => ({
        url: image.src,
        alt: image.alt || product.name,
      })),
    },
  };
}

// ✅ Render client component
export default function Page({ params }) {
  return <ProductPageClient params={params} />;
}
