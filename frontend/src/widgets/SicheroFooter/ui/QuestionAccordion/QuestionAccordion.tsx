import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { blueGrey } from "@mui/material/colors";

type QuestionAccordionProps = {
  title: string;
  description: string;
  defaultExpanded?: boolean;
};

export const QuestionAccordion: React.FC<QuestionAccordionProps> = (props) => {
  const { title, description, defaultExpanded = false } = props;

  return (
    <Accordion defaultExpanded={defaultExpanded}>
      <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />}>
        <Typography component="span" color={blueGrey[500]}>
          {title}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>{description}</AccordionDetails>
    </Accordion>
  );
};
