import './index.css'
import Navbar from './components/Navbar'
import useFavorites from './hooks/useFavorites'
import type { ActiveTab } from './types';
import { Route, Routes } from 'react-router';
import ExplorePage from './pages/ExplorePage';
import ExpensesPage from './pages/ExpensesPage';
import FavoritePage from './pages/FavoritePage';
import DetailPage from './pages/DetailPage';
import PageNotFound from './pages/NotFoundPage';









const links: { id: ActiveTab, label: string }[] = [{ id: 'show', label: 'Explore' }, { id: 'expense', label: "Expense" }, { id: 'favorite', label: "Favorite" }];


function App() {



  const { favorites, isFavorite, toggleFavorite } = useFavorites();



  return (
    <div>
      <Navbar brandName='Expense Tracker' links={links} favoriteCount={favorites.length} />
      <Routes>
        <Route path="/" element={<ExplorePage isFavorite={isFavorite} toggleFavorite={toggleFavorite} />} />
        <Route path='/item/:id' element={<DetailPage isFavorite={isFavorite} toggleFavorite={toggleFavorite} />} />
        <Route path='/expense' element={<ExpensesPage />} />
        <Route path='/favorite' element={<FavoritePage favorites={favorites} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>


    </div >

  );
}

export default App
