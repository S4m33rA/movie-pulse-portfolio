const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export const IMAGE_SIZES = {
  poster: `${TMDB_IMAGE_BASE_URL}/w500`,
  backdrop: `${TMDB_IMAGE_BASE_URL}/w1280`,
} as const;

function getApiKey() {
  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey) {
    throw new Error(
      "TMDB_API_KEY is missing. Add it to .env.local to fetch movies.",
    );
  }

  return apiKey;
}

async function tmdbFetch<T>(path: string): Promise<T> {
  const apiKey = getApiKey();
  const separator = path.includes("?") ? "&" : "?";
  const url = `${TMDB_BASE_URL}${path}${separator}api_key=${apiKey}`;

  const response = await fetch(url, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export type MovieSummary = {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
  poster_path: string | null;
  backdrop_path: string | null;
};

export type MovieReview = {
  id: string;
  author: string;
  content: string;
  created_at: string;
  url: string;
};

type PopularMoviesResponse = {
  results: MovieSummary[];
};

type MovieDetailResponse = MovieSummary & {
  genres: { id: number; name: string }[];
  runtime: number | null;
  videos: {
    results: Array<{
      id: string;
      key: string;
      name: string;
      site: string;
      type: string;
      official: boolean;
    }>;
  };
  reviews: {
    results: MovieReview[];
  };
};

export async function getPopularMovies() {
  const data = await tmdbFetch<PopularMoviesResponse>("/movie/popular?language=en-US&page=1");
  return data.results;
}

export async function getMovieDetails(movieId: string) {
  return tmdbFetch<MovieDetailResponse>(
    `/movie/${movieId}?language=en-US&append_to_response=videos,reviews`,
  );
}
