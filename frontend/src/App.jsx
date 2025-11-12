import { useState, useEffect } from "react";
import Column from "./components/Column";
import { taskService } from "./services/api";
import "./App.css";

const STATUS_CONFIG = {
  todo: { title: "A Fazer", color: "red" },
  "in-progress": { title: "Em Progresso", color: "yellow" },
  done: { title: "Concluídas", color: "green" },
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [newTask, setNewTask] = useState({ title: "", description: "" });

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const tasksData = await taskService.getTasks();
      setTasks(tasksData);
    } catch (err) {
      setError("Erro ao carregar tarefas");
      console.error("Error loading tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    try {
      setError("");
      const createdTask = await taskService.createTask({
        ...newTask,
        status: "todo",
      });
      setTasks((prev) => [...prev, createdTask]);
      setNewTask({ title: "", description: "" });
    } catch (err) {
      setError("Erro ao criar tarefa");
      console.error("Error creating task:", err);
    }
  };

  const handleUpdateTask = async (id, updatedTask) => {
    try {
      setError("");
      const task = await taskService.updateTask(id, updatedTask);
      setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
    } catch (err) {
      setError("Erro ao atualizar tarefa");
      console.error("Error updating task:", err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError("");
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError("Erro ao excluir tarefa");
      console.error("Error deleting task:", err);
    }
  };

  // Função para mover tarefa via drag and drop
  const handleDrop = async (taskId, newStatus) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task && task.status !== newStatus) {
      await handleUpdateTask(taskId, { ...task, status: newStatus });
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Mini Kanban</h1>
        </header>

        {/* Add Task Form */}
        <form onSubmit={handleCreateTask} className="task-form">
          <div className="form-grid">
            <input
              type="text"
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
              placeholder="Título da tarefa *"
              className="form-input"
              required
            />
            <input
              type="text"
              value={newTask.description}
              onChange={(e) =>
                setNewTask({ ...newTask, description: e.target.value })
              }
              placeholder="Descrição (opcional)"
              className="form-input"
            />
            <button type="submit" className="add-button">
              Adicionar Tarefa
            </button>
          </div>
        </form>

        {/* Error and Loading States */}
        {error && <div className="error-message">{error}</div>}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Carregando...</p>
          </div>
        )}

        {/* Kanban Board */}
        <div className="kanban-board">
          {Object.entries(STATUS_CONFIG).map(([status, config]) => (
            <Column
              key={status}
              title={config.title}
              status={status}
              color={config.color}
              tasks={tasks}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
              onDrop={handleDrop}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
