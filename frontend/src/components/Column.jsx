import Task from "./Task";

const Column = ({
  title,
  status,
  color,
  tasks,
  onUpdateTask,
  onDeleteTask,
  onDrop,
}) => {
  const columnTasks = tasks.filter((task) => task.status === status);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    onDrop(taskId, status);
  };

  const getColumnClass = () => {
    return `column column-${color}`;
  };

  return (
    <div
      className={getColumnClass()}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <h2 className="column-title">
          {title}
          <span className="task-count">({columnTasks.length})</span>
        </h2>
      </div>
      <div className="column-content">
        {columnTasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            onUpdate={onUpdateTask}
            onDelete={onDeleteTask}
          />
        ))}
        {columnTasks.length === 0 && (
          <div className="empty-state">
            <p>Nenhuma tarefa</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;
