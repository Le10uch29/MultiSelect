import React, { useState } from "react";
import MultiSelect from "../components/Multiselect";

const App: React.FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  const options = [
    { label: "Apple", value: "apple" },
    { label: "Orange", value: "orange" },
    { label: "Banana", value: "banana" },
    { label: "Grape", value: "grape" },
    { label: "Mango", value: "mango" },
    { label: "Apple Pie", value: "apple pie" },
    { label: "Banana Pie", value: "banana pie" },
    { label: "Orange Pie", value: "orange pie" },
    { label: "Grape Pie", value: "grape pie" },
    { label: "Mango Pie", value: "mango pie" },
  ];

  return (
    <div className="p-4">
      <MultiSelect
        options={options}
        selectedOptions={selected}
        onSelectionChange={setSelected}
        placeholder="Выберите фрукты и пироги"
      />
    </div>
  );
};

export default App;