import { useEffect, useState } from "react";
import api from "../utils/api";

export function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(false);

  // ---------------------- FETCH COUNTRIES ----------------------
  const fetchCountries = async () => {
    try {
      setLoadingCountries(true);
      const res = await api.get("/countries");
      setCountries(res.data);
    } catch (error) {
      console.error("Error fetching countries:", error);
    } finally {
      setLoadingCountries(false);
    }
  };

  // ---------------------- INITIAL LOAD ----------------------
  useEffect(() => {
    fetchCountries();
  }, []);

  return {
    countries,
    loadingCountries,
    fetchCountries,
  };
}
