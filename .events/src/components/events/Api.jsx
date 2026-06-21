import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUserCircle, FaEnvelope, FaGlobe, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import "./Api.css";

const Api = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setData(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    getUsers();
  }, []);

  return (
    <>
      <h1 className="title">Users Data</h1>

      <div className="card-container">
        {data.map((item) => (
          <div className="user-card" key={item.id}>
            <div className="icon">
              <FaUserCircle />
            </div>

            <h2>{item.username}</h2>

            <p>
              <FaEnvelope className="card-icon" />
              {item.email}
            </p>

            <p>
              <FaGlobe className="card-icon" />
              {item.website}
            </p>

            <p>
              <FaPhone className="card-icon" />
              {item.phone}
            </p>

            <p>
              <FaMapMarkerAlt className="card-icon" />
              {item.address.street}, {item.address.city}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Api;