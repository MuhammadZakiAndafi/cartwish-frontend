import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import "./ProductsList.css";
import ProductCard from "./ProductCard";
import useProductList from "../../hooks/useProductList";
import ProductCardSkeleton from "./ProductCardSkeleton";

const SORT_COMPARATORS = {
  "price desc": (a, b) => b.price - a.price,
  "price asc": (a, b) => a.price - b.price,
  "rate desc": (a, b) => (b.reviews?.rate ?? 0) - (a.reviews?.rate ?? 0),
  "rate asc": (a, b) => (a.reviews?.rate ?? 0) - (b.reviews?.rate ?? 0),
};

const ProductsList = () => {
  const [sortBy, setSortBy] = useState("");
  const [search] = useSearchParams();
  const category = search.get("category");
  const searchQuery = search.get("search");

  const { data, error, isFetching, fetchNextPage, hasNextPage } =
    useProductList({
      search: searchQuery,
      category,
      perPage: 10,
    });
  const skeletons = [1, 2, 3, 4, 5, 6, 7, 8];

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, clientHeight, scrollHeight } =
        document.documentElement;
      if (
        scrollTop + clientHeight >= scrollHeight - 1 &&
        !isFetching &&
        hasNextPage
      ) {
        fetchNextPage();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [fetchNextPage, hasNextPage, isFetching]);

  const sortedProducts = useMemo(() => {
    if (!data?.pages) return [];

    const products = data.pages.flatMap((page) => page.products);
    const comparator = SORT_COMPARATORS[sortBy];

    if (!comparator) return products;

    return [...products].sort(comparator);
  }, [data, sortBy]);

  return (
    <section className="products_list_section">
      <header className="align_center products_list_header">
        <h2>Products</h2>
        <select
          name="sort"
          id=""
          className="products_sorting"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Relevance</option>
          <option value="price desc">Price HIGH to LOW</option>
          <option value="price asc">Price LOW to HIGH</option>
          <option value="rate desc">Rate HIGH to LOW</option>
          <option value="rate asc">Rate LOW to HIGH</option>
        </select>
      </header>

      <div className="products_list">
        {error && <em className="form_error">{error.message}</em>}
        {sortedProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
        {isFetching && skeletons.map((n) => <ProductCardSkeleton key={n} />)}
      </div>
    </section>
  );
};

export default ProductsList;
