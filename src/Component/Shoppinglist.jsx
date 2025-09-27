import { useState, useEffect } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faChevronLeft,
  faCircle,
  faCheckCircle,
  faPlus,
  faPen,
  faCheck,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

const Shoppinglist = () => {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [totalItemCount, setTotalItemCount] = useState(0);
  const [editingIndex, setEditingIndex] = useState(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // page reload hote hi items uthana
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("allItems"));
    if (storedItems) {
      setItems(storedItems);
      calculateTotal(storedItems);
    }
     setIsInitialLoad(false);
  }, []);

  // items save krna
 useEffect(() => {
  if (!isInitialLoad) {
    console.log("✅ Saving to localStorage:", items);
    localStorage.setItem("allItems", JSON.stringify(items));
  }
}, [items, isInitialLoad]);

  const handleAddButtonClick = () => {
    if (inputValue.trim() === "") return;

    const newItem = {
      itemName: inputValue,
      quantity: 1,
      isSelected: false,
    };

    const newItems = [...items, newItem];
    setItems(newItems);
    setInputValue("");
    calculateTotal(newItems);
  };

  const handleQuantityIncrease = (index) => {
    const newItems = [...items];
    newItems[index].quantity++;
    setItems(newItems);
  };

  const handleQuantityDecrease = (index) => {
    const newItems = [...items];
    if (newItems[index].quantity > 1) {
      newItems[index].quantity--;
      setItems(newItems);
    }
  };

  const deleteBtn = (index) => {
    const updatedItems = items.filter((item, Itemindex) => Itemindex !== index);
    setItems(updatedItems);
    calculateTotal(updatedItems);
  };

  const toggleComplete = (index) => {
    const newItems = [...items];
    newItems[index].isSelected = !newItems[index].isSelected;
    setItems(newItems);
  };

  const calculateTotal = (Items) => {
    setTotalItemCount(Items.length);
  };

  const handleEditClick = (index) => {
    setEditingIndex(index);
    setInputValue(items[index].itemName);
  };

  const handleSaveEdit = () => {
    if (inputValue.trim() === "") return;

    const newItems = [...items];
    newItems[editingIndex].itemName = inputValue;
    setItems(newItems);
    setInputValue("");
    setEditingIndex(null);
  };

  return (
    <div className="app-background">
      <div className="main-container">
        <p className="mainHeading">Shopping List Card</p>

        <div className="add-item-box">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="add-item-input"
            placeholder={
              editingIndex !== null ? "Edit item name..." : "Add an item..."
            }
          />
          <FontAwesomeIcon
            className="addOrCheck"
            icon={editingIndex !== null ? faCheck : faPlus}
            onClick={
              editingIndex !== null ? handleSaveEdit : handleAddButtonClick
            }
          />
        </div>

        <div className="item-list">
          {items.map((item, index) => (
            <div className="item-container" key={index}>
              <div className="item-name" onClick={() => toggleComplete(index)}>
                {item.isSelected ? (
                  <>
                    <FontAwesomeIcon icon={faCheckCircle} />
                    <span className="completed">{item.itemName}</span>
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faCircle} />
                    <span>{item.itemName}</span>
                  </>
                )}
              </div>

              <div className="quantity">
                <button>
                  <FontAwesomeIcon
                    icon={faChevronLeft}
                    onClick={() => handleQuantityDecrease(index)}
                  />
                </button>
                <span>{item.quantity}</span>
                <button>
                  <FontAwesomeIcon
                    icon={faChevronRight}
                    onClick={() => handleQuantityIncrease(index)}
                  />
                </button>
              </div>

              <button className="cancel-btn">
                <FontAwesomeIcon
                  onClick={() => deleteBtn(index)}
                  className="faTrash"
                  icon={faTrash}
                />
              </button>

              <button className="edit-button" onClick={() => handleEditClick(index)}>
                <FontAwesomeIcon className="faPen" icon={faPen} />
              </button>
            </div>
          ))}
        </div>

        <div className="total">Total: {totalItemCount}</div>
      </div>
    </div>
  );
};

export default Shoppinglist;
