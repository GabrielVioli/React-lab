import { ChevronRightIcon } from "lucide-react";

function Tasks(props) {
    return (
        <div className="max-w-md mx-auto mt-6">
            <ul className="space-y-3 p-6 bg-slate-200 rounded-xl shadow-md">
                {props.tasks.map((task) => (
                    <li
                        key={task.id}
                        className="flex items-center justify-between gap-3 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition"
                    >
                        <button
                            onClick={() => props.onTaskClick(task.id)}
                            className="flex-1 text-left"
                        >
                            <p
                                className={`font-medium ${
                                    task.isComplete
                                        ? "line-through text-slate-400"
                                        : "text-slate-800"
                                }`}
                            >
                                {task.title}
                            </p>

                            <span
                                className={`text-xs ${
                                    task.isComplete ? "text-green-500" : "text-slate-500"
                                }`}
                            >
                {task.isComplete ? "Concluída" : "Pendente"}
              </span>
                        </button>

                        <button className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition">
                            <ChevronRightIcon className="w-5 h-5 text-slate-600" />
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Tasks;