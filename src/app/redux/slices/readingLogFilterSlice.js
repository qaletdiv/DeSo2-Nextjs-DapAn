import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  sortBy: "Newest",
  filterByStatus: "All",
}

const readingLogFilterSlice = createSlice({
  name: "readingLogFilter",
  initialState,
  reducers: {
    setSort: (state, action) => {
      state.sortBy = action.payload
    },
    setFilter: (state, action) => {
      state.filterByStatus = action.payload
    },
  },
})

export const { setSort, setFilter } = readingLogFilterSlice.actions
export default readingLogFilterSlice.reducer
