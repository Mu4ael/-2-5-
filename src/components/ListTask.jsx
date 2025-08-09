import styles from '../styles/ListTask.module.css'

function ListTask ({ list, onDelete }) {
    return (
        <ul className={styles.container}>
            {list.map((el, index) => (
                <li key={index}>
                    <span>{el}</span>
                    <button onClick={() => onDelete(index)}>Delete</button>
                </li>
            ))}
        </ul>
    )
}

export default ListTask
