import React from 'react'
import './Newcollections.css'
import new_collection from '../assets/newcollection'
import Item from '../Components/Item/Item'

const Newcollections = () => {
  return (
    <div>
      <div className="newcollections"></div>
      <h1>New Collections</h1>
      <hr />
      <div className="collections">
        {new_collection.map((item,i) => {
            return <Item key={i} id={item.id} name={item.name} image={item.image}
             new_price={item.new_price} old_price={item.old_price} /> 
        })}
      </div>
    </div>
  )
}

export default Newcollections
