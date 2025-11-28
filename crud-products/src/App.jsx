import { useState, useEffect } from 'react'
import './App.css'
import ProductList from './components/ProductList'
import AddProduct from './components/AddProduct'
import EditProduct from './components/EditProduct'
import Notification from './components/Notification'

const STORAGE_KEY = 'crud-products-data';

function App() {
  // Charger les produits depuis localStorage au démarrage
  const loadProductsFromStorage = () => {
    try {
      const storedProducts = localStorage.getItem(STORAGE_KEY);
      if (storedProducts) {
        return JSON.parse(storedProducts);
      }
    } catch (error) {
      console.error('Erreur lors du chargement depuis localStorage:', error);
    }
    // Données par défaut si localStorage est vide
    return [
      { id: 1, name: 'Produit 1', price: 10.99 },
      { id: 2, name: 'Produit 2', price: 25.50 }
    ];
  };

  const [products, setProducts] = useState(loadProductsFromStorage);
  const [editingProduct, setEditingProduct] = useState(null);
  const [notification, setNotification] = useState(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Sauvegarder dans localStorage à chaque modification de products (sauf au premier chargement)
  useEffect(() => {
    if (isInitialLoad) {
      setIsInitialLoad(false);
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde dans localStorage:', error);
      setNotification({ message: 'Erreur lors de la sauvegarde des données', type: 'error' });
    }
  }, [products, isInitialLoad]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
  };

  const hideNotification = () => {
    setNotification(null);
  };

  const addProduct = (product) => {
    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      ...product,
      price: parseFloat(product.price)
    };
    setProducts([...products, newProduct]);
    showNotification(`Produit "${newProduct.name}" ajouté avec succès !`, 'success');
  };

  const updateProduct = (updatedProduct) => {
    if (!editingProduct) return;
    const updatedProducts = products.map(p => 
      p.id === editingProduct.id 
        ? { ...p, ...updatedProduct, price: parseFloat(updatedProduct.price) }
        : p
    );
    setProducts(updatedProducts);
    setEditingProduct(null);
    showNotification(`Produit "${updatedProduct.name}" modifié avec succès !`, 'success');
  };

  const deleteProduct = (id) => {
    const productToDelete = products.find(p => p.id === id);
    if (productToDelete && window.confirm(`Êtes-vous sûr de vouloir supprimer "${productToDelete.name}" ?`)) {
      setProducts(products.filter(p => p.id !== id));
      if (editingProduct && editingProduct.id === id) {
        setEditingProduct(null);
      }
      showNotification(`Produit "${productToDelete.name}" supprimé avec succès !`, 'success');
    }
  };

  const startEdit = (product) => {
    setEditingProduct(product);
  };

  const cancelEdit = () => {
    setEditingProduct(null);
  };

  return (
    <div className="app-container">
      <h1>Gestion des Produits</h1>
      {editingProduct ? (
        <EditProduct 
          product={editingProduct} 
          updateProduct={updateProduct}
          onCancel={cancelEdit}
        />
      ) : (
        <AddProduct addProduct={addProduct} />
      )}
      <ProductList 
        products={products} 
        onDelete={deleteProduct}
        onEdit={startEdit}
      />
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={hideNotification}
        />
      )}
    </div>
  )
}

export default App
