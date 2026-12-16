import React from "react";
import type { Metadata } from "next";
import { Box } from "@mui/material";
import Header from "@/components/widgets/Header";
import Footer from "@/components/widgets/Footer";
import BlogListClient from "@/components/layouts/BlogLayouts/BlogListClient";
import { BLOG_POSTS } from "@/assets/data/blogs";

export const metadata: Metadata = {
  title: "Blog | House of Okkio",
  description:
    "Editorial essays on optical engineering, quiet luxury eyewear, and craftsmanship from House of Okkio.",
};

export default function BlogPage() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <BlogListClient posts={BLOG_POSTS} />
      </Box>
      <Footer />
    </Box>
  );
}
