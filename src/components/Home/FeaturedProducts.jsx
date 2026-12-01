import "./FeaturedProducts.css";
import ProductCard from "../Products/ProductCard";
import useData from "../../hooks/useData";
import ProductCardSkeleton from "../Products/ProductCardSkeleton";
import { motion } from "framer-motion";

const FeaturedProducts = () => {
  const { data, error, isLoading } = useData(
    "/products/featured",
    null,
    ["products", "featured"],
    10 * 60 * 60 * 1000,
  );
  const skeletons = [1, 2, 3];

  return (
    <section className="featured_products">
      <motion.h2
        initial={{ opacity: 0, y: -38 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        viewport={{ once: true, amount: 0.5 }}
      >
        Featured Products
      </motion.h2>

      <div className="align_center featured_products_list">
        {error && <em className="form_error">{error.message}</em>}
        {data &&
          data.map((product, index) => (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: "easeInOut",
                delay: index * 0.5,
              }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <ProductCard key={product._id} product={product} />
            </motion.div>
          ))}
        {isLoading && skeletons.map((n) => <ProductCardSkeleton key={n} />)}
      </div>
    </section>
  );
};

export default FeaturedProducts;
