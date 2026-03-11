import { useState, useEffect } from 'react'
import type { KeyboardEvent } from 'react'
import { Plus, Sun, Moon, Sparkles } from 'lucide-react'
import { Analytics } from '@vercel/analytics/react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { NoteItem } from './components/NoteItem'

interface Note {
  id: string;
  text: string;
  createdAt: number;
}

function App() {
  const [notes, setNotes] = useLocalStorage<Note[]>('easy-notes', []);
  const [inputText, setInputText] = useState('');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('easy-theme', 'light');
  const [copyOnHover, setCopyOnHover] = useLocalStorage<boolean>('copy-on-hover', false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleCopyOnHover = () => {
    setCopyOnHover(prev => !prev);
  };

  const addNote = () => {
    if (inputText.trim()) {
      const newNote: Note = {
        id: crypto.randomUUID(),
        text: inputText.trim(),
        createdAt: Date.now(),
      };
      setNotes([newNote, ...notes]);
      setInputText('');
    }
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addNote();
    }
  };

  return (
    <div className="app-container">
      <Analytics />

      <header className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles className="action-icon" size={28} style={{ color: 'var(--accent-color)', opacity: 1, transform: 'none' }} />
          <h1>Easy Notes</h1>
        </div>
        <div className="header-actions">
          <div className="toggle-group">
            <span className="toggle-label">Hover Copy</span>
            <label className="ios-switch">
              <input
                type="checkbox"
                checked={copyOnHover}
                onChange={toggleCopyOnHover}
              />
              <span className="slider"></span>
            </label>
          </div>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
          </button>
        </div>
      </header>

      <main className="notes-grid">
        {notes.length === 0 ? (
          <div className="empty-state">
            <Sparkles size={60} style={{ opacity: 0.1, marginBottom: '1rem', color: 'var(--accent-color)' }} />
            <p>Your workspace is empty.</p>
            <p>Type below to add your first note!</p>
          </div>
        ) : (
          notes.map(note => (
            <NoteItem
              key={note.id}
              id={note.id}
              text={note.text}
              onDelete={deleteNote}
              copyOnHover={copyOnHover}
            />
          ))
        )}
      </main>

      <section className="input-area">
        <div className="input-container">
          <input
            type="text"
            placeholder="What's on your mind?..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button className="add-button" onClick={addNote}>
            <Plus size={24} />
            <span>Add</span>
          </button>
        </div>
      </section>
    </div>
  )
}

export default App
