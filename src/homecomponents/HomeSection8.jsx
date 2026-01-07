
import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';

const faqData = [
  {
    question: "What exactly is Flashoot?",
    answer:
      "Flashoot is an on-demand content creation platform that connects you with trained creators to shoot and deliver high-quality content quickly.",
  },
  {
    question: "How is it different from hiring a regular videographer?",
    answer:
      "Flashoot is faster, more affordable, and flexible. You don’t need long contracts or heavy equipment — everything is shot using iPhones by trained creators.",
  },
  {
    question: "What packages do you offer?",
    answer:
      "We offer multiple packages based on shoot duration, content type, and delivery timelines. You can choose what suits your needs best.",
  },
  {
    question: "Is everything really done on an iPhone?",
    answer:
      "Yes. Our creators use high-end iPhones with professional techniques to deliver stunning, social-media-ready content.",
  },
  {
    question: "How fast is the delivery really?",
    answer:
      "Most projects are delivered within 24–72 hours depending on the selected package.",
  },
  {
    question: "Can I book a specific creator or a female Flashooter?",
    answer:
      "Yes, you can request a specific creator or female Flashooter while booking, subject to availability.",
  },
  {
    question: "What exactly is Flashoot?",
    answer:
      "Flashoot is an on-demand content creation platform that connects you with trained creators to shoot and deliver high-quality content quickly.",
  },
  {
    question: "What exactly is Flashoot?",
    answer:
      "Flashoot is an on-demand content creation platform that connects you with trained creators to shoot and deliver high-quality content quickly.",
  },
  {
    question: "What exactly is Flashoot?",
    answer:
      "Flashoot is an on-demand content creation platform that connects you with trained creators to shoot and deliver high-quality content quickly.",
  },
  {
    question: "What exactly is Flashoot?",
    answer:
      "Flashoot is an on-demand content creation platform that connects you with trained creators to shoot and deliver high-quality content quickly.",
  },
  {
    question: "What exactly is Flashoot?",
    answer:
      "Flashoot is an on-demand content creation platform that connects you with trained creators to shoot and deliver high-quality content quickly.",
  },
];

const HomeSection8 = () => {
  return (
    <Box
      sx={{
        background:
          "radial-gradient(circle at top, #5b0f14 0%, #2b0508 70%)",
        color: "#fff",
        padding: { xs: "40px 20px", md: "80px 100px" },
      }}
    >
      {/* Heading */}
      <Box textAlign="center" mb={6}>
        <Typography
          variant="caption" className="border-1 border-orange-900/100"
          sx={{
            backgroundColor: "#7a1c22",
            padding: "6px 14px",
            borderRadius: "20px",
            display: "inline-block",
            marginBottom: "12px",
            fontSize: "10px",
            letterSpacing: "1px",
          }}
        ><AutoAwesomeOutlinedIcon className="text-red-500"/>
          FREQUENTLY ASKED QUESTIONS
        </Typography>

        <Typography variant="h4" fontWeight="bold" mb={1}>
          Got Questions?
        </Typography>

        <Typography variant="body2" sx={{ color: "#9e9797ff" }}>
          Everything you need to know about becoming a Flashooter
        </Typography>
      </Box>

      {/* FAQ Accordions Centered */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center", // centers horizontally
          gap: "12px", // spacing between accordions
        }}
      >
        {faqData.map((item, index) => (
          <Accordion
            key={index}
            sx={{
              backgroundColor: "rgba(255,255,255,0.05)",
              color: "#e1dcdcff",
              minHeight: "48px",
              width: { xs: "100%", sm: "600px" }, // responsive width
              borderRadius: "12px",
              boxShadow: "none",
              "&:before": { display: "none" },
               "&:hover": {
            backgroundColor: "rgba(255,255,255,0.15)", 
            color: "#e01010ff",
    },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "#d7cfcfff" }} />}
            >
              <Typography fontWeight={500}>{item.question}</Typography>
            </AccordionSummary>

            <AccordionDetails>
              <Typography
                variant="body2"
                sx={{ color: "#e0e0e0", lineHeight: 1.6 }}
              >
                {item.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
};

export default HomeSection8;
