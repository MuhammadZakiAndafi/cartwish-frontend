import { useInfiniteQuery } from "@tanstack/react-query";
import apiClient from "../components/utils/api-client";

const useProductList = (query) => {
  const fetchProducts = ({ pageParam = 1 }) =>
    apiClient
      .get("/products", { params: { ...query, page: pageParam } })
      .then((res) => res.data);

  return useInfiniteQuery({
    queryKey: ["products", query],
    queryFn: fetchProducts,
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.currentPage < lastPage.totalPages
        ? lastPage.currentPage + 1
        : null,
  });
};

export default useProductList;
