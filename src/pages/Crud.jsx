import { useState } from "react";
import "../styles/crud.css";

export default function Crud() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  const addItem = () => {
    setItems([...items, { id: Date.now(), text }]);
    setText("");
  };

  const deleteItem = (id) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="crud-container">
      <h3>Total Records: {items.length}</h3>
      <div>
        <input value={text} onChange={e => setText(e.target.value)} />
        <button onClick={addItem}>Add</button>
      </div>

      {items.map(i => (
        <div key={i.id} className="crud-item">
          <span>{i.text}</span>
          <button className="delete-btn" onClick={() => deleteItem(i.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
