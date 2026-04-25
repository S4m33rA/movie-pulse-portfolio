import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieDetails, IMAGE_SIZES } from "@/lib/tmdb";

type MoviePageProps = {
  params: Promise<{ id: string }>;
};

function formatDate(date: string) {
  if (!date) return "Unknown";
  return new Intl.DateTimeFormat("en-AU", { dateStyle: "medium" }).format(
    new Date(date),
  );
}

function getTrailerKey(videos: Array<{ site: string; type: string; key: string }>) {
  const trailer = videos.find(
    (video) =>
      video.site === "YouTube" &&
      (video.type === "Trailer" || video.type === "Teaser"),
  );
  return trailer?.key ?? null;
}

export default async function MovieDetailsPage({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = await getMovieDetails(id).catch(() => null);

  if (!movie) {
    notFound();
  }

  const trailerKey = getTrailerKey(movie.videos.results);
  const backdropUrl = movie.backdrop_path
    ? `${IMAGE_SIZES.backdrop}${movie.backdrop_path}`
    : null;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 md:px-8">
      <Link
        href="/"
        className="w-fit rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-400 hover:text-cyan-300"
      >
        ← Back to popular movies
      </Link>

      <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60">
        <div className="relative aspect-[21/9] w-full bg-zinc-800">
          {backdropUrl ? (
            <Image
              src={backdropUrl}
              alt={`${movie.title} backdrop`}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-zinc-400">
              Backdrop unavailable
            </div>
          )}
        </div>
        <div className="space-y-3 p-6">
          <h1 className="text-3xl font-bold text-zinc-100">{movie.title}</h1>
          <p className="text-zinc-300">{movie.overview}</p>
          <div className="flex flex-wrap gap-3 text-sm text-zinc-300">
            <span className="rounded-full bg-zinc-800 px-3 py-1">
              Release: {formatDate(movie.release_date)}
            </span>
            <span className="rounded-full bg-zinc-800 px-3 py-1">
              Runtime: {movie.runtime ? `${movie.runtime} min` : "Unknown"}
            </span>
            <span className="rounded-full bg-zinc-800 px-3 py-1">
              Rating: {movie.vote_average.toFixed(1)} / 10
            </span>
            {movie.genres.slice(0, 3).map((genre) => (
              <span key={genre.id} className="rounded-full bg-cyan-900/40 px-3 py-1">
                {genre.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-2xl font-semibold text-zinc-100">Trailer</h2>
          {trailerKey ? (
            <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-700">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${trailerKey}`}
                title={`${movie.title} trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <p className="text-zinc-300">
              No trailer is available right now for this movie.
            </p>
          )}
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-2xl font-semibold text-zinc-100">Audience Reviews</h2>
          {movie.reviews.results.length === 0 ? (
            <p className="text-zinc-300">No public reviews available yet.</p>
          ) : (
            <div className="space-y-4">
              {movie.reviews.results.slice(0, 4).map((review) => (
                <article key={review.id} className="space-y-2 rounded-xl bg-zinc-800/60 p-4">
                  <p className="text-sm font-semibold text-cyan-300">
                    {review.author} · {formatDate(review.created_at)}
                  </p>
                  <p className="line-clamp-6 text-sm text-zinc-200">{review.content}</p>
                  <a
                    href={review.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm text-cyan-300 hover:text-cyan-200"
                  >
                    Read full review
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
