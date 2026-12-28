'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {DatePicker} from '@hbuesing/ui-library';
import {PreviewRow} from './preview-layout';
import {useState} from 'react';

const activeView = new Date(2028, 3, 15);
const min = new Date(2028, 3, 10);
const max = new Date(2028, 3, 20);

export default function DefaultDatePicker() {
  const dark = usePreviewDarkMode();
  const [date, setDate] = useState<Date | null>(activeView);

  return (
    <PreviewRow>
      <DatePicker placeholder="Appointment date" locale="en-GB" value={date} onChange={setDate} dark={dark}/>
    </PreviewRow>
  );
}

export function DatePickerRange() {
  const dark = usePreviewDarkMode();
  const [date, setDate] = useState<Date | null>(null);

  return (
    <PreviewRow>
      <DatePicker
        placeholder="Travel date"
        value={date}
        onChange={setDate}
        min={min}
        max={max}
        activeView={activeView}
        locale="en-GB"
        dateFormat={{day: 'numeric', month: 'long', year: 'numeric'}}
        weekStart="sun"
        dark={dark}
      />
    </PreviewRow>
  );
}
