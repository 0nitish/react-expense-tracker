import type { Category, Expense } from "../../types/index";
import { useEffect, useState } from "react";
import Button from "../Button";
import getCurrentLocalDate from "../../utility/currentDateLocal";
interface ExpenseFormProps {
    onAddExpense: (expense: Expense) => void;
    handleFormClose: (state: boolean) => void;
}

function ExpenseForm({ onAddExpense, handleFormClose }: ExpenseFormProps) {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState<Category>("other");
    const [dateTime, setDateTime] = useState(getCurrentLocalDate);
    const [error, setError] = useState<string | null>(null);


    function handleFormSubmit(e: React.SubmitEvent<HTMLFormElement>) {

        e.preventDefault();
        const inputTitle = title.trim();
        const inputAmount = Number(amount);
        const inputCategory = category;
        if (inputTitle !== "" && inputAmount > 0 && dateTime !== "") {
            onAddExpense({
                id: crypto.randomUUID(),
                title: inputTitle,
                amount: inputAmount,
                category: inputCategory,
                date: dateTime,
            });
            handleFormClose(false);

            setTitle("");
            setAmount("");
            setCategory("other");
            setError(null);
        } else {
            setError("Title , Amount & Date should be valid!");
        }


    }
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.value;
        const currentMax = getCurrentLocalDate();


        // Guard against users typing a future time manually or sitting on the page
        if (selected > currentMax) {
            setDateTime(currentMax);
        } else {
            setDateTime(selected);
        }
    };

    useEffect(() => {
        const handleCloseEvent = (e: KeyboardEvent) => {
            if (e.key == 'Escape') {
                handleFormClose(false);
            }
        };
        window.addEventListener('keydown', handleCloseEvent);

        return () => window.removeEventListener('keydown', handleCloseEvent);
    }, [handleFormClose])

    const labelStyle = "block text-sm font-medium text-gray-700";
    const inputStyle =
        "w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 focus-visible:border-blue-600 focus-visible:outline-none";

    return (
        <form className=" bg-white rounded-md border-2 border-dotted border-green-600 shadow-lg shadow-green-400 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92%] max-w-md p-6 sm:p-8" onSubmit={handleFormSubmit}>
            <div>
                <div className="flex justify-between">
                    <h3 className="text-amber-800 font-extrabold">Expense Form</h3>
                    <Button label="close" variant="danger" onClick={() => handleFormClose(false)} />
                </div>
                <label className={labelStyle} htmlFor="title">Title</label>
                <input className={inputStyle} id="title" type="text" onChange={(e) => setTitle(e.target.value)} value={title} placeholder="e.g. Chai, Vegitables" />
                <label className={labelStyle} htmlFor="amount">Amount</label>
                <input className={inputStyle} id="amount" type="number" value={amount} placeholder="e.g. 5" onChange={(e) => setAmount((e.target.value))} />
                <label className={labelStyle} htmlFor="select-category">Select Category</label>
                <select className={`w-full appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20`} id="select-category" value={category} onChange={(e) => setCategory(e.target.value as Category)}>
                    <option value="food">Food</option>
                    <option value="travel">Travel</option>
                    <option value="bills">Bills</option>
                    <option value="shopping">Shopping</option>
                    <option value="groceries">Groceries</option>
                    <option value="other">Other</option>


                </select>
                <label htmlFor="expense-date" className={labelStyle}>Choose Date: </label>
                <input id="expense-date" type="date" value={dateTime} onChange={handleDateChange} max={getCurrentLocalDate()} />
                <div className="mt-4">
                    <Button label="Add Expense" type="submit" variant="primary" />
                </div>
            </div>
            <div className='shadow-rose-400 p-4'>
                {error && (<p className="text-red-500 text-md font-bold border-t-2 border-red-600" >
                    {error}
                </p>)
                }


            </div>
        </form>
    )
}



export default ExpenseForm;