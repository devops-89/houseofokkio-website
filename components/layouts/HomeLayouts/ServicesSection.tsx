"use client";

import React, { useState } from "react";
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
} from "@mui/material";
import AppButton from "@/components/widgets/AppButton";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import FaceRetouchingNaturalIcon from "@mui/icons-material/FaceRetouchingNatural";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import CloseIcon from "@mui/icons-material/Close";

const SERVICES = [
  {
    icon: VisibilityOutlinedIcon,
    code: "01",
    title: "Zeiss Vision Expertise",
    description:
      "Computerized eye examinations and digital refraction calibrated to your daily visual habits, screen exposure, and driving needs.",
  },
  {
    icon: FaceRetouchingNaturalIcon,
    code: "02",
    title: "Custom Face-Mapping",
    description:
      "Precision bridge, temple, and pupillary-distance mapping to pair your facial geometry with bespoke frame proportions.",
  },
  {
    icon: AutoAwesomeOutlinedIcon,
    code: "03",
    title: "Prescription & Coatings",
    description:
      "Single-vision, progressive, and blue-light filtering Zeiss lenses with anti-reflective DuraVision and UV protection.",
  },
  {
    icon: TuneOutlinedIcon,
    code: "04",
    title: "Frame & Lens Replacement",
    description:
      "Seamless fitting of new custom prescription or sun-tinted lenses into your cherished existing designer frames.",
  },
  {
    icon: ShieldOutlinedIcon,
    code: "05",
    title: "Sports & Safety Optics",
    description:
      "High-wrap impact-resistant vision care engineered for golf, cycling, driving, and specialized occupational clarity.",
  },
  {
    icon: BuildOutlinedIcon,
    code: "06",
    title: "Complimentary Adjustments",
    description:
      "Ultrasonic deep cleaning, nose-pad replacement, and micro-hinge alignment for lasting all-day comfort.",
  },
];

export default function ServicesSection() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Zeiss Vision Expertise",
    date: "",
  });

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
        backgroundColor: "#F4F1EA",
        color: "#111111",
        py: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
        borderTop: "1px solid rgba(17, 17, 17, 0.1)",
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={4}
          sx={{ mb: { xs: 6, md: 9 }, alignItems: "flex-end" }}
        >
          <Grid size={{ xs: 12, md: 7 }}>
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
              PRECISION OPTICS & CARE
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
              Bespoke Eye Care,
              <br />
              Engineered by Zeiss.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(17, 17, 17, 0.72)",
                lineHeight: 1.8,
                mb: 3,
                fontSize: "0.95rem",
              }}
            >
              Beyond curated couture frames, our Sector 120 Noida atelier offers
              clinical-grade diagnostics and custom lens craftsmanship.
            </Typography>
            <AppButton
              variant="contained"
              endIcon={<ArrowOutwardIcon sx={{ fontSize: 16 }} />}
              onClick={() => setBookingOpen(true)}
              sx={{
                backgroundColor: "#111111",
                color: "#F4F1EA",
                "&:hover": { backgroundColor: "#2C2C2C" },
              }}
            >
              Book Eye Consultation
            </AppButton>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Grid key={service.code} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  sx={{
                    p: { xs: 3, md: 3.5 },
                    height: "100%",
                    border: "1px solid rgba(17, 17, 17, 0.14)",
                    backgroundColor: "#FAF8F4",
                    transition: "all 0.35s ease",
                    "&:hover": {
                      borderColor: "#111111",
                      backgroundColor: "#FFFFFF",
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2.5,
                    }}
                  >
                    <Icon sx={{ fontSize: 24, color: "#8C6F47" }} />
                    <Typography
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.1rem",
                        color: "rgba(17, 17, 17, 0.45)",
                      }}
                    >
                      {service.code}
                    </Typography>
                  </Stack>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.45rem",
                      color: "#111111",
                      mb: 1,
                    }}
                  >
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "rgba(17, 17, 17, 0.72)",
                      lineHeight: 1.75,
                      fontSize: "0.88rem",
                    }}
                  >
                    {service.description}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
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
              color: "#F4F1EA",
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
          sx={{ position: "absolute", top: 10, right: 10, color: "#F4F1EA" }}
        >
          <CloseIcon />
        </IconButton>

        <Typography
          variant="overline"
          sx={{ color: "#C8B08A", display: "block", mb: 0.5 }}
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
                color: "#F4F1EA",
                border: "1px solid #C8B08A",
                "& .MuiAlert-icon": { color: "#C8B08A" },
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
