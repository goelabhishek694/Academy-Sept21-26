import { useEffect, useState } from 'react'
import './App.css'
import AppRouter from './routes/AppRouter'
// What does localStorage.getItem("watchlist") return if the key "watchlist" has never been set?

function App() {
  const [watchlist, setWatchlist] = useState(() => {
    const lsWatchlist = localStorage.getItem("watchlist");
    const saved =  lsWatchlist == "undefined" ? undefined : lsWatchlist;
    return saved ? JSON.parse(saved) : []
  });

  function addToWatchlist(movie){
    const updateWatchList = [...watchlist, movie];
    setWatchlist(updateWatchList);
  }

  function removeFromWatchlist(movie){
    const updatedWatchList = watchlist.filter(watchListedMovie => watchListedMovie.id != movie.id)
    setWatchlist(updatedWatchList);
  }

  function isInWatchlist(movieId){
    return watchlist.some((m) => m.id == movieId);
  }

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  return (
    <>
    <AppRouter addToWatchlist={addToWatchlist} removeFromWatchlist = {removeFromWatchlist} isInWatchlist = {isInWatchlist} watchlist = {watchlist}/>
    </>
  )
}

export default App
