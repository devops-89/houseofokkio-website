"use client";

import React, { useState } from "react";
import { Box, Container, Grid, Typography, Stack, Chip } from "@mui/material";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { AppColors } from "@/utils/enum";

const FEATURED_HOUSES = [
  {
    name: "Gucci",
    origin: "Florence, Italy",
    note: "Italian artisanal heritage, bold tortoiseshell acetates, and sculptural temple emblems.",
  },
  {
    name: "Chanel",
    origin: "Paris, France",
    note: "Architectural precision, quilted metal detailing, and timeless geometric elegance.",
  },
  {
    name: "Prada",
    origin: "Milan, Italy",
    note: "Refined individual expression through sharp beveled profiles and avant-garde minimalism.",
  },
  {
    name: "Dolce & Gabbana",
    origin: "Milan, Italy",
    note: "Sicilian-inspired opulence, rich gilded accents, and statement couture silhouettes.",
  },
  {
    name: "Porsche Design",
    origin: "Stuttgart, Germany",
    note: "Engineering-focused luxury, featherlight titanium construction, and aerodynamic poise.",
  },
  {
    name: "Tom Ford",
    origin: "New York & Italy",
    note: "Signature T-bar hardware, sensual acetate proportions, and unmistakable evening allure.",
  },
];

const ADDITIONAL_BRANDS = [
  "Ray-Ban",
  "Oakley",
  "Versace",
  "Maui Jim",
  "Giorgio Armani",
  "Emporio Armani",
  "Cutler and Gross",
  "Mont Blanc",
  "Carrera",
  "Burberry",
  "Michael Kors",
  "Marc Jacobs",
  "BOSS",
  "Vogue Eyewear",
];

export default function BrandsSection() {
  const [activeHouse, setActiveHouse] = useState(0);

  return (
    <Box
      id="brands"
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
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: "center" }}>
          {/* Left Editorial Intro & Active House Spotlight */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Chip
              icon={<VerifiedOutlinedIcon sx={{ fontSize: 15 }} />}
              label="Authorized Zeiss Vision Expert"
              sx={{
                mb: 2.5,
                borderRadius: 0,
                backgroundColor: "rgba(140, 111, 71, 0.1)",
                color: AppColors.ACCENT,
                border: "1px solid rgba(140, 111, 71, 0.35)",
                letterSpacing: "0.14em",
                fontSize: "0.68rem",
                textTransform: "uppercase",
                "& .MuiChip-icon": { color: AppColors.ACCENT },
              }}
            />

            <Typography
              variant="overline"
              sx={{
                color: "rgba(17, 17, 17, 0.55)",
                display: "block",
                mb: 1,
                letterSpacing: "0.24em",
              }}
            >
              CURATED DESIGN HOUSES
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "2.3rem", md: "3.3rem" },
                lineHeight: 1.04,
                mb: 3,
                color: AppColors.TEXT_DARK,
              }}
            >
              Global Couture.
              <br />
              Single Destination.
            </Typography>

            <Box
              sx={{
                p: 3,
                border: "1px solid rgba(140, 111, 71, 0.35)",
                backgroundColor: AppColors.WHITE,
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: AppColors.ACCENT,
                  fontSize: "0.66rem",
                  display: "block",
                }}
              >
                {FEATURED_HOUSES[activeHouse].origin}
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.9rem",
                  my: 0.5,
                  color: AppColors.TEXT_DARK,
                }}
              >
                {FEATURED_HOUSES[activeHouse].name}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(17, 17, 17, 0.72)", lineHeight: 1.75 }}
              >
                {FEATURED_HOUSES[activeHouse].note}
              </Typography>
            </Box>
          </Grid>

          {/* Right Interactive Brand Grid */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Grid container spacing={2}>
              {FEATURED_HOUSES.map((house, idx) => {
                const isSelected = activeHouse === idx;
                return (
                  <Grid key={house.name} size={{ xs: 6, sm: 4 }}>
                    <Box
                      onMouseEnter={() => setActiveHouse(idx)}
                      onClick={() => setActiveHouse(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveHouse(idx);
                        }
                      }}
                      sx={{
                        p: { xs: 2.5, md: 3 },
                        height: 112,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        border: "1px solid",
                        borderColor: isSelected
                          ? AppColors.ACCENT
                          : "rgba(17, 17, 17, 0.14)",
                        backgroundColor: isSelected
                          ? AppColors.WHITE
                          : "#F4F1EA",
                        boxShadow: isSelected
                          ? "0 10px 24px rgba(17, 17, 17, 0.06)"
                          : "none",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: isSelected
                            ? AppColors.ACCENT
                            : "rgba(17, 17, 17, 0.45)",
                          letterSpacing: "0.14em",
                          fontSize: "0.62rem",
                        }}
                      >
                        0{idx + 1}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "var(--font-serif)",
                          fontSize: { xs: "1.25rem", md: "1.45rem" },
                          color: AppColors.TEXT_DARK,
                          lineHeight: 1.15,
                        }}
                      >
                        {house.name}
                      </Typography>
                    </Box>
                  </Grid>
                );
              })}
            </Grid>

            {/* Full Brand Directory Strip */}
            <Box
              sx={{
                mt: 4,
                pt: 3,
                borderTop: "1px solid rgba(17, 17, 17, 0.12)",
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: "rgba(17, 17, 17, 0.55)",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  display: "block",
                  mb: 1.5,
                  fontSize: "0.66rem",
                }}
              >
                Also Stocked in Atelier
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 1 }}>
                {ADDITIONAL_BRANDS.map((brand) => (
                  <Chip
                    key={brand}
                    label={brand}
                    size="small"
                    sx={{
                      borderRadius: 0,
                      backgroundColor: "transparent",
                      color: "rgba(17, 17, 17, 0.78)",
                      border: "1px solid rgba(17, 17, 17, 0.18)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.06em",
                    }}
                  />
                ))}
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
