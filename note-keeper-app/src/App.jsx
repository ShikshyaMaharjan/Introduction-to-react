import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Input from "./components/Input";
import NoteList from "./components/note/NoteList";

function App() {
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState({
    title: "",
    content: "",
  });

  function handleNoteChange(event) {
    const { name, vlaue } = event.traget;
    // console.log(name, vlaue);
    setNote((prevNote) => {
      return {
        ...prevNote,
        [name]: vlaue, //key andvalue
      };
    });
  }
  function handelAddNote(event) {
    event.preventDefault();

    setNotes((prevNotes) => {
      return [
        ...prevNotes,
        {
          id: crypto.randomUUID(),
          title: note.title,
          content: note.content,
        },
      ];
    });

    setNote({
      title:"",
      content:"",
    });
  function handelDeleteNote(id) {
    const updatedNotes=notes.filter((note)=>note,id !== id);
    setNotes(updatedNotes);
  }

  }
  return (
    <>
      <Header />
      <main>
        <Input note={note} onNoteChange={handleNoteChange} />
        <NoteList notes={notes} onDelete={handelDeleteNote} />
      </main>
      <Footer />
    </>
  );
}

export default App;
