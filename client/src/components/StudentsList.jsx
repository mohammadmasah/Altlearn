import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
import "../App.css";
import Sidebar from "./Sidebar"; 


const StudentsList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [importing, setImporting] = useState(false);
    const [importMessage, setImportMessage] = useState("");
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await fetch("http://localhost:4242/api/admin/students", {
                  method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.status === 401) {
                    navigate("/login");
                    return;
                }

                const data = await response.json();
                setStudents(data);
            } catch (err) {
                setError("Failed to load students");
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    const handleCSVImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                setImporting(true);
                setImportMessage("");

                try {
                    const response = await fetch("http://localhost:4242/api/admin/import-students", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({students: results.data}),
                    });

                    const data = await response.json();
                    setImportMessage(data.message);

                    const refreshResponse = await fetch("http://localhost:4242/api/admin/students", {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    });
                    const refreshData = await refreshResponse.json();
                    setStudents(refreshData);
                    } catch (err) {
                        setImportMessage("Import failed");
                    } finally {
                        setImporting(false);
                    }
                },
            });
        };

        if (loading) return <p>Loading students...</p>;
        if (error) return <p>{error}</p>;

        
  return (
    <div><Sidebar />
    <div style={{ padding: "20px" }}>
      <h1>Students</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>
          Import students from CSV :
          <input
            type="file"
            accept=".csv"
            onChange={handleCSVImport}
            style={{ marginLeft: "10px" }}
          />
        </label>
        {importing && <p>Importing...</p>}
        {importMessage && <p>{importMessage}</p>}
      </div>

      {students.length === 0 ? (
        <p>No approved students yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Firstname
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Lastname
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Email
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Role
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {student.firstname}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {student.lastname}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {student.email}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {student.role}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {student.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
    </div>
  );
};

export default StudentsList;