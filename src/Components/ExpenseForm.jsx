import { useEffect, useRef, useState } from "react";
import Input from "./Input";
import Select from "./Select";

const ExpenseForm = ({ setExpenses, editingId, setEditingId, editingData, setEditingData }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState(""); //simple method for all sperate usestate method use now we use single for all
  const [expense, setExpense] = useState({
    title: "",
    category: "",
    amount: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if(editingId && editingData){
      setExpense({
        title: editingData.title || "",
        category: editingData.category || "",
        amount: String(editingData.amount) || "",
      });
    }
    else{
      setExpense({ title: "", category: "", amount: "" });   
    }
  }, [editingId, editingData]);

  /* const title=useRef()
 const category=useRef()
 const amount=useRef()
   */
  const validateConfig = {
    title: [
      { required: true, message: "please enter a title" },
      { minlength: 5, message: "title must be at least five character long" },
    ],
    category: [{ required: true, message: "please select a category" }],
    amount: [
      { required: true, message: "please select an amount" },
      { pattern: /^\d+$/, message: "amount must be a number" },
    ],
  };

  const validate = (formdata) => {
    const errorData = {};
    Object.entries(formdata).forEach(([key, value]) => {
      if (!validateConfig[key]) return; // Skip fields not in validateConfig (like id)
      validateConfig[key].some((rule) => {
        if (rule.required && !value) {
          errorData[key] = rule.message;
          return true;
        }
        if (rule.minlength && value.length < rule.minlength) {
          errorData[key] = rule.message;
          return true;
        }
        if (rule.pattern && !rule.pattern.test(value)) {
          errorData[key] = rule.message;
          return true;
        }
      });
    });

    setError(errorData);
    return errorData;
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    const errors = validate(expense);

    if (Object.keys(errors).length > 0) {
      return;
    }
    
    const expenseToSave = {
      ...expense,
      amount: Number(expense.amount)
    };
    
    if(editingId){
      setExpenses((prvstate)=>prvstate.map((exp)=>(exp.id===editingId ? {...expenseToSave, id:editingId} : exp)))
      setEditingId(null);
      setEditingData(null);
    }
    else{
      setExpenses((prvstate) => [
        ...prvstate,
        { ...expenseToSave, id: crypto.randomUUID() },
      ]);
    }
    setExpense({ title: "", category: "", amount: "" });
  };

  const handleCancel=()=>{
    setEditingId(null);
    setEditingData(null);
    setExpense({ title: "", category: "", amount: "" });
  }

  return (
    <form className="expense-form" onSubmit={handlesubmit}>
      <Input
        label="Title"
        name="title"
        id="title"
        value={expense.title}
        error={error.title}
        onChange={(e) =>
          setExpense((prvstate) => ({ ...prvstate, title: e.target.value }))
        }
      />

      <Select
        label="Category"
        id="category"
        name="category"
        value={expense.category}
        error={error.category}
        options={["Grocery", "Clothes", "Bills", "Education", "Medicine"]}
        defultOption="Select Category"
        onChange={(e) =>
          setExpense((prvstate) => ({ ...prvstate, category: e.target.value }))
        }
      />

      <Input
        label="Amount"
        name="amount"
        id="amount"
        value={expense.amount}
        error={error.amount}
        onChange={(e) =>
          setExpense((prvstate) => ({ ...prvstate, amount: e.target.value }))
        }
      />
     {/*  <Input
        label="Email"
        name="email"
        id="email"
        value={expense.email}
        error={error.email}
        onChange={(e) =>
          setExpense((prvstate) => ({ ...prvstate, email: e.target.value }))
        }
      /> */}
      <button className="add-btn" type="submit">{editingId ? "Update" : "Add"}</button>
      {editingId && <button type="button" className="cancel-btn" onClick={handleCancel}>Cancel</button>}
    </form>
  );
};



export default ExpenseForm;
