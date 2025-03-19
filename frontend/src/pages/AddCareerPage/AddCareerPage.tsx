import React from "react";
import { Container, Stack, TextField } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import moment from "moment/moment";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "src/shared/hooks";
import { careersModel } from "src/entities/careers";
import { EmploymentsSelect } from "src/features";
import { CareerType } from "src/shared/config";
import { DatePicker } from "src/shared/ui";
import { RoutePaths } from "src/app/model";

export const AddCareerPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { title, responsibilities, requirements, location, deadline } =
    useAppSelector(careersModel.selectors.selectNewCareer);

  const handleChange = (data: Partial<CareerType>) => {
    dispatch(careersModel.actions.changeNewCareer(data));
  };

  const handleAddCareer = () => {
    dispatch(careersModel.thunks.createCareer());
    navigate(RoutePaths.ADMIN);
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        height: 1,
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Stack
        width={1}
        direction="column"
        justifyContent="center"
        spacing={2}
        useFlexGap
        padding={2}
        borderRadius={3}
        sx={{
          backgroundColor: "primary.light",
        }}
      >
        <TextField
          size="small"
          label="Title"
          value={title}
          onChange={(event) => handleChange({ title: event.target.value })}
        />
        <TextField
          size="small"
          label="Responsibilities"
          multiline
          maxRows={16}
          minRows={8}
          value={responsibilities.join("\n")}
          onChange={(event) => {
            const value = event.target.value;
            handleChange({ responsibilities: value.split("\n") });
          }}
        />
        <TextField
          size="small"
          label="Requirements"
          multiline
          maxRows={16}
          minRows={8}
          value={requirements.join("\n")}
          onChange={(event) => {
            const value = event.target.value;
            handleChange({ requirements: value.split("\n") });
          }}
        />

        <EmploymentsSelect />

        <TextField
          size="small"
          label="Location"
          value={location}
          onChange={(event) => handleChange({ location: event.target.value })}
        />

        <DatePicker
          value={moment(deadline)}
          onChange={(value) =>
            handleChange({ deadline: value.format("MMMM dd, yyyy") })
          }
          label="Deadline"
          sx={{ width: 1 }}
        />

        <LoadingButton
          variant="contained"
          sx={{
            alignItems: "flex-end",
          }}
          onClick={handleAddCareer}
        >
          Add career
        </LoadingButton>
      </Stack>
    </Container>
  );
};
