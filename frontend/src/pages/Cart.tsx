import { useState } from "react";
import { createOrder, verifyOrder, loadRazorpayScript } from "@/lib/api";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import mensTshirt from "@/assets/mens-tshirt.jpg";
import womensShoes from "@/assets/womens-shoes.jpg";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: "1",
      name: "Organic Cotton Tee",
      price: 45,
      quantity: 2,
      image: mensTshirt,
      size: "M",
      color: "Forest Green"
    },
    {
      id: "2", 
      name: "Sustainable Sneakers",
      price: 120,
      quantity: 1,
      image: womensShoes,
      size: "8",
      color: "White"
    }
  ]);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Start shopping to add items to your cart
            </p>
            <Link to="/new-arrivals">
              <Button className="btn-primary">
                Shop New Arrivals
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const startCheckout = async () => {
    try {
      await loadRazorpayScript();
      const payload = {
        items: cartItems.map((i) => ({
          productId: undefined,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
          size: i.size,
          color: i.color,
        })),
        subtotal,
        shipping,
        tax,
        total,
        customer: {},
      };
      const { orderId, razorpayOrder, keyId } = await createOrder(payload);
      const options: any = {
        key: keyId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "Stride & Style",
        description: "Order Payment",
        order_id: razorpayOrder.id,
        handler: async function (response: any) {
          await verifyOrder({
            orderId,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
        },
        theme: { color: "#111827" },
        modal: { ondismiss: function () {} },
      };
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (e) {
      // noop
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link to="/new-arrivals" className="inline-flex items-center text-primary hover:text-primary-hover transition-colors mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continue Shopping
          </Link>
          <h1 className="text-4xl font-bold text-foreground fade-in">Shopping Cart</h1>
          <p className="text-muted-foreground fade-in">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <div 
                key={item.id} 
                className="bg-card rounded-lg p-6 fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-24 h-24 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">{item.name}</h3>
                    <p className="text-muted-foreground text-sm mb-2">
                      Size: {item.size} • Color: {item.color}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-foreground">
                        ${item.price}
                      </span>
                      
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border border-border rounded-lg">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="px-3 py-1 text-foreground min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-foreground">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-foreground">Total</span>
                    <span className="text-foreground">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {shipping > 0 && (
                <div className="bg-accent/10 rounded-lg p-4 mb-6">
                  <p className="text-sm text-accent-foreground">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                  </p>
                </div>
              )}

              <Button className="w-full btn-primary mb-4" onClick={startCheckout}>
                Proceed to Checkout
              </Button>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Secure checkout with 256-bit SSL encryption
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;