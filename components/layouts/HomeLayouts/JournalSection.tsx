"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Dialog,
  IconButton,
} from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import CloseIcon from "@mui/icons-material/Close";
import AppButton from "@/components/widgets/AppButton";
import { AppColors } from "@/utils/enum";

interface Article {
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
}

const ARTICLES: Article[] = [
  {
    tag: "OPTICAL SCIENCE",
    readTime: "4 MIN READ",
    title: "Blue Light Glasses — Trend or Real Need?",
    excerpt:
      "Separating digital eye-strain myths from clinical Zeiss filter engineering for modern screen-heavy lifestyles.",
    image: "/images/products/2.png",
    content: [
      "With daily screen exposure exceeding eight hours for most professionals, digital visual fatigue has become a defining optical challenge.",
      "While generic tinted lenses offer minimal optical clarity, precision-coated Zeiss BlueGuard lenses attenuate high-energy visible blue light directly within the lens substrate — eliminating distracting purple reflections.",
      "Paired with a proper binocular refraction test at our Sector 120 atelier, blue-light optics reduce accommodative strain and preserve crisp contrast throughout evening hours.",
    ],
  },
  {
    tag: "DESIGN PHILOSOPHY",
    readTime: "5 MIN READ",
    title: "The New Luxury: Quiet, Confident, Minimal",
    excerpt:
      "Why discerning collectors are trading loud logos for architectural proportions, balanced weight, and tonal restraint.",
    image: "/images/products/3.png",
    content: [
      "True luxury rarely announces itself. Across Milan, Tokyo, and New Delhi, eyewear connoisseurs are gravitating toward frames defined by proportion, hinge integrity, and tactile finish rather than oversized monograms.",
      "Quiet luxury eyewear relies on millimetre-accurate bridge geometry and subtle bevels that catch light naturally — elevating your presence without competing with it.",
    ],
  },
  {
    tag: "MATERIALS",
    readTime: "4 MIN READ",
    title: "Japanese Titanium & Italian Acetate",
    excerpt:
      "Inside the two noble materials behind every House of Okkio frame — from cured cellulose blocks to featherlight alloys.",
    image: "/images/products/4.png",
    content: [
      "Italian cellulose acetate is derived from renewable cotton and wood pulp, cured for months so frames retain their lustre and never warp in humid climates.",
      "Japanese beta-titanium, by contrast, delivers extraordinary tensile strength at nearly half the weight of stainless steel — ideal for minimalist rimless and wireframe silhouettes.",
    ],
  },
];

export default function JournalSection() {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  return (
    <Box
      id="journal"
      component="section"
      sx={{
        backgroundColor: "#FAF8F4",
        color: AppColors.TEXT_DARK,
        py: { xs: 10, md: 15 },
        px: { xs: 2, md: 4 },
        borderTop: "1px solid rgba(17, 17, 17, 0.1)",
      }}
    >
      <Container maxWidth="lg">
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
                letterSpacing: "0.24em",
                fontWeight: 600,
              }}
            >
              THE OKKIO JOURNAL
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "2.3rem", sm: "2.9rem", md: "3.5rem" },
                lineHeight: 1.04,
                color: AppColors.TEXT_DARK,
              }}
            >
              Notes on Vision &amp; Craft
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              maxWidth: 380,
              color: "rgba(17, 17, 17, 0.68)",
              lineHeight: 1.75,
            }}
          >
            Perspectives on optical science, material provenance, and the
            evolving language of personal style.
          </Typography>
        </Stack>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {ARTICLES.map((article) => (
            <Grid key={article.title} size={{ xs: 12, md: 4 }}>
              <Box
                onClick={() => setActiveArticle(article)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveArticle(article);
                  }
                }}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  border: "1px solid rgba(17, 17, 17, 0.12)",
                  backgroundColor: AppColors.WHITE,
                  cursor: "pointer",
                  transition: "all 0.35s ease",
                  "&:hover": {
                    borderColor: AppColors.ACCENT,
                    transform: "translateY(-4px)",
                    boxShadow: "0 16px 36px rgba(17, 17, 17, 0.06)",
                  },
                }}
              >
                <Box>
                  <Box
                    sx={{
                      height: 190,
                      backgroundColor: "#EFECE4",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 3,
                      borderBottom: "1px solid rgba(17, 17, 17, 0.08)",
                    }}
                  >
                    <Box
                      component="img"
                      src={article.image}
                      alt={article.title}
                      sx={{
                        maxWidth: "75%",
                        maxHeight: "75%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>
                  <Box sx={{ p: 3 }}>
                    <Stack
                      direction="row"
                      sx={{ justifyContent: "space-between", mb: 1.5 }}
                    >
                      <Typography
                        variant="overline"
                        sx={{ color: AppColors.ACCENT, fontSize: "0.64rem" }}
                      >
                        {article.tag}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "rgba(17, 17, 17, 0.5)",
                          fontSize: "0.68rem",
                        }}
                      >
                        {article.readTime}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="h5"
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.45rem",
                        lineHeight: 1.25,
                        mb: 1.5,
                        color: AppColors.TEXT_DARK,
                      }}
                    >
                      {article.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "rgba(17, 17, 17, 0.68)",
                        lineHeight: 1.7,
                        fontSize: "0.86rem",
                      }}
                    >
                      {article.excerpt}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ px: 3, pb: 3 }}>
                  <AppButton
                    variant="text"
                    endIcon={<ArrowOutwardIcon sx={{ fontSize: 15 }} />}
                    sx={{
                      px: 0,
                      color: AppColors.ACCENT,
                      fontSize: "0.72rem",
                      "&:hover": { backgroundColor: "transparent", opacity: 0.8 },
                    }}
                  >
                    Read Article
                  </AppButton>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Article Reader Dialog */}
      <Dialog
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: "#FAF8F4",
              color: AppColors.TEXT_DARK,
              border: "1px solid rgba(17, 17, 17, 0.16)",
              borderRadius: 0,
              p: { xs: 3, md: 4 },
            },
          },
        }}
      >
        {activeArticle && (
          <Box>
            <IconButton
              aria-label="Close article"
              onClick={() => setActiveArticle(null)}
              sx={{
                position: "absolute",
                top: 12,
                right: 12,
                color: AppColors.TEXT_DARK,
              }}
            >
              <CloseIcon />
            </IconButton>
            <Typography
              variant="overline"
              sx={{ color: AppColors.ACCENT, display: "block", mb: 1 }}
            >
              {activeArticle.tag} · {activeArticle.readTime}
            </Typography>
            <Typography
              variant="h4"
              sx={{ fontFamily: "var(--font-serif)", mb: 3 }}
            >
              {activeArticle.title}
            </Typography>
            <Stack spacing={2}>
              {activeArticle.content.map((para, i) => (
                <Typography
                  key={i}
                  variant="body1"
                  sx={{
                    color: "rgba(17, 17, 17, 0.78)",
                    lineHeight: 1.85,
                    fontSize: "0.96rem",
                  }}
                >
                  {para}
                </Typography>
              ))}
            </Stack>
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
