import React, { createContext, useState } from 'react';
import '../CSS/ShopContext.css';

// Create Context
export const ShopContext = createContext(null);

const ShopContextProvider = ({ children }) => {
  // ✅ Product Data (use unique IDs)
  const all_product = [
    {
      id: 101,
      name: 'Kids Shirt',
      category: 'kids',
      image: 'https://www.mashup.in/cdn/shop/files/M-6392Maroon_2.jpg?v=1683573164',
      new_price: 300,
      old_price: 500
    },
    {
      id: 102,
      name: 'Mens Jean',
      category: 'mens',
      image: 'https://m.media-amazon.com/images/I/81Sqh7EKwxL._UY1100_.jpg',
      new_price: 700,
      old_price: 1200
    },
    {
      id: 103,
      name: 'Kurti',
      category: 'women',
      image: 'https://www.libas.in/cdn/shop/files/1_33a25d6e-c493-49fd-9ae7-3e415440e6ee.jpg?v=1739181170',
      new_price: 500,
      old_price: 800
    },
        {
        id: 1,
        name: "Kurti",
        category: "women",
        image: "https://www.libas.in/cdn/shop/files/1_33a25d6e-c493-49fd-9ae7-3e415440e6ee.jpg?v=1739181170",
        new_price: 50.0,
        old_price: 80.5
    },
      {
      id: 2,
      name: 'Mens Shirt',
      category: 'mens',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvBdscr29D3ny7QvK4Sg7vdsW86G2khPmphQarLTut60bi-Ou1SPxs_aj9Ytyejpx0vjg&usqp=CAU',
      new_price: 700,
      old_price: 1200
    },
        {
      id: 2,
      name: 'Mens T Shirt',
      category: 'mens',
      image: ' https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/29339820/2024/5/17/a41b0d28-4aa1-4c5f-b2ec-fc6fe32f47c91715941737710FlirtyFrillDressShirtsMastHarbourMenShirtsMastHarbourMenShir1.jpg',
      new_price: 700,
      old_price: 1200
    },
        {
      id: 2,
      name: 'Mens Shirt',
      category: 'mens',
      image: 'https://media.powerlook.in/catalog/product/d/p/dp_2_1_29.jpg?aio=w-640',
      new_price: 700,
      old_price: 1200
    },
    {
        id: 1,
        name: "Kurti",
        category: "women",
        image: "https://www.libas.in/cdn/shop/files/1_33a25d6e-c493-49fd-9ae7-3e415440e6ee.jpg?v=1739181170",
        new_price: 50.0,
        old_price: 80.5
    },
        {
      id: 1,
      name: 'Kids T-Shirt',
      category: 'kids',
      image: ' https://brownliving.in/cdn/shop/files/human-nature-kids-unisex-organic-cotton-t-shirt-white-ek-saath-sustainable-kids-t-shirts-brown-living-hn-kt-white-2-473026.jpg?v=1720439122',
      new_price: 300,
      old_price: 500
    },
    {
      id: 2,
      name: 'Mens Shirt',
      category: 'mens',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSwHNBPwd6PiWjVuM90prx7Y2LZ5NmKn48K_-QbMFry-hYWlIp5Jxx2d-ElKJtfj9dqJE&usqp=CAU',
      new_price: 700,
      old_price: 1200
    },
    {
      id: 3,
      name: 'Kids Jeans',
      category: 'kids',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpHxfMP8oaIxdmhPrqE-QzSP7lu8oI7erxGC9gPFK6GKWDEpnJeToPdps9mL0RyuTVKL8&usqp=CAU',
      new_price: 600,
      old_price: 1000
    },
    {
      id: 1,
      name: 'Kids Shirt',
      category: 'kids',
      image: 'https://shop.mango.com/assets/rcs/pics/static/T1/fotos/outfit/S/17083275_TC-99999999_01.jpg?ts=1750426532925&imwidth=1024&imdensity=1',
      new_price: 300,
      old_price: 500
    },
    {
      id: 2,
      name: 'Mens Jean',
      category: 'mens',
      image: 'https://www.crossjeans.com/cdn/shop/files/E_161_294_cross_jeans_null_1_1445x.jpg?v=1732868519',
      new_price: 700,
      old_price: 1200
    },
    {
      id: 3,
      name: 'Kids Jeans',
      category: 'kids',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi2R2dwBHeuXKtHySNlM0_Kh3daepEwgxfUf8xhTO9uUD1cKU9bpw02O6DVH63_XpRM2w&usqp=CAU',
      new_price: 600,
      old_price: 1000
    },
    {
      id: 1,
      name: 'Kids Shirt',
      category: 'kids',
      image: 'https://thehouseofrare.com/cdn/shop/files/CREWRED00210-vmake.webp?v=1743512195',
      new_price: 300,
      old_price: 500
    },
    {
      id: 2,
      name: 'Mens Shirt',
      category: 'mens',
      image: 'https://litb-cgis.rightinthebox.com/desc_image/202408/bps/desc/inc/pktyvs1722500382766.jpg',
      new_price: 700,
      old_price: 1200
    },
    {
      id: 3,
      name: 'Kids Jeans',
      category: 'kids',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReW16O6ogkW69Y3EnSaoAkynHJSZSf2FHIz2G7ZKYC2HUohIeI_5HrsFkOWXvl8-qtRuY&usqp=CAU',
      new_price: 600,
      old_price: 1000
    },
    {
      id: 1,
      name: 'Kids T-Shirt',
      category: 'kids',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdPeNWHe5BLb6X5qmrdAahpZWKIwL-iBzFKtSIteFLwVYQHVb6RvB-Ts_oqP16kdy32zM&usqp=CAU',
      new_price: 300,
      old_price: 500
    },
    {
      id: 2,
      name: 'Mens Jean',
      category: 'mens',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJHu0mkQY1xAPF8CJeLPwf-ArEXRLoDhA0LyoRqM2WggEOR6d0tFyHqY1bI2AU7u-nDFU&usqp=CAU',
      new_price: 700,
      old_price: 1200
    },
    {
      id: 3,
      name: 'Kids Jeans',
      category: 'kids',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt8BY_FTjzQanO1qPwODoLPRSQ6RB-wuEPGkruDkdN84HunhfpNtuB551epd0BgAD-wow&usqp=CAU',
      new_price: 600,
      old_price: 1000
    },
    {
      id: 1,
      name: 'Kids Shirt',
      category: 'kids',
      image: 'https://www.iconicindia.com/cdn/shop/files/8905241168590_5.jpg?v=1752586607',
      new_price: 300,
      old_price: 500
    },
    {
      id: 2,
      name: 'Mens Shirt',
      category: 'mens',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUjoGf192g87vpuMjygXqGXS_4Ysq6aPRH-I36dQPcah0YmX9yZePex8VEh7v8ZePWcd8&usqp=CAU',
      new_price: 700,
      old_price: 1200
    },
     {
      id: 1,
      name: 'Kids Shirt',
      category: 'kids',
      image: 'https://www.mashup.in/cdn/shop/files/M-6392Maroon_2.jpg?v=1683573164',
      new_price: 300,
      old_price: 500
    },
    {
      id: 2,
      name: 'Mens Jean',
      category: 'mens',
      image: 'https://m.media-amazon.com/images/I/81Sqh7EKwxL._UY1100_.jpg',
      new_price: 700,
      old_price: 1200
    },
    {
      id: 3,
      name: 'Kids Jeans',
      category: 'kids',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwEWCRRXzJQeLlFz5wthXLBVnlCNe9ik6eJu8frViHRBfT1MudC-6lZfYoExJnruUghaE&usqp=CAU',
      new_price: 600,
      old_price: 1000
    },
        {
      id: 2,
      name: 'Mens Shirt',
      category: 'mens',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSwHNBPwd6PiWjVuM90prx7Y2LZ5NmKn48K_-QbMFry-hYWlIp5Jxx2d-ElKJtfj9dqJE&usqp=CAU',
      new_price: 700,
      old_price: 1200
    },
      {
      id: 2,
      name: 'Mens T Shirt',
      category: 'mens',
      image: ' https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/29339820/2024/5/17/a41b0d28-4aa1-4c5f-b2ec-fc6fe32f47c91715941737710FlirtyFrillDressShirtsMastHarbourMenShirtsMastHarbourMenShir1.jpg',
      new_price: 700,
      old_price: 1200
    },
    
  ];

  // ✅ Initialize empty cart with product IDs
  const getDefaultCart = () => {
    let cart = {};
    for (let i = 0; i < all_product.length; i++) {
      cart[all_product[i].id] = 0;
    }
    return cart;
  };

  const [cartItems, setCartItems] = useState(getDefaultCart());

  // ✅ Add to cart
  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] + 1
    }));
  };

  // ✅ Remove from cart
  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] > 0 ? prev[itemId] - 1 : 0
    }));
  };

  // ✅ Calculate total cart amount
  const getTotalCartAmount = () => {
    let total = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let product = all_product.find((p) => p.id === Number(item));
        total += product.new_price * cartItems[item];
      }
    }
    return total;
  };

  // ✅ Context value
  const contextValue = {
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
