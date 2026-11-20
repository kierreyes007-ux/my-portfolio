
import { useState } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useOrderContext } from "../../context/orderContext";

function PaymentMethod() {
    const navigate = useNavigate();

    const { selectedPayment, setSelectedPayment } = useOrderContext();

    const [expanded, setExpanded] = useState("E-Wallet");

    const paymentGroups = [
        {
            name: "Cash on Delivery",
            description: "Pay when your order arrives.",
            methods: [
                {
                    label: "Cash on Delivery",
                    value: "cod",
                    description: "Pay directly to the delivery rider."
                }
            ]
        },
        {
            name: "E-Wallet",
            description: "Pay using your preferred e-wallet.",
            methods: [
                {
                    label: "GCash",
                    value: "gcash",
                    description: "Pay securely through GCash."
                },
                {
                    label: "Maya",
                    value: "maya",
                    description: "Pay using your Maya account."
                }
            ]
        },
        {
            name: "Over-the-Counter",
            description: "Pay at a supported payment center.",
            methods: [
                {
                    label: "7-Eleven",
                    value: "7eleven",
                    description: "Generate a payment reference and pay at a 7-Eleven branch."
                }
            ]
        },
        {
            name: "Online Banking",
            description: "Pay directly through your bank.",
            methods: [
                {
                    label: "BDO",
                    value: "bdo",
                    description: "Pay through BDO online banking."
                },
                {
                    label: "BPI",
                    value: "bpi",
                    description: "Pay through BPI online banking."
                },
                {
                    label: "Metrobank",
                    value: "metrobank",
                    description: "Pay through Metrobank."
                },
                {
                    label: "UnionBank",
                    value: "unionbank",
                    description: "Pay through UnionBank."
                },
                {
                    label: "LandBank",
                    value: "landbank",
                    description: "Pay through LandBank."
                }
            ]
        },
        {
            name: "Credit / Debit Card",
            description: "Pay using your payment card.",
            methods: [
                {
                    label: "Visa",
                    value: "visa",
                    description: "Pay using your Visa card."
                },
                {
                    label: "Mastercard",
                    value: "mastercard",
                    description: "Pay using your Mastercard."
                }
            ]
        }
    ];

    const getPaymentLabel = () => {
        for (const group of paymentGroups) {
            const method = group.methods.find(
                (item) => item.value === selectedPayment
            );

            if (method) return method.label;
        }

        return "None selected";
    };

    const handleExpand = (name) => {
        setExpanded((prev) => prev === name ? "" : name);
    };

    const handleSelect = (value) => {
        setSelectedPayment(value);
    };

    const handleConfirm = () => {
        if (!selectedPayment) return;

        navigate("/projects/e-commerce/checkout");
    };

    return (
        <div className="w-full min-h-screen bg-gray-100 pb-24">

            {/* Header */}
            <div className="flex items-center gap-3 px-3 bg-white py-3">
                <button
                    type="button"
                    onClick={() => navigate("/projects/e-commerce/checkout")}
                    aria-label="Back to checkout"
                >
                    <ArrowLeft className="h-7 w-7" />
                </button>

                <p className="text-lg font-medium">
                    Payment Method
                </p>
            </div>

            {/* Payment Methods */}
            <div className="rounded-xl py-2 px-4 bg-white my-4 mx-3">

                {paymentGroups.map((group, index) => {
                    const isExpanded = expanded === group.name;

                    return (
                        <div
                            key={group.name}
                            className={
                                index !== paymentGroups.length - 1
                                    ? "border-b border-gray-100"
                                    : ""
                            }
                        >

                            {/* Category Header */}
                            <button
                                type="button"
                                onClick={() => handleExpand(group.name)}
                                aria-expanded={isExpanded}
                                className="w-full flex items-center justify-between py-4 text-left"
                            >
                                <div>
                                    <p className="font-medium text-gray-800">
                                        {group.name}
                                    </p>

                                    <p className="text-xs text-gray-500 mt-1">
                                        {group.description}
                                    </p>
                                </div>

                                <ChevronDown
                                    className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                                        isExpanded ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {/* Expandable Options */}
                            <div
                                className={`grid transition-all duration-300 ease-in-out ${
                                    isExpanded
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                }`}
                            >
                                <div className="overflow-hidden">
                                    <div className="pb-3 space-y-2">

                                        {group.methods.map((method) => {
                                            const isSelected =
                                                selectedPayment === method.value;

                                            return (
                                                <label
                                                    key={method.value}
                                                    className={`flex items-center justify-between gap-3 p-3 rounded-lg border cursor-pointer transition-colors duration-200 ${
                                                        isSelected
                                                            ? "border-gray-900 bg-gray-50"
                                                            : "border-gray-200 hover:bg-gray-50"
                                                    }`}
                                                >
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-gray-800">
                                                            {method.label}
                                                        </p>

                                                        <p className="text-xs text-gray-500 mt-1">
                                                            {method.description}
                                                        </p>
                                                    </div>

                                                    <input
                                                        type="radio"
                                                        name="paymentMethod"
                                                        value={method.value}
                                                        checked={isSelected}
                                                        onChange={() =>
                                                            handleSelect(method.value)
                                                        }
                                                        className="w-5 h-5 shrink-0 accent-black cursor-pointer"
                                                    />
                                                </label>
                                            );
                                        })}

                                    </div>
                                </div>
                            </div>

                        </div>
                    );
                })}

            </div>

            {/* Confirmation Footer */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 z-50">
                <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">

                    <div className="min-w-0">
                        <p className="text-xs text-gray-500">
                            Selected Payment
                        </p>

                        <p className="font-medium text-sm truncate">
                            {getPaymentLabel()}
                        </p>
                    </div>

                    <button
                        type="button"
                        disabled={!selectedPayment}
                        onClick={handleConfirm}
                        className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors duration-200 hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed shrink-0"
                    >
                        Confirm
                    </button>

                </div>
            </div>

        </div>
    );
}

export default PaymentMethod;
