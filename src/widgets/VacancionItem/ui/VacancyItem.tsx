import React from "react";
import { Button, Divider, Stack, Typography } from "@mui/material";

export const VacancyItem: React.FC = () => {
  return (
    <Stack
      width={1}
      direction="row"
      justifyContent="space-between"
      alignItems="center"
    >
      <Typography>Procurement Specialist</Typography>

      <Button variant="contained" size="small" color="primary">
        Apply now
      </Button>
    </Stack>
  );
};
