import ExpenseData from "./ExpenseData";
import ExpenseForm from "./Components/ExpenseForm";
import ExpenseTable from "./Components/ExpenseTable";
import { useState } from "react";
import "./App.css";
import { UseLocalStorage } from "./Hooks/UseLocalStorage";

const App = () => {
  const [expenses, setExpenses] = UseLocalStorage("expenses", ExpenseData);
  const [editingId, setEditingId] = UseLocalStorage("editingId", '');
  const [editingData, setEditingData] = UseLocalStorage("editingData", '');
  
  return (
    <>
      <h1>Track Your Expense</h1>
      <div className="expense-tracker">
        <ExpenseForm
          setExpenses={setExpenses}
          editingId={editingId}
          setEditingId={setEditingId}
          editingData={editingData}
          setEditingData={setEditingData}
        />
        <ExpenseTable
          expenses={expenses}
          setExpense={setExpenses}
          editingId={editingId}
          setEditingId={setEditingId}
          onEdit={(id, data) => {
            setEditingId(id);
            setEditingData(data);
          }}
        />
      </div>
    </>
  );
};

export default App;
