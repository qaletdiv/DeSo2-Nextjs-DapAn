import { configureStore } from "@reduxjs/toolkit"
import readingLogFilterReducer from './slices/readingLogFilterSlice'

export const store = configureStore({
  reducer: {
    readingLogFilter: readingLogFilterReducer,
  },
})
