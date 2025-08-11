


    
/* const [items, setItems] = useState([
    {
        id: 1,
        checked: false,
        item: "an open mind"
    },
 
    {
        id: 2,
        checked: true,
        item: "item 2"
    },
    {
        id: 3,
        checked: false,
        item: "item 3"
    },

])


const handleChecked = (id) => {
   const listItems = items.map((item) => item.id === id ? {...item, checked: !item.checked} : item)
   setItems(listItems)
   localStorage.setItem('shoppingList', JSON.stringify(listItems))
}

const handleDelete = (id) => {
    const listItems = items.filter((item) => item.id !== id)
    setItems(listItems)
    localStorage.setItem('shoppingList', JSON.stringify(listItems))

} */


    import ItemList from './ItemsList';

    const Content = ({ items, handleCheck, handleDelete }) => {
        return (
            <main>
                {items.length ? (
                    <ItemList
                        items={items}
                        handleCheck={handleCheck}
                        handleDelete={handleDelete}
                    />
                ) : (
                    <p style={{ marginTop: '2rem' }}>Your list is empty.</p>
                )}
            </main>
        )
    }
    
    export default Content