import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Greeting, GreetingWithProps } from "./Greeting.jsx";
import App from "./App.jsx";
import "./index.css";
import { AnimalMap } from "./AnimalMap.jsx";
import RequestTracker from "./RequestTracker.jsx";
import Person from "./Person.jsx";
import Clock from "./Clock.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <Clock />
    <RequestTracker />
    <Greeting />
    <GreetingWithProps name="John" />
    <AnimalMap />
    <Person />
  </StrictMode>
);
