import { useEffect, useState } from "react";
import apiClient from "../components/utils/api-client";

const useData = (endpoint, customConfig, deps) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loadedKey, setLoadedKey] = useState(null);

  const requestKey = JSON.stringify([endpoint, ...(deps || [])]);

  useEffect(() => {
    let ignore = false;

    apiClient
      .get(endpoint, customConfig)
      .then((res) => {
        if (!ignore) {
          setData((prev) => {
            if (
              endpoint === "/products" &&
              prev &&
              prev.products &&
              customConfig?.params?.page !== 1
            ) {
              return {
                ...prev,
                products: [...prev.products, ...res.data.products],
              };
            }
            return res.data;
          });
          setError("");
          setLoadedKey(requestKey);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setData(null);
          setError(err.message);
          setLoadedKey(requestKey);
        }
      });

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps ? deps : [endpoint]);

  const isLoading = loadedKey !== requestKey;

  return { data, error, isLoading };
};

export default useData;
