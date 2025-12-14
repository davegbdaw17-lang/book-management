import { useState, useEffect } from "react";

function App() {
  // Load books from localStorage initially
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  // Save books to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // Add a book or note
  function addBook() {
    if (title.trim() === "") return;

    const existingBookIndex = books.findIndex(
      (b) => b.title === title && b.category === category
    );

    if (existingBookIndex >= 0) {
      const updatedBooks = [...books];
      if (!updatedBooks[existingBookIndex].notes) {
        updatedBooks[existingBookIndex].notes = [];
      }
      if (note.trim() !== "") {
        updatedBooks[existingBookIndex].notes.push(note);
      }
      setBooks(updatedBooks);
    } else {
      setBooks([
        ...books,
        {
          title: title,
          category: category || "Uncategorized",
          notes: note ? [note] : [],
        },
      ]);
    }

    setTitle("");
    setNote("");
    setCategory("");
  }

  // Delete a whole book
  function deleteBook(index) {
    const updatedBooks = books.filter((_, i) => i !== index);
    setBooks(updatedBooks);
  }

  // Filter books based on search input
  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.category.toLowerCase().includes(search.toLowerCase())
  );

  // Category colors
  const categoryColors = [
    "#FFD700", "#FFB6C1", "#87CEFA", "#90EE90", "#FFA07A", "#DDA0DD", "#00CED1"
  ];

  // Styles
  const styles = {
    container: {
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      maxWidth: "1000px",
      margin: "0 auto",
      backgroundColor: "#f0f8ff",
      minHeight: "100vh",
    },
    heading: { textAlign: "center", color: "#333" },
    inputGroup: { marginBottom: "15px" },
    input: {
      padding: "8px",
      marginRight: "10px",
      borderRadius: "4px",
      border: "1px solid #ccc",
      outline: "none",
    },
    button: {
      padding: "6px 12px",
      borderRadius: "4px",
      border: "none",
      cursor: "pointer",
      backgroundColor: "#007bff",
      color: "white",
      transition: "0.3s",
    },
    buttonHover: {
      backgroundColor: "#0056b3",
    },
    deleteButton: {
      padding: "3px 7px",
      marginLeft: "5px",
      border: "none",
      borderRadius: "3px",
      backgroundColor: "#dc3545",
      color: "white",
      cursor: "pointer",
      transition: "0.3s",
    },
    categoryDiv: {
      marginBottom: "25px",
      padding: "15px",
      borderRadius: "8px",
      backgroundColor: "#fffacd",
      boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
    },
    bookLi: {
      marginBottom: "12px",
      padding: "8px",
      borderBottom: "1px solid #eee",
      backgroundColor: "#ffffff",
      borderRadius: "4px",
    },
    noteLi: { marginBottom: "5px" },
    searchInput: {
      padding: "8px",
      width: "300px",
      marginBottom: "20px",
      borderRadius: "4px",
      border: "1px solid #ccc",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Book Management System</h1>

      {/* Add Book Inputs */}
      <div style={styles.inputGroup}>
        <input
          type="text"
          placeholder="Enter book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Enter note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Enter category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.input}
        />
        <button onClick={addBook} style={styles.button}>
          Add Book
        </button>
      </div>

      {/* Search Input */}
      <div>
        <input
          type="text"
          placeholder="Search by title or category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {/* Display books grouped by category */}
      {Array.from(new Set(filteredBooks.map((b) => b.category))).map(
        (cat, catIndex) => (
          <div
            key={cat}
            style={{
              ...styles.categoryDiv,
              backgroundColor: categoryColors[catIndex % categoryColors.length],
            }}
          >
            <h2>{cat}</h2>
            <ul>
              {filteredBooks
                .filter((b) => b.category === cat)
                .map((b, index) => (
                  <li key={index} style={styles.bookLi}>
                    {/* Editable book title */}
                    <input
                      type="text"
                      value={b.title}
                      onChange={(e) => {
                        const updatedBooks = [...books];
                        updatedBooks[books.indexOf(b)].title = e.target.value;
                        setBooks(updatedBooks);
                      }}
                      style={{
                        ...styles.input,
                        fontWeight: "bold",
                        width: "200px",
                      }}
                    />

                    {/* Delete book */}
                    <button
                      onClick={() => deleteBook(books.indexOf(b))}
                      style={styles.deleteButton}
                    >
                      Delete Book
                    </button>

                    {/* Notes */}
                    <ul>
                      {b.notes && b.notes.length > 0 ? (
                        b.notes.map((n, i) => (
                          <li key={i} style={styles.noteLi}>
                            <input
                              type="text"
                              value={n}
                              onChange={(e) => {
                                const updatedBooks = [...books];
                                updatedBooks[books.indexOf(b)].notes[i] =
                                  e.target.value;
                                setBooks(updatedBooks);
                              }}
                              style={{ ...styles.input, width: "60%" }}
                            />
                            <button
                              onClick={() => {
                                const updatedBooks = [...books];
                                updatedBooks[books.indexOf(b)].notes.splice(i, 1);
                                setBooks(updatedBooks);
                              }}
                              style={styles.deleteButton}
                            >
                              Delete Note
                            </button>
                          </li>
                        ))
                      ) : (
                        <li>No notes yet</li>
                      )}
                    </ul>
                  </li>
                ))}
            </ul>
          </div>
        )
      )}
    </div>
  );
}

export default App;
