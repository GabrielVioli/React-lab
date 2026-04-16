import AddTasks from "./components/AddTasks.jsx";
import { useState } from "react";
import Tasks from "./components/Tasks.jsx";
import initialTasks from "./tasks.json";
import {v4} from "uuid";

function App() {
    const [tasks, setTasks] = useState(initialTasks);

    function onTaskClick(taskId) {
        const newTasks = tasks.map((task) => {
            if (task.id === taskId) {
                return {
                    ...task,
                    isComplete: !task.isComplete,
                };
            }
            return task;
        });

        setTasks(newTasks);
    }

    function onDeleteClick(taskId) {
        const newTasks = tasks.filter((task) => task.id !== taskId);
        setTasks(newTasks);
    }

    function onAddTaskSubmit(title, description) {
        if (tasks.some(task => task.title === title)) {
            alert("Ja existe uma tarefa com esse nome");
            return;
        }

        const newTask = {
            id: v4(),
            title,
            description,
            isComplete: false
        };

        setTasks([...tasks, newTask]);
    }

    return (
        <div className="w-full min-h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px]">
                <h1 className="text-3xl text-slate-100 font-bold text-center">
                    Gerenciador de Tarefas
                </h1>

                <AddTasks onAddTaskSubmit={onAddTaskSubmit} />

                <Tasks
                    tasks={tasks}
                    onTaskClick={onTaskClick}
                    onDeleteClick={onDeleteClick}
                />
            </div>
        </div>
    );
}

export default App;