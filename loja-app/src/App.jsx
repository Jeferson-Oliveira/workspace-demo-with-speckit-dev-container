import { useState } from 'react'
import ItemList from './components/ItemList'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import EmptyState from './components/EmptyState'
import itemsData from './data/items.json'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  // Get unique categories from items
  const categories = [...new Set(itemsData.map((item) => item.category))]

  // Filter items by search term and category
  const filteredItems = itemsData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === '' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="app">
      <header className="app-header">
        <h1>Loja App</h1>
      </header>

      <main className="app-main">
        <div className="filters-container">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>

        {filteredItems.length > 0 ? (
          <ItemList items={filteredItems} />
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  )
}

export default App
