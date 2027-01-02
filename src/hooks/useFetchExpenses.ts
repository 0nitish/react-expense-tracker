import { useEffect, useState } from "react";
import type { Expense } from "../types/index";


const EXPENSE_LOCAL_KEY = 'expense_v1';
export default function useFetchExpense() {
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
    const [expenses, setExpenses] = useState<Expense[]>(() => {
        try {
            const exp = localStorage.getItem(EXPENSE_LOCAL_KEY);
            if (exp) {
                return (JSON.parse(exp) as Expense[]);
            } else
                return dummyExpense;

        } catch {
            return dummyExpense;

        }
    });

    const addNewexpense = (exp: Expense) => setExpenses(prevExp => [exp, ...prevExp]);

    const removeExpense = (id: string) => setExpenses(prevExp => prevExp.filter(exp => exp.id != id));

    useEffect(() => {
        localStorage.setItem(EXPENSE_LOCAL_KEY, JSON.stringify(expenses));
    }, [expenses])

    return { expenses, addNewexpense, removeExpense };



}