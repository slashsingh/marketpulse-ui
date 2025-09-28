import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { RootState, AppDispatch } from '@/stores';
import { fetchMarketplaces } from '@/stores/marketplaceSlice';
import { fetchProducts } from '@/stores/productSlice';
import { fetchOrders } from '@/stores/orderSlice';
import {
  Package,
  ShoppingCart,
  DollarSign,
  Link2,
  TrendingUp,
  AlertTriangle,
  Bot,
  Zap,
  BarChart3,
  Users,
} from 'lucide-react';

export default function DashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { marketplaces } = useSelector((state: RootState) => state.marketplace);
  const { products } = useSelector((state: RootState) => state.product);
  const { orders } = useSelector((state: RootState) => state.order);

  useEffect(() => {
    dispatch(fetchMarketplaces());
    dispatch(fetchProducts({}));
    dispatch(fetchOrders({}));
  }, [dispatch]);

  const connectedMarketplaces = marketplaces.filter(m => m.isConnected).length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const lowInventoryItems = products.filter(product => product.inventory < 10).length;

  const stats = [
    {
      title: 'Total Products',
      value: products.length.toString(),
      change: '+12%',
      changeType: 'positive' as const,
      icon: Package,
      color: 'blue',
    },
    {
      title: 'Total Orders',
      value: orders.length.toString(),
      change: '+8%',
      changeType: 'positive' as const,
      icon: ShoppingCart,
      color: 'green',
    },
    {
      title: 'Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+23%',
      changeType: 'positive' as const,
      icon: DollarSign,
      color: 'purple',
    },
    {
      title: 'Connected Marketplaces',
      value: connectedMarketplaces.toString(),
      change: `${marketplaces.length - connectedMarketplaces} pending`,
      changeType: 'neutral' as const,
      icon: Link2,
      color: 'orange',
    },
  ];

  const aiInsights = [
    {
      title: 'Pricing Optimization',
      description: 'Consider reducing price by 5% on Wireless Headphones to increase sales',
      impact: 'high' as const,
      confidence: 92,
    },
    {
      title: 'Inventory Alert',
      description: `${lowInventoryItems} products are running low on inventory`,
      impact: 'medium' as const,
      confidence: 100,
    },
    {
      title: 'Market Trend',
      description: 'Electronics category showing 15% growth this month',
      impact: 'high' as const,
      confidence: 87,
    },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back! 👋</h1>
            <p className="text-blue-100">
              Here's what's happening with your marketplace today
            </p>
          </div>
          <div className="hidden md:block">
            <Bot className="h-16 w-16 text-blue-200" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className={`text-sm ${
                      stat.changeType === 'positive' ? 'text-green-600' :
                      stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                    <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Insights */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center">
                  <Zap className="mr-2 h-5 w-5 text-purple-600" />
                  AI Insights
                </CardTitle>
                <CardDescription>
                  Smart recommendations powered by AI
                </CardDescription>
              </div>
              <Badge variant="secondary" className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700">
                AI
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiInsights.map((insight, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                <div className={`p-1 rounded-full ${
                  insight.impact === 'high' ? 'bg-red-100' :
                  insight.impact === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
                }`}>
                  <AlertTriangle className={`h-4 w-4 ${
                    insight.impact === 'high' ? 'text-red-600' :
                    insight.impact === 'medium' ? 'text-yellow-600' : 'text-green-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{insight.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                  <div className="flex items-center mt-2">
                    <Badge variant="outline" className="text-xs">
                      {insight.confidence}% confidence
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              <BarChart3 className="mr-2 h-4 w-4" />
              View All Insights
            </Button>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center">
              <ShoppingCart className="mr-2 h-5 w-5 text-green-600" />
              Recent Orders
            </CardTitle>
            <CardDescription>
              Latest orders from all marketplaces
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Package className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{order.productTitle}</p>
                      <p className="text-sm text-gray-600">{order.customerName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">${order.totalAmount}</p>
                    <Badge variant={
                      order.status === 'delivered' ? 'default' :
                      order.status === 'shipped' ? 'secondary' :
                      order.status === 'processing' ? 'outline' : 'destructive'
                    }>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <Users className="mr-2 h-4 w-4" />
                View All Orders
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks to get you started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-auto p-4 flex flex-col items-center space-y-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Package className="h-6 w-6" />
              <span>Add Product</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
              <Link2 className="h-6 w-6" />
              <span>Connect Marketplace</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>View Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
