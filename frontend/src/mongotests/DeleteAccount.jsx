import React, { useState } from "react";

function DeleteAccount() {
  const [accountId, setAccountId] = useState("");

  const handleChange = (event) => {
    setAccountId(event.target.value);
  };

  const handleSubmit = async (event) => {
 event.preventDefault();
 const url = `http://127.0.0.1:8080/accounts/${accountId}`;
 try {
   const response = await fetch(url, {
     method: "DELETE",
     headers: {
       "Content-Type": "application/json",
     },
   });
   if (!response.ok) {
     const errorText = await response.text();     
     throw new Error(`Failed to delete Account: ${errorText}`);
   }
   const result = await response.json();
   console.log("Success:", result);
   alert("Account deleted successfully!");
   setAccountId("");
 } catch (error) {
   console.error("Error:", error);
   alert(`Error deleting Account: ${error.message}`);
 }
};


  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={accountId}
        onChange={handleChange}
        placeholder="Enter Account ID"
        required
      />
      <br />
      <br />
      <button type="submit">Delete Account</button>
    </form>
  );
}

export default DeleteAccount;
