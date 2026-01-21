
import { useState } from "react";
import { UseLocalStorage } from "./UseLocalStorage";
export function UseFilter(datalist, callback) {
  const [query, setQuery] = UseLocalStorage("query", "");
  const filteredData = datalist.filter((el) => callback(el).toLowerCase().includes(query));
  return [filteredData, setQuery];
}