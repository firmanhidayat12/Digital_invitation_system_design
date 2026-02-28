import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Save, Send, Copy, Eye, ArrowLeft, Calendar, Clock, MapPin, Heart } from "lucide-react";

export default function PreviewPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({
    brideName: "Sarah",
    groomName: "Michael",
    eventDate: "2026-06-15",
    eventTime: "16:00",
    location: "The Grand Ballroom, 123 Main Street, New York, NY 10001",
    mapsLink: "https://maps.google.com",
    message: "Together with our families, we invite you to celebrate our wedding",
  });

  const handleSave = () => {
    alert("Changes saved successfully!");
  };

  const handleSendPreview = () => {
    alert("Preview link sent to customer via WhatsApp!");
  };

  const handlePublish = () => {
    if (confirm("Are you sure you want to publish this invitation?")) {
      navigate("/publish");
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`sarah-michael.invitehub.com`);
    alert("Link copied to clipboard!");
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-gray-100 rounded-xl transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Preview & Edit</h1>
            <p className="text-sm text-gray-600">Order ID: ORD-{id}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all"
          >
            <Copy className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Copy Link</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-all"
          >
            <Save className="w-5 h-5" />
            Save Changes
          </button>
          <button
            onClick={handleSendPreview}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-medium transition-all"
          >
            <Send className="w-5 h-5" />
            Send Preview
          </button>
          <button
            onClick={handlePublish}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 transition-all shadow-md"
            style={{ background: "var(--gold)" }}
          >
            <Eye className="w-5 h-5" />
            Publish
          </button>
        </div>
      </div>

      {/* Split View */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
        {/* Left Panel - Editable Fields */}
        <div className="bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Edit Content</h2>
              <p className="text-sm text-gray-600">
                Make changes to the invitation content. Preview updates in real-time.
              </p>
            </div>

            {/* Couple Names */}
            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              <h3 className="font-medium text-gray-900">Couple Information</h3>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Bride's Name
                </label>
                <input
                  type="text"
                  value={formData.brideName}
                  onChange={(e) => setFormData({ ...formData, brideName: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                  style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Groom's Name
                </label>
                <input
                  type="text"
                  value={formData.groomName}
                  onChange={(e) => setFormData({ ...formData, groomName: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                  style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                />
              </div>
            </div>

            {/* Event Details */}
            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              <h3 className="font-medium text-gray-900">Event Details</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Event Date
                  </label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                    style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Event Time
                  </label>
                  <input
                    type="time"
                    value={formData.eventTime}
                    onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                    style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <textarea
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0 resize-none"
                  style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Google Maps Link
                </label>
                <input
                  type="url"
                  value={formData.mapsLink}
                  onChange={(e) => setFormData({ ...formData, mapsLink: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                  style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                />
              </div>
            </div>

            {/* Welcome Message */}
            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              <h3 className="font-medium text-gray-900">Welcome Message</h3>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Message Text
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0 resize-none"
                  style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Live Preview */}
        <div className="bg-gray-100 overflow-y-auto">
          <div className="p-6">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-md mx-auto">
              {/* Preview Header */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 text-center">
                <div className="inline-block px-4 py-1 bg-white/80 backdrop-blur-sm rounded-full mb-4">
                  <span className="text-sm text-gray-600">Preview Mode</span>
                </div>
              </div>

              {/* Cover Section */}
              <div 
                className="relative h-96 bg-gradient-to-br from-amber-100 via-orange-50 to-amber-50 flex flex-col items-center justify-center text-center px-8"
              >
                <Heart className="w-12 h-12 mb-6" style={{ color: "var(--gold)" }} />
                <h1 
                  className="text-4xl mb-2"
                  style={{ 
                    fontFamily: "'Playfair Display', serif",
                    color: "var(--gold)"
                  }}
                >
                  {formData.brideName}
                </h1>
                <div className="text-2xl mb-2" style={{ color: "var(--gold)" }}>&</div>
                <h1 
                  className="text-4xl mb-6"
                  style={{ 
                    fontFamily: "'Playfair Display', serif",
                    color: "var(--gold)"
                  }}
                >
                  {formData.groomName}
                </h1>
                <p className="text-gray-600 text-sm max-w-xs leading-relaxed">
                  {formData.message}
                </p>
              </div>

              {/* Event Details */}
              <div className="p-8 space-y-6">
                <div className="text-center space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <Calendar className="w-5 h-5 mt-1" style={{ color: "var(--gold)" }} />
                    <div className="flex-1 text-left">
                      <p className="text-sm text-gray-600 mb-1">Date</p>
                      <p className="font-medium text-gray-900">
                        {new Date(formData.eventDate).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <Clock className="w-5 h-5 mt-1" style={{ color: "var(--gold)" }} />
                    <div className="flex-1 text-left">
                      <p className="text-sm text-gray-600 mb-1">Time</p>
                      <p className="font-medium text-gray-900">
                        {formData.eventTime} PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <MapPin className="w-5 h-5 mt-1" style={{ color: "var(--gold)" }} />
                    <div className="flex-1 text-left">
                      <p className="text-sm text-gray-600 mb-1">Location</p>
                      <p className="font-medium text-gray-900 text-sm leading-relaxed">
                        {formData.location}
                      </p>
                      {formData.mapsLink && (
                        <button 
                          className="mt-2 text-sm font-medium hover:underline"
                          style={{ color: "var(--gold)" }}
                        >
                          Open in Google Maps →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-gray-50 p-6 text-center border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Powered by <span className="font-medium">InviteHub</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
