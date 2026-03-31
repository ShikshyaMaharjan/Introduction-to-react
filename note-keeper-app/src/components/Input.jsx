import { useState } from "react";

import LibraryAddIcon from "@mui/icons-material/LibraryAdd";
import Zoom from "@mui/material/Zoom";

export default function Input(props) {
  const [isExpanded, setIsExpanded] = useState(false);

  function expandInputAreaHandler() {
    setIsExpanded(true);
  }

  return (
    <>
      <form onSubmit={props.onAddNote}>
        {isExpanded && (
          <input
            name="title"
            type="text"
            placeholder="Title"
            value={props.note.title}
            onChange={props.onNoteChange}
            required
          />
        )}
        <textarea
          name="content"
          placeholder="Take a note..."
          rows={isExpanded ? "3" : "1"}
          value={props.note.content}
          onChange={props.onNoteChange}
          required
          onClick={expandInputAreaHandler}
        />
        <Zoom in={isExpanded}>
          <button type="submit" >
            <LibraryAddIcon sx={{ fontSize: 30 }} />
          </button>
        </Zoom>
      </form>
    </>
  );
}
