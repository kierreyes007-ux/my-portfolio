  import Navbar from "./ecommerceComp/components/navbar";
  import Cart from "./ecommerceComp/pages/cart";
  import Home from "./ecommerceComp/pages/home";
  import Shop from "./ecommerceComp/pages/shop";
  import Login from "./ecommerceComp/pages/login";
  import Contact from "./ecommerceComp/pages/contact";
  import Register from "./ecommerceComp/pages/register";
  import ProductDetail from "./ecommerceComp/components/productDetail";
  import Categories from "./ecommerceComp/pages/categories";
  import Me from "./ecommerceComp/pages/me";
  import Checkout from "./ecommerceComp/pages/checkout";
  import ProtectedRoute from "./ecommerceComp/components/protectedRoute";
  import Address from "./ecommerceComp/components/profile/address";
  import Personal from "./ecommerceComp/components/profile/personal";
  import PaymentMethod from "./ecommerceComp/components/profile/paymentMethod";
  import Order from "./ecommerceComp/components/order/order";
  import PaymentResult from "./ecommerceComp/components/order/paymentUrl";
  import { Routes, Route } from "react-router-dom";
  import { AuthProvider } from "./ecommerceComp/context/authContext";
  import { OrderProvider } from "./ecommerceComp/context/orderContext";
  import { EcommerceProvider } from "./ecommerceComp/context/ecommerceContext";
  import { ProfileProvider } from "./ecommerceComp/context/profileContext";
  function Ecommerce(){
     
    return(
     
      <div>
        <AuthProvider>
          <ProfileProvider>
            <EcommerceProvider>
              <OrderProvider>
            <Navbar />
            
            <Routes>
                <Route index element={<Home />}/>
                <Route path='shop' element={<Shop />}/>
                <Route path='cart' element={<Cart />}/>
                <Route path='login' element={<Login />}/>
                <Route path='contact' element={<Contact />}/>
                <Route path='register' element={<Register />}/>
                <Route path='shop/:category' element={<Shop />}/>
                <Route path="categories" element={<Categories />} />
                <Route path="product/:id" element={<ProductDetail />} />
                <Route path='me' element={<ProtectedRoute><Me /> </ProtectedRoute>}/>
                <Route path='checkout' element={<Checkout />}/>
                <Route path='me/address' element={<Address />}/>
                <Route path='me/personal' element={<Personal />}/>
                <Route path='checkout/payment-method' element={<PaymentMethod />}/>
                <Route path="order-detail" element={<Order />}/>
                <Route path="payment-result" element={<PaymentResult />}/>
            </Routes>
                </OrderProvider>
              </EcommerceProvider>
            </ProfileProvider>
          </AuthProvider>
      </div>
    )
  }
  export default Ecommerce;