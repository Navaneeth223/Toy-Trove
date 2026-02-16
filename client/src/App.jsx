import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'))
const Shop = lazy(() => import('./pages/Shop'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const Cart = lazy(() => import('./pages/Cart'))
const PlaceOrder = lazy(() => import('./pages/PlaceOrder'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const Profile = lazy(() => import('./pages/Profile'))
const AdminLayout = lazy(() => import('./components/AdminLayout'))
const ProductList = lazy(() => import('./pages/admin/ProductList'))
const ProductEdit = lazy(() => import('./pages/admin/ProductEdit'))
const OrderList = lazy(() => import('./pages/admin/OrderList'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
                <Suspense fallback={<LoadingScreen />}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/shop" element={<Shop />} />
                        <Route path="/product/:id" element={<ProductDetails />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/placeorder" element={<PlaceOrder />} />
                        <Route path="/wishlist" element={<Wishlist />} />
                        <Route path="/profile" element={<Profile />} />

                        {/* Admin Routes */}
                        <Route path="/admin" element={<AdminLayout />}>
                            <Route path="productlist" element={<ProductList />} />
                            <Route path="product/:id/edit" element={<ProductEdit />} />
                            <Route path="product/new/edit" element={<ProductEdit />} />
                            <Route path="orderlist" element={<OrderList />} />
                        </Route>

                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Suspense>
            </main>
            <Footer />
        </div>
    )
}

export default App
