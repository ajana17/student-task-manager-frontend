import { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [user, setUser] = useState(null);

    useEffect(() => {

        fetchProfile();
        fetchTasks();

    }, []);

    function fetchTasks() {

        const token = localStorage.getItem("token");

        setLoading(true);
        setError("");

        axios
            .get(`${import.meta.env.VITE_API_URL}/tasks`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            .then((response) => {
                setTasks(response.data);
            })
            .catch(() => {
                setError("Unable to fetch tasks.");
            })
            .finally(() => {
                setLoading(false);
            });
    }

    function fetchProfile() {

        const token = localStorage.getItem("token");

        axios.get(`${import.meta.env.VITE_API_URL}/profile`, {

            headers: {
                Authorization: `Bearer ${token}`
            }

        }).then((response) => {

            setUser(response.data);

        });

    }

    function addTask() {

        if (newTask.trim() === "") return;

        const token = localStorage.getItem("token");

        axios.post(
            `${import.meta.env.VITE_API_URL}/tasks`,
            {
                text: newTask
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
            .then(() => {
                fetchTasks();
                setNewTask("");
            })
            .catch((err) => {

                if (err.response) {
                    setError(err.response.data.message);
                } else {
                    setError("Something went wrong.");
                }

            });

    }

    function deleteTask(id) {

        const token = localStorage.getItem("token");

        axios.delete(
            `${import.meta.env.VITE_API_URL}/tasks/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
            .then(() => {
                fetchTasks();
            });

    }

    function toggleTask(task) {

        const token = localStorage.getItem("token");

        axios.put(
            `${import.meta.env.VITE_API_URL}/tasks/${task._id}`,
            {
                completed: !task.completed
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
            .then(() => {
                fetchTasks();
            });

    }

    function editTask(id) {

        if (editText.trim() === "") return;

        const token = localStorage.getItem("token");

        axios.put(
            `${import.meta.env.VITE_API_URL}/tasks/${id}`,
            {
                text: editText
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
            .then(() => {

                fetchTasks();

                setEditingId(null);

                setEditText("");

            });

    }

    return (

        <div className="container">

            <h1>Student Task Manager</h1>

            {user && (
                <h3>Hi, {user.name}! 👋</h3>
            )}

            <button
                onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                }}
            >
                Logout
            </button>

            <div className="card">

                {loading && <p>Loading tasks...</p>}

                {error && <p style={{ color: "red" }}>{error}</p>}

                <ul>

                    {tasks.map((task) => (

                        <li key={task._id}>

                            {editingId === task._id ? (

                                <>

                                    <input
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                    />

                                    <button onClick={() => editTask(task._id)}>
                                        Save
                                    </button>

                                    <button onClick={() => setEditingId(null)}>
                                        Cancel
                                    </button>

                                </>

                            ) : (

                                <>

                                    <span className={task.completed ? "completed" : ""}>
                                        {task.text}
                                    </span>

                                    <div>

                                        <button onClick={() => toggleTask(task)}>
                                            {task.completed ? "Undo" : "Complete"}
                                        </button>

                                        <button
                                            onClick={() => {

                                                setEditingId(task._id);
                                                setEditText(task.text);

                                            }}
                                        >
                                            Edit
                                        </button>

                                        <button onClick={() => deleteTask(task._id)}>
                                            Delete
                                        </button>

                                    </div>

                                </>

                            )}

                        </li>

                    ))}

                </ul>

                <input
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Enter task"
                />

                <button onClick={addTask}>
                    Add Task
                </button>

            </div>

        </div>

    );

}

export default Tasks;