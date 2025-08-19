import "./App.css";
import Sidebar from "./components/Sidebar.jsx";
import Main from "./components/Main.jsx";
import { useState } from "react";
import uuid from "react-uuid";
import { useEffect } from "react";

function App() {
  const [notes, setNotes] = useState(JSON.parse(localStorage.getItem("notes")) || []); 
  // ローカルストレージからノートデータを取得,JSON形式で保存されているので、それをjavaScriptのオブジェクトに変換する
  const [activeNote, setActiveNote] = useState(false);

  //ローカルストレージにデータを保存する
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes)); //""内は任意のキー名
    //JSON.stringifyは、JavaScriptのオブジェクトをJSON文字列に変換するメソッド,
    // 単にnoteだとオブジェクト形式のまま保存されるので、文字列に変換する必要がある
  }, [notes]);

  
  useEffect(() => {
      setActiveNote(notes[0].id);
      // notes[0].idは、最初のノートのIDを取得してactiveNoteに設定する
      // これにより、アプリケーションが初期化されたときに、最初のノートが自動的に選択される
  }, []);

  const onAddNote = () => {
    const newNote = {
      id: uuid(),
      title: "新しいノート",
      content: "",
      modDate: Date.now(),
    };
    setNotes([...notes, newNote]);
    //...noteは以前のノートを保持,newNoteは新しいノート
    console.log(notes);
  };

  const onDeleteNote = (id) => {
    // ノート削除のロジックを実装
    const filterNotes = notes.filter((note) => note.id !== id);
    setNotes(filterNotes);
  };

  const getActiveNote = () => {
    return notes.find((note) => note.id === activeNote);
  };

const onUpdateNote = (updatedNote) => {
  // ノート更新のロジックを実装
  const updateNotesArray = notes.map((note) => {// 各ノートをループしてnote配列を更新してupdateNotesArrayに格納する
    // noteは現在のノート、updatedNoteは更新されたノート
    // note.idがupdatedNote.idと一致する場合
    if (note.id === updatedNote.id) {
      return updatedNote; // 更新されたノートを返す
    }else {
      return note; // それ以外のノートはそのまま返す
    }
  });
  setNotes(updateNotesArray); // 更新されたノートの配列をセット,notesを更新する
};

  return (
    <div className="App">
      <Sidebar
        onAddNote={onAddNote}
        notes={notes}
        setNotes={setNotes}
        onDeleteNote={onDeleteNote}
        activeNote={activeNote}
        setActiveNote={setActiveNote}
      />
      <Main activeNote={getActiveNote()} onUpdateNote={onUpdateNote} />
    </div>
  );
}

export default App;
