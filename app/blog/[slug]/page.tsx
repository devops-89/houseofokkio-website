import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import Header from "@/components/widgets/Header";
import Footer from "@/components/widgets/Footer";
import { AppColors } from "@/utils/enum";
import { BLOG_POSTS, getBlogBySlug, getRelatedBlogs } from "@/assets/data/blogs";
//sadfghjfdrfeds
interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found | House of Okkio" };
  return {
    title: `${post.title} | House of Okkio`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedBlogs(post.slug, 2);

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <Box
        component="main"
        sx={{ flexGrow: 1, backgroundColor: AppColors.BACKGROUND }}
      >
        <Box
          component="section"
          sx={{
            backgroundColor: AppColors.BACKGROUND,
            color: AppColors.PRIMARY,
            pt: { xs: 15, md: 19 },
            pb: { xs: 10, md: 16 },
            px: { xs: 2, md: 4 },
          }}
        >
        <Container maxWidth="md">
          {/* Back Link */}
          <Link href="/blog" style={{ textDecoration: "none" }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                color: "rgba(244, 241, 234, 0.65)",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                mb: 4,
                transition: "color 0.25s ease",
                "&:hover": { color: AppColors.ACCENT },
              }}
            >
              <ArrowBackIcon sx={{ fontSize: 15 }} />
              <span>BACK TO BLOG</span>
            </Box>
          </Link>

          {/* Meta */}
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", mb: 2, flexWrap: "wrap" }}
          >
            <Typography
              sx={{
                fontSize: "0.72rem",
                letterSpacing: "0.22em",
                color: AppColors.ACCENT,
                fontWeight: 600,
              }}
            >
              {post.tag}
            </Typography>
            <Typography sx={{ color: "rgba(244, 241, 234, 0.35)" }}>·</Typography>
            <Typography
              sx={{
                fontSize: "0.72rem",
                letterSpacing: "0.16em",
                color: "rgba(244, 241, 234, 0.55)",
              }}
            >
              {post.date}
            </Typography>
            <Typography sx={{ color: "rgba(244, 241, 234, 0.35)" }}>·</Typography>
            <Typography
              sx={{
                fontSize: "0.72rem",
                letterSpacing: "0.16em",
                color: "rgba(244, 241, 234, 0.55)",
              }}
            >
              {post.readTime}
            </Typography>
          </Stack>

          {/* Title */}
          <Typography
            variant="h1"
            sx={{
              fontFamily: "var(--font-serif)",
              fontSize: { xs: "34px", sm: "44px", md: "52px" },
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: AppColors.PRIMARY,
              mb: 3,
            }}
          >
            {post.title}
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "16px", md: "18px" },
              lineHeight: 1.65,
              color: "rgba(244, 241, 234, 0.72)",
              mb: 5,
            }}
          >
            {post.excerpt}
          </Typography>

          {/* Cover Image */}
          <Box
            sx={{
              height: { xs: 240, sm: 340, md: 420 },
              overflow: "hidden",
              backgroundColor: AppColors.SURFACE,
              border: "1px solid rgba(255, 255, 255, 0.08)",
              mb: 6,
            }}
          >
            <Box
              component="img"
              src={post.image}
              alt={post.title}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </Box>

          {/* Article Body */}
          <Stack spacing={3.5} sx={{ mb: 8 }}>
            {post.content.map((paragraph, index) => (
              <Typography
                key={index}
                sx={{
                  fontSize: { xs: "16px", md: "17px" },
                  lineHeight: 1.85,
                  color: "rgba(244, 241, 234, 0.86)",
                }}
              >
                {paragraph}
              </Typography>
            ))}
          </Stack>

          {/* Author Sign-off */}
          <Box
            sx={{
              py: 3,
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              mb: { xs: 8, md: 10 },
            }}
          >
            <Typography
              sx={{
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                color: "rgba(244, 241, 234, 0.45)",
                mb: 0.5,
              }}
            >
              WRITTEN BY
            </Typography>
            <Typography
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.15rem",
                color: AppColors.ACCENT,
              }}
            >
              {post.author}
            </Typography>
          </Box>

          {/* Related Articles */}
          {related.length > 0 && (
            <Box>
              <Typography
                variant="overline"
                sx={{
                  color: AppColors.ACCENT,
                  display: "block",
                  mb: 3,
                  letterSpacing: "0.24em",
                  fontWeight: 600,
                }}
              >
                CONTINUE READING
              </Typography>

              <Grid container spacing={3}>
                {related.map((item) => (
                  <Grid key={item.slug} size={{ xs: 12, sm: 6 }}>
                    <Link
                      href={`/blog/${item.slug}`}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      <Box
                        sx={{
                          display: "block",
                          p: 3,
                          backgroundColor: AppColors.SURFACE,
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          transition: "border-color 0.3s ease",
                          "&:hover": {
                            borderColor: "rgba(191, 155, 108, 0.45)",
                          },
                          "&:hover .related-title": {
                            color: AppColors.ACCENT,
                          },
                        }}
                      >
                      <Typography
                        sx={{
                          fontSize: "0.68rem",
                          letterSpacing: "0.18em",
                          color: AppColors.ACCENT,
                          fontWeight: 600,
                          mb: 1,
                        }}
                      >
                        {item.tag}
                      </Typography>
                      <Typography
                        className="related-title"
                        sx={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "1.25rem",
                          lineHeight: 1.3,
                          color: AppColors.PRIMARY,
                          mb: 2,
                          transition: "color 0.3s ease",
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={0.75}
                        sx={{
                          alignItems: "center",
                          color: "rgba(244, 241, 234, 0.65)",
                          fontSize: "0.7rem",
                          letterSpacing: "0.16em",
                        }}
                      >
                        <span>READ ARTICLE</span>
                        <ArrowOutwardIcon sx={{ fontSize: 13 }} />
                      </Stack>
                      </Box>
                    </Link>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Container>
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}
