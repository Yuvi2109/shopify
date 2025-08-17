import React, { useContext } from 'react';
import '../CSS/ShopCategory.css';
import { ShopContext } from '../Context/ShopContext';
import Item from '../Components/Item/Item';

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="shop-category">
      <img className="shopcategory-banner" src={props.banner} alt="Banner" />

      <div className="shopcategory-indexsort">
        <p>
          <span>Showing 1–{all_product.filter(p => p.category === props.category).length}</span> products
        </p>
        <div className="shopcategory-sort">
          sort by
        </div>
      </div>

      <div className="shopcategory-product">
        {all_product
          .filter(item => item.category === props.category)
          .map((item, i) => (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))}
      </div>

      <div className="shopcategory-loadmore">Explore more</div>
    </div>
  );
};

export default ShopCategory;
