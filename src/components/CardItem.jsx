import React, { useState, useCallback } from "react";
import { Draggable } from "react-beautiful-dnd";
import TaskForm from "./TaskForm";

function CardItem({card,index,editCard,deleteCard}) {
    const [showDetails, setShowDetails] = useState(false);
    const [editMode, setEditMode] = useState(false);

  // toggle details view
  const toggleDetails=useCallback(()=> setShowDetails((s) => !s), []);
  const toggleEdit=useCallback(()=> setEditMode((s) => !s), []);


  const handleEdit = useCallback(
    (data) => {
      editCard(card.id, data);
      setEditMode(false);
    },
    [editCard, card.id]
  );

  const handleDelete = useCallback(() => {
    if (window.confirm("Delete this task?")) deleteCard(card.id);
  }, [deleteCard, card.id]);

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`card ${snapshot.isDragging ? "dragging" : ""}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div className="card-top">
            <strong>{card.title}</strong>
            <span className={`priority ${card.priority.toLowerCase()}`}>{card.priority}</span>
          </div>

          <div className="card-meta">
            <small>{new Date(card.createdAt).toLocaleString()}</small>
          </div>

          {editMode ? (
            <TaskForm initial={{ title: card.title, description: card.description || "", priority: card.priority }} onSubmit={handleEdit} onCancel={() => setEditMode(false)} />
          ) : (
            <>
              {/* lazy load description - only render when expanded */}
              {showDetails && card.description ? (
                <div className="card-description">{card.description}</div>
              ) : null}

              <div className="card-actions">
                <button className="btn btn-link" onClick={toggleDetails}>
                  {showDetails ? "Hide details" : "Show details"}
                </button>
                <button className="btn btn-link" onClick={toggleEdit}>Edit</button>
                <button className="btn btn-link danger" onClick={handleDelete}>Delete</button>
              </div>
            </>
          )}
        </div>
      )}
    </Draggable>
  );
}

export default React.memo(CardItem);
