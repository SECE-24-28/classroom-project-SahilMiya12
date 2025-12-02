import React from "react";
import "./table.css";

export default function DataTable() {
  const data = [
    { id: 1, name: "Sahil", email: "sahil@example.com" },
    { id: 2, name: "Sam", email: "sam@example.com" },
    { id: 3, name: "Samir", email: "samir@example.com" },
  ];

  return (
    <div className="table-container">
      <h2>Simple Table</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
