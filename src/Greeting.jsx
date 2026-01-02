import React, { useState } from "react";

function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date);
}

function Greeting() {
  const [message, setMessage] = useState("Default");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{message}</h1>
      <button onClick={() => setMessage("onClick")}>Click Me!</button>
    </div>
  );
}

function GreetingWithProps(props) {
  const today = new Date();

  return (
    <h2>
      Hello,
      {(() => {
        const returnName = props.name;
        return returnName;
      })()}
      , it's: {formatDate(today)}
    </h2>
  );
}

export { Greeting, GreetingWithProps };
