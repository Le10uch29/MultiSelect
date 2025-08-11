import React, { useState, useMemo } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";

interface Option {
  label: string;
  value: string;
}

interface MultiSelectProps {
  options: Option[];
  selectedOptions: string[];
  onSelectionChange: (updated: string[]) => void;
  placeholder?: string;
}

const MultiSelect: React.FC<MultiSelectProps> = ({
  options = [],
  selectedOptions = [],
  onSelectionChange,
  placeholder = "Выберите...",
}) => {
  const [search, setSearch] = useState<string>("");
  const [isOpen, setIsOpen] = useState<boolean>(false);


  const filteredOptions = useMemo(() => {
    return options.filter((opt) =>
      opt.label.toLowerCase().split(" ").some(word => word.startsWith(search.toLowerCase()))
    );
  }, [options, search]);


  const toggleOption = (value: string) => {
    let updated: string[];
    if (selectedOptions.includes(value)) {
      updated = selectedOptions.filter((v) => v !== value);
    } else {
      updated = [...selectedOptions, value];
    }
    onSelectionChange(updated);
  };


  const removeOption = (value: string) => {
    onSelectionChange(selectedOptions.filter((v) => v !== value));
  };


  const clearAll = () => {
    onSelectionChange([]);
  };

  return (
    <div className="w-full max-w-md">

      {selectedOptions.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {selectedOptions.map((val) => {
            const item = options.find((o) => o.value === val);
            return (
              <span
                key={val}
                className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
              >
                {item?.label}
                <XMarkIcon
                  className="w-4 h-4 cursor-pointer"
                  onClick={() => removeOption(val)}
                />
              </span>
            );
          })}
          <button
            className="text-sm text-red-500 hover:underline"
            onClick={clearAll}
          >
            Очистить все
          </button>
        </div>
      )}

      {/* Поле поиска */}
      <div className="relative">
        <div
          className="border border-gray-300 rounded-lg p-2 cursor-pointer flex justify-between items-center"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-gray-500">{placeholder}</span>
          <svg
            className={`w-5 h-5 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>


        {isOpen && (
          <div className="absolute z-10 bg-white border border-gray-300 rounded-lg mt-1 w-full max-h-60 overflow-auto">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск..."
              className="w-full border-b border-gray-200 p-2 outline-none"
            />

            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <div
                  key={opt.value}
                  onClick={() => toggleOption(opt.value)}
                  className={`p-2 cursor-pointer hover:bg-gray-100 flex items-center justify-between ${
                    selectedOptions.includes(opt.value) ? "bg-blue-50" : ""
                  }`}
                >
                  <span>{opt.label}</span>
                  {selectedOptions.includes(opt.value) && (
                    <svg
                      className="w-4 h-4 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              ))
            ) : (
              <div className="p-2 text-gray-400 text-sm">
                Нет доступных продуктов
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiSelect;
