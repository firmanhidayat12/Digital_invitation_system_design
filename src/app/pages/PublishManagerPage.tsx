import { useState } from "react";
import { Copy, ExternalLink, Calendar, Clock as ClockIcon, CheckCircle, XCircle } from "lucide-react";

interface PublishedInvitation {
  id: string;
  orderId: string;
  subdomain: string;
  customerName: string;
  publishDate: string;
  expiredDate: string;
  status: "Active" | "Expired";
  views: number;
}

const mockPublishedInvitations: PublishedInvitation[] = [
  {
    id: "1",
    orderId: "ORD-001",
    subdomain: "sarah-michael.invitehub.com",
    customerName: "Sarah Johnson",
    publishDate: "2026-02-01",
    expiredDate: "2026-07-01",
    status: "Active",
    views: 245,
  },
  {
    id: "2",
    orderId: "ORD-003",
    subdomain: "emily-david.invitehub.com",
    customerName: "Emily Davis",
    publishDate: "2026-02-10",
    expiredDate: "2026-08-10",
    status: "Active",
    views: 189,
  },
  {
    id: "3",
    orderId: "ORD-005",
    subdomain: "lisa-james.invitehub.com",
    customerName: "Lisa Anderson",
    publishDate: "2026-01-15",
    expiredDate: "2026-02-15",
    status: "Expired",
    views: 312,
  },
  {
    id: "4",
    orderId: "ORD-007",
    subdomain: "anna-robert.invitehub.com",
    customerName: "Anna Williams",
    publishDate: "2026-02-20",
    expiredDate: "2026-09-20",
    status: "Active",
    views: 156,
  },
];

export default function PublishManagerPage() {
  const [invitations, setInvitations] = useState<PublishedInvitation[]>(mockPublishedInvitations);

  const handleCopyLink = (subdomain: string) => {
    navigator.clipboard.writeText(`https://${subdomain}`);
    alert("Link copied to clipboard!");
  };

  const handleExtendDuration = (id: string) => {
    const newDate = new Date();
    newDate.setMonth(newDate.getMonth() + 3);
    
    setInvitations(invitations.map(inv => 
      inv.id === id 
        ? { ...inv, expiredDate: newDate.toISOString().split('T')[0], status: "Active" }
        : inv
    ));
    alert("Duration extended by 3 months!");
  };

  const getStatusColor = (status: string) => {
    return status === "Active" 
      ? "bg-green-100 text-green-700" 
      : "bg-red-100 text-red-700";
  };

  const getStatusIcon = (status: string) => {
    return status === "Active" 
      ? <CheckCircle className="w-4 h-4" />
      : <XCircle className="w-4 h-4" />;
  };

  const activeCount = invitations.filter(inv => inv.status === "Active").length;
  const expiredCount = invitations.filter(inv => inv.status === "Expired").length;
  const totalViews = invitations.reduce((sum, inv) => sum + inv.views, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Publish Manager</h1>
          <p className="text-gray-600 mt-1">Manage published invitations and monitor their status</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-100">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{activeCount}</p>
              <p className="text-sm text-gray-600">Active Invitations</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-100">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{expiredCount}</p>
              <p className="text-sm text-gray-600">Expired Invitations</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#FEF3E2" }}>
              <ExternalLink className="w-6 h-6" style={{ color: "var(--gold)" }} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{totalViews.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Total Views</p>
            </div>
          </div>
        </div>
      </div>

      {/* Published Invitations Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Published Invitations</h2>
          <p className="text-sm text-gray-600 mt-1">All published invitation links and their status</p>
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
                  Subdomain
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Published
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Expires
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {invitations.map((invitation) => (
                <tr key={invitation.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-medium text-gray-900">{invitation.orderId}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-900">{invitation.customerName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 max-w-xs truncate">
                        {invitation.subdomain}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{invitation.publishDate}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-gray-600">
                      <ClockIcon className="w-4 h-4" />
                      <span className="text-sm">{invitation.expiredDate}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">
                      {invitation.views.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invitation.status)}`}>
                      {getStatusIcon(invitation.status)}
                      {invitation.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleCopyLink(invitation.subdomain)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-all group"
                        title="Copy Link"
                      >
                        <Copy className="w-4 h-4 text-gray-600 group-hover:text-gray-900" />
                      </button>
                      <a
                        href={`/i/${invitation.subdomain.split('.')[0]}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-gray-100 rounded-lg transition-all group"
                        title="Open Link"
                      >
                        <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-gray-900" />
                      </a>
                      {invitation.status === "Expired" && (
                        <button
                          onClick={() => handleExtendDuration(invitation.id)}
                          className="px-3 py-1.5 text-xs font-medium rounded-lg text-white hover:opacity-90 transition-all"
                          style={{ background: "var(--gold)" }}
                        >
                          Extend
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Options */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Expiration Settings</h3>
        <p className="text-sm text-gray-600 mb-6">
          Configure default expiration duration for new invitations
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="px-6 py-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all text-center">
            <p className="text-2xl font-bold text-gray-900 mb-1">1 Month</p>
            <p className="text-sm text-gray-600">Quick Events</p>
          </button>
          <button 
            className="px-6 py-4 rounded-xl transition-all text-center border-2"
            style={{ 
              background: "#FEF3E2",
              borderColor: "var(--gold)",
              color: "var(--gold)"
            }}
          >
            <p className="text-2xl font-bold mb-1">3 Months</p>
            <p className="text-sm">Default (Recommended)</p>
          </button>
          <button className="px-6 py-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all text-center">
            <p className="text-2xl font-bold text-gray-900 mb-1">6 Months</p>
            <p className="text-sm text-gray-600">Extended Events</p>
          </button>
        </div>
      </div>
    </div>
  );
}
