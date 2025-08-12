import React, { useCallback } from "react";
import Column from "./Column";
import { DragDropContext } from "react-beautiful-dnd";

/*
 Board receives:
  - board: possibly filtered board used for display
  - rawBoard: the true board for add/edit/delete operations
  - onDragEnd: handler for DnD
  - addCard/editCard/deleteCard: handlers passed down
*/

function Board({ board, rawBoard, onDragEnd, addCard, editCard, deleteCard }) {
  // render columns in their order
  const renderColumns = useCallback(() => {
    return board.columnOrder.map((colId) => {
      const col = board.columns[colId];
      // display cards is based on board.cards but card data comes from rawBoard
      const cards = col.cardIds.map((cardId) => rawBoard.cards[cardId]).filter(Boolean);
      return (
        <Column
          key={col.id}
          column={col}
          cards={cards}
          addCard={addCard}
          editCard={editCard}
          deleteCard={deleteCard}
        />
      );
    });
  }, [board, rawBoard, addCard, editCard, deleteCard]);

  return (
    <main className="board-wrap">
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">{renderColumns()}</div>
      </DragDropContext>
    </main>
  );
}

export default React.memo(Board);
