"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { motion, AnimatePresence } from "framer-motion";
import AppButton from "@/components/widgets/AppButton";
import { AppColors } from "@/utils/enum";
import { getLatestBlogs } from "@/assets/data/blogs";

export default function JournalSection() {
  const posts = getLatestBlogs(3);
  const [activeIdx, setActiveIdx] = useState(0);

  if (!posts.length) return null;
  const activePost = posts[activeIdx] || posts[0];

  return (
    <Box
      id="journal"
      component="section"
      sx={{
        backgroundColor: AppColors.BACKGROUND,
        color: AppColors.PRIMARY,
        py: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "flex-end" },
            mb: { xs: 6, md: 8 },
          }}
        >
          <Box>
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
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "36px", sm: "46px", md: "56px" },
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: AppColors.PRIMARY,
              }}
            >
              See Our{" "}
              <Box component="span" sx={{ color: AppColors.ACCENT }}>
                Latest Blog
              </Box>
            </Typography>
          </Box>

          <AppButton
            component={Link}
            href="/blog"
            endIcon={<ArrowOutwardIcon sx={{ fontSize: 16 }} />}
          >
            See More
          </AppButton>
        </Stack>

        {/* Interactive Split Stage */}
        <Grid container spacing={{ xs: 5, md: 7 }} sx={{ alignItems: "stretch" }}>
          {/* Left: Interactive Headline Index */}
          <Grid size={{ xs: 12, md: 5.5 }}>
            <Box
              sx={{
                borderTop: "1px solid rgba(255, 255, 255, 0.12)",
              }}
            >
              {posts.map((post, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <Box
                    key={post.slug}
                    component={Link}
                    href={`/blog/${post.slug}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    sx={{
                      position: "relative",
                      display: "block",
                      py: { xs: 3, md: 3.5 },
                      pl: { xs: 2, md: 3 },
                      pr: 1,
                      borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                      textDecoration: "none",
                      color: "inherit",
                      transform: isActive ? "translateX(8px)" : "translateX(0)",
                      transition:
                        "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease",
                      borderBottomColor: isActive
                        ? "rgba(191, 155, 108, 0.55)"
                        : "rgba(255, 255, 255, 0.12)",
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "2px",
                        backgroundColor: AppColors.ACCENT,
                        transform: isActive ? "scaleY(1)" : "scaleY(0)",
                        transformOrigin: "top",
                        transition:
                          "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                      },
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{ alignItems: "center", mb: 1 }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.72rem",
                          letterSpacing: "0.2em",
                          color: isActive
                            ? AppColors.ACCENT
                            : "rgba(244, 241, 234, 0.4)",
                          fontWeight: 600,
                          transition: "color 0.3s ease",
                        }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.68rem",
                          letterSpacing: "0.16em",
                          color: isActive
                            ? "rgba(244, 241, 234, 0.78)"
                            : "rgba(244, 241, 234, 0.42)",
                          fontWeight: 600,
                          transition: "color 0.3s ease",
                        }}
                      >
                        {post.tag}
                      </Typography>
                    </Stack>

                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "var(--font-serif)",
                          fontSize: { xs: "1.35rem", md: "1.65rem" },
                          lineHeight: 1.25,
                          color: isActive
                            ? AppColors.PRIMARY
                            : "rgba(244, 241, 234, 0.58)",
                          transition: "color 0.3s ease",
                        }}
                      >
                        {post.title}
                      </Typography>

                      <ArrowOutwardIcon
                        sx={{
                          fontSize: 18,
                          mt: 0.5,
                          flexShrink: 0,
                          color: isActive
                            ? AppColors.ACCENT
                            : "rgba(244, 241, 234, 0.28)",
                          transform: isActive
                            ? "translate(2px, -2px)"
                            : "translate(0, 0)",
                          transition:
                            "color 0.3s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      />
                    </Stack>

                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        letterSpacing: "0.14em",
                        color: "rgba(244, 241, 234, 0.4)",
                        mt: 1.25,
                      }}
                    >
                      {post.date} · {post.readTime}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Grid>

          {/* Right: Live Editorial Preview Stage */}
          <Grid size={{ xs: 12, md: 6.5 }} sx={{ display: "flex" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activePost.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: "100%", height: "100%", display: "flex" }}
              >
                <Box
                  component={Link}
                  href={`/blog/${activePost.slug}`}
                  sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    height: "100%",
                    textDecoration: "none",
                    color: "inherit",
                    backgroundColor: AppColors.SURFACE,
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    transition:
                      "border-color 0.35s ease, box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    "&:hover": {
                      borderColor: "rgba(191, 155, 108, 0.5)",
                      boxShadow: "0 24px 48px rgba(0, 0, 0, 0.45)",
                    },
                    "&:hover .stage-img": {
                      transform: "scale(1.04)",
                    },
                    "&:hover .stage-arrow": {
                      transform: "translate(3px, -3px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      flexGrow: 1,
                      minHeight: { xs: 240, sm: 280, md: 300 },
                      overflow: "hidden",
                      backgroundColor: "#111110",
                    }}
                  >
                    <Box
                      component="img"
                      src={activePost.image}
                      alt={activePost.title}
                      className="stage-img"
                      sx={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transition:
                          "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                  </Box>

                  <Box sx={{ p: { xs: 3, md: 4 } }}>
                    <Typography
                      sx={{
                        fontSize: { xs: "15px", md: "16px" },
                        lineHeight: 1.65,
                        color: "rgba(244, 241, 234, 0.78)",
                        mb: 2.5,
                      }}
                    >
                      {activePost.excerpt}
                    </Typography>

                    <Stack
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={0.8}
                        sx={{
                          alignItems: "center",
                          color: AppColors.ACCENT,
                          fontSize: "0.75rem",
                          letterSpacing: "0.2em",
                          fontWeight: 600,
                        }}
                      >
                        <span>READ FULL ESSAY</span>
                        <ArrowOutwardIcon
                          className="stage-arrow"
                          sx={{
                            fontSize: 15,
                            transition:
                              "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        />
                      </Stack>

                      <Typography
                        sx={{
                          fontSize: "0.72rem",
                          letterSpacing: "0.18em",
                          color: "rgba(244, 241, 234, 0.45)",
                        }}
                      >
                        {String(activeIdx + 1).padStart(2, "0")} /{" "}
                        {String(posts.length).padStart(2, "0")}
                      </Typography>
                    </Stack>
                  </Box>
                </Box>
              </motion.div>
            </AnimatePresence>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
