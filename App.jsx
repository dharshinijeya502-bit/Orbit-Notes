import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Menu, Search, Feather } from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import Editor from './components/Editor.jsx';
import Modal from './components/Modal.jsx';
import Nova from './components/Nova.jsx';
import NotesPage from './pages/NotesPage.jsx';
import { useNotes } from './hooks/useNotes.js';
import * as api from './services/notesApi.js';
import { greeting } from './utils/format.js';

const readName = () => { try { return localStorage.getItem('orbitName') ?? 'Explorer'; } catch { return 'Explorer'; } };

export default function App() {
  const [view, setView] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [party, setParty] = useState(false);
  const [menu, setMenu] = useState(false);
  const [name, setName] = useState(readName);
  const { notes, trash, total, loading, error, reload, run } = useNotes(search.trim(), sort);

  const rename = (value) => { setName(value); try { localStorage.setItem('orbitName', value); } catch { /* storage blocked */ } };
  const newNote = () => { setEditing({}); setMenu(false); };
  const patch = (note, data, message) => run(() => api.updateNote(note._id, data), message);

  const save = async (data) => {
    const ok = await run(() => (editing._id ? api.updateNote(editing._id, data) : api.createNote(data)), 'Note is in orbit');
    if (ok) { setEditing(null); setParty(true); setTimeout(() => setParty(false), 2200); }
    return ok;
  };
  const confirmDelete = async (forever) => {
    const note = deleting;
    setDeleting(null);
    if (forever) await run(() => api.deleteNote(note._id), 'Note deleted forever');
    else await patch(note, { isTrashed: true }, 'Moved to Trash');
  };

  return (
    <div className="shell">
      <Toaster position="top-center" />
      <button className="menu icon" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Menu /></button>
      <Sidebar view={view} open={menu} name={name} onRename={rename} onNew={newNote} onView={(id) => { setView(id); setMenu(false); }} />
      <main>
        {view === 'dashboard' && (
          <header className="hero">
            <Nova mood="wave" size={170} />
            <h1>{greeting()}, {name.trim() || 'Explorer'}</h1>
            <p>Catch your ideas before they drift away.</p>
            <button className="capture" onClick={newNote}><span>What’s floating in your mind?</span><strong><Feather size={17} /> Launch a note</strong></button>
            <p className="meta">{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })} · {total} {total === 1 ? 'note' : 'notes'} in orbit</p>
          </header>
        )}
        <div className="toolbar">
          <label><Search size={17} /><input type="search" aria-label="Search notes" placeholder="Search titles and pages" value={search} onChange={(e) => setSearch(e.target.value)} /></label>
          {view !== 'recent' && (
            <select aria-label="Sort notes" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="updated">Recently updated</option>
            </select>
          )}
        </div>
        {loading ? <p>Loading your notes…</p> : error ? (
          <div className="empty"><h2>{error}</h2><button className="primary" onClick={reload}>Try again</button></div>
        ) : (
          <NotesPage view={view} notes={notes} trash={trash} searching={!!search.trim()} onNew={newNote} onEdit={setEditing} onPatch={patch} onDelete={setDeleting} />
        )}
      </main>
      {editing && <Editor note={editing} onSave={save} onClose={() => setEditing(null)} />}
      {deleting && (
        <Modal onClose={() => setDeleting(null)}>
          <Nova mood="surprised" />
          <h2>{deleting.isTrashed ? 'Delete this forever?' : 'Delete this note?'}</h2>
          <p>“{deleting.title}”{deleting.isTrashed ? ' cannot be recovered.' : ' can rest in Trash, or be removed for good.'}</p>
          <div className="choices">
            <button className="ghost" autoFocus onClick={() => setDeleting(null)}>Keep note</button>
            {!deleting.isTrashed && <button className="ghost" onClick={() => confirmDelete(false)}>Move to Trash</button>}
            <button className="primary" onClick={() => confirmDelete(true)}>Delete forever</button>
          </div>
        </Modal>
      )}
      {party && <div className="party" role="status"><Nova mood="party" size={130} />Saved!</div>}
    </div>
  );
}
