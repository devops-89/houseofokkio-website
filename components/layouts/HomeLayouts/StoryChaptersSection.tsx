"use client";

import React from "react";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";

const CHAPTERS = [
  {
    number: "01",
    title: "Material",
    subtitle: "Italian Acetate & Tactile Heritage",
    body: "Cured cellulose acetates, rich tortoiseshell depth, and hand-tumbled finishes that warm naturally to the contours of your face.",
    image: "/images/products/product1.png",
  },
  {
    number: "02",
    title: "Precision",
    subtitle: "Architectural Balance & Optics",
    body: "Weight-calibrated titanium bridges, five-barrel hinges, and Zeiss mineral glass optics engineered for effortless all-day poise.",
    image: "/images/products/product4.png",
  },
  {
    number: "03",
    title: "Expression",
    subtitle: "Quiet Luxury & Human Touch",
    body: "Understated silhouettes designed for presence without noise — framing individuality with confidence across every generation.",
    image: "/images/products/product5.png",
  },
];

export default function StoryChaptersSection() {
  return (
    <Box
      id="story"
      component="section"
      sx={{
        backgroundColor: "#F4F1EA",
        color: "#111111",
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
            mb: { xs: 6, md: 9 },
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{
                color: "#8C6F47",
                display: "block",
                mb: 1.5,
                letterSpacing: "0.24em",
                fontWeight: 600,
              }}
            >
              OUR VISION & CHAPTERS
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "2.3rem", sm: "2.9rem", md: "3.5rem" },
                lineHeight: 1.04,
                color: "#111111",
              }}
            >
              The Language of Eyewear
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              maxWidth: 400,
              color: "rgba(17, 17, 17, 0.7)",
              lineHeight: 1.75,
            }}
          >
            Where vision meets expression — three foundational pillars that
            guide every frame curated inside House of Okkio.
          </Typography>
        </Stack>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {CHAPTERS.map((chapter, idx) => (
            <Grid key={chapter.number} size={{ xs: 12, md: 4 }}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ height: "100%" }}
              >
                <Box
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    border: "1px solid rgba(17, 17, 17, 0.14)",
                    backgroundColor: "#FAF8F4",
                    p: { xs: 3, md: 4 },
                    transition: "all 0.35s ease",
                    "&:hover": {
                      borderColor: "#111111",
                      transform: "translateY(-4px)",
                    },
                  }}
                >
                  <Box>
                    <Stack
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 3,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "2.2rem",
                          color: "#8C6F47",
                          lineHeight: 1,
                        }}
                      >
                        {chapter.number}
                      </Typography>
                      <Typography
                        variant="overline"
                        sx={{
                          color: "rgba(17, 17, 17, 0.5)",
                          fontSize: "0.65rem",
                          letterSpacing: "0.2em",
                        }}
                      >
                        CHAPTER {chapter.number}
                      </Typography>
                    </Stack>

                    <Box
                      sx={{
                        height: 170,
                        mb: 3,
                        backgroundColor: "#EFECE4",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        p: 2,
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        component="img"
                        src={chapter.image}
                        alt={chapter.title}
                        sx={{
                          maxWidth: "85%",
                          maxHeight: "85%",
                          objectFit: "contain",
                          filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.16))",
                        }}
                      />
                    </Box>

                    <Typography
                      variant="h4"
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.9rem",
                        color: "#111111",
                        mb: 0.5,
                      }}
                    >
                      {chapter.title}
                    </Typography>
                    <Typography
                      variant="overline"
                      sx={{
                        color: "#8C6F47",
                        fontSize: "0.68rem",
                        letterSpacing: "0.16em",
                        display: "block",
                        mb: 1.5,
                      }}
                    >
                      {chapter.subtitle}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "rgba(17, 17, 17, 0.72)",
                        lineHeight: 1.8,
                        fontSize: "0.9rem",
                      }}
                    >
                      {chapter.body}
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
