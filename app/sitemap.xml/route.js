export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { serviceLocations } from "@/Data";
import { categories } from "@/Data";
import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";

// Fetch the same published blog records served by the public blogs API.
async function getAllBlogs() {
  await connectDB();

  return Blog.find({ publishDate: { $lte: new Date() } })
    .select("slug publishDate createdAt")
    .sort({ publishDate: -1, _id: -1 })
    .lean();
}

export async function GET() {
  const baseUrl = "https://admotoronics.com"; 

  // Flatten all products
  const allProducts = categories.flatMap((c) => c.products);

  // Fetch blogs
  const blogs = await getAllBlogs();



    // Static pages (About, Contact, Blog Listing)
  const staticPages = [
    { loc: `${baseUrl}/about`, priority: 0.8, changefreq: "yearly" },
    { loc: `${baseUrl}/contact`, priority: 0.8, changefreq: "yearly" },
    { loc: `${baseUrl}/products`, priority: 0.8, changefreq: "yearly" },
    { loc: `${baseUrl}/blogs`, priority: 0.9, changefreq: "weekly" },
  ]
    .map(
      (page) => `
      <url>
        <loc>${page.loc}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>${page.changefreq}</changefreq>
        <priority>${page.priority}</priority>
      </url>
    `
    )
    .join("");

   // Homepage
  const homepage = `
    <url>
      <loc>${baseUrl}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>daily</changefreq>
      <priority>1.0</priority>
    </url>
  `;

  // Categories
  const categoryUrls = categories
    .map(
      (cat) => `
      <url>
        <loc>${baseUrl}/categories/${cat.id}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
      </url>
    `
    )
    .join("");

  // Products
  const productUrls = allProducts
    .map(
      (product) => `
      <url>
        <loc>${baseUrl}/products/${product.id}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
      </url>
    `
    )
    .join("");

  // Blogs
  const blogUrls = blogs
    .map(
      (blog) => `
      <url>
        <loc>${baseUrl}/blogs/${encodeURIComponent(blog.slug)}</loc>
        <lastmod>${
          new Date(blog.publishDate || blog.createdAt || Date.now()).toISOString()
        }</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.6</priority>
      </url>
    `
    )
   
 
  



  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${homepage}
      ${staticPages}
    ${categoryUrls}
    ${productUrls}
    ${blogUrls}
    


  </urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
