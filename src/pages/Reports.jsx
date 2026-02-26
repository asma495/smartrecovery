import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../css/Report.css";
import { userReport } from "../Data/Data";
import Table from "../components/Table";

export default function Reports({ onLogout, onNavigate, activePage }) {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [usernameSearch, setUsernameSearch] = useState("");

  // Load real data
  useEffect(() => {
    setData(userReport);
    setFiltered(userReport);
  }, []);

  // Filter function
  const filterData = () => {
    let result = [...data];

    // Filter by START DATE
    if (startDate) {
      result = result.filter(
        (item) => new Date(item.registrationdata) >= new Date(startDate)
      );
    }

    // Filter by USERNAME
    if (usernameSearch.trim() !== "") {
      result = result.filter((item) =>
        item.username.toLowerCase().includes(usernameSearch.toLowerCase().trim())
      );
    }

    setFiltered(result);
  };

  const clearFilters = () => {
    setStartDate("");
    setUsernameSearch("");
    setFiltered(data);
  };

  return (
    <div className="reports-page-wrapper">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />

      <div className="reports-main-wrapper">
        <Navbar onLogout={onLogout} onNavigate={onNavigate} />

        <div className="reports-content-wrapper">
          {/* HEADER */}
          <div className="reports-header-main">
            <div className="reports-title-main">
              <div>
                <h1>User Registration Reports</h1>
              </div>
            </div>

            <div className="reports-actions-main">
              <button
                className="btn-back-dashboard"
                onClick={() => onNavigate("dashboard")}
              >
                <i className="fas fa-arrow-left"></i>
                Back to Dashboard
              </button>

              <button className="btn-export-csv">
                <i className="fas fa-download"></i>
                Export CSV
              </button>
            </div>
          </div>

          {/* FILTER CARD */}
          <div className="filters-card-main">

            <div className="filters-grid-main">
              {/* START DATE */}
              <div className="filter-field-main">
                <label>
                  <i className="fas fa-calendar-alt"></i>
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              {/* USERNAME SEARCH */}
              <div className="filter-field-main">
                <label>
                  <i className="fas fa-user"></i>
                  invoice
                </label>
                <input
                  type="text"
                  value={usernameSearch}
                  placeholder="Search by username..."
                  onChange={(e) => setUsernameSearch(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && filterData()}
                />
              </div>
            </div>

            <div className="filters-actions-main">
              <button className="btn-apply-filters-main" onClick={filterData}>
                <i className="fas fa-search"></i>
                Apply Filters
              </button>
              <button className="btn-clear-filters-main" onClick={clearFilters}>
                <i className="fas fa-eraser"></i>
                Clear Filters
              </button>
            </div>
          </div>

          {/* TABLE */}
          <Table
            columns={[
              { label: "User Id", accessor: "userid" },
              { label: "Fullname", accessor: "username" },
              { label: "CNIC", accessor: "cnic" },
              { label: "Address", accessor: "Address" },
              { label: "Package", accessor: "package" },
              { label: "Registration Date", accessor: "registrationdata" },
              { label: "Mobile", accessor: "mobile" },
            ]}
            data={filtered}
          />
        </div>
      </div>
    </div>
  );
}
