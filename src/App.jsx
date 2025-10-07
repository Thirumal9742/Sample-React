import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


import './App.css'


const items = ['apple', 'banana', 'orange']
const users = [
  { id: 1, username: "thirumal", age: 22 },
  { id: 2, username: "arjun", age: 24 },
  { id: 3, username: "meena", age: 21 },
  { id: 4, username: "sanjay", age: 25 },
  { id: 5, username: "kavya", age: 23 }
];


const App = () => {
return (
  <table>
    <thead className='bg-dark text-light'>
      <th>id</th>
      <th>username</th>
      <th>age</th>
    </thead>
    <tbody>
      {
        users.map(user =>(
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.username}</td>
            <td>{user.age}</td>
          </tr>
        ))
      }
    </tbody>
  </table>
)
}

export default App
