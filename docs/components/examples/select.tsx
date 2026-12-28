'use client';
import {usePreviewDarkMode} from './use-preview-dark-mode';
import {PreviewRow} from './preview-layout';
import {Select} from '@hbuesing/ui-library';
import {useState} from 'react';

const options = [
  {value: 'coffee', label: 'Coffee'},
  {value: 'tea', label: 'Tea'},
  {value: 'water', label: 'Water'},
];

const groups = [
  {
    label: 'Citrus',
    options: [
      {value: 'orange', label: 'Orange'},
      {value: 'lemon', label: 'Lemon', disabled: true},
    ],
  },
  {
    label: 'Berries',
    options: [
      {value: 'blueberry', label: 'Blueberry'},
      {value: 'raspberry', label: 'Raspberry'},
    ],
  },
];

export default function DefaultSelect() {
  const dark = usePreviewDarkMode();
  const [drink, setDrink] = useState('');

  return (
    <PreviewRow>
      <Select placeholder="Choose a drink" options={options} value={drink} onChange={setDrink} dark={dark}/>
    </PreviewRow>
  );
}

export function SearchableSelect() {
  const dark = usePreviewDarkMode();
  const [fruit, setFruit] = useState<string[]>([]);

  return (
    <PreviewRow>
      <Select
        placeholder="Choose fruit"
        options={groups}
        value={fruit}
        onChange={setFruit}
        multi
        searchable
        searchPlaceholder="Search fruit"
        width="16rem"
        dark={dark}
      />
    </PreviewRow>
  );
}
