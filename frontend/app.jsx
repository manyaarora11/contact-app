import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000"; // later change

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({name:"", email:"", phone:""});
  const [editId, setEditId] = useState(null);

  const fetchContacts = async ()=>{
    const res = await axios.get(`${API}/contacts`);
    setContacts(res.data);
  };

  useEffect(()=>{
    fetchContacts();
  },[]);

  const handleSubmit = async ()=>{
    if(editId){
      await axios.put(`${API}/update/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(`${API}/add`, form);
    }
    setForm({name:"", email:"", phone:""});
    fetchContacts();
  };

  const deleteContact = async(id)=>{
    await axios.delete(`${API}/delete/${id}`);
    fetchContacts();
  };

  const editContact = (c)=>{
    setForm(c);
    setEditId(c._id);
  };

  return (
    <div style={{padding:"20px"}}>
      <h1>📞 Contact Manager</h1>

      <input placeholder="Name"
        value={form.name}
        onChange={e=>setForm({...form,name:e.target.value})}
      />
      <input placeholder="Email"
        value={form.email}
        onChange={e=>setForm({...form,email:e.target.value})}
      />
      <input placeholder="Phone"
        value={form.phone}
        onChange={e=>setForm({...form,phone:e.target.value})}
      />

      <button onClick={handleSubmit}>
        {editId ? "Update" : "Add"}
      </button>

      <hr/>

      {contacts.map(c=>(
        <div key={c._id}>
          <p>{c.name} | {c.email} | {c.phone}</p>
          <button onClick={()=>editContact(c)}>Edit</button>
          <button onClick={()=>deleteContact(c._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;