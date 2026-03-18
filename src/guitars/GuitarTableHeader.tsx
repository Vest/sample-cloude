import React from 'react';

export function GuitarTableHeader(): React.ReactElement {
  return (
    <thead>
      <tr>
        <th>#</th>
        <th>Brand</th>
        <th>Model</th>
        <th>Type</th>
        <th>Year</th>
        <th>Price (USD)</th>
        <th>Actions</th>
      </tr>
    </thead>
  );
}
