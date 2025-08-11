import {createContext} from 'react'

const SearchMovieQuery = createContext({
  searchResponse: {},
  onTriggerSearchingQuery: () => {},
})

export default SearchMovieQuery
