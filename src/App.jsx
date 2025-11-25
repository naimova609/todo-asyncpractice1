import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './index.css'

const App = () => {
  const [users, setUsers] = useState([]);
  const [addname, setAddname] = useState("");
  const [addstatus, setAddstatus] = useState(true);
  const [adddate, setAdddate] = useState(Date.now());
  const [addimg, setAddimg] = useState("");
  const [modal, setModal] = useState(false);
  const [idx, setIdx] = useState(null);
  const [editDialog, setEditDialog] = useState(false);
  const link = "http://localhost:3000/users"
  async function get() {
    try {
      let {data} = await axios.get(link)
      setUsers(data)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    get()
  }, []);
  async function addUser() {
    try {
      await axios.post(link, {
        id: Date.now(),
        name: addname,
        status: addstatus,
        date: adddate,
        img: addimg
      });
      get();
      setModal(false);
      setAddname("");
      setAddstatus(true);
      setAdddate(Date.now());
      setAddimg("");
    } catch (error) {
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }
  async function editUser() {
    try {
      await axios.put(`${link}/${idx}`, {
        name: addname,
        status: addstatus,
        date: adddate,
        img: addimg
      });
      get();
      setEditDialog(false);
    } catch (error) {
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }
  async function updateUser(e) {
    try {
      await axios.put(`${link}/${e.id}`, {
        ...e,
        status: !e.status
      })
      get();
    } catch (error) {
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }
  async function deleteUser(id) {
    try {
      await axios.delete(`${link}/${id}`);
      get();
    } catch (error) {
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }
  return (
    <div>
      <button onClick={() => setModal(true)}>Add User</button>
      {modal && (
        <div className="modal">
          <div className="modal-content">
            <h2>Add New User</h2>
            <input
              type="text"
              placeholder="Name"
              value={addname}
              onChange={(e) => setAddname(e.target.value)}
            />
            <input
              type="text"
              placeholder="Image URL"
              value={addimg}
              onChange={(e) => setAddimg(e.target.value)}
            />
            <label>
              Status:
              <select
                value={addstatus}
                onChange={(e) => setAddstatus(e.target.value === "true")}
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </label>
            <button onClick={addUser}>Add User</button>
          </div>
        </div>
      )}
      {editDialog && (
        <div className="modal">
          <div className="modal-content"></div>
          <h2>Edit User</h2>
          <input
            type="text"
            placeholder="Name"
            value={addname}
            onChange={(e) => setAddname(e.target.value)}
          />
          <input
            type="text"
            placeholder="Image URL"
            value={addimg}
            onChange={(e) => setAddimg(e.target.value)}
          />
          <label>
            Status:
            <select
              value={addstatus}
              onChange={(e) => setAddstatus(e.target.value === "true")}
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </label>
          <button onClick={editUser}>Save Changes</button>
        </div>
      )}
      <table className="w-[80%] m-auto mt-10 border-collapse border rounded-2xl border-slate-400">
        <thead>
          <tr className="border-b text-left">
            <th className="p-3">Image</th>
            <th>Name</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr className="border-b" key={user.id}>
              <td className="p-3">
                <img src={user.img} alt={user.name} />
              </td>
              <td>{user.name}</td>
              <td>
                <span
                  className={`px-2 py-1 rounded-full text-white ${
                    user.status ? "bg-black" : "bg-red-500"
                  }`}
                >
                  {user.status ? "Active" : "Inactive"}
                </span>
              </td>

              <td>{new Date(user.date).toLocaleString()}</td>
              <td>
                <button
                  className="text-[red]"
                  onClick={() => deleteUser(user.id)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5" />
                  </svg>
                </button>
                <button
                  className="text-[blue]"
                  onClick={() => {
                    setIdx(user.id);
                    setAddname(user.name);
                    setAddstatus(user.status);
                    setAdddate(user.date);
                    setAddimg(user.img);
                    setEditDialog(true);
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3700ff"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-square-pen-icon lucide-square-pen"
                  >
                    <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
                  </svg>
                </button>
                <input type="checkbox" onChange={() => updateUser(user)} checked={user.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App
