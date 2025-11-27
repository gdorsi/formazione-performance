import Header from "@/components/header"
import ProductsPage from "@/components/products-page"
import Footer from "@/components/footer"

export const metadata = {
  title: "Products - Jasha",
  description: "Browse all our premium products",
}

export default function Products() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <ProductsPage />
      <Footer />
    </main>
  )
}
