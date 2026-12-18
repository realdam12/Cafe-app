import { useLocation, Link, Navigate } from 'react-router'

import type { OrderInfo } from '../type.ts'

const DonePage = () => {
    const order: OrderInfo | null = useLocation().state
    if (!order || typeof order.count !== 'number' || typeof order.total !== 'number') {
        return <Navigate to="/" replace />
    }
    const { count, total } = order

    return (
        <section className='done'>
            <p className="check">✅</p>
            <h2>주문 완료!</h2>
            <p className="number">
                총 <strong>{count}</strong>개 {total.toLocaleString()}원
            </p>
            <p className="done-text">
                주문하신 메뉴가 준비되면 불러드릴게요.
                <br />
                잠시만 기다려 주세요.
            </p>
            <Link to='/' className='btn'>처음으로</Link>
        </section>
    )
}

export default DonePage
