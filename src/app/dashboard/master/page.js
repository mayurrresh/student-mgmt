"use client";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/Sidebar";
import StatsCard from "@/app/components/StatsCard";
import BarChartPanel from "@/app/components/BarChartPanel";
import ActivityLog from "@/app/components/ActivityLog";
import PieChartPanel from "@/app/components/PieChartPanel";

const useCountUp = (value, duration = 1000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (value === 0 || value == null) return; // avoiding to run on mount
    
    let start = 0;
    const increment = Math.ceil(value / (duration / 16));

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        clearInterval(timer);
      }
      setCount(start);
    }, 16);
    
    return () => clearInterval(timer);
  }, [value]);

  return count;
};

export default function MasterDashboard() {
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("");
  const [stats, setStats] = useState({ total: 0, avgAge: 0, courses: [], courseCount: {} });
  const [currentPage, setCurrentPage] = useState(1);
  const router = useRouter();
  const itemsPerPage = 8;

  // Fetch Students
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token || role !== "master") {
      router.push("/welcome");
      return;
    }

    fetch("/api/students", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.json())
      .then((data) => {
        const list = data.data || [];
        setStudents(list);
        setFiltered(list);
        const total = list.length;
        const avgAge =
          total > 0
            ? (
                list.reduce((sum, s) => sum + (parseInt(s.age) || 0), 0) / total
              ).toFixed(1)
            : 0;
        const courses = [...new Set(list.map((s) => s.course))];
        const courseCount = {};
        list.forEach((s) => (courseCount[s.course] = (courseCount[s.course] || 0) + 1));
        setStats({ total, avgAge, courses, courseCount });
      })
      .catch((err) => console.error("Error fetching students:", err));
  }, [router]);

  // Animated Stats
  const totalCount = useCountUp(stats.total || 0);
  const avgAgeCount = useCountUp(Math.round(stats.avgAge || 0));
  const courseCount = useCountUp(stats.courses?.length || 0);

  // Filters + Pagination
  useEffect(() => {
    let temp = [...students];
    if (search)
      temp = temp.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.email.toLowerCase().includes(search.toLowerCase())
      );
    if (courseFilter) temp = temp.filter((s) => s.course === courseFilter);
    setFiltered(temp);
    setCurrentPage(1);
  }, [search, courseFilter, students]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const currentData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/welcome");
  };

  const handleGoToCRUD = () => router.push("/student-management");

  return (
    <div className="flex text-black bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <Sidebar onLogout={handleLogout} onManageStudents={handleGoToCRUD} />

      {/* Main Content */}
      <div className="flex-1 p-10 overflow-y-auto">
        <h1 className="text-3xl font-bold text-black mb-6">Master Dashboard</h1>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatsCard title="Total Students" value={totalCount} color="blue" />
          <StatsCard title="Average Age" value={avgAgeCount} color="green" />
          <StatsCard title="Courses Offered" value={courseCount} color="purple" />
        </div>

        {/* Charts */}
        <BarChartPanel stats={stats} />
        <PieChartPanel stats={stats} />
        

        {/* Search + Filter */}
        <div className="flex justify-between items-center mb-6">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded-lg w-1/3"
          />
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="border p-2 rounded-lg"
          >
            <option value="">All Courses</option>
            {stats.courses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full border-collapse">
            <thead className="bg-blue-600 text-black">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Age</th>
                <th className="p-3 text-left">Course</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((s) => (
                  <tr key={s._id} className="border-b text-black hover:bg-gray-100 transition">
                    <td className="p-3 truncate max-w-[200px]">{s.name}</td>
                    <td className="p-3 truncate max-w-[250px]">{s.email}</td>
                    <td className="p-3">{s.age}</td>
                    <td className="p-3">{s.course}</td>
                    <td className="p-3">
                      <button className="text-blue-600 hover:underline mr-3">Edit</button>
                      <button className="text-red-500 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-5 text-center text-gray-500">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-blue-600 text-black rounded disabled:bg-gray-300"
            >
              Prev
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-blue-600 text-black rounded disabled:bg-gray-300"
            >
              Next
            </button>
          </div>
        )}

        {/* Activity Log */}
        <ActivityLog />
      </div>
    </div>
  );
}
