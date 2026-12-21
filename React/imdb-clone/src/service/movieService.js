import api from "./api.js";

const movieService = {
    getPopular(page =1){
        return api.get("/movie/popular", {params: {page}})
    },
    getTrending(){
        return api.get("/trending/movie/week")
    },
    search(query, page =1){
        return api.get("/search/movie", {params: {query, page}})
    },
    getById(movie_id){
        return api.get(`/movie/${movie_id}`, {params: {page}})
    }  
}

export default movieService