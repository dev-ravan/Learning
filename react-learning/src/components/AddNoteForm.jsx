function AddNoteForm({onChange,value,handleAddClick}) {
  return (
    <form>
      <input placeholder="Enter note..." onChange={onChange} value={value}/>
      <button onClick={handleAddClick}>Add</button>
    </form>
  );
}

export default AddNoteForm;