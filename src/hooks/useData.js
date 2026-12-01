import { useQuery } from "@tanstack/react-query";
import apiClient from "../components/utils/api-client";

const useData = (
  endpoint,
  customConfig = {},
  queryKey,
  staleTime = 300_000,
  enabled = true,
) => {
  const fetchFunction = () =>
    apiClient.get(endpoint, customConfig || {}).then((res) => res.data);

  return useQuery({
    queryKey,
    queryFn: fetchFunction,
    staleTime,
    enabled,
  });
};

export default useData;
