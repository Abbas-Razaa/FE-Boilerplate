import React from "react";
import { Route, Routes } from "react-router-dom";
import Welcome from "../pages/Welcome";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/signup" element={<div />} />


      <Route path="/dashboard" element={<div />}>
        <Route path="/dashboard" element={<div />} />
      </Route>

      <Route path="*" element={<div />} />
    </Routes>
  );
};

export default Router;
