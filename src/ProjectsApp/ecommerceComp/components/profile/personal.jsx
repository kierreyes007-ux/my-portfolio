import { useAuthContext } from "../../context/authContext";
import { useProfile } from "../../context/profileContext";
import { ChevronRight } from "lucide-react";
function Personal(){
    const { user } = useAuthContext();
    const { addresses } = useProfile();
    const address = addresses?.find( item => item.is_default);
    console.log(addresses);
    return(
        <div className="w-full min-h-screen text-center py-6 px-4">
            <p className="text-xl">Personal Information</p>
            <div className="flex flex-col gap-4 py-4">
                <div className="flex items-center justify-between md:text-lg">
                    <p>My Profile</p>
                    <ChevronRight/>
                </div>  

                <div className="flex items-center justify-between md:text-lg">
                    <p>Username</p>
                    <div className="flex gap-4">
                        <p>{user?.name  }</p>
                        <ChevronRight/>
                    </div>
                </div>

                <div className="flex items-center justify-between md:text-lg    ">
                    <p>Phone</p>
                    <div className="flex gap-4">
                        <p>{address?.phone}</p>
                        <ChevronRight/>
                    </div>
                </div>

                <div className="flex items-center justify-between md:text-lg    ">
                    <p>Email</p>
                    <div className="flex gap-4">
                        <p>{user?.email}</p>
                        <ChevronRight/>
                    </div>
                </div>

                <div className="flex items-center justify-between md:text-lg    ">
                    <p>Change Password</p>
                    <div className="flex gap-4">
                        
                        <ChevronRight/>
                    </div>
                </div>



            </div>
        </div>
    )
}
export default Personal;