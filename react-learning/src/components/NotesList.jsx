import NoteItem from "./NoteItem";

function NotesList({notes,handleNoteRemove}) {
  return (
    <ul>
    {notes.map((note,i)=><NoteItem note={note} handleRemoveNote={()=>handleNoteRemove(i)} />)}  
    </ul>
  );
}

export default NotesList;