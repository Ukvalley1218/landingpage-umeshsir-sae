import { useState, useEffect } from "react";
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react";
import book from './assets/img/right.png'
import { useNavigate } from "react-router-dom";
export default function Checkoutt() {
  const ACTUAL_PRICE = 999;
  const DISCOUNTED_PRICE = 99;
  const [cartQuantity, setCartQuantity] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentId, setPaymentId] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone_code: "+91", // Deumefault India code
    mobile: "",
    email: "",
    country: "India",
    address: "",
    city: "",
    state: "",
    pincode: "",
    book_code: "ae", // Your book code
    book_amount: DISCOUNTED_PRICE,
    quantity: 1,
    reason: "" // Optional
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Update book_amount and quantity when cart changes
    if (name === 'quantity') {
      setFormData(prev => ({
        ...prev,
        quantity: value,
        book_amount: DISCOUNTED_PRICE * value
      }));
    }
  };

  // Check for pending payment verification on component mount (after redirect back)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const razorpayOrderId = urlParams.get('razorpay_order_id');
    const razorpayPaymentId = urlParams.get('razorpay_payment_id');
    const razorpaySignature = urlParams.get('razorpay_signature');

    if (razorpayOrderId && razorpayPaymentId && razorpaySignature) {
      // Verify the payment
      verifyPayment(razorpayOrderId, razorpayPaymentId, razorpaySignature);

      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const addToCart = () => {
    const newQuantity = cartQuantity + 1;
    setCartQuantity(newQuantity);
    setFormData(prev => ({
      ...prev,
      quantity: newQuantity,
      book_amount: DISCOUNTED_PRICE * newQuantity
    }));
  };

  const decreaseQuantity = () => {
    if (cartQuantity > 0) {
      const newQuantity = cartQuantity - 1;
      setCartQuantity(newQuantity);
      setFormData(prev => ({
        ...prev,
        quantity: newQuantity,
        book_amount: DISCOUNTED_PRICE * newQuantity
      }));
    }
  };

  const removeFromCart = () => {
    setCartQuantity(0);
    setFormData(prev => ({
      ...prev,
      quantity: 0,
      book_amount: 0
    }));
  };

  const totalAmount = cartQuantity * DISCOUNTED_PRICE;
  const actualTotal = cartQuantity * ACTUAL_PRICE;

  const navigate = useNavigate();


  const handleCheckout = async () => {
    // 🛑 Cart check
    if (cartQuantity === 0) {
      alert("Your cart is empty");
      return;
    }

    // 🛑 Basic validation
    if (!formData.name.trim()) return alert("Enter full name");
    if (!formData.mobile.trim()) return alert("Enter mobile number");
    if (!formData.email.trim()) return alert("Enter email");
    if (!formData.address.trim()) return alert("Enter address");
    if (!formData.city.trim()) return alert("Enter city");
    if (!formData.state.trim()) return alert("Enter state");
    if (!formData.pincode.trim()) return alert("Enter pincode");

    // 🛑 Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Invalid email");
      return;
    }

    // 🛑 Mobile validation (India default)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.mobile)) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    setIsProcessing(true);

    try {
      /* 1️⃣ CREATE PAYMENT ORDER */
      const res = await fetch("https://admin.ukvalley.com/api/createPayment_ae", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone_code: formData.phone_code,
          mobile: formData.mobile,
          email: formData.email,
          country: formData.country,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          book_code: "ae",
          book_amount: totalAmount,
          quantity: cartQuantity,
          reason: formData.reason || "Book Purchase",
        }),
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.message || "Failed to create payment");
        return;
      }

      /* 2️⃣ OPEN RAZORPAY */
      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: "Attention Engineering",
        description: "Book Purchase",
        order_id: data.order_id,

        handler: async function (response) {
          try {
            setIsVerifying(true);

            /* 3️⃣ VERIFY PAYMENT */
            const verifyRes = await fetch(
              "https://admin.ukvalley.com/api/verifyPayment_ae",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              }
            );

            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              alert("✅ Payment Successful!");

              // RESET STATE
              setCartQuantity(0);
              setShowForm(false);
              setFormData({
                name: "",
                phone_code: "+91",
                mobile: "",
                email: "",
                country: "India",
                address: "",
                city: "",
                state: "",
                pincode: "",
                book_code: "ae",
                book_amount: DISCOUNTED_PRICE,
                quantity: 1,
                reason: "",
              });

              navigate("/books/ae/success?gateway=razorpay");
            } else {
              alert("❌ Payment verification failed");
            }
          } catch (err) {
            console.error(err);
            alert("Verification error");
          } finally {
            setIsVerifying(false);
          }
        },

        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone_code.replace("+", "") + formData.mobile,
        },

        theme: { color: "#0451FF" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Payment failed. Try again.");
    } finally {
      setIsProcessing(false);
    }
  };


  return (
    <>
      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(8px); }
        }
        .animate-wiggle {
          animation: wiggle 1s ease-in-out infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>

      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
        <div className="max-w-5xl w-full bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

          {/* LEFT SECTION */}
          <div className="bg-gradient-to-b from-[#0451FF] to-[#001A3D] text-white p-8 flex flex-col items-center">
            <h2 className="text-xl font-semibold mb-2 text-center">
              Learn Investing the Right Way
            </h2>

            <p className="text-sm text-center mb-6 opacity-90">
              One book that changes how you look at money forever
            </p>

            <img
              src={book}
              alt="Book"
              className="w-84 h-84 -rotate-8 object-cover rounded-xl  mb-6"
            />

            <div className="text-center mb-4">
              <p className="line-through opacity-70 text-lg">₹{ACTUAL_PRICE}</p>
              <p className="text-3xl font-bold">₹{DISCOUNTED_PRICE}</p>
            </div>

            {/* ADD TO CART SECTION */}
            {cartQuantity === 0 ? (
              <button
                onClick={addToCart}
                className="w-full cursor-pointer max-w-xs bg-white text-[#0451FF] py-3 px-6 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
            ) : (
              <div className="w-full max-w-xs space-y-3">
                <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-full p-2">
                  <button
                    onClick={decreaseQuantity}
                    className="bg-white text-[#0451FF] rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition"
                  >
                    <Minus size={18} />
                  </button>

                  <span className="text-xl font-bold px-4">{cartQuantity}</span>

                  <button
                    onClick={addToCart}
                    className="bg-white text-[#0451FF] rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <button
                  onClick={removeFromCart}
                  className="w-full bg-red-500 text-white py-2 px-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-600 transition"
                >
                  <Trash2 size={16} />
                  Remove from Cart
                </button>
              </div>
            )}
          </div>

          {/* RIGHT SECTION */}
          <div className="p-8 bg-gray-50 flex flex-col">
            <h3 className="text-2xl font-bold mb-4">Your Order</h3>

            {/* Cart Summary */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
              {cartQuantity > 0 ? (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Book Purchase</span>
                    <span className="font-semibold">₹{DISCOUNTED_PRICE} × {cartQuantity}</span>
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-3 border-t text-lg font-bold">
                    <span>Total</span>
                    <div>
                      <span className="line-through text-gray-400 mr-2">
                        ₹{actualTotal}
                      </span>
                      <span className="text-green-600">₹{totalAmount}</span>
                    </div>
                  </div>

                  <div className="mt-2 text-right">
                    <span className="text-sm text-green-600 font-semibold">
                      You save ₹{actualTotal - totalAmount}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <ShoppingCart size={48} className="mx-auto mb-3 opacity-50" />
                  <p className="font-medium">Your cart is empty</p>
                  <p className="text-sm mt-1">Add books to get started</p>
                </div>
              )}
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => cartQuantity > 0 && setShowForm(true)}
              disabled={cartQuantity === 0}
              className={`mt-auto py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition ${cartQuantity > 0
                ? 'bg-[#0451FF] text-white cursor-pointer hover:opacity-90'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
            >
              <ShoppingCart size={20} />
              {cartQuantity > 0 ? `Checkout – ₹${totalAmount}` : 'Checkout'}
            </button>
          </div>
        </div>

        {/* FORM MODAL */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">

              <button
                onClick={() => setShowForm(false)}
                className="absolute top-4 cursor-pointer right-4 text-gray-400 hover:text-gray-600"
                disabled={isLoading}
              >
                ✕
              </button>

              <h3 className="text-2xl font-bold mb-6 text-center">
                Enter Your Details
              </h3>

              <div className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                />

                <div className="grid grid-cols-3 gap-2">
                  <select
                    name="phone_code"
                    value={formData.phone_code}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="border px-2 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                  >
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+971">🇦🇪 +971</option>
                  </select>

                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number *"
                    value={formData.mobile}
                    onChange={handleChange}
                    maxLength={10}
                    disabled={isLoading}
                    className="col-span-2 border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                  />
                </div>

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                />

                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                >
                  <option value="India">India</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="UAE">UAE</option>
                </select>

                <textarea
                  name="address"
                  placeholder="Full Address *"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full border px-4 py-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                  rows={3}
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="city"
                    placeholder="City *"
                    value={formData.city}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                  />

                  <input
                    type="text"
                    name="state"
                    placeholder="State *"
                    value={formData.state}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                  />
                </div>

                <input
                  type="text"
                  name="pincode"
                  placeholder="Pincode *"
                  value={formData.pincode}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0451FF] disabled:bg-gray-100"
                />

               

                <div className="bg-gray-50 p-4 rounded-lg mt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Subtotal ({cartQuantity} items)</span>
                    <span>₹{totalAmount}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total Amount</span>
                    <span className="text-[#0451FF]">₹{totalAmount}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isLoading || isVerifying}
                  className="w-full bg-[#0451FF] cursor-pointer text-white py-3 rounded-full font-bold text-lg mt-4 hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading || isVerifying ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      {isVerifying ? 'Verifying Payment...' : 'Processing...'}
                    </>
                  ) : (
                    `Proceed to Payment – ₹${totalAmount}`
                  )}
                </button>

                {/* Manual Verification Button (for testing) */}
                {paymentId && (
                  <button
                    onClick={() => verifyPayment(paymentId, '', '')}
                    disabled={isVerifying}
                    className="w-full bg-green-600 cursor-pointer text-white py-2 rounded-full font-semibold text-sm mt-2 hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isVerifying ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Verifying...
                      </>
                    ) : (
                      'Check Payment Status'
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}