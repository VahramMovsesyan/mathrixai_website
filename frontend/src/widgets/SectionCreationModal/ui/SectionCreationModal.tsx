import React, { useState } from "react";
import { Button, Divider, Modal, Stack, TextField } from "@mui/material";
import { LoadingButton } from "@mui/lab";

import { Dropzone } from "src/shared/ui";

export const SectionCreationModal: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button variant="contained" size="small" onClick={handleOpen}>
        Apply for this job
      </Button>

      <Modal
        open={open}
        onClose={onClose}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Stack
          width={0.5}
          maxWidth={0.5}
          borderRadius={2}
          direction="column"
          flexWrap="wrap"
          justifyContent="space-between"
          alignItems="flex-start"
          gap={3}
          useFlexGap
          padding={4}
          bgcolor="info.light"
        >
          <Stack
            width={1}
            direction="row"
            justifyContent="space-between"
            gap={2}
            useFlexGap
          >
            <TextField
              size="small"
              label="First name"
              required
              sx={{
                flex: 1,
              }}
            />
            <TextField
              size="small"
              label="Last name"
              required
              sx={{
                flex: 1,
              }}
            />
          </Stack>

          <TextField
            size="small"
            label="Email"
            fullWidth
            required
            sx={{
              maxWidth: 0.6,
            }}
          />
          <TextField
            size="small"
            fullWidth
            label="Phone"
            required
            sx={{
              maxWidth: 0.3,
            }}
          />

          <Divider
            component="div"
            color="info.dark"
            sx={{
              width: 1,
            }}
          />

          <Dropzone uploadTitle="Upload CV" />

          <Stack
            width={1}
            direction="row"
            justifyContent="space-between"
            gap={2}
            useFlexGap
          >
            <TextField
              size="small"
              label="Desired Pay"
              required
              sx={{
                flex: 1,
              }}
            />

            <TextField
              size="small"
              label="Linkedin profile url"
              sx={{
                flex: 1,
              }}
            />
          </Stack>

          <TextField
            size="small"
            label="Motivation letter"
            fullWidth
            multiline
            minRows={4}
            maxRows={6}
          />

          <Stack direction="row" spacing={1} alignSelf="flex-end">
            <Button
              onClick={onClose}
              sx={{
                color: "primary.dark",
              }}
            >
              Cancel
            </Button>

            <LoadingButton variant="contained">Apply</LoadingButton>
          </Stack>
        </Stack>
      </Modal>
    </>
  );
};
