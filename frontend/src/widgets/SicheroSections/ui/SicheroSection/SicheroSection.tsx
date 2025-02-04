import React, { useEffect, useRef } from "react";
import { Stack, Typography } from "@mui/material";
import { blueGrey } from "@mui/material/colors";

type SicheroSectionProps = {
  image: string;
  title: string;
  text: string;
  index: number;
};

export const SicheroSection: React.FC<SicheroSectionProps> = (props) => {
  const { image, title, text, index } = props;

  const sectionRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const section = sectionRef.current;
    const parent = section.parentElement as HTMLDivElement;
    const nextSection = parent.children[index + 1];
    const rect = section.getBoundingClientRect();
    const nextRect = nextSection?.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (nextRect && nextRect.top <= windowHeight && nextRect.top >= 80) {
      section.style.opacity = `${(nextRect.top - 80) / 1000}`;
    }

    if (rect.top <= windowHeight) {
      if (!(index % 2)) {
        (section.children[1] as HTMLImageElement).style.transform =
          `translateX(${rect.top - 80 >= 0 ? rect.top - 80 : 0}px)`;

        (section.children[0] as HTMLImageElement).style.transform =
          `translateX(-${rect.top - 80 >= 0 ? rect.top - 80 : 0}px)`;
      } else {
        (section.children[0] as HTMLImageElement).style.transform =
          `translateX(${rect.top - 80 >= 0 ? rect.top - 80 : 0}px)`;

        (section.children[1] as HTMLImageElement).style.transform =
          `translateX(-${rect.top - 80 >= 0 ? rect.top - 80 : 0}px)`;
      }
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Stack
      ref={sectionRef}
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      width="100%"
      height="calc(100vh - 124px)"
      spacing={4}
      overflow="hidden"
      position="sticky"
      top={80}
      padding={4}
      useFlexGap
      sx={{
        "&:nth-of-type(2n)": {
          flexDirection: "row-reverse",
        },
      }}
    >
      <img
        src={image}
        alt={title}
        width="50%"
        style={{
          transition: "all 0.2s",
        }}
      />

      <Stack
        direction="column"
        alignItems="flex-start"
        justifyContent="center"
        spacing={4}
        useFlexGap
        sx={{
          transition: "all 0.2s",
        }}
      >
        <Typography variant="h5" color={blueGrey[700]}>
          {title}
        </Typography>
        <Typography variant="subtitle1" color={blueGrey[500]}>
          {text}
        </Typography>
      </Stack>
    </Stack>
  );
};
