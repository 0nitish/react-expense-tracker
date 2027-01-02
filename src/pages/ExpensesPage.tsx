import { useState } from "react";
import useFetchExpense from "../hooks/useFetchExpenses";
import ExpenseForm from "../components/expenseComponents/ExpenseForm";
import type { Category, SortBy } from "../types/index";
import SearchBar from "../components/SearchBar";
import useDebounce from "../hooks/useDebounce";
import { FilterExpense } from "../components/expenseComponents/FilterExpense";
import { ExpneseList } from "../components/expenseComponents/ExpenseList";

export default function ExpensesPage() {

    const { expenses, addNewexpense, removeExpense } = useFetchExpense();

    const [query, setQuery] = useState<string>('');
    const finalQuery = useDebounce(query);

    const [showAddExpense, setShowAddExpense] = useState<boolean>(false);

    const [selectedSort, setSelectedSort] = useState<SortBy>('date-desc');
    const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');





    const visibleExpenses = (selectedCategory === "all" ? expenses : expenses.filter((exp) => exp.category === selectedCategory))
        .filter((exp) => exp.title.trim().toLowerCase().includes(finalQuery.trim().toLowerCase()))
        .sort((a, b) => {
            switch (selectedSort) {
                case 'date-desc': return b.date.localeCompare(a.date);
                case 'date-asc': return a.date.localeCompare(b.date);
                case 'price-desc': return b.amount - a.amount;
                case 'price-asc': return a.amount - b.amount;
            }



        });
    const expensesLength = visibleExpenses.length;
    const totalAmount = visibleExpenses.reduce((accu, exp) => accu + exp.amount, 0);



    return (
        < >
            {showAddExpense && <ExpenseForm onAddExpense={addNewexpense} handleFormClose={setShowAddExpense} />}
            <FilterExpense expensesLength={expensesLength} totalAmount={totalAmount}
                selectedSort={selectedSort}
                selectedCategory={selectedCategory}
                handleChangeCategory={setSelectedCategory}
                handleSortChange={setSelectedSort}
                showAddExpense={showAddExpense}
                handleFormClose={setShowAddExpense}
            >
                <SearchBar value={query} onChange={setQuery} />
            </FilterExpense>
            <ExpneseList
                expenses={visibleExpenses}
                expensesLength={expensesLength}
                removeExpense={removeExpense}
            />

        </>
    )
}