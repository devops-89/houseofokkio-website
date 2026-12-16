"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Container, Grid, Typography, Stack, Divider } from "@mui/material";
import logo from "@/logo/logo.png";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

export default function Footer() {
  return (
    <Box
      id="footer"
      component="footer"
      sx={{
        backgroundColor: "#050505",
        color: "#F4F1EA",
        pt: { xs: 9, md: 12 },
        pb: { xs: 5, md: 6 },
        px: { xs: 2, md: 4 },
        borderTop: "1px solid rgba(200, 176, 138, 0.2)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 6 }} sx={{ mb: { xs: 6, md: 9 } }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 2.5 }}>
              <Image
                src={logo}
                alt="House of Okkio"
                width={155}
                style={{ height: "auto" }}
              />
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(244, 241, 234, 0.65)",
                lineHeight: 1.8,
                maxWidth: 320,
              }}
            >
              A luxury optical atelier where architectural eyewear meets
              clinical Zeiss precision and quiet personal expression.
            </Typography>
          </Grid>

          {/* Navigation Column */}
          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#C8B08A",
                display: "block",
                mb: 2,
                fontSize: "0.68rem",
              }}
            >
              Explore
            </Typography>
            <Stack spacing={1.2}>
              {[
                { label: "Collections", href: "/#showcase" },
                { label: "Manifesto", href: "/#about" },
                { label: "Eye Care", href: "/#services" },
                { label: "Gallery", href: "/#gallery" },
                { label: "Testimonials", href: "/#testimonials" },
                { label: "FAQ", href: "/#faq" },
                { label: "Blog", href: "/blog" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  style={{ textDecoration: "none" }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: "rgba(244, 241, 234, 0.7)",
                      "&:hover": { color: "#C8B08A" },
                      transition: "color 0.2s ease",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Services Column */}
          <Grid size={{ xs: 6, sm: 4, md: 3 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#C8B08A",
                display: "block",
                mb: 2,
                fontSize: "0.68rem",
              }}
            >
              Atelier Services
            </Typography>
            <Stack spacing={1.2}>
              {[
                "Zeiss Vision Testing",
                "Custom Face-Mapping",
                "Prescription & BlueGuard",
                "Frame & Lens Replacement",
                "Complimentary Adjustments",
              ].map((service) => (
                <Typography
                  key={service}
                  variant="body2"
                  sx={{ color: "rgba(244, 241, 234, 0.7)" }}
                >
                  {service}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* Flagship Boutique Column */}
          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#C8B08A",
                display: "block",
                mb: 2,
                fontSize: "0.68rem",
              }}
            >
              Flagship Boutique
            </Typography>
            <Stack spacing={1.6}>
              <Stack
                direction="row"
                spacing={1.2}
                sx={{ alignItems: "center" }}
              >
                <LocationOnOutlinedIcon
                  sx={{ fontSize: 18, color: "#C8B08A", flexShrink: 0 }}
                />
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(244, 241, 234, 0.78)", lineHeight: 1.5 }}
                >
                  BG-10, Central Market-120, Sector 120, Noida, Uttar Pradesh
                  201301
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
                <PhoneOutlinedIcon sx={{ fontSize: 18, color: "#C8B08A" }} />
                <Typography
                  component="a"
                  href="tel:+919217111400"
                  variant="body2"
                  sx={{
                    color: "rgba(244, 241, 234, 0.78)",
                    textDecoration: "none",
                    "&:hover": { color: "#C8B08A" },
                  }}
                >
                  +91 (921) 711-1400
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
                <MailOutlinedIcon sx={{ fontSize: 18, color: "#C8B08A" }} />
                <Typography
                  component="a"
                  href="mailto:mayank@luxonyx.co.in"
                  variant="body2"
                  sx={{
                    color: "rgba(244, 241, 234, 0.78)",
                    textDecoration: "none",
                    "&:hover": { color: "#C8B08A" },
                  }}
                >
                  mayank@luxonyx.co.in
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
                <AccessTimeOutlinedIcon
                  sx={{ fontSize: 18, color: "#C8B08A" }}
                />
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(244, 241, 234, 0.78)" }}
                >
                  Mon – Sun · 11:00 AM – 9:30 PM
                </Typography>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "rgba(244, 241, 234, 0.1)", mb: 3 }} />

        <Box sx={{ textAlign: "center" }}>
          <Typography variant="caption" sx={{ color: "#9A958E" }}>
            © 2026 House of Okkio. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
