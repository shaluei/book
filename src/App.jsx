import BookCard from './components/bookCard';
import './App.css';

function App() {

  const books = [
    {
      id: 1,
      title: "Sapiens",
      author: "Yuval Noah Harari",
      genre: "Non-Fiction",
      year: 2011,
      description: "A deep exploration of humankind’s evolution and the ideas that shaped our society."
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      genre: "Fiction",
      year: 1988,
      description: "A spiritual journey of a shepherd discovering his personal legend."
    },
    {
      id: 3,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      genre: "Fiction",
      year: 1937,
      description: "Bilbo Baggins embarks on a thrilling quest filled with adventure and courage."
    },
    {
      id: 4,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      genre: "Mystery",
      year: 2019,
      description: "A gripping mystery about a woman who stops speaking after a shocking incident."
    },
    {
      id: 5,
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      genre: "Non-Fiction",
      year: 2011,
      description: "Explains how the two systems of our mind affect our decisions and behaviours."
    }
  ];

  const mostCommonGenre = "Fiction"; // manually calculated
  const totalBooks = books.length;

  return (
    <div className="page-wrapper">
      <header className="header">
        <h1>My Book Collection</h1>
        <p className="subtitle">Books That Changed My Perspective</p>
      </header>

      <section className="summary">
        <p>Total Books: <strong>{totalBooks}</strong></p>
        <p>Most Common Genre: <strong>{mostCommonGenre}</strong></p>
      </section>

      <div className="book-list">
        {books.map(book => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            genre={book.genre}
            year={book.year}
            description={book.description}
          />
        ))}
      </div>

      <footer className="footer">
        <p>Fayas Abdulla</p>
        <p>fayas@example.com</p>
        <p>© {new Date().getFullYear()} Book Lover</p>
      </footer>
    </div>
  );
}

export default App;
