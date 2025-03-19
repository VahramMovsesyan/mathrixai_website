import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Container, Divider, Stack, Typography } from "@mui/material";
import { ArrowCircleLeft } from "@mui/icons-material";

import { careersModel } from "src/entities/careers";
import { useAppSelector } from "src/shared/hooks";
import { CareerType } from "src/shared/config";
import { Logo } from "src/shared/ui";
import { RoutePaths } from "src/app/model";
import { employmentLabels, URL_PATH } from "src/shared/model";
import { CareerApplyModal } from "src/widgets/CareerApplyForm";

export const AboutCareerPage: React.FC = () => {
  const params = useParams();
  const navigate = useNavigate();

  const careerId = params.careerId as CareerType["id"];
  const career = useAppSelector((state) =>
    careersModel.selectors.selectCareerByID(state, careerId),
  );

  return (
    <Container maxWidth="xl">
      <Stack
        width={1}
        direction="column"
        alignItems="flex-start"
        spacing={2}
        padding={4}
        borderRadius={4}
        bgcolor="info.dark"
      >
        <Logo />

        <Stack width={1} direction="row" alignItems="flex-start" spacing={2}>
          <Stack
            width={1}
            direction="column"
            alignItems="flex-start"
            padding={4}
            spacing={2}
            useFlexGap
            borderRadius={4}
            bgcolor="info.main"
          >
            <Button
              startIcon={<ArrowCircleLeft fontSize="small" />}
              size="small"
              color="primary"
              onClick={() => navigate(RoutePaths.CAREER)}
            >
              Job openings
            </Button>

            <Stack direction="column">
              <Typography variant="h5" fontWeight="bold" color="primary.dark">
                {career.title}
              </Typography>

              <Typography variant="subtitle2">
                {employmentLabels[career.employmentType]}, {career.location}
              </Typography>
            </Stack>

            <Divider
              component="div"
              color="info.dark"
              sx={{
                width: 1,
                marginY: 2,
              }}
            />

            <Typography variant="subtitle2">
              Application Deadline: {career.deadline}
            </Typography>

            <Typography variant="subtitle1" color="primary.dark">
              Responsibilities
            </Typography>

            <Stack direction="column">
              {career.responsibilities.map((responsibility) => (
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={2}
                  key={responsibility}
                >
                  <Stack
                    width="8px"
                    height="8px"
                    borderRadius="50%"
                    bgcolor="primary.main"
                  ></Stack>
                  <Typography variant="subtitle2">{responsibility}</Typography>
                </Stack>
              ))}
            </Stack>

            <Typography variant="subtitle1" color="primary.dark">
              Requirements
            </Typography>

            <Stack direction="column">
              {career.requirements.map((responsibility) => (
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={2}
                  key={responsibility}
                >
                  <Stack
                    width="8px"
                    height="8px"
                    borderRadius="50%"
                    bgcolor="primary.main"
                  ></Stack>
                  <Typography variant="subtitle2">{responsibility}</Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>

          <Stack
            direction="column"
            alignItems="flex-start"
            padding={4}
            useFlexGap
            borderRadius={4}
            bgcolor="info.main"
            flexShrink={0}
          >
            <CareerApplyModal />

            <Divider
              component="div"
              color="info.dark"
              sx={{
                width: 1,
                marginY: 2,
              }}
            />

            <Typography variant="caption" fontWeight="bold">
              Link to This Job
            </Typography>

            <Typography
              variant="caption"
              sx={{
                border: "1px solid",
                borderColor: "primary.dark",
                paddingY: 0.3,
                paddingX: 1,
                borderRadius: 2,
              }}
            >
              {URL_PATH}
              {RoutePaths.CAREER}/{careerId}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Container>
  );
};
