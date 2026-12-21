import { lazy, Suspense } from 'react'
import { Routes, Route } from "react-router-dom"
// import HomePage from '../features/home/HomePage'
// import WatchListPage from '../features/watchlist/WatchListPage'
// import MovieDetailPage from '../features/movie-detail/MovieDetailPage'
import Loader from '../components/ui/Loader'
const HomePage = lazy(() => import("../features/home/HomePage"))
const MovieDetailPage = lazy(() => import("../features/movie-detail/MovieDetailPage"))
const WatchListPage = lazy(() => import("../features/watchlist/WatchListPage"))

function AppRouter() {
    return (
        <div>
            <Suspense fallback = {<Loader fullscreen/>}>
                <Routes>
                    <Route element={<HomePage />} path="/"></Route>
                    <Route element={<WatchListPage />} path="/watchlist"></Route>
                    <Route element={<MovieDetailPage />} path="/movie/:id"></Route>
                    <Route element={<NotFound />} path="/*"></Route>
                </Routes>
            </Suspense>
        </div>
    )
}
function NotFound() {
    return (
        <div className="flex flex-col justify-center items-center h-[80vh] text-white">
            <h1 className="text-6xl font-bold text-yellow-400 mb-4">404</h1>
            <p className="text-xl text-gray-400">Page not found</p>
        </div>
    );
}


export default AppRouter
