import React, { ChangeEvent } from "react";
import { Stack, TextField } from "@mui/material";
import { AlternateEmail, Email, Person, Send } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";

import { contactModel } from "src/entities/contact";
import { useAppDispatch, useAppSelector } from "src/shared/hooks";

export const ContactForm = () => {
  const dispatch = useAppDispatch();

  const fullName = useAppSelector(contactModel.selectors.selectFullName);
  const email = useAppSelector(contactModel.selectors.selectEmail);
  const message = useAppSelector(contactModel.selectors.selectMessage);
  const isLoading = useAppSelector(contactModel.selectors.selectIsLoading);

  const handleChangeFullName = (event: ChangeEvent<HTMLInputElement>) => {
    const newFullName = event.target.value;
    dispatch(contactModel.actions.changeFullName(newFullName));
  };

  const handleChangeEmail = (event: ChangeEvent<HTMLInputElement>) => {
    const newEmail = event.target.value;
    dispatch(contactModel.actions.changeEmail(newEmail));
  };

  const handleChangeMessage = (event: ChangeEvent<HTMLInputElement>) => {
    const newMessage = event.target.value;
    dispatch(contactModel.actions.changeMessage(newMessage));
  };

  return (
    <Stack
      width={0.6}
      direction="column"
      alignItems="center"
      spacing={2}
      sx={{
        width: {
          xs: 1,
        },
      }}
    >
      <Stack width={1} direction="row" alignItems="flex-end">
        <Person color="primary" sx={{ mr: 1, my: 0.5 }} />
        <TextField
          fullWidth
          size="small"
          label="Full name"
          variant="standard"
          onChange={handleChangeFullName}
          value={fullName}
        />
      </Stack>

      <Stack width={1} direction="row" alignItems="flex-end">
        <AlternateEmail color="primary" sx={{ mr: 1, my: 0.5 }} />
        <TextField
          fullWidth
          size="small"
          label="Email"
          variant="standard"
          onChange={handleChangeEmail}
          value={email}
        />
      </Stack>

      <Stack width={1} direction="row" alignItems="flex-start">
        <Email color="primary" sx={{ mr: 1, my: 0.5 }} />
        <TextField
          fullWidth
          multiline
          focused
          rows={6}
          size="small"
          label="Message"
          variant="outlined"
          onChange={handleChangeMessage}
          value={message}
        />
      </Stack>

      <LoadingButton
        loading={isLoading}
        size="small"
        variant="contained"
        color="primary"
        endIcon={<Send />}
        sx={{
          alignSelf: "flex-end",
        }}
      >
        Send
      </LoadingButton>
    </Stack>
  );
};
