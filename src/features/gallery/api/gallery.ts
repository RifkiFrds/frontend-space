import client from "../../../api/client";

class GalleryService {
   async getAll({ page, limit }: { page: number; limit: number }) {
      const response = await client.get(`/list?page=${page}&limit=${limit}`);
      return response.data;
   }
}

export const galleryService = new GalleryService();
