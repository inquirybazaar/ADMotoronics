import BlogDetails from "./BlogDetails";

export async function generateMetadata() {
  return {
    title: "Article | AD Motoronics",
    description: "Read the latest articles and insights from AD Motoronics.",
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  return <BlogDetails slug={slug} />;
}
