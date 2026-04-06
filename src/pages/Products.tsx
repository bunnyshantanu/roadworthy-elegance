import Breadcrumb from "@/components/Breadcrumb";
import ProductsSection from "@/components/ProductsSection";

const Products = () => (
  <>
    <Breadcrumb title="Our Products" items={[{ label: "Products" }]} />
    <ProductsSection />
  </>
);

export default Products;
