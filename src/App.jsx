import DefaultLayout from "./layouts/DefaultLayout";
import PostList from "./pages/PostsList"
import { BrowserRouter as Router, Route, Routes } from 'react-router';
import UserList from "./pages/UsersList";

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route index element={<PostList />} />
            <Route path="user-page" element={<UserList />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
