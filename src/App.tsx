import './App.scss'
import { Routes, Route, Navigate } from 'react-router'
import MenuPage from './pages/MenuPage.tsx'
import DonePage from './pages/DonePage.tsx'
import NotFound from './pages/NotFound.tsx'
import DetailPage from './pages/DetailPage.tsx'
import CartPage from './pages/CartPage.tsx'
import Layout from './components/Layout.tsx'
import { useState } from 'react'
import type { CartItem, Menu } from './type.ts'

function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)

  const addToCart = (menu: Menu, count: number) => {
    setCart(items => {
      if (!items.some(item => item.id === menu.id)) {
        return [...items, { ...menu, count }]
      }
      return items.map(item =>
        item.id === menu.id ? { ...item, count: item.count + count } : item
      )
    })
  }

  const changeCount = (id: number, delta: 1 | -1) => {
    setCart(items => items
      .map(item => item.id === id ? { ...item, count: item.count + delta } : item)
      .filter(item => item.count > 0)
    )
  }

  const removeFromCart = (id: number) => {
    setCart(items => items.filter(item => item.id !== id))
  }

  return (
    <Routes>
      <Route element={<Layout cartCount={cartCount} />}>
        <Route path="/" element={<MenuPage />} />
        <Route path="/menu/:id" element={<DetailPage onAdd={addToCart} />} />
        <Route path="/cart" element={
          <CartPage
            cart={cart}
            onChangeCount={changeCount}
            onRemove={removeFromCart}
            onClear={() => setCart([])}
          />
        } />
        <Route path="/done" element={<DonePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
