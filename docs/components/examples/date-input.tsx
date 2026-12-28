'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {DateInput} from '@hbuesing/ui-library';
import {PreviewStack} from './preview-layout';
import {useState} from 'react';

const exampleDate = new Date(2028, 3, 15);

export default function DefaultDateInput() {
  const dark = usePreviewDarkMode();
  const [date, setDate] = useState<Date | null>(null);

  return (
    <PreviewStack>
      <DateInput
        placeholder="Appointment date"
        value={date}
        onChange={setDate}
        activeView={exampleDate}
        locale="en-US"
        helpText="Use MM/DD/YYYY, for example 04/15/2028."
        dark={dark}
      />
    </PreviewStack>
  );
}

export function DateInputStates() {
  const dark = usePreviewDarkMode();
  const [date, setDate] = useState<Date | null>(null);

  return (
    <PreviewStack>
      <DateInput
        placeholder="Confirmed date"
        value={exampleDate}
        onChange={() => {}}
        locale="en-US"
        readOnly
        dark={dark}
      />
      <DateInput
        placeholder="Travel date"
        value={date}
        onChange={setDate}
        activeView={exampleDate}
        locale="en-US"
        variant="outlined"
        error={date === null}
        helpText={date === null ? 'Choose a travel date.' : undefined}
        dark={dark}
      />
    </PreviewStack>
  );
}
