import ProductForm from "./ProductForm";

function AddProduct({ addProduct }) {
  const handleSubmit = (product) => {
    addProduct(product);
  };

  return (
    <div>
      <h2>Ajouter un produit</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
}

export default AddProduct;
