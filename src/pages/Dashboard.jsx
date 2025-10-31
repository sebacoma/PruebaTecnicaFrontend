import { useState, useEffect } from 'react';
import { productService, orderService } from '../services/api';
import { 
  CubeIcon, 
  ShoppingCartIcon, 
  CurrencyDollarIcon,
  ChartBarIcon 
} from '@heroicons/react/24/outline';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsResponse, ordersResponse] = await Promise.all([
          productService.getAll(),
          orderService.getAll()
        ]);
        
        const products = productsResponse.data.data || productsResponse.data;
        const orders = ordersResponse.data.data || ordersResponse.data;
        
        const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
        
        setStats({
          totalProducts: products.length,
          totalOrders: orders.length,
          totalRevenue: totalRevenue,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Productos',
      value: stats.totalProducts,
      icon: CubeIcon,
      color: 'bg-blue-500',
    },
    {
      title: 'Órdenes',
      value: stats.totalOrders,
      icon: ShoppingCartIcon,
      color: 'bg-green-500',
    },
    {
      title: 'Ingresos',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: CurrencyDollarIcon,
      color: 'bg-yellow-500',
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Bienvenido al sistema de gestión Amplifica</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-full ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-4">
          <ChartBarIcon className="w-6 h-6 text-gray-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900">Resumen del Sistema</h2>
        </div>
        <div className="text-gray-600">
          <p>• Sistema de gestión completo para productos y órdenes</p>
          <p>• Integración con API de cotización de envíos</p>
          <p>• Panel de control en tiempo real</p>
          <p>• Interfaz moderna y responsive</p>
        </div>
      </div>
    </div>
  );
}