import { useEffect, useState } from "react";
import api from "../utils/api";

export function useTaxes() {
  const [taxes, setTaxes] = useState([]);
  const [loading, setLoading] = useState(false);

  // ---------------------- FETCH ALL ----------------------
  const fetchTaxes = async () => {
    try {
      setLoading(true);
      const res = await api.get("/taxes");
      setTaxes(res.data);
    } catch (error) {
      console.error("Error fetching taxes:", error);
    } finally {
      setLoading(false);
    }
  };

  // ---------------------- UPDATE (PUT) ----------------------
  const updateTax = async (id, updatedData) => {
    try {
      await api.put(`/taxes/${id}`, updatedData);
      fetchTaxes(); // refresh UI after update
    } catch (error) {
      console.error("Error updating tax:", error);
    }
  };

  // ---------------------- INITIAL LOAD ----------------------
  useEffect(() => {
    fetchTaxes();
  }, []);

  return {
    taxes,
    loading,
    fetchTaxes,
    updateTax,
  };
}
