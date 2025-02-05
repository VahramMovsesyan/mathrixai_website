import React from "react";
import {
  LocalizationProvider,
  DatePicker as MUIDaterPicker,
} from "@mui/x-date-pickers";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { Moment } from "moment";

type DatePickerProps = {
  onChange: (date: Moment) => void;
  value?: Moment;
  defaultValue?: Moment;
  disabled?: boolean;
};

export const DatePicker: React.FC<DatePickerProps> = (props) => {
  const { onChange, value, defaultValue, disabled = false } = props;

  const handleChange = (value: Moment) => {
    onChange(value);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <MUIDaterPicker
        label="Enter date here..."
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        disabled={disabled}
        sx={{ minWidth: "150px" }}
        slotProps={{
          textField: {
            error: false,
          },
        }}
      />
    </LocalizationProvider>
  );
};
