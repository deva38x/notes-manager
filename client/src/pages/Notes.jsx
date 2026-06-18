import { useEffect, useState } from "react"; 
import axios from "axios"; 
import { ToastContainer, toast } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css"; 
import "./Notes.css"; // Imported safely as local modules
import { useNavigate } from "react-router-dom"; 

function Notes() { 
  const [notes, setNotes] = useState([]); 
  const [title, setTitle] = useState(""); 
  const [content, setContent] = useState(""); 
  const [editingId, setEditingId] = useState(null); 
  const [search, setSearch] = useState(""); 
  const [category, setCategory] = useState("General"); 
  const navigate = useNavigate(); 
  const username = localStorage.getItem("name");

  // FETCH FUNCTION 
  const fetchNotes = async () => { 
    try { 
      const token = localStorage.getItem("token"); 
      const res = await axios.get("https://notes-manager-xuo6.onrender.com/api/notes", { 
        headers: { authorization: token }, 
      }); 
      setNotes(res.data); 
    } catch (error) { 
      console.error("Error fetching notes:", error); 
    } 
  }; 

  // RESET FORM UTILITY 
  const resetForm = () => { 
    setTitle(""); 
    setContent(""); 
    setCategory("General"); 
    setEditingId(null); 
  }; 

  // CREATE FUNCTION 
  const createNote = async () => { 
    if (!title.trim() || !content.trim()) return; 
    try { 
      const token = localStorage.getItem("token"); 
      await axios.post( 
        "https://notes-manager-xuo6.onrender.com/api/notes", 
        { title, content, category }, 
        { headers: { authorization: token } } 
      ); 
      fetchNotes(); 
      toast.success("Note Created Successfully"); 
      resetForm(); 
    } catch (error) { 
      console.error("Error creating note:", error); 
    } 
  }; 

  // DELETE FUNCTION 
  const deleteNote = async (id) => { 
    const confirmDelete = window.confirm("ARE YOU SURE TO DELETE THIS NOTE?"); 
    if (!confirmDelete) return; 
    try { 
      const token = localStorage.getItem("token"); 
      await axios.delete(`https://notes-manager-xuo6.onrender.com/api/notes/${id}`, { 
        headers: { authorization: token } 
      }); 
      fetchNotes(); 
      toast.success("Note Deleted Successfully"); 
    } catch (error) { 
      toast.error("Error deleting note"); 
      console.error(error); 
    } 
  }; 

  useEffect(() => { 
    fetchNotes(); 
  }, []); 

  useEffect(() => { 
    const token = localStorage.getItem("token"); 
    if (!token) { 
      navigate("/"); 
    } 
  }, [navigate]); 

  // SET EDIT STATE 
  const handleEdit = (note) => { 
    if (!note) return; 
    setTitle(note.title || ""); 
    setContent(note.content || ""); 
    setCategory(note.category || "General"); 
    setEditingId(note._id); 
  }; 

  // UPDATE FUNCTION 
  const updateNote = async (id) => { 
    try { 
      const token = localStorage.getItem("token"); 
      await axios.put(`https://notes-manager-xuo6.onrender.com/api/notes/${id}`, { title, content, category }, { 
        headers: { authorization: token } 
      }); 
      fetchNotes(); 
      toast.success("Notes updated successfully "); 
      resetForm(); 
    } catch (error) { 
      console.error(error); 
    } 
  }; 

  // FILTER NOTES 
  const filteredNotes = notes.filter((note) => 
    (note.title || "").toLowerCase().includes(search.toLowerCase()) || 
    (note.content || "").toLowerCase().includes(search.toLowerCase()) 
  ); 

  return ( 
    <div className="container"> 
    
      <h1 className="title">✨ Notes Manager ✨</h1>
      <h2>Welcome {username}👋</h2> 
      <div className="mainLayout"> 
        {/* Input Form Wrapper */} 
        <div className="formCard3d"> 
          <h2>{editingId ? "Edit Your Note" : "Create New Note"}</h2> 
          <input 
            type="text" 
            placeholder="Enter title..." 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
          /> 
          <textarea 
            placeholder="Enter content..." 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
          /> 
          <select value={category} onChange={(e) => setCategory(e.target.value)}> 
            <option value="General">General</option> 
            <option value="Study">Study</option> 
            <option value="Work">Work</option> 
            <option value="Personal">Personal</option> 
            <option value="Ideas">Ideas</option> 
          </select> 
          <div className="formButtons"> 
            <button 
              className={`btn3d primary`} 
              onClick={() => (editingId ? updateNote(editingId) : createNote())}
            > 
              {editingId ? "Update Note" : "Add Note"} 
            </button> 
            {editingId && ( 
              <button className={`btn3d cancel`} onClick={resetForm}>
                Cancel
              </button> 
            )} 
          </div> 
          <ToastContainer /> 
        </div> 

        {/* Notes Grid Display */} 
        <div className="noteGrid"> 
          <div className="searchBox"> 
            <input 
              type="text" 
              placeholder="Search note....." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
            /> 
          </div> 
          <div className="notesList"> 
            {filteredNotes.length === 0 ? (
              <div className="noNotes">No notes found</div>
            ) : (
              filteredNotes.map((note) => ( 
                <div className="noteCard3d" key={note._id}> 
                  <div className="noteContent"> 
                    <h3>{note.title}</h3> 
                    <p>{note.content}</p> 
                    <p className="noteCategory">Category: {note.category}</p> 
                    <p className="noteDate">
                      Created: {note.createdAt ? new Date(note.createdAt).toLocaleDateString() : "N/A"}
                    </p> 
                  </div> 
                  <div className="noteActions"> 
                    <button className="btn3d edit" onClick={() => handleEdit(note)}> 
                      Edit 
                    </button> 
                    <button className="btn3d delete" onClick={() => deleteNote(note._id)}> 
                      Delete 
                    </button> 
                  </div> 
                </div> 
              ))
            )} 
          </div> 
        </div> 
      </div> 
      <button 
  style={{ 
    marginTop: "20px",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    fontFamily: "sans-serif",
    fontSize: "14px",
    fontWeight: "600",
    color: "#dc2626",
    backgroundColor: "#fef2f2",
    border: "1px solid #fca5a5",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.25s ease"
  }} 
  onClick={() => { 
    localStorage.removeItem("token"); 
    localStorage.removeItem("name");
    window.location.reload(); 
  }}
>
  {/* Optional SVG Icon */}
  <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
  <span>Logout</span>
</button>

    </div> 
  ); 
} 

export default Notes;
