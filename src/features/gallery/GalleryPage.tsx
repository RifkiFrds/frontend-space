import GalleryList from "./GalleryList";
import { useInfiniteGallery } from "./hooks/useInfiniteGallery";

export default function GalleryPage() {
   const { galleries, currentPage, loading, error, hasMore, sentinelRef } =
      useInfiniteGallery({ limit: 5 });

   return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
         <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
            <header className="space-y-3 text-center sm:text-left">
               <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                  Gallery page
               </h1>
               <p className="text-sm text-slate-600">Page {currentPage - 1}</p>
            </header>

            {error ? (
               <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
               </p>
            ) : null}

            <GalleryList galleries={galleries} />

            <div ref={sentinelRef} className="h-px " aria-hidden="true" />

            {!hasMore && galleries.length > 0 ? (
               <p className="pb-4 text-center text-sm text-slate-500">
                  You reached the end of the gallery.
               </p>
            ) : null}

            {loading ? (
               <p className="pb-4 text-center text-sm text-slate-500">
                  Loading more galleries...
               </p>
            ) : null}
         </div>
      </main>
   );
}
