import React, { ChangeEvent, useState } from "react";
import { Stack, TextField } from "@mui/material";
import { AlternateEmail, Email, Person, Send } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";

export const ContactForm = () => {
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleChangeFullName = (event: ChangeEvent<HTMLInputElement>) => {
    const newFullName = event.target.value;
    setFullName(newFullName);
  };

  const handleChangeEmail = (event: ChangeEvent<HTMLInputElement>) => {
    const newEmail = event.target.value;
    setEmail(newEmail);
  };

  const handleChangeMessage = (event: ChangeEvent<HTMLInputElement>) => {
    const newMessage = event.target.value;
    setMessage(newMessage);
  };

  return (
    <Stack width={0.6} direction="column" alignItems="center" spacing={2}>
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
        loading={loading}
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
