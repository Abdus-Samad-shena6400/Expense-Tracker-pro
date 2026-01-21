import React, { useState } from "react";
import { UseFilter } from "../Hooks/UseFilter";
import { UseSort } from "../Hooks/UseSort";
import ContextMenu from "./ContextMenu";
import { UseLocalStorage } from "../Hooks/UseLocalStorage";

const ExpenseTable = ({ expenses, setExpense, onEdit }) => {
  const [menuPosition, setMenuPosition] = UseLocalStorage("menuPosition", {});
  const [filteredData, setQuery] = UseFilter(expenses, (data) => data.category);
  const [sortedData, handleSort, sortBy, sortOrder, clearSort] = UseSort(filteredData);
  const [rowId, setRowId] = useState();
  const totalAmount = filteredData.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <>
      <ContextMenu
        menuPosition={menuPosition}
        setMenuPosition={setMenuPosition}
        setExpense={setExpense}
        rowId={rowId}
        onEdit={onEdit}
        filteredData={filteredData}
        allExpenses={expenses}
      />
      <table className="expense-table" onClick={(e) => setMenuPosition({})}>
        <thead>
          <tr>
           <th className="amount-column">
              <div>
                <span>Title</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow up-arrow"
                  onClick={() => handleSort("title", "asc")}
                  style={{ cursor: "pointer" }}
                >
                  <title>Ascending</title>
                  <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow down-arrow"
                  onClick={() => handleSort("title", "desc")}
                  style={{ cursor: "pointer" }}
                >
                  <title>Descending</title>
                  <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
                </svg>
              </div>
            </th>
            <th>
              <span>Category</span>
              <select onChange={(e) => setQuery(e.target.value.toLowerCase())} style={{marginTop: '8px', display: 'block', width: '100%'}}>
                 <option value="">All</option>
                <option value="grocery">Grocery</option>
                <option value="clothes">Clothes</option>
                <option value="bills">Bills</option>
                <option value="education">Education</option>
                <option value="medicine">Medicine</option>
              </select>
            </th>
            <th className="amount-column">
              <div>
                <span>Amount</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow up-arrow"
                  onClick={() => handleSort("amount", "asc")}
                  style={{ cursor: "pointer" }}
                >
                  <title>Ascending</title>
                  <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow down-arrow"
                  onClick={() => handleSort("amount", "desc")}
                  style={{ cursor: "pointer" }}
                >
                  <title>Descending</title>
                  <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
                </svg>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map(({ id, title, category, amount }) => (
            <tr
              key={id}
              onContextMenu={(e) => {
                e.preventDefault();
                setMenuPosition({ left: e.clientX, top: e.clientY });
                setRowId(id);
              }}
            >
              <td>{title}</td>
              <td>{category}</td>
              <td>${amount}</td>
            </tr>
          ))}
          <tr>
            <th>Total</th>
            <th>
              <button 
                onClick={clearSort}
                className="clear-sort-btn"
                style={{
                  width: "100%",
                  color: "black",
                  cursor: "pointer",
                  backgroundColor: "transparent",
                  border: "none",
                  fontSize: "1rem",
                  fontWeight: "600",
                  textAlign: "left",
                 
                }}
              >
                Clear Sort
              </button>
            </th>
            <th>${totalAmount}</th>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default ExpenseTable;
