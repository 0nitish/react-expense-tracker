import './index.css'
import Button from './components/Button'
import Badge from './components/Badge'
import Navbar from './components/Navbar'
import Card from './components/Card'

const dummyExpense = [
  {
    id: 1,
    title: "mouse",
    amount: 600,
    category: "electronic"
  },
  {
    id: 2,
    title: "cake",
    amount: 250,
    category: "food"
  },
  {
    id: 3,
    title: "mobile recharge",
    amount: 299,
    category: "bill"
  },
];
const link = [{ id: 505, label: "Payment" }];
function App() {
  return (
    <>
      <Navbar brandName='Expense Tracker' links={link} />
      <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-4'>
        {dummyExpense.map((exp) => (
          <Card title={exp.title} key={exp.id} subtitle={`₹${exp.amount}`}>

            <Badge text={exp.category} color={exp.category === "food" ? "green" : "amber"} />
            <Button label='Delete' variant='secondary' />
          </Card>))}
      </div>
    </>
  );
}

export default App
