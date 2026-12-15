"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import AppButton from "@/components/widgets/AppButton";
import { AppColors } from "@/utils/enum";

const STATS = [
  {
    number: 20,
    suffix: "+",
    code: "01",
    shortLabel: "Essentials",
    label: "Core Essentials Collection",
    detail: "Timeless everyday silhouettes engineered for balanced poise.",
    image: "/images/products/1.png",
  },
  {
    number: 38,
    suffix: "+",
    code: "02",
    shortLabel: "Silhouettes",
    label: "Signature Frame Styles",
    detail:
      "Architectural proportions across acetate, titanium, and mixed media.",
    image: "/images/products/2.png",
  },
  {
    number: 18,
    suffix: "+",
    code: "03",
    shortLabel: "Finishes",
    label: "Color & Finish Variations",
    detail:
      "Hand-polished tortoise, obsidian, ivory, and brushed metallic tones.",
    image: "/images/products/3.png",
  },
  {
    number: 8,
    suffix: "+",
    code: "04",
    shortLabel: "Materials",
    label: "Materials We Craft With",
    detail:
      "Cured Italian cellulose acetate, beta-titanium, and mineral glass.",
    image: "/images/products/4.png",
  },
];

function AnimatedCount({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (val) => setDisplay(Math.round(val)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function VisionSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeStat = STATS[activeIdx];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STATS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 160,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <Box
      id="about"
      component="section"
      sx={{
        backgroundColor: AppColors.PRIMARY,
        color: AppColors.TEXT_DARK,
        pt: { xs: 10, md: 15 },
        pb: { xs: 6, md: 8 },
        px: { xs: 2, md: 4 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 6, md: 8 }}
          sx={{ alignItems: "center", mb: { xs: 8, md: 11 } }}
        >
          {/* Left: Editorial Manifesto + Interactive Pillar Selector */}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: AppColors.ACCENT,
                  display: "block",
                  mb: 2,
                  letterSpacing: "0.26em",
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
                  fontSize: { xs: "2.35rem", sm: "2.95rem", md: "3.5rem" },
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  color: AppColors.TEXT_DARK,
                  mb: 3,
                }}
              >
                Eyewear is not an accessory. It&apos;s{" "}
                <Box
                  component="span"
                  sx={{ color: AppColors.ACCENT }}
                >
                  an identity.
                </Box>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "rgba(17, 17, 17, 0.72)",
                  fontSize: { xs: "0.95rem", md: "1rem" },
                  lineHeight: 1.85,
                  mb: 4,
                }}
              >
                Our mission is to redefine the eyewear experience through
                curated storytelling, precision optics, and design that inspires
                confidence across generations. From luxury couture pieces to
                everyday comfort and trend-forward styles, every Okkio journey
                is personalized, premium, and purpose-driven.
              </Typography>

              {/* Interactive 4-Pillar Index Strip */}
              <Grid
                container
                spacing={1.5}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                sx={{
                  mb: 4.5,
                  pt: 3,
                  borderTop: "1px solid rgba(17, 17, 17, 0.14)",
                }}
              >
                {STATS.map((stat, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <Grid key={stat.code} size={{ xs: 6, sm: 3 }}>
                      <Box
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => setActiveIdx(idx)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveIdx(idx);
                          }
                        }}
                        sx={{
                          cursor: "pointer",
                          width: "fit-content",
                          py: 1,
                          borderBottom: "2px solid",
                          borderColor: isActive
                            ? AppColors.ACCENT
                            : "transparent",
                          opacity: isActive ? 1 : 0.48,
                          transition: "all 0.3s ease",
                          "&:hover": { opacity: 1 },
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "var(--font-serif)",
                            fontSize: { xs: "1.6rem", md: "1.9rem" },
                            lineHeight: 1.1,
                            color: isActive
                              ? AppColors.ACCENT
                              : AppColors.TEXT_DARK,
                          }}
                        >
                          <AnimatedCount
                            target={stat.number}
                            suffix={stat.suffix}
                          />
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            display: "block",
                            color: AppColors.TEXT_DARK,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            fontSize: "0.64rem",
                            mt: 0.4,
                          }}
                        >
                          {stat.shortLabel}
                        </Typography>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>

              <AppButton
                variant="contained"
                href="#showcase"
                endIcon={<ArrowOutwardIcon sx={{ fontSize: 16 }} />}
                sx={{
                  backgroundColor: AppColors.TEXT_DARK,
                  color: AppColors.PRIMARY,
                  px: 4,
                  py: 1.5,
                  "&:hover": {
                    backgroundColor: "#2B2B2B",
                  },
                }}
              >
                Explore Collection
              </AppButton>
            </motion.div>
          </Grid>

          {/* Right: Luxury Editorial Arch Visual Stage */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => {
                handleMouseLeave();
                setIsPaused(false);
              }}
              sx={{ perspective: "1200px" }}
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: "220px 220px 0 0",
                    background:
                      "radial-gradient(circle at 50% 42%, #FAF8F4 0%, #E7DFD2 100%)",
                    border: "1px solid rgba(140, 111, 71, 0.28)",
                    pt: { xs: 6, md: 8 },
                    pb: { xs: 4, md: 5 },
                    px: { xs: 3, md: 5 },
                    mt: { md: -6 },
                    minHeight: { xs: 420, md: 540 },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "center",
                    boxShadow: "0 28px 60px rgba(17, 17, 17, 0.08)",
                  }}
                >
                  {/* Floating Eyewear Visual */}
                  <Box
                    sx={{
                      height: { xs: 190, md: 240 },
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                      my: 2,
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeStat.code}
                        src={activeStat.image}
                        alt={activeStat.label}
                        initial={{ opacity: 0, y: 18, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -14, scale: 0.94 }}
                        transition={{
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          maxWidth: "84%",
                          maxHeight: "100%",
                          objectFit: "contain",
                          filter:
                            "drop-shadow(0 20px 28px rgba(17, 17, 17, 0.18))",
                        }}
                      />
                    </AnimatePresence>
                  </Box>

                  {/* Bottom Floating Detail Card */}
                  <Box
                    sx={{
                      width: "100%",
                      p: { xs: 2.5, md: 3 },
                      backgroundColor: "rgba(255, 255, 255, 0.78)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(17, 17, 17, 0.1)",
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStat.code}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.32 }}
                      >
                        <Stack
                          direction="row"
                          spacing={2}
                          sx={{ alignItems: "baseline", mb: 0.5 }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "var(--font-serif)",
                              fontSize: { xs: "1.8rem", md: "2.2rem" },
                              color: AppColors.ACCENT,
                              lineHeight: 1,
                            }}
                          >
                            {activeStat.number}
                            {activeStat.suffix}
                          </Typography>
                          <Typography
                            variant="subtitle1"
                            sx={{
                              fontFamily: "var(--font-serif)",
                              fontSize: { xs: "1.1rem", md: "1.25rem" },
                              fontWeight: 500,
                              color: AppColors.TEXT_DARK,
                            }}
                          >
                            {activeStat.label}
                          </Typography>
                        </Stack>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "rgba(17, 17, 17, 0.7)",
                            fontSize: "0.84rem",
                            lineHeight: 1.65,
                          }}
                        >
                          {activeStat.detail}
                        </Typography>
                      </motion.div>
                    </AnimatePresence>
                  </Box>
                </Box>
              </motion.div>
            </Box>
          </Grid>
        </Grid>

        {/* Subtle Editorial Craft Ticker */}
        <Box
          sx={{
            pt: 3,
            borderTop: "1px solid rgba(17, 17, 17, 0.12)",
            overflow: "hidden",
          }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            style={{ display: "flex", width: "max-content", gap: "48px" }}
          >
            {[0, 1].map((dup) => (
              <Stack
                key={dup}
                direction="row"
                spacing={6}
                sx={{ alignItems: "center", pr: 6 }}
              >
                {[
                  "ITALIAN CELLULOSE ACETATE",
                  "JAPANESE BETA-TITANIUM",
                  "ZEISS MINERAL OPTICS",
                  "CUSTOM FACE-MAPPING",
                  "ARCHITECTURAL POISE",
                ].map((phrase) => (
                  <Typography
                    key={phrase}
                    variant="overline"
                    sx={{
                      color: "rgba(17, 17, 17, 0.48)",
                      letterSpacing: "0.24em",
                      fontSize: "0.66rem",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {phrase}
                  </Typography>
                ))}
              </Stack>
            ))}
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}
