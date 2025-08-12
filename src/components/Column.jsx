import React, { useState, useCallback } from "react";
import { Droppable } from "react-beautiful-dnd";
import CardItem from "./CardItem";
import TaskForm from "./TaskForm";

/*
 Column component - holds cards and an "Add Task" button/form.
 Uses Droppable for react-beautiful-dnd.
*/

function Column({ column, cards, addCard, editCard, deleteCard }) {
  const [showForm, setShowForm] = useState(false);

  const toggleForm = useCallback(() => setShowForm((s) => !s), []);

  const handleAdd = useCallback(
    (data) => {
      addCard(column.id, data);
      setShowForm(false);
    },
    [addCard, column.id]
  );

  return (
    <section className="column">
      <div className="column-header">
        <h3>{column.title}</h3>
        <span className="badge">{cards.length}</span>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            className={`card-list ${snapshot.isDraggingOver ? "drag-over" : ""}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {cards.map((card, index) => (
              <CardItem key={card.id} card={card} index={index} editCard={editCard} deleteCard={deleteCard} />
            ))}

            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {showForm ? (
        <TaskForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
      ) : (
        <button className="add-btn" onClick={toggleForm}>
          + Add Task
        </button>
      )}
    </section>
  );
}

export default React.memo(Column);
