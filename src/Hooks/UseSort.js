import { useState } from "react";
import { UseLocalStorage } from "./UseLocalStorage";

export function UseSort(datalist) {
  const [sortBy, setSortBy] = UseLocalStorage("sortBy", ""); // "title" or "amount"
  const [sortOrder, setSortOrder] = UseLocalStorage("sortOrder", "asc"); // "asc" or "desc"

  const sortedData = [...datalist].sort((a, b) => {
    // If no sorting is selected, return original order
    if (!sortBy) return 0;

    let compareValue = 0;

    if (sortBy === "title") {
      // Sort by title alphabetically
      compareValue = a.title.localeCompare(b.title);
    } else if (sortBy === "amount") {
      // Sort by amount numerically
      compareValue = a.amount - b.amount;
    }

    // Reverse if descending order
    return sortOrder === "asc" ? compareValue : -compareValue;
  });

  const handleSort = (column, direction) => {
    // Set both column and direction directly
    setSortBy(column);
    setSortOrder(direction);
  };

  const clearSort = () => {
    // Clear sorting to show original order
    setSortBy(null);
    setSortOrder("asc");
  };

  return [sortedData, handleSort, sortBy, sortOrder, clearSort];
}
