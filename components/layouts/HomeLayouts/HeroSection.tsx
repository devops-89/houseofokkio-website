"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  Stack,
  IconButton,
  Drawer,
  Tooltip,
} from "@mui/material";
import AppButton from "@/components/widgets/AppButton";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import CloseIcon from "@mui/icons-material/Close";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/assets/data/products";
import { useCart } from "@/store/CartContext";

const SLIDE_THEMES = [
  {
    bg: "radial-gradient(circle at 50% 45%, #CBE5D8 0%, #86BFA6 100%)",
    headline: "Plenty of color\noptions to choose",
    bigWord: "COLOURFUL",
  },
  {
    bg: "radial-gradient(circle at 50% 45%, #E8DFD1 0%, #C5B49A 100%)",
    headline: "Sculpted for\neveryday poise",
    bigWord: "TIMELESS",
  },
  {
    bg: "radial-gradient(circle at 50% 45%, #D5E2EB 0%, #8FAEC4 100%)",
    headline: "Featherlight\nJapanese titanium",
    bigWord: "MINIMAL",
  },
  {
    bg: "radial-gradient(circle at 50% 45%, #E6D4D9 0%, #BC95A0 100%)",
    headline: "Bold editorial\nproportions",
    bigWord: "ICONIC",
  },
  {
    bg: "radial-gradient(circle at 50% 45%, #DCDCD8 0%, #9D9E99 100%)",
    headline: "Precision\nwireframe optics",
    bigWord: "PURE",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [colorDrawerOpen, setColorDrawerOpen] = useState(false);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const activeProduct = PRODUCTS[activeIndex];
  const slideTheme = SLIDE_THEMES[activeIndex % SLIDE_THEMES.length];
  const [frameColor, setFrameColor] = useState(activeProduct.frameColors[0]);
  const [lensColor, setLensColor] = useState(activeProduct.lensColors[0]);
  const { addItem } = useCart();

  const handleSelectProduct = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + PRODUCTS.length) % PRODUCTS.length;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(normalized);
      setFrameColor(PRODUCTS[normalized].frameColors[0]);
      setLensColor(PRODUCTS[normalized].lensColors[0]);
    },
    [activeIndex]
  );

  useEffect(() => {
    if (colorDrawerOpen) return;
    const timer = setInterval(() => {
      handleSelectProduct(activeIndex + 1);
    }, 4500);
    return () => clearInterval(timer);
  }, [colorDrawerOpen, activeIndex, handleSelectProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight")
        handleSelectProduct(activeIndex + 1);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft")
        handleSelectProduct(activeIndex - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handleSelectProduct]);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        overflow: "hidden",
        background: slideTheme.bg,
        transition: "background 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
        color: "#141414",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        px: { xs: 3, md: 8 },
        pt: { xs: 10, md: 12 },
        pb: { xs: 4, md: 5 },
      }}
    >

      {/* Left Vertical Dot Navigation */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: 12, md: 36 },
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.2,
        }}
      >
        <IconButton
          size="small"
          onClick={() => handleSelectProduct(activeIndex - 1)}
          aria-label="Previous slide"
          sx={{ color: "#141414", p: 0.5 }}
        >
          <KeyboardArrowUpIcon fontSize="small" />
        </IconButton>

        <Box sx={{ width: 14, height: "1px", backgroundColor: "rgba(20,20,20,0.25)" }} />

        {PRODUCTS.map((prod, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Box
              key={prod.id}
              onClick={() => handleSelectProduct(idx)}
              sx={{
                width: isActive ? 9 : 6,
                height: isActive ? 9 : 6,
                borderRadius: "50%",
                backgroundColor: isActive ? "#141414" : "rgba(20,20,20,0.28)",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            />
          );
        })}

        <Box sx={{ width: 14, height: "1px", backgroundColor: "rgba(20,20,20,0.25)" }} />

        <IconButton
          size="small"
          onClick={() => handleSelectProduct(activeIndex + 1)}
          aria-label="Next slide"
          sx={{ color: "#141414", p: 0.5 }}
        >
          <KeyboardArrowDownIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Right Edge Vertical Tab: CHOOSE A COLOR */}
      {/* <Box
        onClick={() => setColorDrawerOpen(true)}
        sx={{
          position: "absolute",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 5,
          backgroundColor: "#FFFFFF",
          color: "#141414",
          py: 2.5,
          px: 1,
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
          boxShadow: "-4px 4px 20px rgba(0,0,0,0.08)",
          "&:hover": { backgroundColor: "#F4F1EA" },
        }}
      >
        <ChevronLeftIcon sx={{ fontSize: 16 }} />
        <Typography
          sx={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.2em",
          }}
        >
          CHOOSE A COLOR
        </Typography>
      </Box> */}

      {/* Center Stage */}
      <Box
        sx={{
          position: "relative",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          my: "auto",
          py: 2,
        }}
      >
        {/* Top Centered Serif Headline */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeProduct.id + "-title"}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45 }}
          >
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "1.8rem", sm: "2.3rem", md: "2.7rem" },
                color: "#141414",
                whiteSpace: "pre-line",
                lineHeight: 1.15,
                mb: { xs: 2, md: 3 },
              }}
            >
              {slideTheme.headline}
            </Typography>
          </motion.div>
        </AnimatePresence>

        {/* Giant Blurred Word + Centered Glasses Image */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: 1200,
            height: { xs: 300, sm: 400, md: 480 },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Giant White Soft-Glow Word Behind Glasses */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProduct.id + "-word"}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 0.92, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.55 }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 800,
                  fontSize: { xs: "16vw", sm: "13vw", md: "10.5rem" },
                  letterSpacing: "0.02em",
                  color: "#FFFFFF",
                  filter: "blur(3px)",
                  userSelect: "none",
                  lineHeight: 1,
                }}
              >
                {slideTheme.bigWord}
              </Typography>
            </motion.div>
          </AnimatePresence>

          {/* Centered Product Image */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProduct.id + "-img"}
              initial={{ opacity: 0, y: direction * 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: direction * -30, scale: 0.92 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "relative",
                zIndex: 2,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {!imgError[activeProduct.id] ? (
                <Box
                  component="img"
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  onError={() =>
                    setImgError((prev) => ({
                      ...prev,
                      [activeProduct.id]: true,
                    }))
                  }
                  sx={{
                    width: { xs: "90vw", sm: 680, md: 820 },
                    height: { xs: 240, sm: 340, md: 420 },
                    objectFit: "contain",
                    backgroundColor: "transparent",
                    filter: "drop-shadow(0px 22px 24px rgba(0,0,0,0.28))",
                    userSelect: "none",
                  }}
                />
              ) : (
                <Box
                  sx={{
                    px: 4,
                    py: 3,
                    border: "1px dashed rgba(20,20,20,0.35)",
                    backgroundColor: "rgba(255,255,255,0.45)",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  <Typography variant="overline" sx={{ color: "#141414", display: "block" }}>
                    {activeProduct.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "rgba(20,20,20,0.75)" }}>
                    Add transparent PNG at <code>public{activeProduct.image}</code>
                  </Typography>
                </Box>
              )}
            </motion.div>
          </AnimatePresence>
        </Box>

        {/* Slide Counter 01 / 05 */}
        <Typography
          variant="overline"
          sx={{
            color: "#141414",
            fontWeight: 600,
            letterSpacing: "0.22em",
            fontSize: "0.75rem",
            mt: 1,
            mb: 2,
          }}
        >
          0{activeIndex + 1}/0{PRODUCTS.length}
        </Typography>

        {/* Centered Description */}
        <Typography
          variant="body2"
          sx={{
            color: "rgba(20, 20, 20, 0.78)",
            maxWidth: 520,
            lineHeight: 1.7,
            mb: 3.5,
            fontSize: "0.85rem",
          }}
        >
          {activeProduct.description}
        </Typography>

        {/* Centered GET YOURS CTA with flanking lines */}
        <Stack
          direction="row"
          spacing={3}
          sx={{ width: "100%", maxWidth: 760, alignItems: "center" }}
        >
          <Box sx={{ flex: 1, height: "1px", backgroundColor: "rgba(20,20,20,0.16)" }} />
          <AppButton
            variant="contained"
            onClick={() =>
              addItem(activeProduct, frameColor.name, lensColor.name)
            }
            sx={{
              backgroundColor: "#0A0A0A",
              color: "#FFFFFF",
              px: 5,
              py: 1.6,
              fontSize: "0.72rem",
              letterSpacing: "0.2em",
              "&:hover": {
                backgroundColor: "#262626",
              },
            }}
          >
            GET YOURS — ${activeProduct.price}
          </AppButton>
          <Box sx={{ flex: 1, height: "1px", backgroundColor: "rgba(20,20,20,0.16)" }} />
        </Stack>
      </Box>

      {/* Color & Frame Selector Drawer */}
      <Drawer
        anchor="right"
        open={colorDrawerOpen}
        onClose={() => setColorDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: { xs: "85%", sm: 340 },
              backgroundColor: "#FFFFFF",
              color: "#141414",
              p: 3.5,
            },
          },
        }}
      >
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center", mb: 3 }}
        >
          <Typography variant="overline" sx={{ letterSpacing: "0.2em", fontWeight: 600 }}>
            CHOOSE A COLOR
          </Typography>
          <IconButton onClick={() => setColorDrawerOpen(false)} size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>

        <Typography variant="h6" sx={{ fontFamily: "var(--font-serif)", mb: 0.5 }}>
          {activeProduct.name}
        </Typography>
        <Typography variant="body2" sx={{ color: "rgba(20,20,20,0.65)", mb: 3 }}>
          ${activeProduct.price}
        </Typography>

        <Typography variant="overline" sx={{ display: "block", mb: 1.2, fontSize: "0.65rem" }}>
          FRAME: {frameColor.name}
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3.5 }}>
          {activeProduct.frameColors.map((c) => (
            <Tooltip key={c.name} title={c.name} arrow>
              <Box
                onClick={() => setFrameColor(c)}
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  backgroundColor: c.hex,
                  cursor: "pointer",
                  border:
                    frameColor.name === c.name
                      ? "2px solid #141414"
                      : "1px solid rgba(20,20,20,0.2)",
                }}
              />
            </Tooltip>
          ))}
        </Stack>

        <Typography variant="overline" sx={{ display: "block", mb: 1.2, fontSize: "0.65rem" }}>
          LENS: {lensColor.name}
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ mb: 4 }}>
          {activeProduct.lensColors.map((c) => (
            <Tooltip key={c.name} title={c.name} arrow>
              <Box
                onClick={() => setLensColor(c)}
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  backgroundColor: c.hex,
                  cursor: "pointer",
                  border:
                    lensColor.name === c.name
                      ? "2px solid #141414"
                      : "1px solid rgba(20,20,20,0.2)",
                }}
              />
            </Tooltip>
          ))}
        </Stack>

        <AppButton
          variant="contained"
          fullWidth
          onClick={() => {
            addItem(activeProduct, frameColor.name, lensColor.name);
            setColorDrawerOpen(false);
          }}
          sx={{
            backgroundColor: "#0A0A0A",
            color: "#FFFFFF",
            py: 1.5,
            "&:hover": { backgroundColor: "#262626" },
          }}
        >
          ADD TO BAG
        </AppButton>
      </Drawer>
    </Box>
  );
}
