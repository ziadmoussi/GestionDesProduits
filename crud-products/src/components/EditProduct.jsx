import ProductForm from "./ProductForm";

function EditProduct({ product, updateProduct, onCancel }) {
  const handleSubmit = (updatedProduct) => {
    updateProduct(updatedProduct);
  };

  return (
    <div>
      <h2>Modifier le produit</h2>
      <ProductForm onSubmit={handleSubmit} initialData={product} />
      <button 
        onClick={onCancel}
        style={{ 
          padding: '8px 16px', 
          backgroundColor: '#888', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        Annuler
      </button>
    </div>
  );
}

export default EditProduct;
