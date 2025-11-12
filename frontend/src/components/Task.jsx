import { useState } from "react";

const Task = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleDragStart = (e) => {
    e.dataTransfer.setData("taskId", task.id);
    e.currentTarget.style.opacity = "0.4";
  };

  const handleDragEnd = (e) => {
    e.currentTarget.style.opacity = "1";
  };

  const handleSave = () => {
    onUpdate(task.id, {
      ...task,
      title: editTitle,
      description: editDescription,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setIsEditing(false);
  };

  const getStatusColor = () => {
    switch (task.status) {
      case "todo":
        return "task-todo";
      case "in-progress":
        return "task-in-progress";
      case "done":
        return "task-done";
      default:
        return "task-default";
    }
  };

  return (
    <div
      className={`task ${getStatusColor()}`}
      draggable="true"
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {isEditing ? (
        <div className="task-editing">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            placeholder="Título"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-textarea"
            placeholder="Descrição (opcional)"
            rows="3"
          />
          <div className="edit-actions">
            <button onClick={handleSave} className="save-button">
              Salvar
            </button>
            <button onClick={handleCancel} className="cancel-button">
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div className="task-content">
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          <div className="task-footer">
            <span className="task-status">
              {task.status === "todo" && "A Fazer"}
              {task.status === "in-progress" && "Em Progresso"}
              {task.status === "done" && "Concluída"}
            </span>
            <div className="task-actions">
              <button
                onClick={() => setIsEditing(true)}
                className="edit-button"
              >
                Editar
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="delete-button"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Task;
