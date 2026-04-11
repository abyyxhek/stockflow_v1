import React from 'react';
import SalesBilling from './SalesBilling';

const SalesStock = () => {
  // This component renders SalesBilling with the stock-check tab active
  return <SalesBilling initialTab="stock-check" />;
};

export default SalesStock;
