
export default function Sidebar(props) {
   

    const noteElements = props.notes.map((note) => (
        <div key={note.id}>
            <div
                
                className={`title ${
                    note.id === props.currentNote.id ? "selected-note" : ""
                }`}
                onClick={() => props.setCurrentNoteId(note.id)}
            >
                <div className="note-info">
            
                <h6>{note.body.split("\n")[0]}....</h6></div>
                <button className="delete-note" onClick={()=>props.deleteNote(note.id)}>X</button>
            
            </div>
        </div>
    ))

    return (
        <section className="pane sidebar">
            <div className="sidebar--header">
                <h3>Notes</h3>
                <button className="new-note" onClick={props.newNote}>+</button>
               
            </div>
            {noteElements}
        </section>
    )
}
