import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Greeting, GreetingWithProps } from "./Greeting.jsx";
import App from "./App.jsx";
import "./index.css";
import { AnimalMap } from "./AnimalMap.jsx";
import RequestTracker from "./RequestTracker.jsx";
import Person from "./Person.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <RequestTracker />
    <Greeting />
    <GreetingWithProps name="John" />
    <AnimalMap />
    <Person />
  </StrictMode>
);
