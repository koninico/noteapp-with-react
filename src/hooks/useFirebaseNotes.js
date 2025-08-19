import { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot,
  orderBy,
  query 
} from 'firebase/firestore';
import { db } from './firebase';

export const useFirebaseNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Firestoreからリアルタイムでノートを取得
  useEffect(() => {
    const q = query(collection(db, 'notes'), orderBy('modDate', 'desc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const notesData = [];
      querySnapshot.forEach((doc) => {
        notesData.push({
          id: doc.id,
          ...doc.data()
        });
      });
      setNotes(notesData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ノート追加
  const addNote = async (noteData) => {
    try {
      const docRef = await addDoc(collection(db, 'notes'), {
        ...noteData,
        modDate: Date.now()
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding note: ', error);
    }
  };

  // ノート更新
  const updateNote = async (id, noteData) => {
    try {
      const noteRef = doc(db, 'notes', id);
      await updateDoc(noteRef, {
        ...noteData,
        modDate: Date.now()
      });
    } catch (error) {
      console.error('Error updating note: ', error);
    }
  };

  // ノート削除
  const deleteNote = async (id) => {
    try {
      await deleteDoc(doc(db, 'notes', id));
    } catch (error) {
      console.error('Error deleting note: ', error);
    }
  };

  return {
    notes,
    loading,
    addNote,
    updateNote,
    deleteNote
  };
};
