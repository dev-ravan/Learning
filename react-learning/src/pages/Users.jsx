import { Link } from "react-router-dom";
const users = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@example.com",
    age: 25,
    status: "active"
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@example.com",
    age: 28,
    status: "active"
  },
  {
    id: 3,
    name: "Karthik Raj",
    email: "karthik@example.com",
    age: 24,
    status: "inactive"
  },
  {
    id: 4,
    name: "Divya S",
    email: "divya@example.com",
    age: 26,
    status: "active"
  },
  {
    id: 5,
    name: "Vijay Kumar",
    email: "vijay@example.com",
    age: 30,
    status: "active"
  },
  {
    id: 6,
    name: "Meena Devi",
    email: "meena@example.com",
    age: 23,
    status: "inactive"
  },
  {
    id: 7,
    name: "Rahul Anand",
    email: "rahul@example.com",
    age: 27,
    status: "active"
  },
  {
    id: 8,
    name: "Sneha R",
    email: "sneha@example.com",
    age: 29,
    status: "active"
  },
  {
    id: 9,
    name: "Suresh Babu",
    email: "suresh@example.com",
    age: 32,
    status: "inactive"
  },
  {
    id: 10,
    name: "Anitha M",
    email: "anitha@example.com",
    age: 25,
    status: "active"
  }
];


export default function Users() {
    return (<>
        <h1>Users</h1>
        <ul>
            {users.map((user)=>
            <li>
                <Link key={user.id} to={`${user.id}?name=${user.name}&age=${user.age}&email=${user.email}`}>{user.name}</Link>
            </li>
            )}
        </ul>
    </>)
}