import { useState } from "react";
import { Plus, Edit, Trash2, Eye, X, Upload } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface Template {
  id: string;
  name: string;
  category: string;
  price: number;
  status: "Active" | "Inactive";
  preview: string;
}

const mockTemplates: Template[] = [
  {
    id: "1",
    name: "Elegant Gold Wedding",
    category: "Wedding",
    price: 299,
    status: "Active",
    preview: "https://images.unsplash.com/photo-1764731080480-58b18e519bd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMGludml0YXRpb24lMjBjYXJkfGVufDF8fHx8MTc3MjIwMjIwNHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "2",
    name: "Modern Minimal",
    category: "Wedding",
    price: 199,
    status: "Active",
    preview: "https://images.unsplash.com/photo-1761526362171-3eb21706032d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsaXN0JTIwaW52aXRhdGlvbiUyMGRlc2lnbnxlbnwxfHx8fDE3NzIxODY3MTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "3",
    name: "Romantic Rose",
    category: "Wedding",
    price: 249,
    status: "Active",
    preview: "https://images.unsplash.com/photo-1708711025783-e1ba5f40af1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGZsb3JhbCUyMGludml0YXRpb258ZW58MXx8fHwxNzcyMjUxODMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "4",
    name: "Luxury Gold",
    category: "Corporate",
    price: 349,
    status: "Active",
    preview: "https://images.unsplash.com/photo-1759317300435-37d7982f1e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwaW52aXRhdGlvbnxlbnwxfHx8fDE3NzIyNTE4MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "5",
    name: "Birthday Celebration",
    category: "Birthday",
    price: 149,
    status: "Active",
    preview: "https://images.unsplash.com/photo-1631084852402-9124cd5413d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwaW52aXRhdGlvbnxlbnwxfHx8fDE3NzIyNTE4MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "6",
    name: "Professional Blue",
    category: "Corporate",
    price: 299,
    status: "Inactive",
    preview: "https://images.unsplash.com/photo-1705544363579-2116d47ddceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMGludml0YXRpb258ZW58MXx8fHwxNzcyMjUxODMzfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
];

export default function TemplateManagementPage() {
  const [templates, setTemplates] = useState<Template[]>(mockTemplates);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
  });

  const handleOpenModal = (template?: Template) => {
    if (template) {
      setEditingTemplate(template);
      setFormData({
        name: template.name,
        category: template.category,
        price: template.price.toString(),
      });
    } else {
      setEditingTemplate(null);
      setFormData({ name: "", category: "", price: "" });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    // Mock save logic
    setIsModalOpen(false);
    setEditingTemplate(null);
  };

  const toggleStatus = (id: string) => {
    setTemplates(templates.map(t => 
      t.id === id ? { ...t, status: t.status === "Active" ? "Inactive" : "Active" } : t
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Templates</h1>
          <p className="text-gray-600 mt-1">Manage your invitation templates</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 transition-all shadow-md"
          style={{ background: "var(--gold)" }}
        >
          <Plus className="w-5 h-5" />
          Add Template
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all group"
          >
            {/* Preview Image */}
            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
              <ImageWithFallback
                src={template.preview}
                alt={template.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
                <Eye className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{template.name}</h3>
                <p className="text-sm text-gray-600">{template.category}</p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold" style={{ color: "var(--gold)" }}>
                    ${template.price}
                  </p>
                </div>
                
                {/* Status Toggle */}
                <button
                  onClick={() => toggleStatus(template.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    template.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {template.status}
                </button>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => handleOpenModal(template)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all"
                >
                  <Edit className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Edit</span>
                </button>
                <button className="px-4 py-2 bg-red-50 hover:bg-red-100 rounded-xl transition-all">
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Template Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingTemplate ? "Edit Template" : "Add New Template"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Template Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Elegant Gold Wedding"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                  style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                  style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                >
                  <option value="">Select Category</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Anniversary">Anniversary</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Price ($)
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="299"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                  style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Thumbnail Image
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-gray-400 transition-all cursor-pointer">
                  <Upload className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  HTML Template File
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-gray-400 transition-all cursor-pointer">
                  <Upload className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    Upload HTML template file
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    HTML, ZIP up to 20MB
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 flex items-center gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium text-gray-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 transition-all"
                style={{ background: "var(--gold)" }}
              >
                {editingTemplate ? "Update" : "Create"} Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
