import { Dropdown } from "@nextui-org/react"
import { useState } from "react";


export const SelectNext = () => {
  const [selected, setSelected] = useState(new Set(["opcion1"]));

  const handleSelectionChange = (keys: any) => {
    // NextUI can pass a string for single selection or a Set for multiple.
    if (typeof keys === "string") {
      setSelected(new Set([keys]));
    } else if (keys instanceof Set) {
      setSelected(keys as Set<string>);
    } else {
      // fallback: try to construct a Set
      setSelected(new Set(Array.from(keys ?? [])));
    }
  };

  return (
    <Dropdown>
      <Dropdown.Button flat>
        {[...selected][0]}
      </Dropdown.Button>
      <Dropdown.Menu
        aria-label="Selección única"
        selectionMode="single"
        selectedKeys={selected}
        onSelectionChange={handleSelectionChange}
      >
        <Dropdown.Item key="opcion1">Opción 1</Dropdown.Item>
        <Dropdown.Item key="opcion2">Opción 2</Dropdown.Item>
        <Dropdown.Item key="opcion3">Opción 3</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};
