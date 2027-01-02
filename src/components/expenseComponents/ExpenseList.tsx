import type { Category, Expense } from "../../types/index";
import type { Badgecolor } from "../../utility/colorCode";
import categoryColor from "../../utility/colorCode";
import Badge from "../Badge";
import Button from "../Button";
import Card from "../Card";
import { EmptyState } from "../ui/EmptyState";

interface ExpenseListProp {

    expenses: Expense[];
    expensesLength: number;
    removeExpense: (id: string) => void;



}

export const ExpneseList = (props: ExpenseListProp) => {
    const color: Record<Category, Badgecolor> = categoryColor;
    return (
        <main className={props.expenses.length >= 1 ? `grid gap-2 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]` : " mt-10 flex justify-center"}>
            {props.expensesLength > 0 ? props.expenses.map((exp) => (
                <Card title={exp.title} key={exp.id} subtitle={`₹${exp.amount}`}>
                    <div className='flex justify-between items-center'>
                        <p>{exp.date}</p>
                        <Badge text={exp.category} color={color[exp.category]} />
                        <Button label='Delete' variant='danger' onClick={() => props.removeExpense(exp.id)} />
                    </div>
                </Card>)) : <EmptyState message="No Expense Founded for given query parameter" />}
        </main>
    );
}