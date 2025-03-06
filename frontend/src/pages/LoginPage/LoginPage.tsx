import React, { useMemo } from "react";
import {
  Checkbox,
  FormControlLabel,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  EmailRounded,
  LockRounded,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { Navigate } from "react-router-dom";
import { LoadingButton } from "@mui/lab";

import { authModel } from "src/entities/auth";
import { useAppDispatch, useAppSelector } from "src/shared/hooks";
import { RoutePaths } from "src/app/model/routes";

export const LoginPage: React.FC = () => {
  const dispatch = useAppDispatch();

  const isAuth = useAppSelector(authModel.selectors.selectIsAuth);

  const email = useAppSelector(authModel.selectors.selectEmail);
  const password = useAppSelector(authModel.selectors.selectPassword);
  const error = useAppSelector(authModel.selectors.selectError);
  const loading = useAppSelector(authModel.selectors.selectIsLoading);
  const passwordVisible = useAppSelector(
    authModel.selectors.selectPasswordVisibility,
  );
  const rememberChecked = useAppSelector(
    authModel.selectors.selectRememberChecked,
  );

  const loginDisabled = useMemo(() => {
    return !email || !password || loading || !!error.email || !!error.password;
  }, [email, password, loading]);

  const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    dispatch(authModel.actions.setEmail(value));
  };

  const handleChangePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    dispatch(authModel.actions.setPassword(value));
  };

  const handleCheckRemember = (_: React.SyntheticEvent, checked: boolean) => {
    dispatch(authModel.actions.setRemember(checked));
  };

  const handlePasswordVisibility = () => {
    dispatch(authModel.actions.setPasswordVisibility());
  };

  const handleLogin = async () => {
    if (!loginDisabled) {
      await dispatch(authModel.thunks.login());
    }
  };

  if (isAuth) {
    return <Navigate to={RoutePaths.ADMIN} />;
  }

  return (
    <Stack
      width={1}
      height="100vh"
      direction="row"
      justifyContent="center"
      alignItems="center"
    >
      <Stack
        width={1}
        maxWidth="sm"
        direction="column"
        justifyContent="center"
        alignItems="center"
        gap={2}
        border={2}
        borderRadius={4}
        borderColor="primary.main"
        paddingY={2}
        paddingX={8}
      >
        <Stack
          width={1}
          direction="column"
          justifyContent="center"
          alignItems="center"
          gap={0.5}
        >
          <Typography variant="h4" color="text.primary">
            Sign in
          </Typography>

          <Typography
            variant="subtitle2"
            fontWeight={400}
            color="text.secondary"
          >
            Welcome, please sign in to continue
          </Typography>
        </Stack>

        <TextField
          placeholder="Email"
          size="small"
          value={email}
          onChange={handleChangeEmail}
          fullWidth
          required
          slotProps={{
            input: {
              autoComplete: "off",
              startAdornment: <EmailRounded fontSize="small" color="primary" />,
              sx: {
                gap: 1,
              },
            },
          }}
          sx={{
            "& > .MuiInputBase-root": {
              fontSize: 14,
            },
          }}
          error={!!error.email}
          helperText={error.email}
        />

        <TextField
          placeholder="Password"
          size="small"
          value={password}
          onChange={handleChangePassword}
          fullWidth
          required
          slotProps={{
            input: {
              type: passwordVisible ? "text" : "password",
              autoCorrect: "off",
              autoComplete: "off",
              sx: {
                gap: 1,
              },
              startAdornment: <LockRounded fontSize="small" color="primary" />,
              endAdornment: (
                <IconButton
                  size="small"
                  sx={{
                    color: "secondary.main",
                  }}
                  onClick={handlePasswordVisibility}
                >
                  {passwordVisible ? (
                    <Visibility fontSize="small" />
                  ) : (
                    <VisibilityOff fontSize="small" />
                  )}
                </IconButton>
              ),
            },
          }}
          sx={{
            "& > .MuiInputBase-root": {
              fontSize: 14,
            },
          }}
          error={!!error.password}
          helperText={error.password}
        />

        <FormControlLabel
          checked={rememberChecked}
          onChange={handleCheckRemember}
          control={<Checkbox />}
          label={
            <Typography
              variant="subtitle2"
              fontWeight={400}
              color="text.secondary"
            >
              Remember me
            </Typography>
          }
          color="primary"
          sx={{
            alignSelf: "flex-start",
          }}
        />

        <LoadingButton
          loading={loading}
          disabled={loginDisabled}
          onClick={handleLogin}
          variant="contained"
          sx={{
            width: 0.3,
          }}
        >
          Log In
        </LoadingButton>
      </Stack>
    </Stack>
  );
};
