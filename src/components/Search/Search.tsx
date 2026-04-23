import { useCallback, useContext, useRef, useState } from "react";
import c from "./Search.module.css";

import debounce from "lodash.debounce";

import { SearchContext } from "../../App";

function useSearch() {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error("useSearch must be used inside provider");
  }

  return context;
}

export const Search = () => {
  const [value, setValue] = useState("");
  const { setSearchValue } = useSearch();

  const inputRef = useRef<HTMLInputElement | null>(null);

  const onCLickClear = () => {
    setSearchValue("");
    setValue("");
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const updateSearchValue = useCallback(
    debounce((str) => {
      setSearchValue(str);
      console.log(str);
    }, 500),
    [],
  );

  const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    updateSearchValue(e.target.value);
  };

  return (
    <div className={c.root}>
      <svg
        className={c.icon}
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 22 22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m21 21-4.34-4.34" />
        <circle cx="11" cy="11" r="8" />
      </svg>
      <input
        ref={inputRef}
        className={c.input}
        placeholder="Поиск кофе..."
        value={value}
        onChange={onChangeInput}
      />

      {value.trim().length != 0 && (
        <svg
          onClick={onCLickClear}
          className={c.clear}
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      )}
    </div>
  );
};
