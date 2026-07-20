import { useCallback, useEffect, useRef, useState } from "react";
import { galleryService } from "../api/gallery";
import type { Gallery } from "../types";

type UseInfiniteGalleryOptions = {
   limit?: number;
};

export function useInfiniteGallery({
   limit = 10,
}: UseInfiniteGalleryOptions = {}) {
   const [galleries, setGalleries] = useState<Gallery[]>([]);
   const [currentPage, setCurrentPage] = useState(1);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState<string | null>(null);
   const [hasMore, setHasMore] = useState(true);

   const sentinelRef = useRef<HTMLDivElement | null>(null);

   const fetchNextPage = useCallback(async () => {
      if (loading || !hasMore) {
         return;
      }

      setLoading(true);
      setError(null);

      try {
         const data = await galleryService.getAll({
            page: currentPage,
            limit,
         });
         console.log("Fetched galleries:", data);

         setGalleries((previousGalleries) =>
            currentPage === 1 ? data : [...previousGalleries, ...data],
         );
         setCurrentPage((previousPage) => previousPage + 1);
         setHasMore(data.length === limit);
      } catch (caughtError) {
         setError(
            caughtError instanceof Error
               ? caughtError.message
               : "Failed to load galleries.",
         );
      } finally {
         setLoading(false);
      }
   }, [currentPage, hasMore, loading, limit]);

   useEffect(() => {
      setGalleries([]);
      setCurrentPage(1);
      setHasMore(true);
      setError(null);
   }, [limit]);

   useEffect(() => {
      if (currentPage === 1 && galleries.length === 0 && !loading) {
         void fetchNextPage();
      }
   }, [currentPage, galleries.length, loading, fetchNextPage]);

   useEffect(() => {
      const sentinelElement = sentinelRef.current;

      if (!sentinelElement) {
         return;
      }

      const observer = new IntersectionObserver(
         (entries) => {
            if (entries[0]?.isIntersecting) {
               void fetchNextPage();
            }
         },
         {
            rootMargin: "200px",
         },
      );

      observer.observe(sentinelElement);

      return () => {
         observer.disconnect();
      };
   }, [fetchNextPage]);

   return {
      galleries,
      currentPage,
      loading,
      error,
      hasMore,
      sentinelRef,
      fetchNextPage,
   };
}
