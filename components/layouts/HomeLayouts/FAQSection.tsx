"use client";

import React, { useState } from "react";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { motion, AnimatePresence } from "framer-motion";
import { AppColors } from "@/utils/enum";
import AppButton from "@/components/widgets/AppButton";

interface FAQItem {
  code: string;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    code: "01",
    question: "Can I get my power lenses fitted in your frames?",
    answer:
      "Of course! Just share your latest eye prescription, and we’ll fit the right lenses into the frame you choose.",
  },
  {
    code: "02",
    question: "What types of lenses do you offer?",
    answer:
      "We offer precision single-vision, digital progressive, photochromic, polarized sun, and BlueGuard anti-glare lenses from leading optical houses including Zeiss and Essilor.",
  },
  {
    code: "03",
    question: "Can I bring my old frame for new lenses?",
    answer:
      "Yes. Bring your favourite frame to our Sector 120 atelier—our opticians will inspect its structural integrity and craft fresh lenses tailored to your current prescription.",
  },
  {
    code: "04",
    question: "What if my glasses don’t fit properly?",
    answer:
      "Every pair includes complimentary lifetime adjustments, bridge and temple alignment, and ultrasonic spa cleaning so your eyewear always feels weightless.",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <Box
      id="faq"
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
        <Grid
          container
          spacing={{ xs: 6, md: 10 }}
          sx={{ alignItems: "flex-start" }}
        >
          {/* Left Editorial Header */}
          <Grid size={{ xs: 12, md: 5 }}>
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
              FAQ&apos;S
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: { xs: "36px", sm: "46px", md: "56px" },
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: AppColors.TEXT_DARK,
                mb: 4,
              }}
            >
              Everything You Need{" "}
              <Box component="span" sx={{ color: AppColors.ACCENT }}>
                to Know
              </Box>
            </Typography>

            <AppButton
              href="#footer"
              sx={{
                backgroundColor: AppColors.TEXT_DARK,
                color: AppColors.PRIMARY,
                "&:hover": {
                  backgroundColor: AppColors.ACCENT,
                  color: AppColors.WHITE,
                },
              }}
            >
              Visit Atelier
            </AppButton>
          </Grid>

          {/* Right Architectural Hairline Accordion */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                borderTop: "1px solid rgba(17, 17, 17, 0.14)",
              }}
            >
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <Box
                    key={item.code}
                    sx={{
                      position: "relative",
                      borderBottom: "1px solid rgba(17, 17, 17, 0.14)",
                      transition: "background-color 0.3s ease",
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "2px",
                        backgroundColor: AppColors.ACCENT,
                        transform: isOpen ? "scaleY(1)" : "scaleY(0)",
                        transformOrigin: "top",
                        transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                      },
                    }}
                  >
                    <Box
                      component="button"
                      type="button"
                      onClick={() => toggle(idx)}
                      aria-expanded={isOpen}
                      sx={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 3,
                        py: { xs: 3, md: 3.5 },
                        px: { xs: 2, md: 3 },
                        background: "transparent",
                        border: 0,
                        cursor: "pointer",
                        textAlign: "left",
                        color: "inherit",
                        outline: "none",
                        "&:focus-visible": {
                          boxShadow: `inset 0 0 0 1px ${AppColors.ACCENT}`,
                        },
                        "&:hover .faq-question": {
                          color: AppColors.ACCENT,
                        },
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={{ xs: 2, md: 3 }}
                        sx={{ alignItems: "baseline" }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "0.75rem",
                            letterSpacing: "0.2em",
                            color: isOpen
                              ? AppColors.ACCENT
                              : "rgba(17, 17, 17, 0.4)",
                            fontWeight: 600,
                            flexShrink: 0,
                            transition: "color 0.3s ease",
                          }}
                        >
                          {item.code}
                        </Typography>
                        <Typography
                          className="faq-question"
                          sx={{
                            fontFamily: "var(--font-serif)",
                            fontSize: { xs: "1.15rem", md: "1.35rem" },
                            lineHeight: 1.35,
                            color: isOpen
                              ? AppColors.TEXT_DARK
                              : "rgba(17, 17, 17, 0.88)",
                            transition: "color 0.3s ease",
                          }}
                        >
                          {item.question}
                        </Typography>
                      </Stack>

                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          color: isOpen
                            ? AppColors.ACCENT
                            : "rgba(17, 17, 17, 0.6)",
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                          transition:
                            "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s ease",
                        }}
                      >
                        <AddIcon sx={{ fontSize: 20 }} />
                      </Box>
                    </Box>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.38,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ overflow: "hidden" }}
                        >
                          <Box
                            sx={{
                              pb: { xs: 3, md: 3.5 },
                              pr: { xs: 2, md: 8 },
                              pl: { xs: 6, md: 8.5 },
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: { xs: "15px", md: "16px" },
                                lineHeight: 1.7,
                                color: "rgba(17, 17, 17, 0.68)",
                              }}
                            >
                              {item.answer}
                            </Typography>
                          </Box>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Box>
                );
              })}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
