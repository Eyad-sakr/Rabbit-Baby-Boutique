import { useCart } from "../../hooks/useCart"
function OrderSummry() {
    const {totalPrice  } = useCart();
  return (
    <div className="OrderSummry">
        <strong className="main-heading">Order Summary</strong>
        <div className="price">
            <p><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></p>
            <p><span>Shipping</span><span>Free</span></p>
        </div>
        <div className="Total">
        <p><span>Total</span><span>${totalPrice.toFixed(2)}</span></p>
        <button type="button">Checkout</button>
        </div>
    </div>
  )
}

export default OrderSummry