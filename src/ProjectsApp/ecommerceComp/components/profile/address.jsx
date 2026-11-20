import {
    MapPin
} from "lucide-react";
import { useState } from "react";
import AddressForm from "./addressForm";
import { useProfile } from "../../context/profileContext";
function Address(){
    const [showForm, setShowForm] = useState(false);
    const { addresses } = useProfile();

    return(
        <div className="min-h-screen w-full bg-gray-100 px-4 py-7">
            <div className="flex w-full flex-col gap-5">
                <div className="flex items-center justify-center gap-3">
                    <MapPin className="h-7 w-7 text-gray-700" />
                    <h1 className="text-xl font-semibold text-gray-900">
                        My Addresses
                    </h1>
                </div>

                <div className="flex flex-col gap-3">
                    {addresses?.map((item) => (
                        <div
                            key={item.id}
                            className="rounded-md border border-gray-200 bg-white p-4"
                        >
                            <div className="mb-2 flex flex-wrap items-center gap-3">
                                <p className="font-semibold text-gray-900">
                                    {item.recipient_name}
                                </p>

                                <span className="text-gray-300">|</span>

                                <p className="text-sm text-gray-600">
                                    {item.phone}
                                </p>

                                {item.is_default && (
                                    <span className="rounded-sm border border-red-500 px-2 py-1 text-xs text-red-500">
                                        Default
                                    </span>
                                )}
                            </div>

                            <p className="text-sm leading-relaxed text-gray-600">
                                {item.street_name}, {item.barangay_name},{" "}
                                {item.city_name}, {item.province_name},{" "}
                                {item.region_name} {item.postal_code}
                            </p>
                            <p>{item?.landmark}</p>

                            <div className="mt-4 flex flex-wrap justify-end gap-4 border-t border-gray-100 pt-3">
                                <button className="text-sm text-gray-600 hover:text-black">
                                    Edit
                                </button>

                                <button className="text-sm text-red-500 hover:text-red-600">
                                    Delete
                                </button>

                                {!item.is_default && (
                                    <button className="text-sm text-gray-600 hover:text-black">
                                        Set as Default
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className="w-full rounded-md border border-gray-300 bg-white p-3 font-medium text-gray-700 transition hover:bg-gray-50 mb-20 md:pb-3"
                    onClick={() => setShowForm(!showForm)}
                >
                    + Add New Address
                </button>
            </div>

            {showForm && (
                <AddressForm
                    showForm={showForm}
                    setShowForm={setShowForm}
                />
            )}
        </div>

    )
}
export default Address;