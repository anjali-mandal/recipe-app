import { configureStore } from '@reduxjs/toolkit'
import  RecipeSlice from './reducers/RecipeSlice'

export const store = configureStore({
  reducer: {
    RecipeReducer : RecipeSlice
  },
})