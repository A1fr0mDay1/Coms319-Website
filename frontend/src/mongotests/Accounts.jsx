import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Row, Col, Container } from "react-bootstrap";

const Accounts = () => {
  const [accounts, setAccount] = useState([]);

  useEffect(() => {
   getAccounts();
 }, []);

 function getAccounts() {
   fetch("http://127.0.0.1:8080/accounts")
     .then((response) => response.json())
     .then((data) => {
       setAccount(data);
     })
     .catch((error) => {
       console.error("Error fetching Accounts:", error);
     });
 }


  return (
    <div>
      <Container>
        <h1 style={{ color: "white" }}>Accounts</h1>
        <br></br>
        <Row
          xs={1}
          md={2}
          lg={3}
          className="g-4 d-flex flex-row align-items-stretch"
        >
          {accounts.map((account) => (
            <Col key={account.id}>
              <Card>
                {/* <Card.Img
                  variant="top"
                  src={acc.imageUrl}
                  style={{ height: "350px" }}
                  alt={robot.name}
                /> */}
                <Card.Body>
                  <Card.Title style={{ fontSize: "18px" }}>
                    {account.email}
                  </Card.Title>
                  <Card.Text style={{ color: "#000000" }}>
                    <strong>id:</strong> {account.id}
                  </Card.Text>
                  <Card.Text style={{ color: "#000000" }}>
                    <strong>Username</strong> {account.username}
                  </Card.Text>
                  <Card.Text style={{ color: "#000000" }}>
                    <strong>Favorite Champion:</strong> {account.favoriteChampion}
                  </Card.Text>
                  <Card.Text style={{ color: "#000000" }}>
                    <strong>Password:</strong> {account.password}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Accounts;