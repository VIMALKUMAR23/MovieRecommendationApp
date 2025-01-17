import React from 'react'
import MovieList from './components/MovieList'
import TrendingMovies from './components/TrendingMovies'

const App = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold underline text-center p-5">
     Movie Recommendation App
    </h1>
    <TrendingMovies/>
    <MovieList/>
    </div>
  )
}

export default App
