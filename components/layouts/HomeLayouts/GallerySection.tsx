"use client";

import React from "react";
import { Box, Container, Typography, Stack } from "@mui/material";
import FlexCarousel, { FlexCarouselItem } from "@/components/widgets/FlexCarousel";
import { AppColors } from "@/utils/enum";

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: "/images/HomeGallery/8.jpeg",
    title: "Italian Couture Edit",
    subtitle: "Sculpted Acetate",
  },
  {
    src: "/images/HomeGallery/Prada-Eyewear-Collection.jpeg",
    title: "Prada Eyewear Collection",
    subtitle: "Architectural Minimalism",
  },
  {
    src: "/images/HomeGallery/9.jpeg",
    title: "Timeless Sun Silhouettes",
    subtitle: "Mineral Glass Tints",
  },
  {
    src: "/images/HomeGallery/10.jpeg",
    title: "Precision Craftsmanship",
    subtitle: "Balanced Proportions",
  },
  {
    src: "/images/HomeGallery/Prada-Eyewear-Collection (1).jpeg",
    title: "Milanese Lookbook",
    subtitle: "The Luxury Edit",
  },
  {
    src: "/images/HomeGallery/11.jpeg",
    title: "Atelier Signature",
    subtitle: "Quiet Luxury",
  },
];

export default function GallerySection() {
  return (
    <Box
      id="gallery"
      component="section"
      sx={{
        backgroundColor: AppColors.BACKGROUND,
        color: AppColors.TEXT_PRIMARY,
        pt: { xs: 10, md: 16 },
        pb: { xs: 10, md: 16 },
        borderTop: "1px solid rgba(244, 241, 234, 0.08)",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 4 } }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "flex-end" },
            mb: { xs: 3, md: 4 },
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{
                color: AppColors.SECONDARY,
                display: "block",
                mb: 1.5,
                letterSpacing: "0.24em",
                fontWeight: 600,
              }}
            >
              ATELIER GALLERY
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "36px", sm: "46px", md: "56px" },
                lineHeight: 1.05,
                color: AppColors.TEXT_PRIMARY,
              }}
            >
              Frames in{" "}
              <Box component="span" sx={{ color: AppColors.SECONDARY }}>
                Liquid Motion
              </Box>
            </Typography>
          </Box>

          <Typography
            variant="body1"
            sx={{
              color: "rgba(244, 241, 234, 0.68)",
              fontSize: { xs: "15px", md: "16px" },
              lineHeight: 1.85,
              maxWidth: 420,
            }}
          >
            A curated visual study of sculpted silhouettes, mineral light, and
            timeless optical poise from our atelier.
          </Typography>
        </Stack>
      </Container>

      {/* Full-Width WebGL Liquid Glass Carousel */}
      <Box
        sx={{
          width: "100%",
          height: { xs: "54vh", sm: "62vh", md: "68vh" },
          minHeight: { xs: 420, md: 520 },
          maxHeight: { md: 680 },
          position: "relative",
        }}
      >
        <FlexCarousel
          items={GALLERY_ITEMS}
          preset="liquid"
          intro="none"
          fit="portrait"
          cardHeight={0.62}
          bend={0.18}
          gap={18}
          radius={0}
          autoplay={true}
          interval={3.8}
          captureWheel={false}
        />
      </Box>
    </Box>
  );
}
