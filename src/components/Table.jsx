// src/Component/DataTable.jsx
import React from "react";
import "../css/Report.css";

const Table = ({ columns, data }) => {
 return (
    <div className="table-section">
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th key={idx}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, idx) => (
                <tr key={idx}>
                  {columns.map((col, cIdx) => (
                    <td
                      key={cIdx}
                      className={
                        row[col.accessor] === "Active"
                          ? "status-active"
                          : row[col.accessor] === "Expired"
                          ? "status-expired"
                          : ""
                      }
                    >
                      {row[col.accessor] || "-"}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: "center" }}>
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
