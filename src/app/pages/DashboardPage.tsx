import { useNavigate } from "react-router";
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Plus,
  Eye,
  Edit,
  TrendingUp,
  Users,
  DollarSign
} from "lucide-react";

const statsCards = [
  { 
    label: "Total Orders", 
    value: "234", 
    change: "+12%", 
    icon: FileText, 
    color: "var(--gold)",
    bgColor: "#FEF3E2"
  },
  { 
    label: "Draft", 
    value: "18", 
    change: "+5", 
    icon: Clock, 
    color: "var(--terracotta)",
    bgColor: "#FEE8E4"
  },
  { 
    label: "Published", 
    value: "189", 
    change: "+8%", 
    icon: CheckCircle, 
    color: "#10B981",
    bgColor: "#ECFDF5"
  },
  { 
    label: "Expired", 
    value: "27", 
    change: "-3%", 
    icon: XCircle, 
    color: "#6B7280",
    bgColor: "#F3F4F6"
  },
];

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Sarah Johnson",
    eventType: "Wedding",
    template: "Elegant Gold",
    status: "Published",
    date: "2026-02-25"
  },
  {
    id: "ORD-002",
    customer: "Michael Chen",
    eventType: "Birthday",
    template: "Modern Minimal",
    status: "Draft",
    date: "2026-02-26"
  },
  {
    id: "ORD-003",
    customer: "Emily Davis",
    eventType: "Wedding",
    template: "Romantic Rose",
    status: "Published",
    date: "2026-02-27"
  },
  {
    id: "ORD-004",
    customer: "David Wilson",
    eventType: "Corporate Event",
    template: "Professional Blue",
    status: "Preview Sent",
    date: "2026-02-28"
  },
  {
    id: "ORD-005",
    customer: "Lisa Anderson",
    eventType: "Wedding",
    template: "Classic Ivory",
    status: "Published",
    date: "2026-02-28"
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Published":
      return "bg-green-100 text-green-700";
    case "Draft":
      return "bg-gray-100 text-gray-700";
    case "Preview Sent":
      return "bg-blue-100 text-blue-700";
    case "Approved":
      return "bg-purple-100 text-purple-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your invitations.</p>
        </div>
        <button
          onClick={() => navigate("/orders/new")}
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 transition-all shadow-md"
          style={{ background: "var(--gold)" }}
        >
          <Plus className="w-5 h-5" />
          New Order
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" style={{ color: stat.change.startsWith("+") ? "#10B981" : "#EF4444" }} />
                    <span className="text-sm" style={{ color: stat.change.startsWith("+") ? "#10B981" : "#EF4444" }}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500">vs last month</span>
                  </div>
                </div>
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: stat.bgColor }}
                >
                  <Icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#EFF6FF" }}>
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1,284</p>
              <p className="text-sm text-gray-600">Total Customers</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#F0FDF4" }}>
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">$45,231</p>
              <p className="text-sm text-gray-600">Total Revenue</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#FEF3E2" }}>
              <FileText className="w-6 h-6" style={{ color: "var(--gold)" }} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">48</p>
              <p className="text-sm text-gray-600">Active Templates</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
            <p className="text-sm text-gray-600 mt-1">Latest invitation orders from your customers</p>
          </div>
          <button className="text-sm font-medium hover:underline" style={{ color: "var(--gold)" }}>
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Event Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Template
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-medium text-gray-900">{order.id}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-900">{order.customer}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-600">{order.eventType}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-600">{order.template}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {order.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => navigate(`/orders/${order.id}/preview`)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-all"
                        title="View"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-all" title="Edit">
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
