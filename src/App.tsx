import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Home page</h1>} />
        <Route path="/add" element={<h1>Add Note page</h1>} />
        <Route path="/view/:id" element={<h1>View Note page</h1>} />
        <Route path="/edit/:id" element={<h1>Edit Note page</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;