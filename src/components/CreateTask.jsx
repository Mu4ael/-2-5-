import { useState } from 'react'
import styles from '../styles/CreateTask.module.css'
import ListTask from './ListTask'

function CreateTask () {
    const [input, setInput] = useState("")
    const [list, setList] = useState([])

    const addTask = () => {
        if (input.trim() === "") return; 
        setList([...list, input])
        setInput("")
    }

    const deleteTask = (index) => {
        setList(list.filter((_, i) => i !== index))
    }

    return (
        <div className={styles.container}>
            <div className={styles.createWrapper}>
                <input 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    type="text" 
                    placeholder="to do" 
                />
                <button onClick={addTask}>ADD</button>
            </div>
            <ListTask list={list} onDelete={deleteTask} />
        </div>
    )
}

export default CreateTask

