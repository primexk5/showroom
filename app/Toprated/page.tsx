
'use client'

import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import { useTheme } from "next-themes";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"; 

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}



const TopRated = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { theme } = useTheme();


  const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY 
  const BASE_URL = "https://api.themoviedb.org/3";
  const moviesURL = `${BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&language=en-US&page=1`;

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get(moviesURL);
        setMovies(res.data.results);
      } catch (err) {
        console.error("Error fetching movies:", err);
        setError("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [moviesURL]);

  
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-center text-gray-500 text-3xl">Loading...</p>
      </div>
    );

  if (error) return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500 text-xl">{error}</p>
      </div>
  );

  if (movies.length === 0) return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-xl">No movies found</p>
      </div>
  );

  return (
    <div className="container mx-auto px-4 py-4 pt-24 sm:px-6 pb-10  xl:px-20 lg:px-60">
      <h1 className={theme === 'dark' ? 'mb-8  text-2xl font-bold text-gray-400 md:text-2xl' : 'mb-8  text-2xl font-bold text-gray-500 md:text-2xl'} >
        Top Rated
      </h1>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-3">
        {movies
          .filter((movie) => movie.poster_path)
          .map((movie) => (
          <div
            key={movie.id}
            className="p-2 rounded shadow-md hover:transform hover:scale-105 transition-transform duration-200 cursor-pointer"
          >
            <Image
              src={`${IMAGE_BASE_URL}${movie.poster_path}`}
              alt={movie.title}
              width={200}
              height={300}
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 17vw"
              className="object-cover rounded w-full h-auto"
            />
            <h2 className="mt-2 text-xl font-medium">{movie.title}</h2>
            <p className="text-sm">{movie.release_date}</p>
            <p className="text-xs text-amber-400 font-bold flex space-x-2 items-center">
              <FaStar />
              <span>{movie.vote_average.toFixed(1)}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRated;