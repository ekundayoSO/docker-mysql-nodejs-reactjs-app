import './App.css';
import axios from 'axios';
import React, { useState, useEffect } from 'react';

const URL = process.env.REACT_APP_URL;

function App() {
  const [data, setData] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get(`${URL}/user`);
    setData(res.data);
  };

  // CREATE
  const postData = async () => {
    if (!inputValue.trim()) return;

    try {
      await axios.post(`${URL}/user`, { name: inputValue.trim() });
      setInputValue('');
      fetchData();
    } catch (error) {
      const errorMsg = error.response?.data || error.message;
      alert('Error creating user: ' + errorMsg);
    }
  };

  // UPDATE
  const saveUpdate = async (id) => {
    if (!editValue || editValue.trim() === '') {
      alert('Input is empty!');
      return;
    }

    try {
      const response = await axios.put(`${URL}/user/${id}`, {
        name: editValue.trim(),
      });
      setEditId(null);
      fetchData();
    } catch (error) {
      const errorMsg = error.response?.data || error.message;
      alert('Server says: ' + errorMsg);
    }
  };

  // DELETE
  const deleteData = async (id) => {
    try {
      await axios.delete(`${URL}/user/${id}`);
      fetchData();
    } catch (error) {
      const errorMsg = error.response?.data || error.message;
      alert('Error deleting user: ' + errorMsg);
    }
  };

  return (
    <div className="App">
      <h1>User Submit Form</h1>
      <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
      <button onClick={postData}>Submit</button>
      <hr />
      <center>
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>
                  {editId === u.id ? (
                    <input value={editValue} onChange={(e) => setEditValue(e.target.value)} />
                  ) : (
                    u.name
                  )}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {editId === u.id ? (
                      <>
                        <button style={{ backgroundColor: 'green', color: 'white' }} onClick={() => saveUpdate(u.id)}>
                          Save
                        </button>
                        <button onClick={() => setEditId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditId(u.id);
                            setEditValue(u.name);
                          }}
                        >
                          Edit
                        </button>
                        <button style={{ backgroundColor: 'salmon' }} onClick={() => deleteData(u.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
}

export default App;