import React, { useState } from "react";

const UpdateAccount = () => {
  const [formData, setFormData] = useState({
    id: "",
    email: "",
    username: "",
    favoriteChampion: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const url = `http://127.0.0.1:8080/accounts/${formData.id}`;

    try {
      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          username: formData.username,
          favoriteChampion: formData.favoriteChampion,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(errorText || "Failed to update Account");
      }

      const result = await response.json();
      console.log("Success:", result);
      alert("Account updated successfully!");

      setFormData({
        id: "",
        email: "",
        username: "",
        favoriteChampion: "",
        password: "",
      });
    } catch (error) {
      console.error("Error:", error);
      alert(`Error updating Account: ${error.message}`);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="id"
          value={formData.id}
          onChange={handleChange}
          placeholder="ID"
          required
        />
        <br />
        <br />

        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Account Email"
          required
        />
        <br />
        <br />

        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Account Username"
          required
        />
        <br />
        <br />

        <input
          type="text"
          name="favoriteChampion"
          value={formData.favoriteChampion}
          onChange={handleChange}
          placeholder="Account Favorite Champion"
          required
        />
        <br />
        <br />

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Account Password"
          required
        />
        <br />
        <br />

        <button type="submit">Update Account</button>
      </form>
    </>
  );
};

export default UpdateAccount;
