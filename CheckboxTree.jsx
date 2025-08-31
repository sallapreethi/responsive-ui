import React, { useState } from "react";

const initialData = {
  label: "Select All",
  children: [
    {
      label: "Fruits",
      children: [
        { label: "Apple" },
        { label: "Banana" },
        { label: "Mango" }
      ]
    },
    {
      label: "Vegetables",
      children: [
        { label: "Carrot" },
        { label: "Potato" },
        { label: "Tomato" }
      ]
    }
  ]
};

const Checkbox = ({ node, state, onChange }) => {
  const checked = state[node.label]?.checked || false;
  const indeterminate = state[node.label]?.indeterminate || false;

  return (
    <div style={{ marginLeft: "20px" }}>
      <input
        type="checkbox"
        checked={checked}
        ref={(el) => {
          if (el) el.indeterminate = indeterminate;
        }}
        onChange={() => onChange(node)}
      />
      {node.label}

      {node.children && (
        <div>
          {node.children.map((child) => (
            <Checkbox
              key={child.label}
              node={child}
              state={state}
              onChange={onChange}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default function CheckboxTree() {
  const [state, setState] = useState({});

  const updateState = (node, checked) => {
    let newState = { ...state };

    
    newState[node.label] = { checked, indeterminate: false };

    if (node.children) {
      node.children.forEach((child) => {
        newState = { ...newState, ...updateState(child, checked) };
      });
    }
    return newState;
  };

  const refreshParent = (node, newState) => {
    if (!node.children) return;

    node.children.forEach((child) => refreshParent(child, newState));

    if (node.children) {
      const childStates = node.children.map(
        (c) => newState[c.label] || { checked: false, indeterminate: false }
      );
      const allChecked = childStates.every((c) => c.checked);
      const someChecked = childStates.some(
        (c) => c.checked || c.indeterminate
      );

      newState[node.label] = {
        checked: allChecked,
        indeterminate: !allChecked && someChecked
      };
    }
  };

  const handleChange = (node) => {
    const current = state[node.label]?.checked || false;
    let newState = { ...state, ...updateState(node, !current) };

    refreshParent(initialData, newState);
    setState(newState);
  };

  return (
    <div>
      <h2>Nested Checkbox Example</h2>
      <Checkbox node={initialData} state={state} onChange={handleChange} />
    </div>
  );
}