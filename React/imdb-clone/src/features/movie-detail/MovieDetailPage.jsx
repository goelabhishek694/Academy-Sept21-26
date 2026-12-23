import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import movieService from "../../service/movieService";
import Loader from "../../components/ui/Loader";
import ErrorMessage from "../../components/ui/ErrorMessage";
const IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE;

function MovieDetailPage() {
  const {id} = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    console.log("useEffectcalled ", id);
    
    async function getMovieById(){
      try{
        setLoading(true);
        setError(null);
        console.log(id)
        console.log(typeof id)
        const data = await movieService.getById(id);
        console.log(data);
        
        if(!cancelled) setMovie(data);
      }catch(err){
        if(!cancelled) setError(err.message);
      }finally{
        if(!cancelled) setLoading(false);
      }
    }
    getMovieById();
    return () => {
      cancelled = true;
    }
  },[id])

  if(loading) return <Loader/>
  if(error) return <ErrorMessage message={error}/>
  if(!movie) return null

  const backdropUrl = movie.backdrop_path ? `${IMAGE_BASE}/original${movie.backdrop_path}` : "";
  const posterUrl = movie.poster_path ? `${IMAGE_BASE}/w500${movie.poster_path}` : "https://via.placeholder.com/500x750?text=No+Image";
  
  return (
    <div className="text-gray-100">
      {backdropUrl && (
        <div
          className="h-[50vh] bg-cover bg-center relative"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent" />
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6 -mt-32 relative z-10 flex flex-col md:flex-row gap-8 pb-12">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-64 rounded-xl shadow-2xl flex-shrink-0"
          loading="lazy"
        />

        <div className="flex flex-col justify-end">
          <h1 className="text-4xl font-extrabold mb-2">{movie.title}</h1>

          {movie.tagline && (
            <p className="text-gray-400 italic mb-4">"{movie.tagline}"</p>
          )}

          <div className="flex flex-wrap gap-4 mb-4">
            <span className="text-yellow-400 font-bold text-lg">
              {movie.vote_average.toFixed(1)}
            </span>
            <span className="text-gray-400">{movie.release_date}</span>
            <span className="text-gray-400">{movie.runtime} min</span>
            <span className="text-gray-400">
              $
              {movie.revenue
                ? (movie.revenue / 1_000_000).toFixed(1) + "M"
                : "N/A"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres?.map((g) => (
              <span
                key={g.id}
                className="px-3 py-1 bg-gray-800 rounded-full text-sm text-yellow-300 border border-gray-700"
              >
                {g.name}
              </span>
            ))}
          </div>

          <h3 className="text-xl font-bold mb-2">Overview</h3>
          <p className="text-gray-300 leading-relaxed mb-6">
            {movie.overview}
          </p>

          <Link className="inline-block w-fit px-6 py-2 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 transition" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
export default MovieDetailPage;