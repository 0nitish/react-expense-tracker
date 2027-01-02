import './index.css'
import Navbar from './components/Navbar'
import type { ActiveTab } from './types/index';
import { Route, Routes } from 'react-router';
import ExplorePage from './pages/ExplorePage';
import ExpensesPage from './pages/ExpensesPage';
import FavoritePage from './pages/FavoritePage';
import PageNotFound from './pages/NotFoundPage';
import MovieDetailPage from './pages/MovieDetailPage';









const links: { id: ActiveTab, label: string }[] =
  [{ id: 'show', label: 'Explore' },
  { id: 'expense', label: "Expense" },
  { id: 'favorite', label: "Favorite" }
  ];


function App() {



  return (
    <div>
      <Navbar brandName='Expense Tracker' links={links} />
      <Routes>
        <Route path="/" element={
          <ExplorePage />
        } />
        <Route path='/item/:id' element={
          <MovieDetailPage />
        } />
        <Route path='/expense' element={
          <ExpensesPage />
        } />
        <Route path='/favorite' element={
          <FavoritePage />
        } />
        <Route path='*' element={
          <PageNotFound />
        } />
      </Routes>


    </div >

  );
}

export default App
