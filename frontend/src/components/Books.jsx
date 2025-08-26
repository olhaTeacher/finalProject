import React, { useEffect, useState } from 'react';
import { ShoppingBag, Plus, Minus, Star, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { booksPageStyles as styles } from '../assets/dummystyles';
import { useCart } from '../CartContext/CartContext';

function Books() {
  const { cart, dispatch } = useCart();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchFromURL = queryParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(searchFromURL);
  const [sortBy, setSortBy] = useState('title');
  const [filterCategory, setFilterCategory] = useState('all');

  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/books')
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error('Помилка:', err));
  }, []);

  const isInCart = (id) =>
    cart?.items?.some((item) => item.id === id && item.source === 'booksPage');
  const getCartQuantity = (id) =>
    cart?.items?.find((item) => item.id === id && item.source === 'booksPage')?.quantity || 0;

  const handleAddToCart = (book) =>
    dispatch({ type: 'ADD_ITEM', payload: { ...book, quantity: 1, source: 'booksPage' } });
  const handleIncrement = (id) =>
    dispatch({ type: 'INCREMENT', payload: { id, source: 'booksPage' } });
  const handleDecrement = (id) =>
    dispatch({ type: 'DECREMENT', payload: { id, source: 'booksPage' } });

  const filteredBooks = books.filter((book) => {
    const matchCategory = filterCategory === 'all' || book.category === filterCategory;
    const lowerSearch = searchTerm.toLowerCase();
    const matchSearch =
      searchTerm === '' ||
      book.title.toLowerCase().includes(lowerSearch) ||
      book.author.toLowerCase().includes(lowerSearch);
    return matchCategory && matchSearch;
  });

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      default:
        return a.title.localeCompare(b.title, undefined, { sensitivity: 'base', numeric: true });
    }
  });

  const categories = ['all', ...new Set(books.map((book) => book.category).filter(Boolean))];

  return (
    <div className={styles.container}>
      <div className={styles.innerContainer}>
        <div className={styles.headerWrapper}>
          <h1 className={styles.headerTitle}>Книжкове сховище</h1>
          <p className={styles.headerSubtitle}>Дослідіть світ книг</p>
        </div>

        <div className={styles.searchWrapper}>
          <div className={styles.searchInputWrapper}>
            <div className={styles.searchIconWrapper}>
              <Search className="h-5 w-5 md:h-6 md:w-6 text-gray-400 group-focus-within:tetx-[#43C6AC]" />
            </div>

            <input
              type="text"
              placeholder="Пошук ... "
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.filterRow}>
            <div className={styles.selectGroup}>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className={styles.selectBox}>
                {categories.map((category) => (
                  <option value={category} key={category}>
                    {category === 'all' ? 'Всі жанри' : category}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.selectBox}>
                <option value="title">За назвою</option>
                <option value="price-low">Від дешевих до дорогих</option>
                <option value="price-high">Від дорогих до дешевих</option>
                <option value="rating">За популярністю</option>
              </select>
            </div>
            <div className={styles.resultText}>Знайдено {sortedBooks.length} книг</div>
          </div>
        </div>
      </div>
      <div className={styles.booksGrid}>
        {sortedBooks.map((book) => {
          const inCart = isInCart(book._id);
          const qty = getCartQuantity(book._id);

          return (
            <div key={book._id} className={styles.bookCard}>
              <div className={styles.imageWrapper}>
                <img src={`http://localhost:4000${book.image}`} alt={book.title} />
              </div>
              <h3 className={styles.title}>{book.title}</h3>
              <p className={styles.author}> by {book.author}</p>

              <div className={styles.ratingWrapper}>
                {[...Array(Number.isFinite(book.rating) ? Math.floor(book.rating) : 0)].map(
                  (_, index) => (
                    <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-400" key={index} />
                  ),
                )}
                <span>({Number.isFinite(book.rating) ? book.rating.toFixed(1) : 'N/A'})</span>
              </div>
              <p className={styles.description}>{book.description}</p>
              <div className={styles.priceCartWrapper}>
                <span className={styles.price}>{book.price?.toFixed(2)}</span>

                <div className={styles.cartButtons}>
                  {!inCart ? (
                    <button onClick={() => handleAddToCart({ ...book, id: book._id })}>
                      <ShoppingBag className="w-5 h-5 text-white" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleDecrement(book._id)}>
                        <Minus className="w-4 h-4 text-white" />
                      </button>
                      <span>{qty}</span>
                      <button onClick={() => handleIncrement(book._id)}>
                        <Plus className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Books;
