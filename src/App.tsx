import './index.css'
import Button from './components/Button'
import Badge from './components/Badge'
import Navbar from './components/Navbar'
import Card from './components/Card'
import type { Expense } from './types'
import type { Category } from './types'
import ExpenseForm from './ExpenseForm'
import categoryColor from './colorCode'
import type { SortBy } from './types'
import { Counter } from './components/Counter'
import { useState } from 'react'


const dummyExpense: Expense[] = [
  {
    id: 'e1',
    title: 'Morning Chai & Samosa',
    amount: 45,
    category: 'food',
    date: '2026-12-19',
  },
  {
    id: 'e2',
    title: 'Fresh Vegetables & Fruits',
    amount: 320,
    category: 'groceries',
    date: '2026-12-18',
  },
  {
    id: 'e3',
    title: 'Auto Rickshaw to Station',
    amount: 80,
    category: 'travel',
    date: '2026-12-18',
  },
  {
    id: 'e4',
    title: 'Mobile Recharge & Data Pack',
    amount: 299,
    category: 'bills',
    date: '2026-12-16',
  },
  {
    id: 'e5',
    title: 'Paneer & Milk Packets',
    amount: 210,
    category: 'groceries',
    date: '2026-12-15',
  },
  {
    id: 'e6',
    title: 'Electricity Bill',
    amount: 1450,
    category: 'bills',
    date: '2026-12-12',
  },
  {
    id: 'e7',
    title: 'Dinner Thali',
    amount: 180,
    category: 'food',
    date: '2026-12-10',
  },
  {
    id: 'e8',
    title: 'Notebook & Pens',
    amount: 120,
    category: 'other',
    date: '2026-12-08',
  },
];



const link = [{ id: 505, label: "Payment" }];



function App() {
  const [expenses, setExpenses] = useState<Expense[]>(dummyExpense);

  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");

  const [selectedSort, setSelectedSort] = useState<SortBy>('date-desc');

  const [query, setQuery] = useState<string>('');



  const visibleExpenses = (selectedCategory === "all" ? expenses : expenses.filter((exp) => exp.category === selectedCategory))
    .filter((exp) => exp.title.trim().toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => {
      switch (selectedSort) {
        case 'date-desc': return b.date.localeCompare(a.date);
        case 'date-asc': return a.date.localeCompare(b.date);
        case 'price-desc': return b.amount - a.amount;
        case 'price-asc': return a.amount - b.amount;
      }



    });
  const totalAmount = visibleExpenses.reduce((accu, exp) => accu + exp.amount, 0);

  const handleAddExpense = (expense: Expense) => setExpenses((prev) => [expense, ...prev]);


  const handleDeleteExpense = (id: string) => setExpenses((prev) => prev.filter((exp) => exp.id !== id));

  const handleChangeCategory = (e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCategory(e.target.value as Category | "all");
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => setSelectedSort(e.target.value as SortBy);
  return (
    <div>
      <Counter />
      <Navbar brandName='Expense Tracker' links={link} />
      <div className='grid gap-2 grid-rows-1 grid-cols-1 md:grid-cols-[1fr_3fr] mt-4'>
        <ExpenseForm onAddExpense={handleAddExpense} />
        <div >
          <div className='flex justify-around'>
            <select className=' appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20' value={selectedCategory} onChange={handleChangeCategory}>
              <option value="all">All</option>
              <option value="food">Food</option>
              <option value="travel">Travel</option>
              <option value="bills">Bills</option>
              <option value="shopping">Shopping</option>
              <option value="groceries">Groceries</option>
              <option value="other">Other</option>

            </select>
            <select className=' appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20'
              value={selectedSort}
              onChange={handleSortChange}>
              <option value="date-desc">Latest </option>
              <option value="date-asc">Oldest</option>
              <option value="price-asc">Price(Low-High)</option>
              <option value="price-desc">Price(High-Low)</option>


            </select>
            <input className=' appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20' type='text' value={query} onChange={(e) => setQuery(e.target.value)} placeholder='Search..' />

            <span>Total:₹{totalAmount} {visibleExpenses.length === 0 ? "Count: 0 No expense in this category" : `Count :${visibleExpenses.length}`}</span>


          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-4'>
            {visibleExpenses.length > 0 ? visibleExpenses.map((exp) => (
              <Card title={exp.title} key={exp.id} subtitle={`₹${exp.amount}`}>
                <div className='flex justify-between items-center'>
                  <p>{exp.date}</p>
                  <Badge text={exp.category} color={categoryColor[exp.category]} />
                  <Button label='Delete' variant='secondary' onClick={() => handleDeleteExpense(exp.id)} />
                </div>
              </Card>)) : "NO Expense Found!"}
          </div>
        </div>
      </div>

    </div>

  );
}

export default App
