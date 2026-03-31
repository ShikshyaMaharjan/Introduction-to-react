import NoteItem from "./NoteItem";
// import {dummyNotes} from '../../data/dummy-notes';
import  sleepingImage from '../..assests/images/sleeping.png';

export default function NoteList(props) {
  return props.notes.length == 0 ?
  <div className="empty-icon-container">
    <img src={sleepingImage} alt="empty-icon" classname="empty-icon"/>
    <p>No not kep yet</p>
    </div>: <ul>
      {Props.notes.map((note) => {
        return(

        )
    </ul>
  return (
    <NoteItem
            key={note.id}
            title={node.title}
            content={note.content}
            onDelete={() => Props.onDelete(note.id)}
          />
    <ul>
  );
}
