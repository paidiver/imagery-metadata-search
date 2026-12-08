import { Card, CardBody, CardHeader } from '@heroui/card';
import { Divider } from '@heroui/divider';
import { ReactNode } from 'react';
import { IconButton } from 'src/components/common/IconButton';
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from 'src/components/common/Table';
import { SetMetadataRecord } from 'src/types/setSearch';

import { MetadataLink } from './MetadataLink';

interface SetMetadataDetailsProps {
  item: SetMetadataRecord;
  close: () => void;
}

const titleise = (key: string) =>
  key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, character => character.toUpperCase());

const formatValue = (key: string, value: unknown): ReactNode => {
  if (value === null || value === undefined || value === '') return 'None';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';

  if (Array.isArray(value)) {
    if (value.length === 0) return 'None';

    return (
      <ul className="list-disc space-y-1 pl-5">
        {value.map((entry, index) => (
          <li key={index}>{formatValue(key, entry)}</li>
        ))}
      </ul>
    );
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value);
    if (entries.length === 0) return 'None';

    return (
      <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1">
        {entries.map(([key, entry]) => (
          <div key={key} className="col-span-2 grid grid-cols-subgrid">
            <dt className="font-semibold">{titleise(key)}:</dt>
            <dd className="min-w-0 break-words">{formatValue(key, entry)}</dd>
          </div>
        ))}
      </dl>
    );
  }

  if (typeof value === 'string' && /(?:^|_)(?:handles?|uris?)$/i.test(key)) {
    return <MetadataLink value={value} />;
  }

  return String(value);
};

export function SetMetadataDetails({ item, close }: SetMetadataDetailsProps) {
  const hiddenFields = new Set(['id', 'created', 'modified', 'created_by', 'modified_by']);
  const rows = Object.entries(item).filter(([key]) => !hiddenFields.has(key));

  return (
    <Card>
      <CardHeader>
        <div className="w-full flex justify-between items-center">
          <h2>Metadata Set Details</h2>
          <IconButton title="Close metadata details" onPress={close}>
            <span className="fa fa-close text-white" />
          </IconButton>
        </div>
      </CardHeader>
      <Divider />
      <CardBody>
        <Table isStriped aria-label="Table of metadata set values">
          <TableHeader>
            <TableColumn>Key</TableColumn>
            <TableColumn>Value</TableColumn>
          </TableHeader>
          <TableBody>
            {rows.map(([key, value]) => (
              <TableRow key={key}>
                <TableCell>
                  <b>{titleise(key)}</b>
                </TableCell>
                <TableCell>
                  <div className="max-w-full whitespace-normal break-words">{formatValue(key, value)}</div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardBody>
    </Card>
  );
}
