import { Check, Package, MapPin, CreditCard, ShoppingBag } from "lucide-react";
import { useOrderContext } from "../../context/orderContext";

function Order() {
    const { placedOrder } = useOrderContext();

    const order = placedOrder?.order;
    const items = placedOrder?.items ?? [];

    const currency = new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
    });

    return (
        <div className="min-h-screen w-full bg-gray-100 px-4 py-8 sm:px-6">
            <div className="mx-auto max-w-6xl">

                {/* Success Message */}
                <div className="mb-8 flex flex-col items-center text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <Check className="h-9 w-9 text-green-600" />
                    </div>

                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Order placed successfully!
                    </h1>

                    <p className="mt-2 max-w-md text-sm text-gray-500 sm:text-base">
                        Thank you for your purchase. Your order has been received
                        and is being processed.
                    </p>
                </div>

                {/* Order Content */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">

                    {/* Products */}
                    <div className="rounded-xl border border-gray-200 bg-white">
                        <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
                            <ShoppingBag className="h-5 w-5 text-gray-500" />

                            <h2 className="font-semibold text-gray-900">
                                What you ordered
                            </h2>

                            <span className="ml-auto text-sm text-gray-500">
                                {items.length} {items.length === 1 ? "item" : "items"}
                            </span>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {items.map((prod) => (
                                <div
                                    key={prod.id}
                                    className="flex gap-4 px-5 py-5"
                                >
                                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50 sm:h-24 sm:w-24">
                                        <img
                                            src={prod.image}
                                            alt={prod.title}
                                            className="h-full w-full object-contain p-2"
                                        />
                                    </div>

                                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                                        <p className="line-clamp-2 text-sm font-medium text-gray-900 sm:text-base">
                                            {prod.title}
                                        </p>

                                        {(prod.color || prod.size) && (
                                            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                                {prod.color && `Color: ${prod.color}`}
                                                {prod.color && prod.size && " · "}
                                                {prod.size && `Size: ${prod.size}`}
                                            </p>
                                        )}

                                        <p className="mt-2 text-xs text-gray-500">
                                            Quantity: {prod.quantity}
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 items-center">
                                        <p className="text-sm font-semibold text-gray-900">
                                            {currency.format(
                                                Number(prod.price) * Number(prod.quantity)
                                            )}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Order Details */}
                    <div className="h-fit rounded-xl border border-gray-200 bg-white">
                        <div className="border-b border-gray-100 px-5 py-4">
                            <h2 className="font-semibold text-gray-900">
                                Order details
                            </h2>
                        </div>

                        <div className="space-y-5 px-5 py-5">

                            <div className="flex items-start gap-3">
                                <Package className="mt-0.5 h-5 w-5 text-gray-400" />

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Order number
                                    </p>
                                    <p className="mt-1 text-sm font-medium text-gray-900">
                                        {order?.order_number ?? order?.id ?? "—"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <CreditCard className="mt-0.5 h-5 w-5 text-gray-400" />

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Payment method
                                    </p>
                                    <p className="mt-1 text-sm font-medium text-gray-900">
                                        {order?.payment_method ?? "—"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-5 w-5 text-gray-400" />

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Order status
                                    </p>
                                    <p className="mt-1 text-sm font-medium capitalize text-green-600">
                                        {order?.status ?? "Processing"}
                                    </p>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-4">
                                <div className="flex items-center justify-between text-sm text-gray-500">
                                    <span>Subtotal</span>
                                    <span>
                                        {currency.format(
                                            Number(order?.subtotal ?? order?.total ?? 0)
                                        )}
                                    </span>
                                </div>

                                <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
                                    <span>Shipping</span>
                                    <span>
                                        {order?.shipping_fee != null
                                            ? currency.format(Number(order.shipping_fee))
                                            : "—"}
                                    </span>
                                </div>

                                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                                    <span className="font-semibold text-gray-900">
                                        Total
                                    </span>

                                    <span className="text-xl font-bold text-gray-900">
                                        {currency.format(Number(order?.total ?? 0))}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Message */}
                <div className="mt-6 rounded-xl border border-gray-200 bg-white px-5 py-4 text-center">
                    <p className="text-sm text-gray-600">
                        You can check your order status anytime in{" "}
                        <span className="font-semibold text-gray-900">
                            My Purchases
                        </span>
                        .
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Order;