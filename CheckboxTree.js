import React, { useState } from "react";

const CheckboxTree = () => {
  const [checkedItems, setCheckedItems] = useState({
    apple: false,
    banana: false,
    mango: false,
    carrot: false,
    potato: false,
    tomato: false,
  });

  const fruits = ["apple", "banana", "mango"];
  const vegetables = ["carrot", "potato", "tomato"];

  const allSelected =
    fruits.every(fruit => checkedItems[fruit]) &&
    vegetables.every(veg => checkedItems[veg]);

  const fruitsSelected = fruits.every(fruit => checkedItems[fruit]);
  const vegetablesSelected = vegetables.every(veg => checkedItems[veg]);

  const handleChange = (item) => {
    setCheckedItems({ ...checkedItems, [item]: !checkedItems[item] });
  };

  const handleSelectAll = () => {
    const newState = {};
    [...fruits, ...vegetables].forEach(item => {
      newState[item] = !allSelected;
    });
    setCheckedItems(newState);
  };

  const handleFruits = () => {
    const newState = { ...checkedItems };
    fruits.forEach(item => {
      newState[item] = !fruitsSelected;
    });
    setCheckedItems(newState);
  };

  const handleVegetables = () => {
    const newState = { ...checkedItems };
    vegetables.forEach(item => {
      newState[item] = !vegetablesSelected;
    });
    setCheckedItems(newState);
  };

  
  const handleClearAll = () => {
    const newState = {};
    [...fruits, ...vegetables].forEach(item => {
      newState[item] = false;
    });
    setCheckedItems(newState);
  };

 
  const selectedItems = Object.keys(checkedItems).filter(
    (key) => checkedItems[key]
  );

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={allSelected}
          onChange={handleSelectAll}
        />
        Select All
      </label>
      <br />

      <label>
        <input
          type="checkbox"
          checked={fruitsSelected}
          onChange={handleFruits}
        />
        Fruits
      </label>
      <br />
      {fruits.map((fruit) => (
        <label key={fruit} style={{ marginLeft: "20px" }}>
          <input
            type="checkbox"
            checked={checkedItems[fruit]}
            onChange={() => handleChange(fruit)}
          />
          {fruit.charAt(0).toUpperCase() + fruit.slice(1)}
        </label>
      ))}
      <br />

      <label>
        <input
          type="checkbox"
          checked={vegetablesSelected}
          onChange={handleVegetables}
        />
        Vegetables
      </label>
      <br />
      {vegetables.map((veg) => (
        <label key={veg} style={{ marginLeft: "20px" }}>
          <input
            type="checkbox"
            checked={checkedItems[veg]}
            onChange={() => handleChange(veg)}
          />
          {veg.charAt(0).toUpperCase() + veg.slice(1)}
        </label>
      ))}

      
      <div style={{ marginTop: "20px" }}>
        <h3>Selected Items:</h3>
        {selectedItems.length > 0 ? (
          <ul>
            {selectedItems.map((item) => (
              <li key={item}>{item.charAt(0).toUpperCase() + item.slice(1)}</li>
            ))}
          </ul>
        ) : (
          <p>No items selected</p>
        )}
      </div>

      
      <button onClick={handleClearAll} style={{ marginTop: "10px" }}>
        Clear All
      </button>
    </div>
  );
};

export default CheckboxTree;