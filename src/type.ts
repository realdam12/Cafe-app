export type Category = '빵' | '브런치' | '디저트' | '케이크' | '음료'
export type Tab = '전체' | Category

export type Menu = {
  id: number
  name: string
  category: Category
  price: number
  emoji: string
  color: string
  desc: string
}

export type CartItem = Menu & { count: number }
export type OrderInfo = { count: number; total: number }
