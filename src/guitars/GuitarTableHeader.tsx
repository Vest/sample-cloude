import React from 'react';
import { TableHeaderRow, TableHeaderCell } from '@ui5/webcomponents-react';

export function GuitarTableHeader(): React.ReactElement {
  return (
    <TableHeaderRow slot="headerRow">
      <TableHeaderCell>#</TableHeaderCell>
      <TableHeaderCell>Brand</TableHeaderCell>
      <TableHeaderCell>Model</TableHeaderCell>
      <TableHeaderCell>Type</TableHeaderCell>
      <TableHeaderCell>Year</TableHeaderCell>
      <TableHeaderCell>Price (USD)</TableHeaderCell>
      <TableHeaderCell>Actions</TableHeaderCell>
    </TableHeaderRow>
  );
}
