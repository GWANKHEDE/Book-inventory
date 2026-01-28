
const STORAGE_KEY = 'book-inventory-data';

const INITIAL_DATA = [
    { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', publisher: 'Scribner', year: 1925, overview: 'A novel about the American dream and the roaring twenties.' },
    { id: '2', title: 'To Kill a Mockingbird', author: 'Harper Lee', publisher: 'J.B. Lippincott & Co.', year: 1960, overview: 'A novel about racial injustice in the Deep South.' },
    { id: '3', title: '1984', author: 'George Orwell', publisher: 'Secker & Warburg', year: 1949, overview: 'A dystopian social science fiction novel and cautionary tale.' }
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const getStoredBooks = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : INITIAL_DATA;
};

const setStoredBooks = (books) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
};

export const api = {
    getBooks: async () => {
        await delay(500);
        return getStoredBooks();
    },

    getBookById: async (id) => {
        await delay(300);
        const books = getStoredBooks();
        return books.find(book => book.id === id);
    },

    createBook: async (bookData) => {
        await delay(600);
        const books = getStoredBooks();
        const newBook = { ...bookData, id: Date.now().toString() };
        books.push(newBook);
        setStoredBooks(books);
        return newBook;
    },

    updateBook: async (id, bookData) => {
        await delay(600);
        const books = getStoredBooks();
        const index = books.findIndex(b => b.id === id);
        if (index === -1) throw new Error('Book not found');

        books[index] = { ...books[index], ...bookData, id };
        setStoredBooks(books);
        return books[index];
    },

    deleteBook: async (id) => {
        await delay(500);
        const books = getStoredBooks();
        const filteredBooks = books.filter(b => b.id !== id);
        setStoredBooks(filteredBooks);
        return true;
    }
};
