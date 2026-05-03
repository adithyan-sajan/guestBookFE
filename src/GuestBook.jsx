import React, { useState, useEffect } from "react";
import axios from "axios";

const Guestbook = () => {
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const API_URL = "https://guestbookbe.onrender.com/messages";

  const fetchEntries = async () => {
    try {
      let apiResponse = await axios.get(API_URL);
      setEntries(Array.isArray(apiResponse.data) ? apiResponse.data : apiResponse.data.messages || []);
    } catch (error) {
      console.log(error);
      alert("Failed to load guestbook messages");
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const onAddClick = async () => {
    try {
      if (name === "" || text === "") {
        alert("Please provide both a name and a message");
      } else {
        let reqBody = { name, text };
        let apiResponse = await axios.post(API_URL, reqBody);

        if (apiResponse.status === 201) {
          alert("Entry added to guestbook!");
          setName("");
          setText("");
          fetchEntries();
        }
      }
    } catch (error) {
      console.log(error);
      alert("Error posting to guestbook");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await axios.delete(`${API_URL}/${id}`);
      if (apiResponse.status === 200) {
        alert("Entry deleted successfully");
        fetchEntries();
      }
    } catch (error) {
      console.log(error);
      alert("Could not delete entry");
    }
  };

  const onEditSave = async () => {
    try {
      let reqBody = { name, text };
      let apiResponse = await axios.put(`${API_URL}/${editId}`, reqBody);

      if (apiResponse.status === 200) {
        alert("Entry updated successfully!");
        setName("");
        setText("");
        setIsEditing(false);
        setEditId(null);
        fetchEntries();
      }
    } catch (error) {
      console.log(error);
      alert("Failed to update entry");
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto font-sans bg-white min-h-screen text-slate-800">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Guestbook</h1>
        <p className="text-slate-500 text-lg">Leave a message for the community</p>
      </header>

      {/* INPUT FORM SECTION */}
      <div className="mb-10 p-6 border border-slate-200 rounded-xl shadow-sm bg-slate-50">
        <h3 className="text-lg font-semibold mb-4 text-slate-700">{isEditing ? "Edit Message" : "New Entry"}</h3>
        <div className="flex flex-col gap-4">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Message" className="p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all h-32" />

          <div className="flex gap-3">
            {isEditing ? (
              <>
                <button onClick={onEditSave} className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700">
                  Save Changes
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setName("");
                    setText("");
                  }}
                  className="px-6 bg-slate-200 text-slate-600 py-3 rounded-lg font-bold hover:bg-slate-300"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={onAddClick} className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                Sign Guestbook
              </button>
            )}
          </div>
        </div>
      </div>

      {/* LIST SECTION */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold border-b pb-2 text-slate-400 uppercase tracking-widest text-sm">Recent Messages</h2>
        {entries.length > 0 ? (
          entries.map((item) => (
            <div key={item.id} className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <p className="font-bold text-blue-600 text-lg uppercase tracking-tight">{item.name}</p>

                {/* ACTION BUTTONS - ALWAYS VISIBLE */}
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setName(item.name);
                      setText(item.text);
                      setEditId(item.id);
                      setIsEditing(true);
                      window.scrollTo({ top: 0, behavior: "smooth" }); // Nice touch: scrolls up to the edit form
                    }}
                    className="bg-amber-50 text-amber-700 px-3 py-1 rounded-md text-xs font-bold hover:bg-amber-100 transition-colors"
                  >
                    Edit
                  </button>
                  <button onClick={() => onDeleteClick(item.id)} className="bg-red-50 text-red-600 px-3 py-1 rounded-md text-xs font-bold hover:bg-red-100 transition-colors">
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed text-lg italic bg-slate-50 p-3 rounded-lg border-l-4 border-slate-200">"{item.text}"</p>
            </div>
          ))
        ) : (
          <p className="text-center text-slate-400 py-10 border-2 border-dashed rounded-xl">No entries yet. Be the first to sign!</p>
        )}
      </div>
    </div>
  );
};

export default Guestbook;
