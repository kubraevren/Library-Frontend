// Dosya: src/Navigator/types.ts

export type PagesStackParamList = {
    Home: undefined;
    ListBook: undefined;
    AddBook: undefined;
    BookDetail: { bookId: number }; // Burası number, unutma :)
};