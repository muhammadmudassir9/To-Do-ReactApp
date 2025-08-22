export function TodoCard(props) {
  const { 
    todo, 
    todoIndex, 
    handleDeleteTodo, 
    handleCompletedTodo, 
    handleEditTodo,
    handleSaveEdit,
    handleCancelEdit,
    editingIndex,
    editText,
    setEditText
  } = props;

  const isEditing = editingIndex === todoIndex;

  return (
    <div className={`card todo-item ${todo.complete ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSaveEdit();
              }
            }}
            autoFocus
            className="edit-input"
          />
          <div className="edit-buttons">
            <button onClick={handleSaveEdit} className="save-btn">
              <h6>Save</h6>
            </button>
            <button onClick={handleCancelEdit} className="cancel-btn">
              <h6>Cancel</h6>
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className={todo.complete ? 'completed-text' : ''}>{todo.input}</p>
          <div className="todo-buttons">
            <button
              onClick={() => {
                handleCompletedTodo(todoIndex);
              }}
              className={todo.complete ? 'incomplete-btn' : 'complete-btn'}
            >
              <h6>{todo.complete ? "Mark as Incomplete" : "Mark as Complete"}</h6>
            </button>
            <button
              onClick={() => {
                handleDeleteTodo(todoIndex);
              }}
            >
              <h6>Delete</h6>
            </button>
            <button
              onClick={() => {
                handleEditTodo(todoIndex);
              }}
            >
              <h6>Edit</h6>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
