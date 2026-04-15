import Tasks from "./components/Tasks.jsx";
import AddTasks from "./components/AddTasks.jsx";
import {useState} from "react";

function App()  {
    const [tasks, setTasks] = useState([{
        id: 1,
        title: "Estudar",
        description: "estudar programacao",
        isComplete: false
    },
    {
        id: 2,
        title: "Treinar",
        description: "30 min de caminhada",
        isComplete: false,
    },
    {
        id: 3,
        title: "Organizar",
        description: "revisar tarefas da semana",
        isComplete: true,
    },
    {
        id: 4,
        title: "Ler",
        description: "ler 10 páginas",
        isComplete: false,
    },
    {
        id: 5,
        title: "Projetinho",
        description: "melhorar o gerenciador de tarefas",
        isComplete: false,
    },
    ])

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

    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px] ">
                <h1 className="text-3xl text-slate-100 font-bold text-center">Gerenciador de Tarefas</h1>
                <Tasks tasks = {tasks} onTaskClick={onTaskClick} />

            </div>
        </div>
    )
}

export default App