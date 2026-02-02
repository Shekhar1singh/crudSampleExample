import React, { useState } from "react";
import RecordModal from "./RecordModal";
import { useDispatch, useSelector } from "react-redux";

const RecordTable = () => {
  const [showModul, setShowModule] = useState(false);
  const [selectedData, setSelectedData] = useState(null);
  const handelAddNewButton = () => {
    setShowModule(!showModul);
  };

  const handelEditbutton = (item) => {
    setShowModule(!showModul);
    setSelectedData(item);
  };

  const usersData = useSelector((state) => state.records.demoUserData);

  return (
    <div>
      <div className="container">
        <div className="header">
          <h1>Employee Management</h1>
          <p>Manage employee records with Redux Toolkit</p>
        </div>

        <div className="toolbar">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name, email, or position..."
            />
          </div>
          <button className="add-btn" onClick={handelAddNewButton}>
            + Add New Record
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>POSITION</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              <tr className="no-record">
                <td colSpan="6">No Record Found</td>
              </tr>
            </tbody>
            <tbody>
              {usersData.map((item, index) => {
                return (
                  <tr key={index}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>{item.position}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handelEditbutton(item)}
                      >
                        ✏ Edit
                      </button>
                      <button className="delete-btn">🗑 Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="footer-text">
            Showing {usersData.length} of {usersData.length} records
          </div>
        </div>
      </div>

      {showModul && (
        <RecordModal
          showModul={handelAddNewButton}
          selectedData={selectedData}
        />
      )}
    </div>
  );
};

export default RecordTable;
