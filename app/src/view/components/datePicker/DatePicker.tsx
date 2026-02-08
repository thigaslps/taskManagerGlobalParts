"use client";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { ptBR } from "@mui/x-date-pickers/locales";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { useState } from "react";

dayjs.locale("pt-br");

interface DatePickerComponentProps {
  label: string;
  value?: string | null;
  onChange: (date: string | null) => void;
  required?: boolean;
}

const DatePickerComponent: React.FC<DatePickerComponentProps> = ({
  label,
  value,
  onChange,
  required,
}) => {
  const [date, setDate] = useState<string | null>(null);
  return (
    <div className={`relative flex flex-col gap-1 ${required ? "pb-5" : ""}`}>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="pt-br"
        localeText={
          ptBR.components.MuiLocalizationProvider.defaultProps.localeText
        }
      >
        <DatePicker
          label={label}
          value={value ? dayjs(value, "YYYY-MM-DD") : date ? dayjs(date, "YYYY-MM-DD") : null}
          format="DD/MM/YYYY"
          onChange={(date) => {
            onChange(date ? date.format("YYYY-MM-DD") : null);
            setDate(date ? date.format("YYYY-MM-DD") : null);
          }}
          minDate={dayjs().startOf("day")}
          disablePast
          slotProps={{
            textField: {
              size: "small",
              fullWidth: true,
            },
          }}
        />
      </LocalizationProvider>

      {required && (
        <span className="absolute text-[12px] left-0 bottom-0 text-darkGray">
          (Obrigatório)
        </span>
      )}
    </div>
  );
};

export default DatePickerComponent;
