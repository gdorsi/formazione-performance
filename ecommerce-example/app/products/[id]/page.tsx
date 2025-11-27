import Header from "@/components/header"
import ProductDetailPage from "@/components/product-detail-page"
import Footer from "@/components/footer"

export const metadata = {
  title: "Product Details - Jasha",
  description: "View product details",
}

export default async function ProductDetail({ params }: { params: { id: string } }) {
  const { id } = await params
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <ProductDetailPage productId={id} />
      <Footer />
    </main>
  )
}
