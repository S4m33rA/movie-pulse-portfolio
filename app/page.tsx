import Image from "next/image";
import Link from "next/link";
import { getPopularMovies, IMAGE_SIZES } from "@/lib/tmdb";

function formatDate(date: string) {
  if (!date) return "Unknown release date";
  return new Intl.DateTimeFormat("en-AU", { dateStyle: "medium" }).format(
    new Date(date),
  );
}

export default async function Home() {
  const popularMovies = await getPopularMovies();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 md:px-8">
      <section className="space-y-3">
        <p className="inline-flex rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs tracking-wide text-zinc-300">
          Updated hourly from TMDB
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-100">
          Popular Movies Right Now
        </h1>
        <p className="max-w-2xl text-zinc-300">
          A movie discovery website showing real-time popular
          films, full descriptions, audience reviews, and watchable trailers.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {popularMovies.map((movie) => {
          const posterUrl = movie.poster_path
            ? `${IMAGE_SIZES.poster}${movie.poster_path}`
            : null;

          return (
            <Link
              key={movie.id}
              href={`/movie/${movie.id}`}
              className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition hover:border-cyan-500/50 hover:bg-zinc-900"
            >
              <div className="relative aspect-[2/3] w-full bg-zinc-800">
                {posterUrl ? (
                  <Image
                    src={posterUrl}
                    alt={`${movie.title} poster`}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-4 text-center text-sm text-zinc-300">
                    Poster unavailable
                  </div>
                )}
              </div>
              <div className="space-y-2 p-4">
                <h2 className="line-clamp-1 text-lg font-semibold text-zinc-100">
                  {movie.title}
                </h2>
                <p className="text-sm text-zinc-400">{formatDate(movie.release_date)}</p>
                <p className="line-clamp-3 text-sm text-zinc-300">{movie.overview}</p>
                <p className="text-sm font-medium text-cyan-300">
                  Rating: {movie.vote_average.toFixed(1)} / 10
                </p>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
