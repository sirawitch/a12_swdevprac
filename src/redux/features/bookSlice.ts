import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface BookingItem {
    nameLastname: string;
    tel: string;
    venue: string;
    bookDate: string; 
}

export interface BookState {
    bookItems: BookingItem[];
}

const initialState: BookState = {
    bookItems: [],
};

export const bookSlice = createSlice({
    name: 'book',
    initialState,
    reducers: {
        addBooking: (state, action: PayloadAction<BookingItem>) => {
            const newItem = action.payload;
            const existingIndex = state.bookItems.findIndex(item => 
                item.venue === newItem.venue &&
                item.bookDate === newItem.bookDate
            );

            if (existingIndex !== -1) {
                state.bookItems[existingIndex] = newItem;
            } else {
                state.bookItems.push(newItem);
            }
        },
        removeBooking: (state, action: PayloadAction<BookingItem>) => {
            const itemToRemove = action.payload;
            
            state.bookItems = state.bookItems.filter(item => 
                !(item.nameLastname === itemToRemove.nameLastname &&
                  item.tel === itemToRemove.tel &&
                  item.venue === itemToRemove.venue &&
                  item.bookDate === itemToRemove.bookDate)
            );
        },
    },
});

export const { addBooking, removeBooking } = bookSlice.actions;

export default bookSlice.reducer;