import { useState } from "react";
import useFetchExpense from "../hooks/useFetchExpenses";
import ExpenseForm from "../ExpenseForm";
import type { Category, SortBy } from "../types";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";
import categoryColor from "../colorCode";

export default function ExpensesPage() {

    const { expenses, addNewexpense, removeExpense } = useFetchExpense();

    const [query, setQuery] = useState<string>('');
    const [showAddExpense, setShowAddExpense] = useState<boolean>(false);
    const totalAmount = expenses.reduce((accu, exp) => accu + exp.amount, 0);
    const [selectedSort, setSelectedSort] = useState<SortBy>('date-desc');
    const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');




    const handleChangeCategory = (e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCategory(e.target.value as Category | "all");
    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => setSelectedSort(e.target.value as SortBy);
    const handleFormClose = () => { setShowAddExpense(prev => !prev) };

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
    const expensesLength = visibleExpenses.length;



    return (
        <div >
            {showAddExpense && <ExpenseForm onAddExpense={addNewexpense} handleFormClose={handleFormClose} />}
            <div className='my-2 grid gap-2 grid-rows-2 [@media(min-width:830px)]:grid-cols-[1.5fr_1fr] [@media(min-width:830px)]:grid-rows-1'>
                <div className='flex gap-3 flex-row justify-around ml-5 justify-self-start'>
                    <select className=' appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20' value={selectedCategory} onChange={handleChangeCategory}>
                        <option value="all">All</option>
                        <option value="food">Food</option>
                        <option value="travel">Travel</option>
                        <option value="bills">Bills</option>
                        <option value="shopping">Shopping</option>
                        <option value="groceries">Groceries</option>
                        <option value="other">Other</option>

                    </select>
                    <select className=' appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2  text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20'
                        value={selectedSort}
                        onChange={handleSortChange}>
                        <option value="date-desc">Latest </option>
                        <option value="date-asc">Oldest</option>
                        <option value="price-asc">Price(Low-High)</option>
                        <option value="price-desc">Price(High-Low)</option>


                    </select>
                    <input className=' appearance-none rounded-lg border border-gray-300 bg-white pl-3 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20' type='text' value={query} onChange={(e) => setQuery(e.target.value)} placeholder='Search..' />
                </div>
                <div className='justify-self-center [@media(min-width:830px)]:justify-self-end'>
                    <span>Total:₹{totalAmount} {expensesLength === 0 ? "Count: 0 No expense in this category" : `Count :${expensesLength}`}</span>
                    <button className={`m-2 rounded-full text-white font-bold px-3   ${showAddExpense ? `bg-gray-600 cursor-not-allowed` : ` bg-blue-600 hover:bg-blue-700 cursor-pointer`}`} disabled={showAddExpense} title='Add Expense' onClick={handleFormClose}>Add Expense</button>
                </div>
            </div>
            <div className='grid gap-2 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]'>
                {expensesLength > 0 ? visibleExpenses.map((exp) => (
                    <Card title={exp.title} key={exp.id} subtitle={`₹${exp.amount}`}>
                        <div className='flex justify-between items-center'>
                            <p>{exp.date}</p>
                            <Badge text={exp.category} color={categoryColor[exp.category]} />
                            <Button label='Delete' variant='secondary' onClick={() => removeExpense(exp.id)} />
                        </div>
                    </Card>)) : "NO Expense Found!"}
            </div>
        </div>
    )
}