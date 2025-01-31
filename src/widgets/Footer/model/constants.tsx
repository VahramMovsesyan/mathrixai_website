import { Instagram, Facebook, LinkedIn, X } from "@mui/icons-material";
import React from "react";

export const mediaLinksData: { icon: React.ReactNode; link: string }[] = [
  {
    icon: <Instagram />,
    link: "https://www.instagram.com/",
  },
  {
    icon: <Facebook />,
    link: "https://www.facebook.com/",
  },
  {
    icon: <LinkedIn />,
    link: "https://www.linkedin.com/company/mathrix-ai/",
  },
  {
    icon: <X />,
    link: "https://x.com/",
  },
];
