

function BookCard({ title, author, genre, year, description }) {
  return (
    <div className="book-card">
      <h2>{title}</h2>
      <p className="author"><strong>Author:</strong> {author}</p>
      <p className="genre"><strong>Genre:</strong> {genre}</p>
      <p className="year"><strong>Year:</strong> {year}</p>
      <p className="description">{description}</p>
    </div>
  );
}

export default BookCard;