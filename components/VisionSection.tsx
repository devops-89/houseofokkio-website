"use client";

import React from "react";
import { Box, Container, Grid, Typography, Stack, Button } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

const STATS = [
  {
    value: "20+",
    label: "Core Essentials Collection",
    detail: "Timeless everyday silhouettes engineered for balanced poise.",
  },
  {
    value: "38+",
    label: "Signature Frame Styles",
    detail: "Architectural proportions across acetate, titanium, and mixed media.",
  },
  {
    value: "18+",
    label: "Color & Finish Variations",
    detail: "Hand-polished tortoise, obsidian, ivory, and brushed metallic tones.",
  },
  {
    value: "8+",
    label: "Materials We Craft With",
    detail: "Cured Italian cellulose acetate, beta-titanium, and mineral glass.",
  },
];

export default function VisionSection() {
  return (
    <Box
      id="about"
      component="section"
      sx={{
        backgroundColor: "#F4F1EA",
        color: "#111111",
        py: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 10 }} sx={{ alignItems: "center" }}>
          {/* Left: Oversized Editorial Manifesto */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#8C6F47",
                display: "block",
                mb: 2,
                letterSpacing: "0.24em",
                fontWeight: 600,
              }}
            >
              THE OKKIO MANIFESTO
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontWeight: 400,
                fontSize: { xs: "2.3rem", sm: "2.9rem", md: "3.4rem" },
                lineHeight: 1.04,
                letterSpacing: "-0.02em",
                color: "#111111",
                mb: 3,
              }}
            >
              Eyewear is not an accessory. It&apos;s an identity.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(17, 17, 17, 0.72)",
                fontSize: { xs: "0.95rem", md: "1.02rem" },
                lineHeight: 1.85,
                mb: 4,
              }}
            >
              Our mission is to redefine the eyewear experience through curated
              storytelling, precision optics, and design that inspires
              confidence across generations. From luxury couture pieces to
              everyday comfort and trend-forward styles, every Okkio journey is
              personalized, premium, and purpose-driven.
            </Typography>
            <Button
              variant="contained"
              href="#showcase"
              endIcon={<ArrowOutwardIcon sx={{ fontSize: 16 }} />}
              sx={{
                backgroundColor: "#111111",
                color: "#F4F1EA",
                px: 4,
                py: 1.5,
                "&:hover": {
                  backgroundColor: "#2B2B2B",
                },
              }}
            >
              Explore Collection
            </Button>
          </Grid>

          {/* Right: Vertical Hairline Stat Rows */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ borderTop: "1px solid rgba(17, 17, 17, 0.16)" }}>
              {STATS.map((stat) => (
                <Box
                  key={stat.label}
                  sx={{
                    py: { xs: 2.5, md: 3.2 },
                    borderBottom: "1px solid rgba(17, 17, 17, 0.16)",
                    transition: "padding-left 0.3s ease",
                    "&:hover": {
                      pl: 1.5,
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={3}
                    sx={{ alignItems: "baseline" }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontWeight: 500,
                        fontSize: { xs: "2rem", md: "2.6rem" },
                        lineHeight: 1,
                        color: "#111111",
                        minWidth: { xs: 72, md: 92 },
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 600,
                          fontSize: { xs: "0.95rem", md: "1.05rem" },
                          color: "#111111",
                          mb: 0.4,
                        }}
                      >
                        {stat.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "rgba(17, 17, 17, 0.65)",
                          fontSize: "0.85rem",
                        }}
                      >
                        {stat.detail}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
