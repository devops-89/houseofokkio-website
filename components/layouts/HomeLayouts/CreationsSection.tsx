"use client";

import React, { useState, useEffect, useRef } from "react";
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
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import AppButton from "@/components/widgets/AppButton";
import { AppColors } from "@/utils/enum";

interface CreationItem {
  id: string;
  code: string;
  brand: string;
  watermark: string;
  craft: string;
  origin: string;
  title: string;
  tagline: string;
  story: string;
  images: string[];
  stageBg: string;
}

const CREATIONS: CreationItem[] = [
  {
    id: "dolce-gabbana",
    code: "01",
    brand: "Dolce & Gabbana",
    watermark: "DOLCE",
    craft: "Sculpted Acetate",
    origin: "Milan, Italy",
    title: "The Essence of Dolce & Gabbana",
    tagline: "Sicilian opulence meets sculpted Italian acetate.",
    story:
      "Celebrating bold Mediterranean heritage through rich tortoiseshell depth, gilded temple emblems, and dramatic couture proportions.",
    images: ["/images/products/1.png", "/images/products/product1.png"],
    stageBg:
      "radial-gradient(circle at 50% 48%, rgba(244, 236, 224, 0.28) 0%, rgba(200, 176, 138, 0.14) 36%, #0D0C0B 78%)",
  },
  {
    id: "prada",
    code: "02",
    brand: "Prada",
    watermark: "PRADA",
    craft: "Beveled Geometry",
    origin: "Milan, Italy",
    title: "The Iconic Essence of Prada",
    tagline: "Sharp beveled geometry and avant-garde restraint.",
    story:
      "Clean architectural lines meet experimental minimalism — engineered for effortless poise and unmistakable Milanese presence.",
    images: ["/images/products/2.png", "/images/products/product2.jpeg"],
    stageBg:
      "radial-gradient(circle at 50% 48%, rgba(226, 236, 244, 0.28) 0%, rgba(145, 172, 192, 0.14) 36%, #0B0D0F 78%)",
  },
  {
    id: "porsche-design",
    code: "03",
    brand: "Porsche Design",
    watermark: "PORSCHE",
    craft: "Beta-Titanium",
    origin: "Stuttgart, Germany",
    title: "The Power of Porsche Design",
    tagline: "Aerodynamic titanium precision and pure function.",
    story:
      "Born from motorsport engineering — featherlight beta-titanium frames with zero-compromise optical balance and tension.",
    images: ["/images/products/3.png", "/images/products/product4.png"],
    stageBg:
      "radial-gradient(circle at 50% 48%, rgba(232, 240, 234, 0.28) 0%, rgba(160, 182, 168, 0.14) 36%, #0B0D0C 78%)",
  },
  {
    id: "dior",
    code: "04",
    brand: "Dior",
    watermark: "DIOR",
    craft: "Couture Metal",
    origin: "Paris, France",
    title: "The Signature Allure of Dior",
    tagline: "Parisian haute couture sculpted in ultra-light metal.",
    story:
      "Refined Cannage-inspired detailing and luminous mineral tints that balance architectural strength with effortless grace.",
    images: ["/images/products/4.png", "/images/products/product5.png"],
    stageBg:
      "radial-gradient(circle at 50% 48%, rgba(242, 230, 236, 0.28) 0%, rgba(190, 158, 172, 0.14) 36%, #0C0A0B 78%)",
  },
];

function CreationCard({
  item,
  delay = 0,
  onSelect,
}: {
  item: CreationItem;
  delay?: number;
  onSelect: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    if (paused || item.images.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % item.images.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [paused, item.images.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, clipPath: "inset(8% 0% 8% 0%)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: "1100px" }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <Box
          onClick={onSelect}
          onMouseEnter={() => setPaused(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect();
            }
          }}
          sx={{
            position: "relative",
            cursor: "pointer",
            border: "1px solid rgba(244, 241, 234, 0.14)",
            backgroundColor: "#0E0E0E",
            overflow: "hidden",
            boxShadow: "0 24px 54px rgba(0, 0, 0, 0.55)",
            transition: "border-color 0.35s ease, box-shadow 0.4s ease",
            "&:hover": {
              borderColor: AppColors.SECONDARY,
              boxShadow: "0 30px 68px rgba(0, 0, 0, 0.8)",
            },
            "&:hover .creation-img": {
              transform: "scale(1.06)",
            },
            "&:hover .creation-watermark": {
              transform: "scale(1.04) translateY(-3px)",
              opacity: 0.1,
            },
            "&:hover .creation-craft": {
              opacity: 1,
              transform: "translateY(0px)",
            },
            "&:hover .creation-line": {
              transform: "scaleX(1)",
            },
            "&:hover .creation-arrow": {
              transform: "translate(4px, -4px)",
            },
          }}
        >
          {/* Visual Stage */}
          <Box
            sx={{
              position: "relative",
              height: { xs: 270, sm: 310, md: 340 },
              background: item.stageBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              p: 4,
            }}
          >
            {/* Real-Time Filling Story Progress Bars */}
            <Stack
              direction="row"
              spacing={0.8}
              sx={{
                position: "absolute",
                top: 14,
                left: 16,
                right: 16,
                zIndex: 3,
              }}
            >
              {item.images.map((_, i) => (
                <Box
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(i);
                  }}
                  sx={{
                    flex: 1,
                    height: "2px",
                    backgroundColor: "rgba(244, 241, 234, 0.16)",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                >
                  {i === slideIdx ? (
                    <motion.div
                      key={`${slideIdx}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.5 : 1 }}
                      transition={{
                        duration: paused ? 0.2 : 3.2,
                        ease: "linear",
                      }}
                      style={{
                        height: "100%",
                        width: "100%",
                        transformOrigin: "left",
                        backgroundColor: AppColors.SECONDARY,
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: "100%",
                        width: i < slideIdx ? "100%" : "0%",
                        backgroundColor: "rgba(244, 241, 234, 0.35)",
                      }}
                    />
                  )}
                </Box>
              ))}
            </Stack>

            {/* Subtle Index */}
            <Typography
              sx={{
                position: "absolute",
                top: 28,
                left: 18,
                fontFamily: "var(--font-serif)",
                fontSize: "0.95rem",
                color: AppColors.SECONDARY,
                zIndex: 2,
              }}
            >
              {item.code}
            </Typography>

            {/* Signature Craft Pill (Slides in on hover) */}
            <Box
              className="creation-craft"
              sx={{
                position: "absolute",
                bottom: 14,
                right: 16,
                zIndex: 3,
                px: 1.5,
                py: 0.5,
                backgroundColor: "rgba(7, 7, 7, 0.78)",
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(200, 176, 138, 0.35)",
                opacity: 0,
                transform: "translateY(8px)",
                transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: AppColors.SECONDARY,
                  fontSize: "0.62rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                {item.craft}
              </Typography>
            </Box>

            {/* Subtle Oversized House Watermark at Bottom Edge */}
            <Typography
              className="creation-watermark"
              sx={{
                position: "absolute",
                bottom: -10,
                left: 16,
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "3.6rem", sm: "4.8rem", md: "5.8rem" },
                letterSpacing: "-0.04em",
                lineHeight: 0.9,
                color: AppColors.PRIMARY,
                opacity: 0.06,
                userSelect: "none",
                pointerEvents: "none",
                transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {item.watermark}
            </Typography>

            <AnimatePresence mode="wait">
              <motion.img
                key={item.images[slideIdx]}
                className="creation-img"
                src={item.images[slideIdx]}
                alt={item.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: "78%",
                  height: "66%",
                  objectFit: "contain",
                  marginBottom: "12px",
                  filter:
                    "brightness(1.08) contrast(1.06) drop-shadow(0 0 26px rgba(244, 241, 234, 0.2)) drop-shadow(0 22px 34px rgba(0, 0, 0, 0.82))",
                  transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </AnimatePresence>
          </Box>

          {/* Bottom Editorial Caption Bar */}
          <Box
            sx={{
              position: "relative",
              p: { xs: 2.5, md: 3 },
              backgroundColor: "#0E0E0E",
              borderTop: "1px solid rgba(244, 241, 234, 0.08)",
            }}
          >
            <Box
              className="creation-line"
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                backgroundColor: AppColors.SECONDARY,
                transform: "scaleX(0)",
                transformOrigin: "left",
                transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />

            <Stack
              direction="row"
              spacing={2}
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                mb: 0.75,
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "var(--font-serif)",
                  fontSize: { xs: "1.45rem", md: "1.8rem" },
                  color: AppColors.TEXT_PRIMARY,
                  lineHeight: 1.22,
                }}
              >
                {item.title}
              </Typography>
              <ArrowOutwardIcon
                className="creation-arrow"
                sx={{
                  fontSize: 18,
                  color: AppColors.SECONDARY,
                  flexShrink: 0,
                  transition: "transform 0.3s ease",
                }}
              />
            </Stack>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(244, 241, 234, 0.65)",
                fontSize: "0.94rem",
                lineHeight: 1.65,
              }}
            >
              {item.tagline}
            </Typography>
          </Box>
        </Box>
      </motion.div>
    </motion.div>
  );
}

export default function CreationsSection() {
  const [selectedCreation, setSelectedCreation] =
    useState<CreationItem | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftColY = useTransform(scrollYProgress, [0, 1], [18, -24]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-12, 28]);

  const leftItems = [CREATIONS[0], CREATIONS[2]];
  const rightItems = [CREATIONS[1], CREATIONS[3]];

  return (
    <Box
      id="creations"
      ref={sectionRef}
      component="section"
      sx={{
        backgroundColor: AppColors.BACKGROUND,
        color: AppColors.TEXT_PRIMARY,
        py: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
        borderTop: "1px solid rgba(244, 241, 234, 0.08)",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* Centered Monumental Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box
            sx={{
              textAlign: "center",
              maxWidth: 780,
              mx: "auto",
              mb: { xs: 7, md: 10 },
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: AppColors.SECONDARY,
                display: "block",
                mb: 2,
                letterSpacing: "0.26em",
                fontWeight: 600,
              }}
            >
              OUR CREATIONS
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "36px", sm: "46px", md: "56px" },
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: AppColors.TEXT_PRIMARY,
                mb: 2.5,
              }}
            >
              Crafting Vision Through{" "}
              <Box component="span" sx={{ color: AppColors.SECONDARY }}>
                Timeless Design
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "rgba(244, 241, 234, 0.68)",
                lineHeight: 1.85,
                fontSize: { xs: "15px", md: "16px" },
                maxWidth: 580,
                mx: "auto",
              }}
            >
              Every frame tells a story of precision, luxury, and individuality.
              Our curated collection captures the artistry behind the
              world&apos;s most iconic eyewear, where craftsmanship meets modern
              sophistication.
            </Typography>
          </Box>
        </motion.div>

        {/* Staggered 2x2 Lookbook Grid with Opposite Scroll Parallax */}
        <Grid container spacing={{ xs: 4, md: 5 }} sx={{ alignItems: "flex-start" }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div style={{ y: leftColY }}>
              <Stack spacing={{ xs: 4, md: 5 }}>
                {leftItems.map((item, idx) => (
                  <CreationCard
                    key={item.id}
                    item={item}
                    delay={idx * 0.1}
                    onSelect={() => setSelectedCreation(item)}
                  />
                ))}
                <Box
                  sx={{
                    pt: { xs: 1, md: 2 },
                    display: "flex",
                    justifyContent: { xs: "center", md: "flex-start" },
                  }}
                >
                  <AppButton
                    variant="contained"
                    href="#showcase"
                    endIcon={<ArrowOutwardIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      px: 4.5,
                      py: 1.5,
                    }}
                  >
                    See More
                  </AppButton>
                </Box>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }} sx={{ mt: { xs: 0, md: 9 } }}>
            <motion.div style={{ y: rightColY }}>
              <Stack spacing={{ xs: 4, md: 5 }}>
                {rightItems.map((item, idx) => (
                  <CreationCard
                    key={item.id}
                    item={item}
                    delay={idx * 0.1 + 0.08}
                    onSelect={() => setSelectedCreation(item)}
                  />
                ))}
              </Stack>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Brand Creation Story Modal */}
      <Dialog
        open={Boolean(selectedCreation)}
        onClose={() => setSelectedCreation(null)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: "#0B0B0B",
              color: AppColors.TEXT_PRIMARY,
              border: "1px solid rgba(200, 176, 138, 0.35)",
              borderRadius: 0,
            },
          },
        }}
      >
        {selectedCreation && (
          <Box sx={{ position: "relative" }}>
            <IconButton
              aria-label="Close creation story"
              onClick={() => setSelectedCreation(null)}
              sx={{
                position: "absolute",
                top: 12,
                right: 12,
                zIndex: 10,
                color: AppColors.PRIMARY,
              }}
            >
              <CloseIcon />
            </IconButton>

            <Box
              sx={{
                height: 240,
                background: selectedCreation.stageBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 4,
              }}
            >
              <Box
                component="img"
                src={selectedCreation.images[0]}
                alt={selectedCreation.title}
                sx={{
                  maxWidth: "82%",
                  maxHeight: "82%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 20px 30px rgba(0, 0, 0, 0.72))",
                }}
              />
            </Box>

            <Box sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                variant="overline"
                sx={{ color: AppColors.SECONDARY, display: "block", mb: 0.75 }}
              >
                {selectedCreation.brand} · {selectedCreation.origin}
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontFamily: "var(--font-serif)", mb: 2 }}
              >
                {selectedCreation.title}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(244, 241, 234, 0.75)",
                  lineHeight: 1.8,
                  mb: 3,
                }}
              >
                {selectedCreation.story}
              </Typography>
              <AppButton
                variant="contained"
                href="#showcase"
                onClick={() => setSelectedCreation(null)}
                endIcon={<ArrowOutwardIcon sx={{ fontSize: 16 }} />}
              >
                Explore in Atelier
              </AppButton>
            </Box>
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
