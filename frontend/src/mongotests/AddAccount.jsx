import React, { useState } from "react";

const AddAccount = () => {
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
      [name]: name === "id" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const url = "http://127.0.0.1:8080/accounts";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => "");
        throw new Error(errText || "Failed to add new Account");
      }

      const result = await response.json();
      console.log("Success:", result);
      alert("Account added successfully!");

      setFormData({
        id: "",
        email: "",
        username: "",
        favoriteChampion: "",
        password: "",
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Error adding Account");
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
          placeholder="Favorite Champion"
          required
        />
        <br />
        <br />

        <textarea
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          required
        />
        <br />
        <br />

        <button type="submit">Add Account</button>
      </form>
    </>
  );
};

export default AddAccount;
