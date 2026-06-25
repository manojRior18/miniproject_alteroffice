import Navbar from "../components/Navbar";
import { useEffect,useState } from "react";
import API from "../services/api";

function Dashboard() {
    const [todoLists, setTodoLists] = useState([]);
    const [newListName, setNewListName] = useState("");

    const token = localStorage.getItem("token");

    const auth={
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const getLists = async () => {
        try {
            const response = await API.get("/todoLists", auth);
            setTodoLists(response.data);
        }
        catch (error) {
            console.error("Error fetching todo lists:", error.response.data.message);
        }
    };

    useEffect(() => {
        getLists();
    }, []);

    const createList = async (e) => {
        e.preventDefault();
        try {
            const response = await API.post("/todoLists", { name: newListName }, auth);
            setTodoLists([...todoLists, response.data]);
            setNewListName("");
        } catch (error) {
            console.error("Error creating todo list:", error.response.data.message);
        }
    };

    const deleteList = async (id) => {
        try {
            await API.delete(`/todoLists/${id}`, auth);
            setTodoLists(todoLists.filter((list) => list.id !== id));
        } catch (error) {
            console.error("Error deleting todo list:", error.response.data.message);
        }
    };

    return (
        <div>
            <Navbar />  
            <div className="container mt-5">
                {token ? (
                    <h2>Welcome to your Dashboard</h2>
                ) : (
                    <h2>Please log in to access your dashboard</h2>
                )}
            </div>
            <h2>Dashboard</h2>
            <form onSubmit={createList}>
                <input
                    type="text"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="New list name"
                />
                <button type="submit">Create List</button>
            </form>
            <ul>
                {todoLists.map((list) => (
                    <li key={list.id}>
                        {list.name}
                        <button onClick={() => deleteList(list.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Dashboard;
