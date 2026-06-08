import React, { useState } from 'react'

const Mangerlist = () => {
  const [manger, setManger] = useState([]);
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const Task = {
      id: Date.now(),
      title: title
    };

    setManger([...manger, Task]);
  };

  const handleDelete = (id) => {
    const Manger = manger.filter((item) => item.id !== id);
    setManger(Manger);
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-6">
          <div className="manger my-3">
            <h2>Task Manager</h2>

            <form onSubmit={handleSubmit}>
              <label>Title:</label>
              <input
                type="text"
                name="title"
                onChange={(e) => setTitle(e.target.value)}
              />
              <br/>
              <button type="submit">
                Add Task
              </button>
            </form>

            <ul>
              {manger.map((item) => (
                <li key={item.id}>
                  {item.title}
                  <button
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mangerlist;