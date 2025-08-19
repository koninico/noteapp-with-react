import React from "react";
import "./Main.css";
import ReactMarkdown from "react-markdown";

const Main = ({ activeNote, onUpdateNote }) => {
  const onEditNote = (key, value) => {
    // ノートの編集ロジックを実装
    onUpdateNote({
      ...activeNote, // 既存のノートの内容を展開
      [key]: value, // 更新するキーと値を指定
      modDate: Date.now(), // 更新日時を現在のタイムスタンプに設定
    });
  };

  if (!activeNote) {
    return <div className="no-active-note">ノートが選択されていません</div>;
  }

  return (
    <div className="app-main">
      <div className="app-main-note-edit">
        <input
          id="title"
          type="text"
          value={activeNote.title}
          onChange={(e) => onEditNote("title", e.target.value)}
        />
        <textarea
          id="content"
          placeholder="ノートの内容を記入"
          value={activeNote.content}
          onChange={(e) => onEditNote("content", e.target.value)}
        ></textarea>
      </div>
      <div className="app-main-note-preview">
        <h1 className="preview-title">{activeNote.title}</h1>
        <div className="markdown-preview">
          <ReactMarkdown>{activeNote.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default Main;
