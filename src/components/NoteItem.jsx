function NoteItem({ note, deleteNote }) {
  return (
    <div className="note-item">
        <div class="details">
      <h3>Note Title:{note.title}</h3>
      <p>Description:{note.description}</p></div>
      <button onClick={() => deleteNote(note.id)}>X</button>
    </div>
  );
}

export default NoteItem;
