
import { useEffect, useMemo, useState } from "react";
import {
    MapPin,
    ChevronRight,
    Package,
    TicketPercent,
    MessageSquare,
    Truck,
    CreditCard,
    ShoppingBag
} from "lucide-react";

import { useAuthContext } from "../context/authContext";
import { useEcommerce } from "../context/ecommerceContext";
import { useOrderContext } from "../context/orderContext";
import { useProfile } from "../context/profileContext";
import  ProcessingLoader from "../components/processingLoader";

import {
    useLocation,
    useNavigate,
    Link
} from "react-router-dom";

const currency = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP"
});

function Checkout() {

    const navigate = useNavigate();
    const { user } = useAuthContext();
    const { cart, getCarts } = useEcommerce();
    const [processLoader, setProcessLoader] = useState(false);
   
    const {
            order,
            loadCheckout,
            placedOrder,
            loadPlaceOrder,
            loadPayment,
            selectedPayment,
            loading,
            selectedItems,
            setSelectedItems
        } = useOrderContext();

    const { addresses } = useProfile();

    const [voucher, setVoucher] = useState("");
    const [sellerMessage, setSellerMessage] = useState("");
    const [error, setError] = useState("");
    const defaultAddress = addresses?.find(
        (item) => item.is_default === true || item.is_default === 1
    );
        
    const orderItems = useMemo(() => {
        return Array.isArray(order) ? order : [];
    }, [order]);

    const subtotal = useMemo(() => {
        return orderItems.reduce((total, item) => {
            const itemSubtotal =
                Number(item.subtotal) ||
                Number(item.price) * Number(item.quantity);

            return total + itemSubtotal;
        }, 0);
    }, [orderItems]);

    const shippingFee = useMemo(() => {
        return orderItems.reduce((total, item) => {
            return total + Number(item.shipping_fee ?? 0);
        }, 0);
    }, [orderItems]);

    const discount = useMemo(() => {
        return orderItems.reduce((total, item) => {
            return total + Number(item.discount ?? 0);
        }, 0);
    }, [orderItems]);

    const total = Math.max(
        0,
        subtotal + shippingFee - discount
    );

    const paymentLabels = {
        cod: "Cash on Delivery",
        gcash: "GCash",
        maya: "Maya",
        "7eleven": "7-Eleven",
        bdo: "BDO",
        bpi: "BPI",
        metrobank: "Metrobank",
        unionbank: "UnionBank",
        landbank: "LandBank",
        visa: "Visa",
        mastercard: "Mastercard",
        COD: "Cash on Delivery",
        Gcash: "GCash"
    };

    const paymentLabel =
        paymentLabels[selectedPayment] || "Select payment method";

    const handlePlaceOrder = async () => {
        setError("");
        setProcessLoader(true);
       
        if (!defaultAddress) {
            setError("Please add a default delivery address.");
            return;
        }

        if (!orderItems.length) {
            setError("Your checkout has no products.");
            return;
        }

        if (!selectedPayment) {
            setError("Please select a payment method.");
            return;
        }
       
         const orderData = {
            selectedItems: selectedItems?.map(Number),
            address_id: defaultAddress?.id,
            payment_method: selectedPayment?.toUpperCase()

        } 
        
        // Final order submission must be connected
        // to your actual create-order backend endpoint.
        try{
            const orderResponse = await loadPlaceOrder(orderData.selectedItems, orderData.address_id, orderData.payment_method);
            await getCarts();
            
            
            setSelectedItems([]);
                if(orderData.payment_method === "COD"){
                    navigate("/projects/e-commerce/order-detail");
                }else{
                    const orderId = orderResponse.order.id;
                    const paymentMethod = orderResponse.order.payment_method;
                    console.log(orderId, paymentMethod);
                    const paymentResponse = await loadPayment(orderId, paymentMethod);

                    const redirectUrl = paymentResponse.payment.actions.find(
          action => action.type === "REDIRECT_CUSTOMER"
        )?.value;

        if (redirectUrl) {
            window.location.href = redirectUrl;
        }
                        }
                    
                }
                catch(err){
                    console.error("handlePlaceOrder failed:", err);
                setError("Order submission is not connected yet.");
                }finally{
                    setProcessLoader(false);
                }
            };

    return (
        <section className="w-full min-h-screen bg-gray-100 pb-28">

            {/* Header */}
            <header className="bg-white px-4 py-4">
                <h1 className="text-lg font-semibold">
                    Checkout
                </h1>
            </header>

            {/* Delivery Address */}
            <div className="bg-white mt-2 px-4 py-5">

                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <MapPin className="text-orange-500 w-5 h-5" />
                        <p className="font-semibold">
                            Delivery Address
                        </p>
                    </div>

                    <Link
                        to="/projects/e-commerce/address"
                        className="text-sm text-blue-600"
                    >
                        Change
                    </Link>
                </div>

                {defaultAddress ? (
                    <div className="flex justify-between items-start gap-3">
                        <div className="min-w-0">
                            <div className="flex flex-wrap gap-2 items-center">
                                <p className="font-medium">
                                    {defaultAddress.recipient_name}
                                </p>

                                <p className="text-sm text-gray-500">
                                    {defaultAddress.phone}
                                </p>

                                <span className="text-xs text-orange-600 border border-orange-200 px-2 py-0.5 rounded">
                                    Default
                                </span>
                            </div>

                            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                                {[
                                    defaultAddress.street_name,
                                    defaultAddress.barangay_name,
                                    defaultAddress.city_name,
                                    defaultAddress.province_name,
                                    defaultAddress.region_name,
                                    defaultAddress.postal_code
                                ].filter(Boolean).join(", ")}
                            </p>

                            {defaultAddress.landmark && (
                                <p className="text-xs text-gray-500 mt-1">
                                    Landmark: {defaultAddress.landmark}
                                </p>
                            )}
                        </div>

                        <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
                    </div>
                ) : (
                    <div className="py-4 text-center">
                        <p className="text-sm text-gray-500 mb-3">
                            You haven't added a delivery address.
                        </p>

                        <Link
                            to="/projects/e-commerce/address"
                            className="text-blue-600 text-sm font-medium"
                        >
                            + Add Delivery Address
                        </Link>
                    </div>
                )}

            </div>

            {/* Products */}
            <div className="bg-white mt-2 px-4 py-5">

                <div className="flex items-center gap-2 mb-4">
                    <ShoppingBag className="w-5 h-5" />
                    <h2 className="font-semibold">
                        Order Details
                    </h2>
                </div>

                {!orderItems.length ? (
                    <div className="text-center py-8">
                        <Package className="w-10 h-10 mx-auto text-gray-300 mb-2" />

                        <p className="text-sm text-gray-500">
                            No products available for checkout.
                        </p>

                        <Link
                            to="/projects/e-commerce/cart"
                            className="text-blue-600 text-sm mt-3 inline-block"
                        >
                            Return to Cart
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {orderItems.map((item, index) => (
                            <div
                                key={item.cart_id ?? item.id ?? index}
                                className="flex gap-3"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title || "Product"}
                                    className="w-20 h-20 object-contain bg-gray-50 rounded-md shrink-0"
                                />

                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-sm line-clamp-2">
                                        {item.title}
                                    </p>

                                    <p className="text-xs text-gray-500 mt-1">
                                        {[
                                            item.color,
                                            item.size
                                        ].filter(Boolean).join(" / ") || "Standard"}
                                    </p>

                                    <div className="flex justify-between items-center mt-3">
                                        <p className="font-semibold">
                                            {currency.format(Number(item.price) || 0)}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            x{item.quantity}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Voucher */}
                <div className="border-t border-gray-100 mt-5 pt-4">
                    <div className="flex items-center gap-2 mb-3">
                        <TicketPercent className="w-5 h-5 text-orange-500" />
                        <p className="font-medium text-sm">
                            Shop Voucher
                        </p>
                    </div>

                    <input
                        type="text"
                        value={voucher}
                        onChange={(e) => setVoucher(e.target.value)}
                        placeholder="Enter voucher code"
                        className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:border-gray-500"
                    />

                    <p className="text-xs text-gray-400 mt-1">
                        Voucher eligibility will be validated during checkout.
                    </p>
                </div>

                {/* Seller Message */}
                <div className="border-t border-gray-100 mt-5 pt-4">
                    <div className="flex items-center gap-2 mb-3">
                        <MessageSquare className="w-5 h-5 text-gray-500" />
                        <p className="font-medium text-sm">
                            Message to Seller
                        </p>
                    </div>

                    <textarea
                        value={sellerMessage}
                        onChange={(e) => setSellerMessage(e.target.value)}
                        placeholder="Leave a message for the seller (optional)"
                        maxLength={250}
                        rows={2}
                        className="w-full border rounded-md p-3 text-sm outline-none resize-none focus:border-gray-500"
                    />

                    <p className="text-xs text-gray-400 text-right">
                        {sellerMessage.length}/250
                    </p>
                </div>

            </div>

            {/* Shipping */}
            <div className="bg-white mt-2 px-4 py-5">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Truck className="w-5 h-5 text-gray-500" />
                        <p className="font-semibold">
                            Shipping Option
                        </p>
                    </div>

                    <p className="text-sm text-gray-500">
                        Standard Delivery
                    </p>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                    Shipping fees will be calculated by your delivery service.
                </p>
            </div>

            {/* Payment Method */}
            <div className="bg-white mt-2 px-4 py-5 rounded-lg">

                <Link
                    to="/projects/e-commerce/checkout/payment-method"
                    className="flex justify-between items-center"
                >
                    <div className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-gray-500" />

                        <p className="font-semibold">
                            Payment Method
                        </p>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-blue-600">
                        Change
                        <ChevronRight className="w-4 h-4" />
                    </div>
                </Link>

                <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-xl flex justify-between items-center gap-3">

            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
                    <CreditCard size={19} className="text-gray-600" />
                </div>

                <div>
                    <p className="text-xs text-gray-500 mb-1">
                        Payment method
                    </p>
                    <p className="text-sm font-semibold text-gray-800">
                        {paymentLabel}
                    </p>
                </div>
            </div>

            {!selectedPayment ? (
                <span className="text-xs font-medium text-red-600 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
                    Required
                </span>
            ) : (
                <span className="text-xs font-medium text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded-full">
                    Selected
                </span>
            )}
        </div>

            </div>

            {/* Order Summary */}
            <div className="bg-white mt-2 px-4 py-5">

                <h2 className="font-semibold mb-4">
                    Order Summary
                </h2>

                <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                        <p className="text-gray-500">
                            Merchandise Subtotal
                        </p>

                        <p>
                            {currency.format(subtotal)}
                        </p>
                    </div>

                    <div className="flex justify-between">
                        <p className="text-gray-500">
                            Shipping Fee
                        </p>

                        <p>
                            {currency.format(shippingFee)}
                        </p>
                    </div>

                    <div className="flex justify-between">
                        <p className="text-gray-500">
                            Discount
                        </p>

                        <p className="text-green-600">
                            -{currency.format(discount)}
                        </p>
                    </div>

                    <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                        <p className="font-semibold">
                            Total Payment
                        </p>

                        <p className="text-xl font-bold text-orange-600">
                            {currency.format(total)}
                        </p>
                    </div>
                </div>

            </div>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="mx-3 mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600"
                >
                    {error}
                </div>
            )}

            {/* Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 px-4 py-3 z-50">
                <div className="max-w-3xl mx-auto flex justify-between items-center gap-4">

                    <div className="min-w-0">
                        <p className="text-xs text-gray-500">
                            Total Payment
                        </p>

                        <p className="text-lg font-bold text-orange-600">
                            {currency.format(total)}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handlePlaceOrder}
                        disabled={
                            loading ||
                            !orderItems.length ||
                            !defaultAddress ||
                            !selectedPayment
                        }
                        className="bg-black text-white px-6 py-3 rounded-lg font-medium text-sm transition-colors duration-200 hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                        {loading ? "Processing..." : "Place Order"}
                    </button>

                </div>
            </div>
                        { processLoader && <ProcessingLoader /> }
        </section>
    );
}

export default Checkout;
