"use client";

import React, { useState, useRef } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Dialog,
  TextField,
  MenuItem,
  IconButton,
  Alert,
  Chip,
} from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";
import AppButton from "@/components/widgets/AppButton";
import { AppColors } from "@/utils/enum";

const SERVICES = [
  {
    code: "01",
    title: "ZEISS Vision Expertise",
    badge: "0.01D Digital Precision",
    description:
      "Computerized eye examinations and digital refraction calibrated to your daily visual habits, screen exposure, and night-driving clarity.",
  },
  {
    code: "02",
    title: "Personalized Eye Examination",
    badge: "Clinical Optometry",
    description:
      "Comprehensive binocular vision assessment and colour-vision testing tailored to match your exact prescription with all-day comfort.",
  },
  {
    code: "03",
    title: "Prescription Lenses & Coatings",
    badge: "DuraVision · BlueGuard",
    description:
      "Single-vision, bifocal, and progressive Zeiss lenses engineered with ultra-clear anti-reflective coatings, blue-light filters, and UV400 protection.",
  },
  {
    code: "04",
    title: "Custom Face-Mapping",
    badge: "Bespoke Frame Fit",
    description:
      "Millimetre-accurate bridge, temple, and pupillary-distance mapping to pair your facial geometry with balanced frame proportions.",
  },
  {
    code: "05",
    title: "Complimentary Adjustments & Care",
    badge: "Lifetime Atelier Service",
    description:
      "Ultrasonic deep cleaning, nose-pad replacement, micro-hinge alignment, and custom lens replacement for your cherished frames.",
  },
];

export default function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleRowHover = (idx: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setActiveIdx(idx);
    }, 65);
  };

  const handleRowClick = (idx: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setActiveIdx(idx);
  };
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: SERVICES[0].title,
    date: "",
  });

  const handleOpenBooking = (serviceTitle?: string) => {
    if (serviceTitle) {
      setFormData((p) => ({ ...p, service: serviceTitle }));
    }
    setBookingOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setBookingOpen(false);
    setSubmitted(false);
  };

  return (
    <Box
      id="services"
      component="section"
      sx={{
        backgroundColor: AppColors.BACKGROUND,
        color: AppColors.TEXT_PRIMARY,
        py: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
        borderTop: "1px solid rgba(244, 241, 234, 0.08)",
      }}
    >
      <Container maxWidth="lg">
        {/* Top Editorial Header */}
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          sx={{ mb: { xs: 6, md: 9 }, alignItems: "flex-end" }}
        >
          <Grid size={{ xs: 12, md: 7 }}>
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
              OPTICAL EXPERIENCE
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
              Experience Vision{" "}
              <Box component="span" sx={{ color: AppColors.SECONDARY }}>
                Like Never Before
              </Box>
            </Typography>
          </Grid>

          <Grid
            size={{ xs: 12, md: 5 }}
            sx={{
              display: "flex",
              justifyContent: { xs: "flex-start", md: "flex-end" },
            }}
          >
            <AppButton
              variant="contained"
              endIcon={<ArrowOutwardIcon sx={{ fontSize: 16 }} />}
              onClick={() => handleOpenBooking()}
            >
              Book Eye Consultation
            </AppButton>
          </Grid>
        </Grid>

        {/* Full-Width Kinetic Hover-Reveal Rows */}
        <Box sx={{ borderTop: "1px solid rgba(244, 241, 234, 0.12)" }}>
          {SERVICES.map((service, idx) => {
            const isActive = activeIdx === idx;
            return (
              <Box
                key={service.code}
                onMouseEnter={() => handleRowHover(idx)}
                onClick={() => handleRowClick(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleRowClick(idx);
                  }
                }}
                sx={{
                  position: "relative",
                  cursor: "pointer",
                  borderBottom: "1px solid rgba(244, 241, 234, 0.12)",
                  px: { xs: 2, sm: 3, md: 4 },
                  py: { xs: 2.8, md: 3.6 },
                }}
              >
                {/* Gliding Shared Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeServiceBg"
                    transition={{
                      type: "spring",
                      stiffness: 140,
                      damping: 26,
                      mass: 0.9,
                    }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(255, 255, 255, 0.035)",
                      pointerEvents: "none",
                    }}
                  />
                )}

                {/* Top Animated Gold Hairline */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    backgroundColor: AppColors.SECONDARY,
                    transform: isActive ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left",
                    transition:
                      "transform 1.15s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />

                <Stack
                  direction="row"
                  spacing={{ xs: 2, md: 4 }}
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={{ xs: 2, md: 4 }}
                    sx={{ alignItems: "baseline", minWidth: 0 }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: { xs: "1rem", md: "1.15rem" },
                        color: isActive
                          ? AppColors.SECONDARY
                          : "rgba(244, 241, 234, 0.4)",
                        transition: "color 0.4s ease",
                        flexShrink: 0,
                      }}
                    >
                      {service.code}
                    </Typography>

                    <Typography
                      variant="h4"
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: { xs: "1.35rem", sm: "1.7rem", md: "2.1rem" },
                        color: AppColors.TEXT_PRIMARY,
                        lineHeight: 1.2,
                        transition:
                          "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                        transform: isActive
                          ? "translateX(8px)"
                          : "translateX(0px)",
                      }}
                    >
                      {service.title}
                    </Typography>
                  </Stack>

                  {/* Right Circular Champagne Gold Arrow */}
                  <Box
                    sx={{
                      width: { xs: 36, md: 42 },
                      height: { xs: 36, md: 42 },
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      backgroundColor: isActive
                        ? AppColors.SECONDARY
                        : "rgba(200, 176, 138, 0.14)",
                      color: isActive
                        ? AppColors.BACKGROUND
                        : AppColors.SECONDARY,
                      transform: isActive ? "rotate(-45deg)" : "rotate(0deg)",
                      transition:
                        "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <ArrowForwardIcon sx={{ fontSize: { xs: 16, md: 18 } }} />
                  </Box>
                </Stack>

                {/* Silky Interruptible Grid-Row Expand */}
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    display: "grid",
                    gridTemplateRows: isActive ? "1fr" : "0fr",
                    transition:
                      "grid-template-rows 0.75s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  <Box sx={{ overflow: "hidden" }}>
                    <Stack
                      direction={{ xs: "column", md: "row" }}
                      spacing={{ xs: 2, md: 4 }}
                      sx={{
                        pt: 2.5,
                        pl: { xs: 0, sm: 5.5, md: 6.5 },
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", md: "center" },
                        opacity: isActive ? 1 : 0,
                        transform: isActive
                          ? "translateY(0px)"
                          : "translateY(8px)",
                        transition:
                          "opacity 0.6s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: "rgba(244, 241, 234, 0.7)",
                          lineHeight: 1.85,
                          fontSize: { xs: "15px", md: "16px" },
                          maxWidth: 620,
                        }}
                      >
                        {service.description}
                      </Typography>

                      <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{ alignItems: "center", flexShrink: 0 }}
                      >
                        <Chip
                          label={service.badge}
                          size="small"
                          sx={{
                            borderRadius: 0,
                            backgroundColor: "rgba(200, 176, 138, 0.12)",
                            color: AppColors.SECONDARY,
                            border: "1px solid rgba(200, 176, 138, 0.3)",
                            fontSize: "0.66rem",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                          }}
                        />
                        <AppButton
                          variant="outlined"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenBooking(service.title);
                          }}
                          sx={{
                            py: 0.9,
                            px: 2,
                            fontSize: "0.68rem",
                          }}
                        >
                          Book
                        </AppButton>
                      </Stack>
                    </Stack>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>

      {/* Consultation Booking Dialog */}
      <Dialog
        open={bookingOpen}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: "#0B0B0B",
              color: AppColors.TEXT_PRIMARY,
              border: "1px solid rgba(200, 176, 138, 0.35)",
              borderRadius: 0,
              p: 3,
            },
          },
        }}
      >
        <IconButton
          aria-label="Close booking dialog"
          onClick={handleClose}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            color: AppColors.PRIMARY,
          }}
        >
          <CloseIcon />
        </IconButton>

        <Typography
          variant="overline"
          sx={{ color: AppColors.SECONDARY, display: "block", mb: 0.5 }}
        >
          NOIDA ATELIER · SECTOR 120
        </Typography>
        <Typography variant="h4" sx={{ fontFamily: "var(--font-serif)", mb: 2 }}>
          Private Eye Consultation
        </Typography>

        {submitted ? (
          <Stack spacing={2.5}>
            <Alert
              severity="success"
              sx={{
                borderRadius: 0,
                backgroundColor: "rgba(200, 176, 138, 0.14)",
                color: AppColors.TEXT_PRIMARY,
                border: `1px solid ${AppColors.SECONDARY}`,
                "& .MuiAlert-icon": { color: AppColors.SECONDARY },
              }}
            >
              Thank you, {formData.name || "Guest"}. Our optometry team will
              confirm your {formData.service} slot shortly at{" "}
              {formData.phone || "+91 92171 11400"}.
            </Alert>
            <AppButton variant="contained" onClick={handleClose}>
              Done
            </AppButton>
          </Stack>
        ) : (
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                required
                fullWidth
                size="small"
                label="Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
              />
              <TextField
                required
                fullWidth
                size="small"
                label="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, phone: e.target.value }))
                }
              />
              <TextField
                select
                fullWidth
                size="small"
                label="Service"
                value={formData.service}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, service: e.target.value }))
                }
              >
                {SERVICES.map((s) => (
                  <MenuItem key={s.code} value={s.title}>
                    {s.title}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                size="small"
                type="date"
                label="Preferred Date"
                slotProps={{ inputLabel: { shrink: true } }}
                value={formData.date}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, date: e.target.value }))
                }
              />
              <AppButton type="submit" variant="contained" fullWidth sx={{ mt: 1 }}>
                Request Appointment
              </AppButton>
            </Stack>
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
