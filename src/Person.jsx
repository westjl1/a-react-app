import { useState } from "react";

export default function Person() {
  const [person, setPerson] = useState({
    firstName: "John",
    lastName: "Doe",
    age: 100,
  });

  const handleIncreaseAge = () => {
    setPerson((prevPerson) => ({ ...prevPerson, age: prevPerson.age + 1 }));
  };

  const handleNameChange = (e) => {
    setPerson({
      ...person,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <label for="firstName">
        First name:{" "}
        <input
          name="firstName"
          value={person.firstName}
          onChange={handleNameChange}
        />
      </label>
      <label for="lastName">
        Last name:{" "}
        <input
          name="lastName"
          value={person.lastName}
          onChange={handleNameChange}
        />
      </label>
      <h1>
        {person.firstName} {person.lastName}
      </h1>
      <h2>{person.age}</h2>
      <button onClick={handleIncreaseAge}>Increase age</button>
    </>
  );
}
