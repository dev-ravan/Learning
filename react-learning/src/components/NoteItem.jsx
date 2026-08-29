function NoteItem({note, handleRemoveNote}) {
  return (
    <li key={note}>
      <p>{note}</p>
      <button onClick={handleRemoveNote}>Delete</button>
    </li>
  );
}

export default NoteItem;