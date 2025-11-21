import React from 'react';
import './App.css';
import {Route, Routes} from 'react-router-dom';
import { Link } from 'react-router-dom';
import Form from './form/Form';
import Page from './page/Page';

function App() {
  return (
    <div className="App">
      <h1>Welcome to DashBoard</h1>
      <Page />
      <Routes>
      <Route path="/Form" element={<Form />} />
    </Routes>
    </div>
  );
}

export default App;
