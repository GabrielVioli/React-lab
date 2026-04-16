import { useState } from "react";

function AddTasks(props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    return (
        <div className="bg-slate-200 mt-6 p-5 rounded-xl shadow-md flex flex-col gap-4">
            <input
                type="text"
                placeholder="Digite o título da tarefa"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
            />

            <input
                type="text"
                placeholder="Digite a descrição da tarefa"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
            />

            <button
                className="bg-slate-600 text-white py-2 rounded-lg hover:bg-slate-700 transition font-medium"
                onClick={() => {
                    if (!(title.trim() && description.trim())) {
                        alert("Preencha todos os campos");
                        return;
                    }
                    props.onAddTaskSubmit(title, description);

                    setTitle("");
                    setDescription("");
                }}
            >
                Adicionar
            </button>
        </div>
    );
}

export default AddTasks;