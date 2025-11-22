import Table from "../components/Table";
import EditModal from "../components/EditModal";
import { useTaxes } from "../hooks/useTaxes";
import { useCountries } from "../hooks/useCountries";
import { useDebounce } from "../hooks/useDebounce";
import { useTheme } from "../hooks/useTheme";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ChevronDown, Sun, Moon } from "lucide-react";

export default function Home() {
  const { taxes, loading, updateTax, fetchTaxes } = useTaxes();
  const { countries, loadingCountries } = useCountries();
  const { theme, toggleTheme } = useTheme();

  const [selectedRow, setSelectedRow] = useState(null);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const [openCountryFilter, setOpenCountryFilter] = useState(false);
  const [selectedCountries, setSelectedCountries] = useState([]);

  useEffect(() => {
    const closeDropdown = (e) => {
      if (!e.target.closest?.(".country-filter")) setOpenCountryFilter(false);
    };
    document.addEventListener("click", closeDropdown);
    return () => document.removeEventListener("click", closeDropdown);
  }, []);

  const toggleCountry = (countryName) => {
    setSelectedCountries((prev) =>
      prev.includes(countryName)
        ? prev.filter((c) => c !== countryName)
        : [...prev, countryName]
    );
  };

  const filteredData = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();

    return taxes.filter((item) => {
      if (selectedCountries.length && !selectedCountries.includes(item.country)) {
        return false;
      }

      if (!q) return true;

      return (
        (item.name || "").toLowerCase().includes(q) ||
        (item.gender || "").toLowerCase().includes(q) ||
        (item.country || "").toLowerCase().includes(q)
      );
    });
  }, [taxes, debouncedSearch, selectedCountries]);

  const handleEdit = (row) => setSelectedRow(row);
  const handleCloseModal = () => setSelectedRow(null);

  const handleSave = async (updatedFields) => {
    try {
      const updatedData = { ...selectedRow, ...updatedFields };
      await updateTax(selectedRow.id, updatedData);
      fetchTaxes();
      toast.success("Updated successfully!");
      handleCloseModal();
    } catch (err) {
      toast.error("Update failed!");
      throw err;
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-white dark:bg-[#0f0f11] dark:border-gray-800 rounded-2xl shadow-soft p-8 border border-gray-200 transition-colors">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Customer List</h1>

        <div className="flex items-center gap-3">
          <div className="relative country-filter">
            <button
              onClick={() => setOpenCountryFilter((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-2 border rounded-lg bg-[#FAFAFA] dark:bg-[#111214] dark:border-gray-700 hover:bg-gray-100 transition"
            >
              Filters
              <ChevronDown size={16} className="text-gray-700 dark:text-gray-200" />
            </button>

            {openCountryFilter && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#111214] border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3 z-20">
                <div className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">Countries</div>

                <div className="max-h-40 overflow-auto">
                  {loadingCountries ? (
                    <div className="text-sm text-gray-500 dark:text-gray-400">Loading...</div>
                  ) : (
                    countries.map((c) => (
                      <label key={c.id} className="flex items-center gap-2 py-1 text-sm cursor-pointer text-gray-800 dark:text-gray-200">
                        <input
                          type="checkbox"
                          checked={selectedCountries.includes(c.name)}
                          onChange={() => toggleCountry(c.name)}
                          className="w-4 h-4"
                        />
                        <span>{c.name}</span>
                      </label>
                    ))
                  )}
                </div>

                <div className="flex justify-end gap-2 mt-3">
                  <button
                    onClick={() => {
                      setSelectedCountries([]);
                      setOpenCountryFilter(false);
                    }}
                    className="px-3 py-1 border rounded-md text-sm bg-white dark:bg-[#0f0f11] dark:border-gray-700"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => setOpenCountryFilter(false)}
                    className="px-3 py-1 bg-purple-600 text-white rounded-md text-sm"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border bg-[#FAFAFA] dark:bg-[#111214] dark:border-gray-700 transition"
            title="Toggle theme"
          >
            {theme === "light" ? <Moon size={18} className="text-gray-800" /> : <Sun size={18} className="text-yellow-400" />}
          </button>
        </div>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name, gender or country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-[#FAFAFA] dark:bg-[#0f0f11] dark:border-gray-700 dark:text-gray-200 outline-none focus:ring-2 focus:ring-purple-500 transition"
        />
      </div>

      <Table data={filteredData} onEdit={handleEdit} loading={loading} />

      {selectedRow && (
        <EditModal
          row={selectedRow}
          onClose={handleCloseModal}
          onSave={handleSave}
          countries={countries}
        />
      )}
    </div>
  );
}
