import React, { useCallback, useMemo, useState } from "react";
import Board from "./components/Board";
import Header from "./components/Header";
import useLocalStorage from "./hooks/useLocalStorage";


const defaultColumns = {
  todo: { id: "todo", title: "To Do", cardIds: [] },
  inprogress: { id: "inprogress", title: "In Progress", cardIds: [] },
  done: { id: "done", title: "Done", cardIds: [] },
};

const initialData = {
  columns: defaultColumns,
  cards: {
  },
  columnOrder: ["todo", "inprogress", "done"],
};

function App() {
  // board state persisted
  const [board, setBoard] = useLocalStorage("kanban-board", initialData);
  const [settings, setSettings] = useLocalStorage("kanban-settings", { theme: "light" });

  // search & filter local state
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // helper to set theme toggle
  const toggleTheme = useCallback(() => {
    setSettings((s) => ({ ...s, theme: s.theme === "light" ? "dark" : "light" }));
  }, [setSettings]);

  // Add a new card
  const addCard = useCallback((columnId, cardData) => {
    setBoard((prev) => {
      const id = `card-${Date.now()}`; // simple unique id
      const newCard = { id, ...cardData, createdAt: Date.now() };
      const newCards = { ...prev.cards, [id]: newCard };
      const newCol = {
        ...prev.columns[columnId],
        cardIds: [...prev.columns[columnId].cardIds, id],
      };
      const newColumns = { ...prev.columns, [columnId]: newCol };
      return { ...prev, cards: newCards, columns: newColumns };
    });
  }, [setBoard]);

  // Edit existing card
  const editCard = useCallback((cardId, updates) => {
    setBoard((prev) => {
      const card = prev.cards[cardId];
      if (!card) return prev;
      const updated = { ...card, ...updates };
      return { ...prev, cards: { ...prev.cards, [cardId]: updated } };
    });
  }, [setBoard]);

  // Delete card
  const deleteCard = useCallback((cardId) => {
    setBoard((prev) => {
      // remove card reference from columns
      const newColumns = { ...prev.columns };
      Object.keys(newColumns).forEach((colId) => {
        newColumns[colId] = {
          ...newColumns[colId],
          cardIds: newColumns[colId].cardIds.filter((id) => id !== cardId),
        };
      });

      const newCards = { ...prev.cards };
      delete newCards[cardId];
      return { ...prev, columns: newColumns, cards: newCards };
    });
  }, [setBoard]);

  // move card (called by Board on drag end)
  const onDragEnd = useCallback((result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;

    // no-op if position didn't change
    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    setBoard((prev) => {
      const startCol = prev.columns[source.droppableId];
      const finishCol = prev.columns[destination.droppableId];

      // moving within same column
      if (startCol === finishCol) {
        const newCardIds = Array.from(startCol.cardIds);
        newCardIds.splice(source.index, 1);
        newCardIds.splice(destination.index, 0, draggableId);
        const newColumn = { ...startCol, cardIds: newCardIds };
        return { ...prev, columns: { ...prev.columns, [newColumn.id]: newColumn } };
      }

      // moving to different column
      const startCardIds = Array.from(startCol.cardIds);
      startCardIds.splice(source.index, 1);
      const newStart = { ...startCol, cardIds: startCardIds };

      const finishCardIds = Array.from(finishCol.cardIds);
      finishCardIds.splice(destination.index, 0, draggableId);
      const newFinish = { ...finishCol, cardIds: finishCardIds };

      return {
        ...prev,
        columns: { ...prev.columns, [newStart.id]: newStart, [newFinish.id]: newFinish },
      };
    });
  }, [setBoard]);

  // derived data: filtered & searched cards (memoized)
  const filteredBoard = useMemo(() => {
    // if no filters, return board as-is
    if ((searchQuery || priorityFilter !== "All") == null) return board;

    const matches = (card) => {
      const q = searchQuery.trim().toLowerCase();
      if (q && !card.title.toLowerCase().includes(q) && !(card.description || "").toLowerCase().includes(q)) {
        return false;
      }
      if (priorityFilter !== "All" && card.priority !== priorityFilter) return false;
      return true;
    };

    // Build a shallow copy where columns have filtered cardIds
    const newColumns = {};
    Object.keys(board.columns).forEach((colId) => {
      const col = board.columns[colId];
      newColumns[colId] = {
        ...col,
        cardIds: col.cardIds.filter((id) => {
          const card = board.cards[id];
          return card ? matches(card) : false;
        }),
      };
    });

    return { ...board, columns: newColumns };
  }, [board, searchQuery, priorityFilter]);

  return (
    <div className={`app ${settings.theme === "dark" ? "theme-dark" : "theme-light"}`}>
      <Header
        theme={settings.theme}
        onToggleTheme={toggleTheme}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />
      
      <Board
        board={filteredBoard}
        rawBoard={board} 
        onDragEnd={onDragEnd}
        addCard={addCard}
        editCard={editCard}
        deleteCard={deleteCard}
      />
      <footer className="footer">Minimal CSS Kanban • Persistent with localStorage</footer>
    </div>
  );
}

export default App;

