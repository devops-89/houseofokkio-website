"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { motion } from "framer-motion";
import { AppColors } from "@/utils/enum";
import { BlogPost } from "@/assets/data/blogs";

interface BlogListClientProps {
  posts: BlogPost[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const [activeTag, setActiveTag] = useState<string>("ALL");

  const tags = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.tag)));
    return ["ALL", ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    if (activeTag === "ALL") return posts;
    return posts.filter((p) => p.tag === activeTag);
  }, [posts, activeTag]);

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: AppColors.BACKGROUND,
        color: AppColors.PRIMARY,
        pt: { xs: 16, md: 20 },
        pb: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
        minHeight: "80vh",
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ maxWidth: 680, mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="overline"
            sx={{
              color: AppColors.ACCENT,
              display: "block",
              mb: 1.5,
              letterSpacing: "0.26em",
              fontWeight: 600,
            }}
          >
            OUR BLOG
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontFamily: "var(--font-serif)",
              fontSize: { xs: "36px", sm: "46px", md: "56px" },
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: AppColors.PRIMARY,
              mb: 2,
            }}
          >
            Perspectives on{" "}
            <Box component="span" sx={{ color: AppColors.ACCENT }}>
              Craft &amp; Vision
            </Box>
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "15px", md: "16px" },
              lineHeight: 1.7,
              color: "rgba(244, 241, 234, 0.7)",
            }}
          >
            Editorial essays on optical engineering, quiet luxury silhouettes,
            and frame architecture from our Sector 120 atelier.
          </Typography>
        </Box>

        {/* Category Filter Tabs */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            flexWrap: "wrap",
            gap: 1.5,
            mb: { xs: 4, md: 6 },
            pb: 3,
            borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          {tags.map((tag) => {
            const active = activeTag === tag;
            return (
              <Box
                key={tag}
                component="button"
                type="button"
                onClick={() => setActiveTag(tag)}
                sx={{
                  px: 2.25,
                  py: 1,
                  border: "1px solid",
                  borderColor: active
                    ? AppColors.ACCENT
                    : "rgba(255, 255, 255, 0.16)",
                  backgroundColor: active ? AppColors.ACCENT : "transparent",
                  color: active ? AppColors.BACKGROUND : AppColors.PRIMARY,
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.18em",
                  fontWeight: 600,
                  cursor: "pointer",
                  outline: "none",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: AppColors.ACCENT,
                  },
                }}
              >
                {tag}
              </Box>
            );
          })}
        </Stack>

        {/* Wide Editorial Index Rows */}
        <Box>
          {filtered.map((post, idx) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Box
                component={Link}
                href={`/blog/${post.slug}`}
                sx={{
                  position: "relative",
                  display: "block",
                  py: { xs: 4, md: 5 },
                  pl: { xs: 0, md: 3 },
                  borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                  textDecoration: "none",
                  color: "inherit",
                  transition:
                    "border-color 0.35s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "2px",
                    backgroundColor: AppColors.ACCENT,
                    transform: "scaleY(0)",
                    transformOrigin: "top",
                    transition:
                      "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  },
                  "&:hover": {
                    borderBottomColor: AppColors.ACCENT,
                    transform: "translateX(6px)",
                  },
                  "&:hover::before": {
                    transform: "scaleY(1)",
                  },
                  "&:hover .editorial-title": {
                    color: AppColors.ACCENT,
                  },
                  "&:hover .editorial-img": {
                    transform: "scale(1.06) translateY(-3px)",
                  },
                  "&:hover .editorial-sheen": {
                    transform: "translateX(120%) skewX(-18deg)",
                  },
                  "&:hover .editorial-arrow": {
                    transform: "translate(3px, -3px)",
                  },
                }}
              >
                <Grid
                  container
                  spacing={{ xs: 3, md: 5 }}
                  sx={{ alignItems: "center" }}
                >
                  {/* Left: Oversized Index + Tag + Date */}
                  <Grid size={{ xs: 12, md: 2.5 }}>
                    <Typography
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: { xs: "2rem", md: "2.75rem" },
                        lineHeight: 1,
                        color: AppColors.ACCENT,
                        mb: 1.5,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        letterSpacing: "0.18em",
                        color: "rgba(244, 241, 234, 0.78)",
                        fontWeight: 600,
                        mb: 0.5,
                      }}
                    >
                      {post.tag}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        letterSpacing: "0.14em",
                        color: "rgba(244, 241, 234, 0.45)",
                      }}
                    >
                      {post.date} · {post.readTime}
                    </Typography>
                  </Grid>

                  {/* Center: Headline + Excerpt + CTA */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Typography
                      className="editorial-title"
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: { xs: "1.6rem", sm: "1.85rem", md: "2.1rem" },
                        lineHeight: 1.18,
                        letterSpacing: "-0.015em",
                        color: AppColors.PRIMARY,
                        mb: 1.5,
                        transition: "color 0.3s ease",
                      }}
                    >
                      {post.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: "15px", md: "15.5px" },
                        lineHeight: 1.65,
                        color: "rgba(244, 241, 234, 0.65)",
                        mb: 2.5,
                        maxWidth: 520,
                      }}
                    >
                      {post.excerpt}
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={0.8}
                      sx={{
                        alignItems: "center",
                        color: AppColors.ACCENT,
                        fontSize: "0.72rem",
                        letterSpacing: "0.2em",
                        fontWeight: 600,
                      }}
                    >
                      <span>READ ESSAY</span>
                      <ArrowOutwardIcon
                        className="editorial-arrow"
                        sx={{
                          fontSize: 15,
                          transition:
                            "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      />
                    </Stack>
                  </Grid>

                  {/* Right: Studio Frame Preview */}
                  <Grid size={{ xs: 12, md: 3.5 }}>
                    <Box
                      sx={{
                        position: "relative",
                        height: { xs: 180, md: 170 },
                        overflow: "hidden",
                        backgroundColor: "#111110",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <Box
                        component="img"
                        src={post.image}
                        alt={post.title}
                        className="editorial-img"
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                          transition:
                            "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      />
                      <Box
                        className="editorial-sheen"
                        sx={{
                          position: "absolute",
                          inset: 0,
                          width: "55%",
                          background:
                            "linear-gradient(90deg, transparent 0%, rgba(191, 155, 108, 0.14) 50%, transparent 100%)",
                          transform: "translateX(-140%) skewX(-18deg)",
                          transition:
                            "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
                          pointerEvents: "none",
                        }}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
