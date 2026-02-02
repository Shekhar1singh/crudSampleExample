import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { adduser, resetUser } from "../../Redux/recordSlice";

const RecordModal = ({ showModul, selectedData }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.records.demoUserData);
  const [userformData, setUserformData] = useState({
    Name: selectedData ? selectedData?.name : "",
    Email: selectedData ? selectedData?.email : "",
    Phone: selectedData ? selectedData?.phone : "",
    Position: selectedData ? selectedData?.position : "",
  });
  const handelCancelButton = (event) => {
    event.preventDefault();
    setUserformData({
      Name: "",
      Email: "",
      Phone: "",
      Position: "",
    });
  };

  console.log(selectedData);

  const handelFormData = (event) => {
    setUserformData({
      ...userformData,
      [event.target.name]: event.target.value,
    });
  };

  const handelRegisterUser = (event) => {
    event.preventDefault();
    dispatch(
      adduser({
        name: userformData.Name,
        email: userformData.Email,
        phone: userformData.Phone,
        position: userformData.Position,
        id: userData.length + 1,
      }),
    );
    showModul();
  };

  return (
    <div>
      <div className="overlay">
        <div className="modal">
          <div className="modal-header">
            <h3>Register New Record</h3>
            <span onClick={showModul} className="close-btn">
              &times;
            </span>
          </div>

          <form className="modal-form">
            <div className="form-group">
              <label>
                Name <span>*</span>
              </label>
              <input
                name="Name"
                type="text"
                placeholder="admin"
                onChange={handelFormData}
                value={userformData.Name}
              />
            </div>

            <div className="form-group">
              <label>
                Email <span>*</span>
              </label>
              <input
                name="Email"
                type="email"
                placeholder="admin@onlinetutts.com"
                onChange={handelFormData}
                value={userformData.Email}
              />
            </div>

            <div className="form-group phone-group">
              <label>Phone</label>
              <input
                name="Phone"
                type="text"
                placeholder="5656565"
                onChange={handelFormData}
                value={userformData.Phone}
              />
              <span className="phone-icon">📞</span>
            </div>

            <div className="form-group">
              <label>Position</label>
              <input
                name="Position"
                type="text"
                placeholder="Position"
                className="active-input"
                onChange={handelFormData}
                value={userformData.Position}
              />
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={handelCancelButton}
              >
                Reset
              </button>
              <button
                type="submit"
                className="register-btn"
                onClick={handelRegisterUser}
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RecordModal;
