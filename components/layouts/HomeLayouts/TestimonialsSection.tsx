"use client";

import React, { useState, useEffect } from "react";
import { Box, Container, Typography, Stack, IconButton } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion, AnimatePresence } from "framer-motion";
import { AppColors } from "@/utils/enum";

interface TestimonialItem {
  code: string;
  avatar: string;
  name: string;
  frame: string;
  quote: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    code: "01",
    avatar: "/images/Testimonials/338453299_e035717e-a755-485a-86c7-c165a4f7bb80.jpg",
    name: "Karan Sharma",
    frame: "Classic Wayfarer · Zeiss Optics",
    quote:
      "The lens quality and fit exceeded my expectations. I can't imagine wearing anything else now.",
  },
  {
    code: "02",
    avatar: "/images/Testimonials/386984146_73cf8ac6-31c7-448b-aa3b-0840d9b313a7.jpg",
    name: "Rhea Kapoor",
    frame: "Oversized Square · Italian Acetate",
    quote:
      "Love the design and precision of the frames. They feel premium yet perfectly suited for daily wear.",
  },
  {
    code: "03",
    avatar: "/images/Testimonials/356307049_c84082ec-d429-4ddd-9e6d-b162ba88a5aa.jpg",
    name: "Aarav Malhotra",
    frame: "Premium Aviator · Beta-Titanium",
    quote:
      "The face-mapping consultation at Sector 120 completely changed how my glasses sit — featherlight from morning till night.",
  },
  {
    code: "04",
    avatar: "/images/Testimonials/354177227_4219872d-0389-4ebc-9db6-5ab30796bfdc.jpg",
    name: "Vikramaditya Patel",
    frame: "Modern Rectangle · BlueGuard",
    quote:
      "Quiet luxury in every detail. Zero glare on late-night drives and effortless comfort during long studio hours.",
  },
];

export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const handleStep = (dir: -1 | 1) => {
    setActiveIdx(
      (prev) => (prev + dir + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const current = TESTIMONIALS[activeIdx];

  return (
    <Box
      id="testimonials"
      component="section"
      sx={{
        backgroundColor: AppColors.PRIMARY,
        color: AppColors.TEXT_DARK,
        py: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
        borderTop: "1px solid rgba(17, 17, 17, 0.1)",
      }}
    >
      <Container maxWidth="lg">
        {/* Centered Header */}
        <Box
          sx={{
            textAlign: "center",
            maxWidth: 740,
            mx: "auto",
            mb: { xs: 6, md: 9 },
          }}
        >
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
            TESTIMONIALS
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "var(--font-serif)",
              fontSize: { xs: "36px", sm: "46px", md: "56px" },
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: AppColors.TEXT_DARK,
            }}
          >
            What Our Customers{" "}
            <Box component="span" sx={{ color: AppColors.ACCENT }}>
              See, Says It All
            </Box>
          </Typography>
        </Box>

        {/* Editorial Spotlight Quote Stage */}
        <Box
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          sx={{
            position: "relative",
            maxWidth: 920,
            mx: "auto",
            backgroundColor: AppColors.WHITE,
            border: "1px solid rgba(17, 17, 17, 0.12)",
            p: { xs: 3.5, sm: 5, md: 7 },
            boxShadow: "0 24px 56px rgba(17, 17, 17, 0.06)",
          }}
        >
          {/* Auto-Cycle Top Bronze Progress Line */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              backgroundColor: "rgba(17, 17, 17, 0.08)",
              overflow: "hidden",
            }}
          >
            <motion.div
              key={`${activeIdx}-${paused}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: paused ? 0.45 : 1 }}
              transition={{ duration: paused ? 0.2 : 4.5, ease: "linear" }}
              style={{
                height: "100%",
                width: "100%",
                transformOrigin: "left",
                backgroundColor: AppColors.ACCENT,
              }}
            />
          </Box>

          {/* Top Row: Oversized Quote Mark + Counter */}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              mb: { xs: 3, md: 4 },
            }}
          >
            <Typography
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "3.2rem", md: "4.2rem" },
                lineHeight: 0.6,
                color: AppColors.ACCENT,
                userSelect: "none",
              }}
            >
              &ldquo;
            </Typography>

            <Typography
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: "0.95rem",
                letterSpacing: "0.18em",
                color: AppColors.ACCENT,
              }}
            >
              {current.code} / 0{TESTIMONIALS.length}
            </Typography>
          </Stack>

          {/* Animated Quote */}
          <Box sx={{ minHeight: { xs: 140, sm: 130, md: 145 }, mb: { xs: 4, md: 5 } }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Typography
                  sx={{
                    fontFamily: "var(--font-serif)",
                    fontSize: { xs: "1.45rem", sm: "1.85rem", md: "2.25rem" },
                    lineHeight: 1.35,
                    color: AppColors.TEXT_DARK,
                    letterSpacing: "-0.01em",
                  }}
                >
                  &ldquo;{current.quote}&rdquo;
                </Typography>
              </motion.div>
            </AnimatePresence>
          </Box>

          {/* Bottom Row: Client Monogram + Controls */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            sx={{
              pt: 3,
              borderTop: "1px solid rgba(17, 17, 17, 0.1)",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.35 }}
              >
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      border: `1px solid ${AppColors.ACCENT}`,
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={current.avatar}
                      alt={current.name}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top",
                        display: "block",
                      }}
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.2rem",
                        color: AppColors.TEXT_DARK,
                        lineHeight: 1.2,
                      }}
                    >
                      {current.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "rgba(17, 17, 17, 0.58)",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        fontSize: "0.66rem",
                      }}
                    >
                      {current.frame}
                    </Typography>
                  </Box>
                </Stack>
              </motion.div>
            </AnimatePresence>

            <Stack direction="row" spacing={1}>
              <IconButton
                aria-label="Previous testimonial"
                onClick={() => handleStep(-1)}
                sx={{
                  borderRadius: 0,
                  border: "1px solid rgba(17, 17, 17, 0.2)",
                  color: AppColors.TEXT_DARK,
                  width: 42,
                  height: 42,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    backgroundColor: AppColors.TEXT_DARK,
                    color: AppColors.PRIMARY,
                    borderColor: AppColors.TEXT_DARK,
                  },
                }}
              >
                <ArrowBackIcon sx={{ fontSize: 17 }} />
              </IconButton>
              <IconButton
                aria-label="Next testimonial"
                onClick={() => handleStep(1)}
                sx={{
                  borderRadius: 0,
                  border: "1px solid rgba(17, 17, 17, 0.2)",
                  color: AppColors.TEXT_DARK,
                  width: 42,
                  height: 42,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    backgroundColor: AppColors.TEXT_DARK,
                    color: AppColors.PRIMARY,
                    borderColor: AppColors.TEXT_DARK,
                  },
                }}
              >
                <ArrowForwardIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
