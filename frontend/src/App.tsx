import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import MarketplacePage from './pages/MarketplacePage'
import ProductDetailPage from './pages/ProductDetailPage'
import VendorsPage from './pages/VendorsPage'
import VendorProfilePage from './pages/VendorProfilePage'
import PricingPage from './pages/PricingPage'
import ClaimPage from './pages/ClaimPage'
import ListProductPage from './pages/ListProductPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/marketplace/product/:slug" element={<ProductDetailPage />} />
        <Route path="/vendors" element={<VendorsPage />} />
        <Route path="/vendors/:slug" element={<VendorProfilePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/claim/:slug" element={<ClaimPage />} />
        <Route path="/list-your-product" element={<ListProductPage />} />
      </Route>
    </Routes>
  )
}
