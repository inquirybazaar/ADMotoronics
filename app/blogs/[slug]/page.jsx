import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";
import BlogDetails from "./BlogDetails";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  await connectDB();
  const blog = await Blog.findOne({
    slug,
    publishDate: { $lte: new Date() },
  })
    .select("title metaTitle metaDescription")
    .lean();

  const title = blog?.metaTitle || blog?.title || "Article | AD Motoronics";
  const description =
    blog?.metaDescription ||
    (blog?.title
      ? `Read ${blog.title} from AD Motoronics.`
      : "Read the latest articles and insights from AD Motoronics.");

  return {
    title,
    description,
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  return <BlogDetails slug={slug} />;
}
