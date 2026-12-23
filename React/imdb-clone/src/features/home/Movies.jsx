import React, { useEffect, useState } from 'react'
import MovieCard from './MovieCard';
import movieService from '../../service/movieService';
import ErrorMessage from '../../components/ui/ErrorMessage';
import Loader from '../../components/ui/Loader';

function Movies({addToWatchlist, removeFromWatchlist, isInWatchlist}) {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    let cancelled = false;
    async function fetchMovies() {
      try {
        setLoading(true);
        setError(null);
        const result = search.trim()
          ? await movieService.search(search, currentPage)
          : await movieService.getPopular(currentPage);
          console.log(result);
          
        if (!cancelled) {
          setMovies(result.results);
          setTotalPages(Math.min(result.total_pages,500));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    fetchMovies();
    return () => {
      cancelled = true;
    }
  }, [currentPage, search])

  function handleSearch(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  function handlePrevious(){
    if(currentPage > 1) setCurrentPage(p=> p-1);
  }

  function handleNext(){
    if(currentPage < totalPages) setCurrentPage(p=> p+1);
  }

  return (
    <div className='p-6'>
      {/* searchbar */}
      <div className='flex justify-center mb-8'>
        <input
          className='w-full max-w-lg px-5 py-3 rounded-full bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-yellow-400 text-lg'
          onChange={handleSearch}
          placeholder='Search movies...'
          type='text'
          value={search}
        />
      </div>
      {/* heading */}
      <h2 className='text-3xl font-bold text-center mb-8'>{search.trim() ? `Results for ${search}` : "Popular Movies"}</h2>
      {error && <ErrorMessage message={error} />}
      {loading
        ? (<Loader />)
        : movies.length == 0 ? (<p className='text-center text-gray-400 text-xl'>No Movies found</p>) : (
          <>
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
            {movies.map(movie => <MovieCard key={movie.id} movie={movie} addToWatchlist={addToWatchlist} removeFromWatchlist = {removeFromWatchlist} isInWatchlist = {isInWatchlist}/>)}
          </div>
          <div className="flex justify-center items-center gap-6 mt-10">
            <button
              className="px-5 py-2 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed transition"
              disabled={currentPage === 1}
              onClick={handlePrevious}
            >
              Previous
            </button>
            <span className="text-lg">
              Page{" "}
              <span className="text-yellow-400 font-bold">{currentPage}</span>{" "}
              of{" "}
              <span className="text-yellow-400 font-bold">{totalPages}</span>
            </span>
            <button
              className="px-5 py-2 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed transition"
              disabled={currentPage === totalPages}
              onClick={handleNext}
            >
              Next
            </button>
          </div>
          </>
        )}

    </div>
  )
}

export default Movies
