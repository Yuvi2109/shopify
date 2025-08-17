import React, { use, useContext } from 'react';
import { ShopContext } from '../Context/Shopcontext';
import { useParams } from 'react-router-dom'; 
import ProductDisplay from '../Components/Breadcrums/ProductDisplay/ProductDisplay';

const Product = () => {
  const { all_product } = useContext(ShopContext);
  const {productid} = useParams();
  const product = all_product.find((e)=> e.id === productid);
  return (
    <div>
      <ProductDisplay product={product}/>
    </div>
  );
};

export default Product;
