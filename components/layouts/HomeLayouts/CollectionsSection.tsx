"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Chip,
  Dialog,
  IconButton,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  MotionValue,
} from "framer-motion";
import { PRODUCTS, EyewearProduct } from "@/assets/data/products";
import { useCart } from "@/store/CartContext";
import { AppColors } from "@/utils/enum";
import AppButton from "@/components/widgets/AppButton";

interface CollectionMeta {
  id: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  bg: string;
  sectionBg: string;
}

const CURATED_COLLECTIONS: CollectionMeta[] = [
  {
    id: "The Luxury Edit",
    number: "01",
    tag: "COLLECTIONS",
    title: "The Luxury Edit – A World of Prestige",
    description:
      "Rich Italian cellulose acetates, tortoiseshell depth, and timeless couture proportions crafted for effortless prestige.",
    image: "/images/products/1.png",
    bg: "radial-gradient(circle at 50% 45%, #F4EFE6 0%, #E6DDD0 85%)",
    sectionBg: "#EFE7DA",
  },
  {
    id: "The Precision Collection",
    number: "02",
    tag: "COLLECTIONS",
    title: "The Precision Collection – Lightness Refined",
    description:
      "Featherlight Japanese beta-titanium, architectural bridge balance, and Zeiss mineral glass optics.",
    image: "/images/products/3.png",
    bg: "radial-gradient(circle at 50% 45%, #EDF1F4 0%, #DCE3E9 85%)",
    sectionBg: "#E4EBEF",
  },
  {
    id: "The Expression Line",
    number: "03",
    tag: "COLLECTIONS",
    title: "The Expression Line – Culture, Creativity & Cool",
    description:
      "Bold low-profile geometry and contemporary silhouettes designed for unmistakable personal presence.",
    image: "/images/products/5.png",
    bg: "radial-gradient(circle at 50% 45%, #F2ECEF 0%, #E5DCE0 85%)",
    sectionBg: "#EDE3E7",
  },
];

function StackingCollectionCard({
  col,
  index,
  total,
  scrollYProgress,
  cardRef,
  onSelect,
}: {
  col: CollectionMeta;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  cardRef: (el: HTMLDivElement | null) => void;
  onSelect: () => void;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.045;
  const start = index / total;
  const scale = useTransform(scrollYProgress, [start, 1], [1, targetScale]);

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
  const imgX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 160,
    damping: 22,
  });
  const imgY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 160,
    damping: 22,
  });

  // Scroll-linked subtle parallax inside card
  const scrollImgScale = useTransform(
    scrollYProgress,
    [Math.max(0, start - 0.15), Math.min(1, start + 0.25)],
    [0.94, 1.03]
  );

  // Specular sheen position
  const sheenBg = useTransform(
    [mouseX, mouseY],
    ([mx, my]: number[]) =>
      `radial-gradient(circle at ${(mx + 0.5) * 100}% ${(my + 0.5) * 100}%, rgba(255, 255, 255, 0.45) 0%, transparent 58%)`
  );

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
      ref={cardRef}
      sx={{
        position: { xs: "relative", md: "sticky" },
        top: { md: `${112 + index * 22}px` },
        zIndex: index + 1,
        mb: index < total - 1 ? { xs: 4, md: 10 } : 0,
        perspective: "1200px",
      }}
    >
      <motion.div
        style={{
          scale,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 50, clipPath: "inset(8% 0% 8% 0%)" }}
        whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <Box
          onClick={onSelect}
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
            cursor: "pointer",
            border: "1px solid rgba(17, 17, 17, 0.14)",
            backgroundColor: AppColors.WHITE,
            overflow: "hidden",
            boxShadow: "0 24px 48px rgba(17, 17, 17, 0.08)",
            transition: "border-color 0.35s ease, box-shadow 0.4s ease",
            "&:hover": {
              borderColor: AppColors.ACCENT,
              boxShadow: "0 32px 64px rgba(17, 17, 17, 0.14)",
            },
            "&:hover .collection-arrow": {
              transform: "translate(4px, -4px)",
            },
            "&:hover .collection-sheen": {
              opacity: 1,
            },
            "&:hover .collection-underline": {
              transform: "scaleX(1)",
            },
          }}
        >
          {/* Visual Stage */}
          <Box
            sx={{
              position: "relative",
              height: { xs: 230, sm: 280, md: 320 },
              background: col.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              p: 4,
            }}
          >
            <Typography
              sx={{
                position: "absolute",
                top: 18,
                left: 22,
                fontFamily: "var(--font-serif)",
                fontSize: "1.1rem",
                color: AppColors.ACCENT,
              }}
            >
              {col.number}
            </Typography>

            <motion.div
              className="collection-sheen"
              style={{
                position: "absolute",
                inset: 0,
                background: sheenBg,
                opacity: 0,
                pointerEvents: "none",
                transition: "opacity 0.35s ease",
              }}
            />

            <motion.img
              src={col.image}
              alt={col.title}
              style={{
                x: imgX,
                y: imgY,
                scale: scrollImgScale,
                maxWidth: "82%",
                maxHeight: "78%",
                objectFit: "contain",
                filter: "drop-shadow(0 18px 26px rgba(17,17,17,0.18))",
              }}
            />
          </Box>

          {/* Editorial Card Text */}
          <Box sx={{ p: { xs: 3, md: 4 } }}>
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1.25,
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: "rgba(17, 17, 17, 0.55)",
                  fontSize: "0.66rem",
                  letterSpacing: "0.22em",
                }}
              >
                {col.tag}
              </Typography>
              <Stack
                direction="row"
                spacing={0.75}
                sx={{ alignItems: "center", color: AppColors.ACCENT }}
              >
                <Typography
                  variant="overline"
                  sx={{ fontSize: "0.66rem", letterSpacing: "0.2em" }}
                >
                  MORE
                </Typography>
                <ArrowOutwardIcon
                  className="collection-arrow"
                  sx={{
                    fontSize: 15,
                    transition: "transform 0.3s ease",
                  }}
                />
              </Stack>
            </Stack>

            <Typography
              variant="h4"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "1.4rem", md: "1.8rem" },
                lineHeight: 1.2,
                color: AppColors.TEXT_DARK,
                mb: 1,
              }}
            >
              {col.title}
            </Typography>
            <Box
              className="collection-underline"
              sx={{
                width: 48,
                height: "1px",
                backgroundColor: AppColors.ACCENT,
                mb: 1.5,
                transform: "scaleX(0.35)",
                transformOrigin: "left",
                transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            <Typography
              variant="body2"
              sx={{
                color: "rgba(17, 17, 17, 0.68)",
                lineHeight: 1.75,
                fontSize: "0.88rem",
              }}
            >
              {col.description}
            </Typography>
          </Box>
        </Box>
      </motion.div>
    </Box>
  );
}

function getEditCategory(product: EyewearProduct): string {
  if (product.silhouette === "aviator" || product.silhouette === "metal") {
    return "The Precision Collection";
  }
  if (product.silhouette === "rectangle") {
    return "The Expression Line";
  }
  return "The Luxury Edit";
}

export default function CollectionsSection() {
  const [selectedEdit, setSelectedEdit] = useState<string>("All");
  const [activeSpotlight, setActiveSpotlight] = useState<number>(0);
  const [selectedColors, setSelectedColors] = useState<
    Record<string, { frame: string; lens: string }>
  >({});
  const [quickViewProduct, setQuickViewProduct] =
    useState<EyewearProduct | null>(null);
  const stackContainerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [instantReset, setInstantReset] = useState(false);
  const [slideStep, setSlideStep] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const { addItem } = useCart();

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ["start start", "end end"],
  });
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
  });

  useEffect(() => {
    const updateActiveCard = () => {
      const threshold = window.innerHeight * 0.48;
      let nextIdx = 0;
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (el.getBoundingClientRect().top <= threshold) {
          nextIdx = idx;
        }
      });
      setActiveSpotlight((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    updateActiveCard();
    window.addEventListener("scroll", updateActiveCard, { passive: true });
    window.addEventListener("resize", updateActiveCard);
    return () => {
      window.removeEventListener("scroll", updateActiveCard);
      window.removeEventListener("resize", updateActiveCard);
    };
  }, []);

  const filteredProducts =
    selectedEdit === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => getEditCategory(p) === selectedEdit);

  const getActiveColors = (product: EyewearProduct) => {
    const saved = selectedColors[product.id];
    return {
      frame: saved?.frame ?? product.frameColors[0].hex,
      lens: saved?.lens ?? product.lensColors[0].hex,
    };
  };

  const handleSelectFrameColor = (productId: string, hex: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setSelectedColors((prev) => ({
      ...prev,
      [productId]: {
        frame: hex,
        lens: prev[productId]?.lens ?? product.lensColors[0].hex,
      },
    }));
  };

  const handleSelectLensColor = (productId: string, hex: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setSelectedColors((prev) => ({
      ...prev,
      [productId]: {
        frame: prev[productId]?.frame ?? product.frameColors[0].hex,
        lens: hex,
      },
    }));
  };

  const shouldLoop = filteredProducts.length > 2;
  const displayProducts = shouldLoop
    ? [...filteredProducts, ...filteredProducts.slice(0, 3)]
    : filteredProducts;

  const handleExploreCollection = (collectionId: string) => {
    setSelectedEdit(collectionId);
    setInstantReset(true);
    setCarouselIndex(0);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleTabChange = (tab: string) => {
    setSelectedEdit(tab);
    setInstantReset(true);
    setCarouselIndex(0);
  };

  useEffect(() => {
    const measureCarousel = () => {
      const track = trackRef.current;
      if (!track || !track.firstElementChild) return;
      const cardEl = track.firstElementChild as HTMLElement;
      setSlideStep(cardEl.offsetWidth + 24);
    };

    measureCarousel();
    window.addEventListener("resize", measureCarousel);
    return () => window.removeEventListener("resize", measureCarousel);
  }, [filteredProducts.length]);

  const scrollCarouselBy = (dir: -1 | 1) => {
    if (!shouldLoop) return;
    setInstantReset(false);
    setCarouselIndex((prev) => {
      if (dir === -1 && prev <= 0) {
        return filteredProducts.length - 1;
      }
      return prev + dir;
    });
  };

  useEffect(() => {
    if (isCarouselPaused || quickViewProduct || !shouldLoop) {
      return;
    }
    const timer = setInterval(() => {
      setInstantReset(false);
      setCarouselIndex((prev) =>
        prev >= filteredProducts.length ? 1 : prev + 1
      );
    }, 1600);
    return () => clearInterval(timer);
  }, [isCarouselPaused, quickViewProduct, shouldLoop, filteredProducts.length]);

  return (
    <Box
      id="showcase"
      component="section"
      sx={{
        backgroundColor: CURATED_COLLECTIONS[activeSpotlight].sectionBg,
        transition: "background-color 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
        color: AppColors.TEXT_DARK,
        py: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
        borderTop: "1px solid rgba(17, 17, 17, 0.1)",
      }}
    >
      <Container maxWidth="lg">
        {/* Sticky Split + Stacking Scroll Cards */}
        <Box ref={stackContainerRef} sx={{ mb: { xs: 10, md: 14 } }}>
          <Grid container spacing={{ xs: 6, md: 8 }}>
            {/* Left Sticky Editorial Column */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  position: { xs: "relative", md: "sticky" },
                  top: { md: 120 },
                }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    color: AppColors.ACCENT,
                    display: "block",
                    mb: 2,
                    letterSpacing: "0.24em",
                    fontWeight: 600,
                  }}
                >
                  OUR COLLECTIONS
                </Typography>

                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: "var(--font-serif)",
                    fontSize: { xs: "36px", sm: "46px", md: "56px" },
                    lineHeight: 1.05,
                    color: AppColors.TEXT_DARK,
                    mb: 3,
                  }}
                >
                  Discover Our Curated Eyewear Collections
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(17, 17, 17, 0.72)",
                    lineHeight: 1.85,
                    fontSize: { xs: "15px", md: "16px" },
                    mb: 4,
                  }}
                >
                  Explore a world where every frame is a statement. From
                  artisanal designs to leading-edge fashion, our curated
                  collections bring together global brands and exclusive pieces
                  crafted for style, comfort, and individuality.
                </Typography>

                {/* Active Chapter Live Counter */}
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center", mb: 1.5 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeSpotlight}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "0.85rem",
                        letterSpacing: "0.18em",
                        color: AppColors.ACCENT,
                      }}
                    >
                      0{activeSpotlight + 1} / 0{CURATED_COLLECTIONS.length}
                    </motion.span>
                  </AnimatePresence>
                </Stack>

                {/* Animated Scroll Progress Track */}
                <Box
                  sx={{
                    width: "100%",
                    height: "1px",
                    backgroundColor: "rgba(17, 17, 17, 0.14)",
                    mb: 3,
                    overflow: "hidden",
                  }}
                >
                  <motion.div
                    style={{
                      height: "100%",
                      backgroundColor: AppColors.ACCENT,
                      transformOrigin: "left",
                      scaleX: progressScaleX,
                    }}
                  />
                </Box>

                {/* Active Scroll Chapter Indicator */}
                <Stack spacing={1.5}>
                  {CURATED_COLLECTIONS.map((col, idx) => {
                    const isActive = activeSpotlight === idx;
                    return (
                      <Stack
                        key={col.id}
                        direction="row"
                        spacing={2}
                        onClick={() => handleExploreCollection(col.id)}
                        sx={{
                          alignItems: "center",
                          cursor: "pointer",
                          opacity: isActive ? 1 : 0.38,
                          transition: "opacity 0.25s ease",
                          "&:hover": { opacity: 1 },
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "var(--font-serif)",
                            color: isActive
                              ? AppColors.ACCENT
                              : "rgba(17, 17, 17, 0.45)",
                            fontSize: "0.95rem",
                          }}
                        >
                          {col.number}
                        </Typography>
                        <Box
                          sx={{
                            width: isActive ? 28 : 14,
                            height: "1px",
                            backgroundColor: isActive
                              ? AppColors.ACCENT
                              : "rgba(17, 17, 17, 0.28)",
                            transition: "all 0.35s ease",
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: AppColors.TEXT_DARK,
                            fontWeight: isActive ? 600 : 400,
                            letterSpacing: "0.04em",
                            fontSize: "0.86rem",
                          }}
                        >
                          {col.id}
                        </Typography>
                      </Stack>
                    );
                  })}
                </Stack>
              </Box>
            </Grid>

            {/* Right Stacking Scroll Cards */}
            <Grid size={{ xs: 12, md: 7 }}>
              {CURATED_COLLECTIONS.map((col, idx) => (
                <StackingCollectionCard
                  key={col.id}
                  col={col}
                  index={idx}
                  total={CURATED_COLLECTIONS.length}
                  scrollYProgress={scrollYProgress}
                  cardRef={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onSelect={() => handleExploreCollection(col.id)}
                />
              ))}
            </Grid>
          </Grid>
        </Box>

        {/* Filterable Luxury Frame Carousel */}
        <Box
          ref={gridRef}
          sx={{
            pt: { xs: 6, md: 8 },
            borderTop: "1px solid rgba(17, 17, 17, 0.12)",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={3}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", md: "flex-end" },
              mb: 4,
            }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{
                  color: AppColors.ACCENT,
                  display: "block",
                  mb: 0.5,
                  letterSpacing: "0.22em",
                  fontWeight: 600,
                }}
              >
                ATELIER ARCHIVE
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontFamily: "var(--font-serif)",
                  fontSize: { xs: "1.9rem", md: "2.4rem" },
                  color: AppColors.TEXT_DARK,
                }}
              >
                {selectedEdit === "All" ? "Signature Frames" : selectedEdit}
              </Typography>
            </Box>

            {/* Premium Animated Pill Tabs */}
            <Box
              sx={{
                display: "inline-flex",
                flexWrap: "wrap",
                gap: 0.5,
                p: 0.5,
                border: "1px solid rgba(17, 17, 17, 0.14)",
                backgroundColor: "rgba(255, 255, 255, 0.55)",
                backdropFilter: "blur(8px)",
              }}
            >
              {["All", ...CURATED_COLLECTIONS.map((c) => c.id)].map((tab) => {
                const active = selectedEdit === tab;
                return (
                  <Box
                    key={tab}
                    onClick={() => handleTabChange(tab)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleTabChange(tab);
                      }
                    }}
                    sx={{
                      position: "relative",
                      px: { xs: 1.5, sm: 2.2 },
                      py: 1,
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    {active && (
                      <motion.div
                        layoutId="archiveTabPill"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          backgroundColor: AppColors.TEXT_DARK,
                        }}
                      />
                    )}
                    <Typography
                      sx={{
                        position: "relative",
                        zIndex: 1,
                        fontSize: "0.68rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        fontWeight: active ? 600 : 500,
                        color: active
                          ? AppColors.PRIMARY
                          : "rgba(17, 17, 17, 0.72)",
                        transition: "color 0.25s ease",
                      }}
                    >
                      {tab}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Stack>

          {/* Carousel Controls & Progress */}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.95rem",
                  color: AppColors.ACCENT,
                  letterSpacing: "0.12em",
                }}
              >
                0{(carouselIndex % filteredProducts.length) + 1} / 0
                {filteredProducts.length}
              </Typography>
              <Box
                sx={{
                  width: { xs: 80, sm: 140 },
                  height: "1px",
                  backgroundColor: "rgba(17, 17, 17, 0.14)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  animate={{
                    width: `${(((carouselIndex % filteredProducts.length) + 1) / Math.max(1, filteredProducts.length)) * 100}%`,
                  }}
                  transition={{ duration: 0.7, ease: [0.42, 0, 0.58, 1] }}
                  style={{
                    height: "100%",
                    backgroundColor: AppColors.ACCENT,
                  }}
                />
              </Box>
            </Stack>

            {shouldLoop && (
              <Stack direction="row" spacing={1}>
                <IconButton
                  aria-label="Previous frames"
                  onClick={() => scrollCarouselBy(-1)}
                  sx={{
                    borderRadius: 0,
                    border: "1px solid rgba(17, 17, 17, 0.2)",
                    color: AppColors.TEXT_DARK,
                    width: 40,
                    height: 40,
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
                  aria-label="Next frames"
                  onClick={() => scrollCarouselBy(1)}
                  sx={{
                    borderRadius: 0,
                    border: "1px solid rgba(17, 17, 17, 0.2)",
                    color: AppColors.TEXT_DARK,
                    width: 40,
                    height: 40,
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
            )}
          </Stack>

          {/* Seamless One-Direction Step Carousel */}
          <Box
            ref={carouselRef}
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            sx={{
              overflow: "hidden",
              pb: 2,
            }}
          >
            <motion.div
              ref={trackRef}
              animate={{ x: -(carouselIndex * slideStep) }}
              transition={
                instantReset
                  ? { duration: 0 }
                  : { duration: 0.75, ease: [0.42, 0, 0.58, 1] }
              }
              onAnimationComplete={() => {
                if (shouldLoop && carouselIndex >= filteredProducts.length) {
                  setInstantReset(true);
                  setCarouselIndex(0);
                }
              }}
              style={{
                display: "flex",
                gap: "24px",
                willChange: "transform",
              }}
            >
              <AnimatePresence mode="popLayout">
                {displayProducts.map((product, idx) => {
                  const active = getActiveColors(product);
                  const activeFrameName =
                    product.frameColors.find((fc) => fc.hex === active.frame)
                      ?.name ?? "";
                  return (
                    <Box
                      key={`${product.id}-${idx}`}
                      sx={{
                        flex: {
                          xs: "0 0 88%",
                          sm: "0 0 calc(50% - 12px)",
                          md: "0 0 calc(33.333% - 16px)",
                        },
                      }}
                    >
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 24, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ height: "100%" }}
                    >
                      <Box
                        sx={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          border: "1px solid rgba(17, 17, 17, 0.12)",
                          backgroundColor: AppColors.WHITE,
                          transition:
                            "border-color 0.35s ease, box-shadow 0.35s ease",
                          "&:hover": {
                            borderColor: AppColors.ACCENT,
                            boxShadow: "0 20px 44px rgba(17, 17, 17, 0.09)",
                          },
                          "&:hover .product-img": {
                            transform: "scale(1.07) translateY(-4px)",
                          },
                          "&:hover .specs-strip": {
                            transform: "translateY(0%)",
                            opacity: 1,
                          },
                        }}
                      >
                        {/* Visual Stage */}
                        <Box
                          sx={{
                            position: "relative",
                            height: { xs: 240, md: 270 },
                            backgroundColor: "#EFECE4",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden",
                            p: 3,
                          }}
                        >
                          {/* Subtle Swatch Ambient Tint */}
                          <Box
                            sx={{
                              position: "absolute",
                              inset: 0,
                              background: `radial-gradient(circle at 50% 50%, ${active.frame}18 0%, transparent 65%)`,
                              transition: "background 0.5s ease",
                              pointerEvents: "none",
                            }}
                          />

                          <Chip
                            label={getEditCategory(product)}
                            size="small"
                            sx={{
                              position: "absolute",
                              top: 14,
                              left: 14,
                              borderRadius: 0,
                              height: 24,
                              fontSize: "0.62rem",
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              backgroundColor: "rgba(255, 255, 255, 0.88)",
                              color: AppColors.ACCENT,
                              border: "1px solid rgba(140, 111, 71, 0.3)",
                            }}
                          />

                          <Box
                            component="img"
                            className="product-img"
                            src={product.image}
                            alt={product.name}
                            sx={{
                              position: "relative",
                              zIndex: 1,
                              maxWidth: "85%",
                              maxHeight: "72%",
                              objectFit: "contain",
                              transition:
                                "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                              filter:
                                "drop-shadow(0 14px 22px rgba(17,17,17,0.16))",
                            }}
                          />

                          {/* Hover Specs Bar */}
                          <Box
                            className="specs-strip"
                            sx={{
                              position: "absolute",
                              bottom: 0,
                              left: 0,
                              right: 0,
                              px: 2,
                              py: 1,
                              backgroundColor: "rgba(255, 255, 255, 0.86)",
                              backdropFilter: "blur(6px)",
                              borderTop: "1px solid rgba(17, 17, 17, 0.08)",
                              transform: "translateY(100%)",
                              opacity: 0,
                              transition:
                                "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease",
                            }}
                          >
                            <Typography
                              variant="caption"
                              sx={{
                                display: "block",
                                textAlign: "center",
                                color: AppColors.TEXT_DARK,
                                letterSpacing: "0.1em",
                                fontSize: "0.64rem",
                                textTransform: "uppercase",
                              }}
                            >
                              {product.specs.lensWidth} · {product.specs.bridge}{" "}
                              · {product.specs.protection}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Details */}
                        <Box
                          sx={{
                            p: 3,
                            display: "flex",
                            flexDirection: "column",
                            flexGrow: 1,
                            justifyContent: "space-between",
                          }}
                        >
                          <Box>
                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{
                                justifyContent: "space-between",
                                alignItems: "baseline",
                                mb: 0.75,
                              }}
                            >
                              <Typography
                                variant="overline"
                                sx={{
                                  color: "rgba(17, 17, 17, 0.55)",
                                  fontSize: "0.65rem",
                                  letterSpacing: "0.18em",
                                }}
                              >
                                {product.category}
                              </Typography>
                              <Typography
                                sx={{
                                  fontFamily: "var(--font-serif)",
                                  fontSize: "1.25rem",
                                  color: AppColors.ACCENT,
                                }}
                              >
                                ${product.price}
                              </Typography>
                            </Stack>

                            <Typography
                              variant="h5"
                              sx={{
                                fontFamily: "var(--font-serif)",
                                fontSize: "1.45rem",
                                color: AppColors.TEXT_DARK,
                                mb: 0.5,
                              }}
                            >
                              {product.name}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color: "rgba(17, 17, 17, 0.65)",
                                fontSize: "0.84rem",
                                lineHeight: 1.65,
                                mb: 2.5,
                              }}
                            >
                              {product.subtitle} — {product.specs.material}
                            </Typography>
                          </Box>

                          <Box>
                            {/* Frame Color Swatches + Active Name */}
                            <Stack
                              direction="row"
                              sx={{
                                alignItems: "center",
                                justifyContent: "space-between",
                                mb: 2.5,
                              }}
                            >
                              <Typography
                                variant="caption"
                                sx={{
                                  color: "rgba(17, 17, 17, 0.62)",
                                  letterSpacing: "0.08em",
                                  fontSize: "0.7rem",
                                }}
                              >
                                {activeFrameName}
                              </Typography>
                              <Stack direction="row" spacing={1}>
                                {product.frameColors.map((fc) => {
                                  const selected = active.frame === fc.hex;
                                  return (
                                    <Box
                                      key={fc.hex}
                                      title={fc.name}
                                      onClick={() =>
                                        handleSelectFrameColor(
                                          product.id,
                                          fc.hex
                                        )
                                      }
                                      sx={{
                                        width: 18,
                                        height: 18,
                                        borderRadius: "50%",
                                        backgroundColor: fc.hex,
                                        cursor: "pointer",
                                        border: selected
                                          ? `2px solid ${AppColors.ACCENT}`
                                          : "1px solid rgba(17,17,17,0.22)",
                                        outline: selected
                                          ? `2px solid ${AppColors.WHITE}`
                                          : "none",
                                        outlineOffset: -3,
                                        transition: "transform 0.2s ease",
                                        "&:hover": { transform: "scale(1.15)" },
                                      }}
                                    />
                                  );
                                })}
                              </Stack>
                            </Stack>

                            {/* Actions */}
                            <Stack direction="row" spacing={1.5}>
                              <AppButton
                                fullWidth
                                variant="contained"
                                startIcon={
                                  <ShoppingBagOutlinedIcon
                                    sx={{ fontSize: 16 }}
                                  />
                                }
                                onClick={() =>
                                  addItem(product, active.frame, active.lens)
                                }
                                sx={{
                                  py: 1.25,
                                  backgroundColor: AppColors.TEXT_DARK,
                                  color: AppColors.PRIMARY,
                                  "&:hover": { backgroundColor: "#2B2B2B" },
                                }}
                              >
                                Add to Bag
                              </AppButton>
                              <AppButton
                                variant="outlined"
                                onClick={() => setQuickViewProduct(product)}
                                sx={{
                                  px: 2,
                                  minWidth: "auto",
                                  borderColor: "rgba(17, 17, 17, 0.25)",
                                  color: AppColors.TEXT_DARK,
                                  "&:hover": {
                                    borderColor: AppColors.TEXT_DARK,
                                    backgroundColor: "rgba(17, 17, 17, 0.05)",
                                  },
                                }}
                                aria-label={`View ${product.name} details`}
                              >
                                <ArrowOutwardIcon sx={{ fontSize: 16 }} />
                              </AppButton>
                            </Stack>
                          </Box>
                        </Box>
                      </Box>
                    </motion.div>
                    </Box>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </Box>
        </Box>
      </Container>

      {/* 3D & Specifications Quick View Modal */}
      <Dialog
        open={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: "#FAF8F4",
              color: AppColors.TEXT_DARK,
              border: "1px solid rgba(17, 17, 17, 0.16)",
              borderRadius: 0,
            },
          },
        }}
      >
        {quickViewProduct && (
          <Box sx={{ position: "relative" }}>
            <IconButton
              aria-label="Close quick view"
              onClick={() => setQuickViewProduct(null)}
              sx={{
                position: "absolute",
                top: 12,
                right: 12,
                zIndex: 10,
                color: AppColors.TEXT_DARK,
              }}
            >
              <CloseIcon />
            </IconButton>

            <Grid container>
              <Grid
                size={{ xs: 12, md: 6 }}
                sx={{
                  minHeight: { xs: 280, md: 420 },
                  backgroundColor: "#EFECE4",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 4,
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(circle at 50% 50%, ${getActiveColors(quickViewProduct).frame}1A 0%, transparent 68%)`,
                    transition: "background 0.4s ease",
                    pointerEvents: "none",
                  }}
                />
                <Box
                  component="img"
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    maxWidth: "88%",
                    maxHeight: "75%",
                    objectFit: "contain",
                    filter: "drop-shadow(0 18px 28px rgba(17,17,17,0.18))",
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 3, md: 4 } }}>
                <Typography
                  variant="overline"
                  sx={{ color: AppColors.ACCENT, display: "block", mb: 1 }}
                >
                  {quickViewProduct.category}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{ fontFamily: "var(--font-serif)", mb: 1 }}
                >
                  {quickViewProduct.name}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.4rem",
                    color: AppColors.ACCENT,
                    mb: 2,
                  }}
                >
                  ${quickViewProduct.price}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(17, 17, 17, 0.72)",
                    lineHeight: 1.75,
                    mb: 3,
                  }}
                >
                  {quickViewProduct.description}
                </Typography>

                <Divider sx={{ borderColor: "rgba(17,17,17,0.12)", mb: 2.5 }} />

                {/* Frame & Lens Swatches */}
                <Stack spacing={2} sx={{ mb: 3 }}>
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "rgba(17, 17, 17, 0.55)",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Frame Color
                    </Typography>
                    <Stack direction="row" spacing={1.2}>
                      {quickViewProduct.frameColors.map((fc) => {
                        const selected =
                          getActiveColors(quickViewProduct).frame === fc.hex;
                        return (
                          <Box
                            key={fc.hex}
                            title={fc.name}
                            onClick={() =>
                              handleSelectFrameColor(quickViewProduct.id, fc.hex)
                            }
                            sx={{
                              width: 24,
                              height: 24,
                              borderRadius: "50%",
                              backgroundColor: fc.hex,
                              cursor: "pointer",
                              border: selected
                                ? `2px solid ${AppColors.ACCENT}`
                                : "1px solid rgba(17,17,17,0.25)",
                            }}
                          />
                        );
                      })}
                    </Stack>
                  </Box>

                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "rgba(17, 17, 17, 0.55)",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Lens Tint
                    </Typography>
                    <Stack direction="row" spacing={1.2}>
                      {quickViewProduct.lensColors.map((lc) => {
                        const selected =
                          getActiveColors(quickViewProduct).lens === lc.hex;
                        return (
                          <Box
                            key={lc.hex}
                            title={lc.name}
                            onClick={() =>
                              handleSelectLensColor(quickViewProduct.id, lc.hex)
                            }
                            sx={{
                              width: 24,
                              height: 24,
                              borderRadius: "50%",
                              backgroundColor: lc.hex,
                              cursor: "pointer",
                              border: selected
                                ? `2px solid ${AppColors.ACCENT}`
                                : "1px solid rgba(17,17,17,0.25)",
                            }}
                          />
                        );
                      })}
                    </Stack>
                  </Box>
                </Stack>

                {/* Specs */}
                <Grid container spacing={1.5} sx={{ mb: 3 }}>
                  {[
                    { label: "Lens Width", val: quickViewProduct.specs.lensWidth },
                    { label: "Bridge", val: quickViewProduct.specs.bridge },
                    { label: "Material", val: quickViewProduct.specs.material },
                    { label: "Optics", val: quickViewProduct.specs.protection },
                  ].map((spec) => (
                    <Grid key={spec.label} size={{ xs: 6 }}>
                      <Typography
                        variant="caption"
                        sx={{ color: "rgba(17,17,17,0.55)", display: "block" }}
                      >
                        {spec.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: AppColors.TEXT_DARK }}
                      >
                        {spec.val}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>

                <AppButton
                  fullWidth
                  variant="contained"
                  sx={{
                    backgroundColor: AppColors.TEXT_DARK,
                    color: AppColors.PRIMARY,
                    "&:hover": { backgroundColor: "#2B2B2B" },
                  }}
                  onClick={() => {
                    const active = getActiveColors(quickViewProduct);
                    addItem(quickViewProduct, active.frame, active.lens);
                    setQuickViewProduct(null);
                  }}
                >
                  Add to Bag — ${quickViewProduct.price}
                </AppButton>
              </Grid>
            </Grid>
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
