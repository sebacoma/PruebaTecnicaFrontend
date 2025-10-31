import { useState, useEffect } from 'react';
import { shippingService, productService } from '../services/api';
import { TruckIcon, ClockIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export default function Shipping() {
  const [products, setProducts] = useState([]);
  const [comuna, setComuna] = useState('');
  const [selectedProducts, setSelectedProducts] = useState([{ weight: '', quantity: 1 }]);
  const [selectedItems, setSelectedItems] = useState([{ product_id: '', quantity: 1 }]);
  const [quoteType, setQuoteType] = useState('products'); // 'products' or 'items'
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const comunas = [
    'Las Condes', 'Providencia', 'Santiago', 'Ñuñoa', 'La Reina', 
    'Vitacura', 'Lo Barnechea', 'Maipú', 'La Florida', 'Puente Alto'
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productService.getAll();
      setProducts(response.data.data || response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleQuote = async (e) => {
    e.preventDefault();
    if (!comuna) {
      setError('Por favor selecciona una comuna');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const payload = { comuna };
      
      if (quoteType === 'products') {
        const validProducts = selectedProducts.filter(p => p.weight && p.quantity > 0);
        if (validProducts.length === 0) {
          setError('Por favor agrega al menos un producto con peso y cantidad');
          return;
        }
        payload.products = validProducts.map(p => ({
          weight: parseFloat(p.weight),
          quantity: parseInt(p.quantity)
        }));
      } else {
        const validItems = selectedItems.filter(i => i.product_id && i.quantity > 0);
        if (validItems.length === 0) {
          setError('Por favor selecciona al menos un producto');
          return;
        }
        payload.items = validItems.map(i => ({
          product_id: parseInt(i.product_id),
          quantity: parseInt(i.quantity)
        }));
      }

      const response = await shippingService.getQuote(payload);
      setQuotes(response.data.tarifas || []);
    } catch (error) {
      console.error('Error getting quote:', error);
      setError('Error al obtener la cotización. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const addProduct = () => {
    if (quoteType === 'products') {
      setSelectedProducts([...selectedProducts, { weight: '', quantity: 1 }]);
    } else {
      setSelectedItems([...selectedItems, { product_id: '', quantity: 1 }]);
    }
  };

  const removeProduct = (index) => {
    if (quoteType === 'products') {
      const newProducts = selectedProducts.filter((_, i) => i !== index);
      setSelectedProducts(newProducts);
    } else {
      const newItems = selectedItems.filter((_, i) => i !== index);
      setSelectedItems(newItems);
    }
  };

  const updateProduct = (index, field, value) => {
    if (quoteType === 'products') {
      const newProducts = [...selectedProducts];
      newProducts[index][field] = value;
      setSelectedProducts(newProducts);
    } else {
      const newItems = [...selectedItems];
      newItems[index][field] = value;
      setSelectedItems(newItems);
    }
  };

  const resetForm = () => {
    setComuna('');
    setSelectedProducts([{ weight: '', quantity: 1 }]);
    setSelectedItems([{ product_id: '', quantity: 1 }]);
    setQuotes([]);
    setError('');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Cotización de Envíos</h1>
        <p className="mt-2 text-gray-600">Calcula el costo de envío para tus productos</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulario */}
        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={handleQuote}>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Comuna de destino
              </label>
              <select
                value={comuna}
                onChange={(e) => setComuna(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                required
              >
                <option value="">Seleccionar comuna</option>
                {comunas.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Tipo de cotización
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="products"
                    checked={quoteType === 'products'}
                    onChange={(e) => setQuoteType(e.target.value)}
                    className="mr-2"
                  />
                  Productos personalizados
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="items"
                    checked={quoteType === 'items'}
                    onChange={(e) => setQuoteType(e.target.value)}
                    className="mr-2"
                  />
                  Productos del catálogo
                </label>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                {quoteType === 'products' ? 'Productos' : 'Seleccionar productos'}
              </label>
              
              {quoteType === 'products' ? (
                selectedProducts.map((product, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="number"
                      step="0.1"
                      value={product.weight}
                      onChange={(e) => updateProduct(index, 'weight', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                      placeholder="Peso (kg)"
                      required
                    />
                    <input
                      type="number"
                      min="1"
                      value={product.quantity}
                      onChange={(e) => updateProduct(index, 'quantity', e.target.value)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                      placeholder="Cant."
                    />
                    {selectedProducts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeProduct(index)}
                        className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))
              ) : (
                selectedItems.map((item, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <select
                      value={item.product_id}
                      onChange={(e) => updateProduct(index, 'product_id', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                      required
                    >
                      <option value="">Seleccionar producto</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.nombre} ({product.peso}kg)
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateProduct(index, 'quantity', e.target.value)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                      placeholder="Cant."
                    />
                    {selectedItems.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeProduct(index)}
                        className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))
              )}
              
              <button
                type="button"
                onClick={addProduct}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                + Agregar {quoteType === 'products' ? 'producto' : 'item'}
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}

            <div className="flex space-x-3">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:bg-blue-400 flex items-center justify-center"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <>
                    <TruckIcon className="w-5 h-5 mr-2" />
                    Cotizar Envío
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 text-gray-500 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Limpiar
              </button>
            </div>
          </form>
        </div>

        {/* Resultados */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Tarifas Disponibles</h2>
          
          {quotes.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              <TruckIcon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>Completa el formulario para ver las tarifas de envío</p>
            </div>
          ) : (
            <div className="space-y-4">
              {quotes.map((quote, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{quote.name}</h3>
                    <span className="text-2xl font-bold text-blue-600">
                      ${quote.price?.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    <span>
                      {quote.transitDays === 0 
                        ? 'Entrega el mismo día' 
                        : `${quote.transitDays} día${quote.transitDays > 1 ? 's' : ''} hábil${quote.transitDays > 1 ? 'es' : ''}`
                      }
                    </span>
                  </div>
                  
                  <div className="mt-2 text-xs text-gray-500">
                    Código: {quote.code}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}