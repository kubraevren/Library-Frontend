import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface Book {
    serialNo: number;
    [key: string]: any;
}

interface BookState {
    books: Book[];
}

const initialState: BookState = {
    books: [],
}


const BookSlice = createSlice({
    name: "Book",
    initialState,
    reducers: {
        setBooks: (state, action: PayloadAction<Book[]>) => {
            state.books = action.payload;
        },

       
        addBook: (state, action: PayloadAction<Book>) => {
            state.books.push(action.payload);
        },

        deleteBook: (state, action: PayloadAction<number>) => {
            state.books = state.books.filter(book => book.serialNo !== action.payload);
        }
    }


})

export default BookSlice.reducer;
export const { setBooks, addBook, deleteBook } = BookSlice.actions;