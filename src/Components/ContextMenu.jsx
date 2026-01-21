import React from 'react'

const ContextMenu = ({menuPosition, setMenuPosition, setExpense, rowId, onEdit, filteredData, allExpenses}) => {
    if(!menuPosition.left) return null;
  return (
    <div className="context-menu" style={{position:'absolute', left:menuPosition.left, top:menuPosition.top}}>
        <div onClick={() => {
          const expenseToEdit = (allExpenses || filteredData).find(exp => exp.id === rowId);
          if (expenseToEdit) {
            onEdit(rowId, expenseToEdit);
          }
          setMenuPosition({});
        }}>Edit</div>
       
        <div onClick={()=>{
          setExpense(prev=>prev.filter(expense=>expense.id!==rowId))

          setMenuPosition({})
        }}
        >Delete</div>
    </div>

  )
}

export default ContextMenu
