
import type { Category, SortBy } from "../../types/index";


interface FilterExpenseProp {
    selectedCategory: Category | 'all';
    handleChangeCategory: (categoryType: Category | 'all') => void;
    selectedSort: SortBy;
    handleSortChange: (sortType: SortBy) => void;

    totalAmount: number;
    expensesLength: number;
    showAddExpense: boolean;
    handleFormClose: (state: boolean) => void;
    children: React.ReactNode;

}


export const FilterExpense = (props: FilterExpenseProp) => {
    return (
        <header className='my-2 grid gap-2 grid-rows-2 [@media(min-width:830px)]:grid-cols-[1.5fr_1fr] [@media(min-width:830px)]:grid-rows-1'>
            <section className='flex gap-3 flex-row justify-around ml-5 justify-self-start' aria-label="filter expense">
                <select className=' appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20'
                    value={props.selectedCategory} onChange={(e) => props.handleChangeCategory(e.target.value as Category)}>
                    <option value="all">All</option>
                    <option value="food">Food</option>
                    <option value="travel">Travel</option>
                    <option value="bills">Bills</option>
                    <option value="shopping">Shopping</option>
                    <option value="groceries">Groceries</option>
                    <option value="other">Other</option>

                </select>
                <select className=' appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2  text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20'
                    value={props.selectedSort}
                    onChange={(e) => props.handleSortChange(e.target.value as SortBy)}>
                    <option value="date-desc">Latest </option>
                    <option value="date-asc">Oldest</option>
                    <option value="price-asc">Price(Low-High)</option>
                    <option value="price-desc">Price(High-Low)</option>


                </select>
                {props.children}
            </section>
            <section aria-label="Expense Summary & Add Expense" className='justify-self-center [@media(min-width:830px)]:justify-self-end'>
                <span>Total:₹{props.totalAmount} {props.expensesLength === 0 ?
                    "Count: 0 No expense in this category" :
                    `Count :${props.expensesLength}`}</span>
                <button className={`m-2 rounded-full text-white font-bold px-3 
                        ${props.showAddExpense ? `bg-gray-600 cursor-not-allowed` :
                        ` bg-blue-600 hover:bg-blue-700 cursor-pointer`}`}
                    disabled={props.showAddExpense} title='Add Expense' onClick={() => props.handleFormClose(!props.showAddExpense)}>Add Expense</button>
            </section>
        </header>
    );
}