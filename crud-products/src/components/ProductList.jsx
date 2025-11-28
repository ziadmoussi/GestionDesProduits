
function ProductList({ products = [], onDelete, onEdit }) {
  if (!products || products.length === 0) {
    return (
      <div>
        <h2>Liste des produits</h2>
        <p>Aucun produit disponible</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Liste des produits</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>ID</th>
            <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Nom</th>
            <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Prix</th>
            <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{product.id}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{product.name}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{product.price} €</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                <button 
                  onClick={() => onEdit(product)}
                  style={{ 
                    padding: '5px 10px', 
                    backgroundColor: '#4CAF50', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginRight: '5px'
                  }}
                >
                  Modifier
                </button>
                <button 
                  onClick={() => onDelete(product.id)}
                  style={{ 
                    padding: '5px 10px', 
                    backgroundColor: '#ff4444', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
