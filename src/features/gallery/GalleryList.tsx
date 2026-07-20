import type { Gallery } from "./types/index";

type GalleryListProps = {
   galleries: Gallery[];
};

export default function GalleryList({ galleries }: GalleryListProps) {
   return (
      <section>
         <div className="flex flex-col gap-6 max-w-2xl justify-center mx-auto">
            {galleries.map((gallery) => (
               <article
                  key={gallery.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg"
               >
                  <img
                     src={gallery.download_url}
                     alt={gallery.author}
                     loading="lazy"
                     className="aspect-square w-full object-cover"
                  />
                  <div className="border-t border-slate-100 px-5 py-4">
                     <h2 className="text-lg font-medium tracking-tight text-slate-900">
                        {gallery.author}
                     </h2>
                  </div>
               </article>
            ))}
         </div>
      </section>
   );
}
