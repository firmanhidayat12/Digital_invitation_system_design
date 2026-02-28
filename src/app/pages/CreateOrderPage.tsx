import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Save, Eye, Send, Upload, MapPin, Clock, Calendar, Music,
  Image as ImageIcon, User, Mail, Phone, FileText, Sparkles,
  CreditCard, Lock, Timer, Globe, Plus, Trash2, Check,
  ExternalLink, QrCode, ChevronRight, ChevronDown, Monitor,
  Smartphone, Share2, AlertCircle, Info, X
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

// Types for our complex form
type EventType = "Wedding" | "Engagement" | "Birthday" | "Khitan" | "Corporate" | "Graduation" | "Others";
type EventStatus = "Draft" | "On Editing" | "Preview Sent" | "Approved" | "Published" | "Expired";

interface Schedule {
  id: string;
  type: string;
  date: string;
  startTime: string;
  endTime: string;
  timezone: string;
  venueName: string;
  address: string;
  mapsUrl: string;
  dressCode?: string;
  notes?: string;
}

interface BankAccount {
  id: string;
  name: string;
  bank: string;
  number: string;
}

export default function CreateOrderPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [saveStatus, setSaveStatus] = useState("All changes saved");

  // Advanced Form State
  const [formData, setFormData] = useState({
    // Section 1: Basic Info
    category: "Wedding" as EventType,
    title: "",
    subtitle: "",
    slug: "",
    status: "Draft" as EventStatus,

    // Section 2: Host Info
    host: {
      groom: { fullName: "", nickname: "", fatherName: "", motherName: "", instagram: "" },
      bride: { fullName: "", nickname: "", fatherName: "", motherName: "", instagram: "" },
      hostName: "",
      parentName: "",
      companyName: "",
    },

    // Section 3: Schedules
    schedules: [
      {
        id: "1",
        type: "Akad Nikah",
        date: "",
        startTime: "",
        endTime: "",
        timezone: "WIB (UTC+7)",
        venueName: "",
        address: "",
        mapsUrl: "",
        dressCode: "",
        notes: "",
      }
    ] as Schedule[],

    // Section 4: Location Settings
    locationSettings: {
      enableDirection: true,
      showParking: false,
      parkingInfo: "",
      showHealthProtocol: false,
      healthProtocol: "",
    },

    // Section 5: Media
    media: {
      coverImage: "",
      musicFile: "",
      gallery: [] as string[],
      videoUrl: "",
      preweddingUrl: "",
      autoplayMusic: true,
      backgroundAnimation: true,
    },

    // Section 6: Countdown
    countdown: {
      enabled: true,
      targetScheduleId: "1",
      customLabel: "Countdown to Event",
    },

    // Section 7: RSVP
    rsvp: {
      enabled: true,
      maxGuests: 1000,
      allowPlusOne: false,
      deadline: "",
      waNumber: "",
      emailNotify: "",
    },

    // Section 8: Digital Envelope
    gift: {
      enabled: true,
      bankAccounts: [
        { id: "1", name: "", bank: "", number: "" }
      ] as BankAccount[],
      ewallets: { ovo: "", dana: "", gopay: "" },
      qrisUrl: "",
      requireProof: true,
    },

    // Section 9: Access Control
    access: {
      type: "Public",
      password: "",
      personalizedLink: false,
      allowDownloadPdf: true,
      expiredDate: "",
    }
  });

  // Auto-generate slug from title
  useEffect(() => {
    if (formData.title) {
      const generatedSlug = formData.title
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        + ".yourbrand.com";
      setFormData(prev => ({ ...prev, slug: generatedSlug }));
      setSaveStatus("Saving...");
      setTimeout(() => setSaveStatus("All changes saved"), 1000);
    }
  }, [formData.title]);

  const handleSave = (type: 'draft' | 'preview' | 'publish') => {
    if (type === 'publish') {
      alert('Order published successfully!');
      navigate('/publish');
    } else if (type === 'preview') {
      navigate('/orders/001/preview');
    } else {
      setSaveStatus("Saving draft...");
      setTimeout(() => setSaveStatus("Draft saved successfully!"), 800);
    }
  };

  const addSchedule = () => {
    const newSchedule: Schedule = {
      id: Date.now().toString(),
      type: "Resepsi",
      date: "",
      startTime: "",
      endTime: "",
      timezone: "WIB (UTC+7)",
      venueName: "",
      address: "",
      mapsUrl: "",
    };
    setFormData({ ...formData, schedules: [...formData.schedules, newSchedule] });
  };

  const removeSchedule = (id: string) => {
    if (formData.schedules.length > 1) {
      setFormData({ ...formData, schedules: formData.schedules.filter(s => s.id !== id) });
    }
  };

  const addBankAccount = () => {
    const newBank: BankAccount = { id: Date.now().toString(), name: "", bank: "", number: "" };
    setFormData({
      ...formData,
      gift: { ...formData.gift, bankAccounts: [...formData.gift.bankAccounts, newBank] }
    });
  };

  const steps = [
    { id: 1, label: "Basic & Host", icon: FileText },
    { id: 2, label: "Schedule", icon: Calendar },
    { id: 3, label: "Media", icon: ImageIcon },
    { id: 4, label: "RSVP", icon: Mail },
    { id: 5, label: "Gift & Access", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24">
      {/* Top Navigation & Progress */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <Sparkles className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Digital Invitation Builder</h1>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Order Management • v2.4</p>
              </div>
            </div>

            {/* Step Progress */}
            <div className="flex items-center gap-1 md:gap-4 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              {steps.map((step) => {
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;

                return (
                  <div key={step.id} className="flex items-center">
                    <button
                      onClick={() => setCurrentStep(step.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${isActive
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                          : isCompleted
                            ? "bg-indigo-50 text-indigo-600"
                            : "bg-gray-50 text-gray-500 border border-transparent hover:border-gray-200"
                        }`}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${isActive ? "bg-white text-indigo-600" : isCompleted ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-600"
                        }`}>
                        {isCompleted ? <Check className="w-3 h-3" /> : step.id}
                      </div>
                      <span className="text-sm font-medium">{step.label}</span>
                    </button>
                    {step.id < 5 && (
                      <ChevronRight className="w-4 h-4 text-gray-300 mx-1 hidden md:block" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-gray-400 uppercase">Current Status</span>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{formData.status}</span>
              </div>
              <button
                onClick={() => handleSave('publish')}
                className="flex items-center gap-2 px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span className="text-sm font-medium">Publish Now</span>
              </button>
            </div>
          </div>

          {/* Progress Bar Line */}
          <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-700 ease-out"
              style={{ width: `${(currentStep / 5) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Main Form Area */}
          <div className="lg:col-span-8 space-y-8">

            {/* STEP 1: BASIC & HOST INFO */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                {/* Section 1: Basic Info */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-indigo-600" />
                      </div>
                      <h3 className="font-bold text-gray-900">Event Basic Information</h3>
                    </div>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Event Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as EventType })}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all outline-none text-sm"
                      >
                        <option value="Wedding">Wedding</option>
                        <option value="Engagement">Engagement</option>
                        <option value="Birthday">Birthday</option>
                        <option value="Khitan">Khitan</option>
                        <option value="Corporate">Corporate Event</option>
                        <option value="Graduation">Graduation</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Event Title</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. The Wedding of Firman & Aulia"
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all outline-none text-sm"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-semibold text-gray-700">Tagline / Subtitle (Optional)</label>
                      <input
                        type="text"
                        value={formData.subtitle}
                        onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                        placeholder="e.g. Together in Love and Harmony"
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all outline-none text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Event Slug (Auto-generated)</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.slug}
                          readOnly
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-400 text-sm font-medium"
                        />
                        <Globe className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Publish Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as EventStatus })}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all outline-none text-sm"
                      >
                        <option value="Draft">Draft</option>
                        <option value="On Editing">On Editing</option>
                        <option value="Published">Published</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 2: Host Info */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center">
                      <User className="w-4 h-4 text-rose-600" />
                    </div>
                    <h3 className="font-bold text-gray-900">Host / Person Information</h3>
                  </div>

                  <div className="p-6">
                    {formData.category === "Wedding" ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Groom */}
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm shadow-blue-200" />
                            <h4 className="font-bold text-gray-900">Groom Information</h4>
                          </div>
                          <div className="space-y-4">
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-gray-400 uppercase">Full Name</label>
                              <input type="text" placeholder="Groom's Full Name" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-gray-400 uppercase">Nickname</label>
                              <input type="text" placeholder="Nickname" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase">Father's Name</label>
                                <input type="text" placeholder="Father's Name" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase">Mother's Name</label>
                                <input type="text" placeholder="Mother's Name" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-gray-400 uppercase">Instagram</label>
                              <div className="relative">
                                <span className="absolute left-3 top-3 text-gray-400 text-sm">@</span>
                                <input type="text" placeholder="username" className="w-full pl-8 pr-4 py-2.5 border rounded-xl text-sm" />
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Bride */}
                        <div className="space-y-6 md:border-l md:pl-10 border-gray-100">
                          <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-pink-500 shadow-sm shadow-pink-200" />
                            <h4 className="font-bold text-gray-900">Bride Information</h4>
                          </div>
                          <div className="space-y-4">
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-gray-400 uppercase">Full Name</label>
                              <input type="text" placeholder="Bride's Full Name" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-gray-400 uppercase">Nickname</label>
                              <input type="text" placeholder="Nickname" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase">Father's Name</label>
                                <input type="text" placeholder="Father's Name" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase">Mother's Name</label>
                                <input type="text" placeholder="Mother's Name" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-gray-400 uppercase">Instagram</label>
                              <div className="relative">
                                <span className="absolute left-3 top-3 text-gray-400 text-sm">@</span>
                                <input type="text" placeholder="username" className="w-full pl-8 pr-4 py-2.5 border rounded-xl text-sm" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Host Name</label>
                          <input type="text" placeholder="e.g. John Doe" className="w-full px-4 py-3 border rounded-xl text-sm" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Parent / Guardian Name</label>
                          <input type="text" placeholder="e.g. Robert Smith" className="w-full px-4 py-3 border rounded-xl text-sm" />
                        </div>
                        {formData.category === "Corporate" && (
                          <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-semibold text-gray-700">Company Name</label>
                            <input type="text" placeholder="e.g. Acme Corporation" className="w-full px-4 py-3 border rounded-xl text-sm" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: SCHEDULE & LOCATION */}
            {currentStep === 2 && (
              <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-lg flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    Event Schedules
                  </h3>
                  <button
                    onClick={addSchedule}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-100 transition-all border border-indigo-100"
                  >
                    <Plus className="w-4 h-4" />
                    Add Another Schedule
                  </button>
                </div>

                {formData.schedules.map((schedule, idx) => (
                  <div key={schedule.id} className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden group">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                      <input
                        type="text"
                        value={schedule.type}
                        onChange={(e) => {
                          const updated = [...formData.schedules];
                          updated[idx].type = e.target.value;
                          setFormData({ ...formData, schedules: updated });
                        }}
                        className="bg-transparent border-none font-bold text-gray-900 focus:ring-0 p-0 text-sm"
                      />
                      {formData.schedules.length > 1 && (
                        <button onClick={() => removeSchedule(schedule.id)} className="p-1.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Date</label>
                        <input type="date" value={schedule.date} onChange={(e) => {
                          const updated = [...formData.schedules];
                          updated[idx].date = e.target.value;
                          setFormData({ ...formData, schedules: updated })
                        }} className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Start Time</label>
                        <input type="time" value={schedule.startTime} onChange={(e) => {
                          const updated = [...formData.schedules];
                          updated[idx].startTime = e.target.value;
                          setFormData({ ...formData, schedules: updated })
                        }} className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Timezone</label>
                        <select value={schedule.timezone} onChange={(e) => {
                          const updated = [...formData.schedules];
                          updated[idx].timezone = e.target.value;
                          setFormData({ ...formData, schedules: updated })
                        }} className="w-full px-4 py-2.5 border rounded-xl text-sm">
                          <option>WIB (UTC+7)</option>
                          <option>WITA (UTC+8)</option>
                          <option>WIT (UTC+9)</option>
                        </select>
                      </div>
                      <div className="space-y-1 md:col-span-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Venue Name</label>
                        <input type="text" placeholder="e.g. Grand Ballroom" value={schedule.venueName} onChange={(e) => {
                          const updated = [...formData.schedules];
                          updated[idx].venueName = e.target.value;
                          setFormData({ ...formData, schedules: updated })
                        }} className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Dress Code</label>
                        <input type="text" placeholder="e.g. Batik / Formal" value={schedule.dressCode} onChange={(e) => {
                          const updated = [...formData.schedules];
                          updated[idx].dressCode = e.target.value;
                          setFormData({ ...formData, schedules: updated })
                        }} className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                      </div>
                      <div className="md:col-span-3 space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Address Details</label>
                        <textarea rows={2} value={schedule.address} onChange={(e) => {
                          const updated = [...formData.schedules];
                          updated[idx].address = e.target.value;
                          setFormData({ ...formData, schedules: updated })
                        }} className="w-full px-4 py-2.5 border rounded-xl text-sm resize-none" placeholder="Enter complete address..." />
                      </div>
                      <div className="md:col-span-3 space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase text-indigo-600">Google Maps URL</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <input type="url" value={schedule.mapsUrl} onChange={(e) => {
                            const updated = [...formData.schedules];
                            updated[idx].mapsUrl = e.target.value;
                            setFormData({ ...formData, schedules: updated })
                          }} className="w-full pl-10 pr-4 py-2.5 border border-indigo-100 rounded-xl text-sm" placeholder="https://maps.google.com/..." />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-bold text-gray-900">Location Display Settings</h3>
                  </div>
                  <div className="p-6 space-y-4">
                    {[
                      { label: "Direction Button", key: "enableDirection", desc: "Add 'Get Directions' button linking to Maps" },
                      { label: "Parking Info", key: "showParking", desc: "Show detailed parking instructions" },
                      { label: "Health Protocol", key: "showHealthProtocol", desc: "Show COVID-19 safety measures" }
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                        <div>
                          <p className="font-bold text-gray-800 text-sm">{item.label}</p>
                          <p className="text-xs text-gray-400">{item.desc}</p>
                        </div>
                        <button
                          onClick={() => setFormData({ ...formData, locationSettings: { ...formData.locationSettings, [item.key]: !formData.locationSettings[item.key as keyof typeof formData.locationSettings] } })}
                          className={`w-11 h-6 rounded-full transition-all relative ${formData.locationSettings[item.key as keyof typeof formData.locationSettings] ? "bg-indigo-600" : "bg-gray-200"}`}
                        >
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.locationSettings[item.key as keyof typeof formData.locationSettings] ? "right-1" : "left-1"}`} />
                        </button>
                      </div>
                    ))}
                    {formData.locationSettings.showParking && (
                      <div className="pt-2 animate-in slide-in-from-top-2 duration-300">
                        <textarea
                          value={formData.locationSettings.parkingInfo}
                          onChange={(e) => setFormData({ ...formData, locationSettings: { ...formData.locationSettings, parkingInfo: e.target.value } })}
                          className="w-full px-4 py-3 border border-indigo-50 rounded-2xl text-sm bg-indigo-50/20"
                          placeholder="e.g. Free parking for guests at Basement 1..."
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: MEDIA & VISUAL */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
                    <ImageIcon className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-bold text-gray-900">Media Assets</h3>
                  </div>
                  <div className="p-8 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Cover Image</label>
                        <div className="aspect-video rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center hover:bg-white hover:border-indigo-300 transition-all group cursor-pointer">
                          <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 mb-2 group-hover:scale-110 transition-transform">
                            <Upload className="w-5 h-5" />
                          </div>
                          <p className="text-xs font-bold text-gray-600">Drop your cover here</p>
                          <p className="text-[10px] text-gray-400 mt-1">PNG, JPG up to 10MB</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Background Music</label>
                        <div className="aspect-video rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center hover:bg-white hover:border-indigo-300 transition-all group cursor-pointer">
                          <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 mb-2 group-hover:scale-110 transition-transform">
                            <Music className="w-5 h-5" />
                          </div>
                          <p className="text-xs font-bold text-gray-600">Upload soundtrack</p>
                          <p className="text-[10px] text-gray-400 mt-1">MP3 format recommended</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-900 text-sm">Gallery Upload</h4>
                        <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">0 / 20 Images</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
                        <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all cursor-pointer">
                          <Plus className="w-5 h-5 mb-1" />
                          <span className="text-[10px] font-bold">Upload</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-6 border-t">
                      <label className="text-sm font-bold text-gray-700">Video Embed link (YouTube/Vimeo)</label>
                      <input
                        type="url"
                        value={formData.media.videoUrl}
                        onChange={(e) => setFormData({ ...formData, media: { ...formData.media, videoUrl: e.target.value } })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-100 outline-none"
                        placeholder="https://www.youtube.com/watch?v=..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                        <div>
                          <p className="text-sm font-bold text-gray-900">Autoplay Music</p>
                          <p className="text-[10px] text-gray-400">Play music on load</p>
                        </div>
                        <button
                          onClick={() => setFormData({ ...formData, media: { ...formData.media, autoplayMusic: !formData.media.autoplayMusic } })}
                          className={`w-10 h-5 rounded-full relative transition-all ${formData.media.autoplayMusic ? "bg-indigo-600" : "bg-gray-300"}`}
                        >
                          <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${formData.media.autoplayMusic ? "right-1" : "left-1"}`} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                        <div>
                          <p className="text-sm font-bold text-gray-900">Floating Particles</p>
                          <p className="text-[10px] text-gray-400">Add subtle background effect</p>
                        </div>
                        <button
                          onClick={() => setFormData({ ...formData, media: { ...formData.media, backgroundAnimation: !formData.media.backgroundAnimation } })}
                          className={`w-10 h-5 rounded-full relative transition-all ${formData.media.backgroundAnimation ? "bg-indigo-600" : "bg-gray-300"}`}
                        >
                          <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${formData.media.backgroundAnimation ? "right-1" : "left-1"}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: RSVP & COUNTDOWN */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-indigo-600" />
                      <h3 className="font-bold text-gray-900">RSVP Configuration</h3>
                    </div>
                    <button
                      onClick={() => setFormData({ ...formData, rsvp: { ...formData.rsvp, enabled: !formData.rsvp.enabled } })}
                      className={`w-12 h-6 rounded-full relative transition-all ${formData.rsvp.enabled ? "bg-indigo-600" : "bg-gray-300"}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.rsvp.enabled ? "right-1" : "left-1"}`} />
                    </button>
                  </div>
                  <div className={`p-8 space-y-6 transition-opacity ${formData.rsvp.enabled ? "opacity-100" : "opacity-30 pointer-events-none"}`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Max Guest Limit</label>
                        <input type="number" placeholder="No limit" className="w-full px-4 py-3 border rounded-2xl text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">RSVP Deadline</label>
                        <input type="date" className="w-full px-4 py-3 border rounded-2xl text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">WhatsApp Notification</label>
                        <input type="tel" placeholder="+62..." className="w-full px-4 py-3 border rounded-2xl text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Confirmation Type</label>
                        <select className="w-full px-4 py-3 border rounded-2xl text-sm">
                          <option>Yes/No only</option>
                          <option>Include Guest Count</option>
                          <option>Include Wishes/Text</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
                    <Timer className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-bold text-gray-900">Countdown Timer</h3>
                  </div>
                  <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Target Schedule</label>
                      <select className="w-full px-4 py-3 border rounded-2xl text-sm">
                        {formData.schedules.map((s, i) => (
                          <option key={s.id} value={s.id}>{s.type} (Schedule #{i + 1})</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Display Label</label>
                      <input type="text" placeholder="Days until the big day" className="w-full px-4 py-3 border rounded-2xl text-sm" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: GIFT & ACCESS */}
            {currentStep === 5 && (
              <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-indigo-600" />
                      <h3 className="font-bold text-gray-900">Digital Envelope</h3>
                    </div>
                    <button onClick={addBankAccount} className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-all">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-8 space-y-8">
                    {formData.gift.bankAccounts.map((bank, i) => (
                      <div key={bank.id} className="p-6 bg-gray-50 rounded-3xl space-y-4 relative group">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Account #{i + 1}</span>
                          <Trash2 className="w-4 h-4 text-gray-300 hover:text-rose-500 cursor-pointer transition-all" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="text" placeholder="Bank Name" className="px-4 py-2 border rounded-xl text-sm" />
                          <input type="text" placeholder="Account Number" className="px-4 py-2 border rounded-xl text-sm" />
                          <input type="text" placeholder="Account Holder Name" className="md:col-span-2 px-4 py-2 border rounded-xl text-sm" />
                        </div>
                      </div>
                    ))}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t font-semibold">
                      <div className="space-y-2">
                        <label className="text-sm text-gray-700">QRIS Image</label>
                        <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center text-gray-400">
                          <QrCode className="w-10 h-10 mb-2 opacity-30" />
                          <span className="text-[10px]">Add QR Code</span>
                        </div>
                      </div>
                      <div className="md:col-span-2 space-y-4">
                        <div className="space-y-1">
                          <label className="text-xs text-gray-500">DANA Number</label>
                          <input type="text" className="w-full px-4 py-2.5 border rounded-xl text-sm" placeholder="+62..." />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-gray-500">GoPay Number</label>
                          <input type="text" className="w-full px-4 py-2.5 border rounded-xl text-sm" placeholder="+62..." />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-xl">
                          <span className="text-xs text-indigo-700 font-bold">Require Proof Upload?</span>
                          <button className="w-10 h-5 bg-indigo-600 rounded-full relative">
                            <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
                    <Lock className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-bold text-gray-900">Privacy & Access</h3>
                  </div>
                  <div className="p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { id: 'public', label: 'Public Link', icon: Globe, desc: 'Anyone with link' },
                        { id: 'private', label: 'Private (PWD)', icon: Lock, desc: 'Restricted access' },
                        { id: 'personalized', label: 'Personalized', icon: User, desc: 'Unique for guests' }
                      ].map(opt => (
                        <button
                          key={opt.id}
                          onClick={() => setFormData({ ...formData, access: { ...formData.access, type: opt.label } })}
                          className={`p-5 rounded-2xl border-2 text-left transition-all ${formData.access.type === opt.label ? "border-indigo-600 bg-indigo-50" : "border-gray-100 hover:border-gray-200"}`}
                        >
                          <opt.icon className={`w-6 h-6 mb-3 ${formData.access.type === opt.label ? "text-indigo-600" : "text-gray-400"}`} />
                          <p className="font-bold text-gray-900 text-sm">{opt.label}</p>
                          <p className="text-[10px] text-gray-400">{opt.desc}</p>
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-8 border-t">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-50 rounded-2xl">
                          <Sparkles className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-sm">Download PDF Invitation</h4>
                          <p className="text-xs text-gray-400">Allow guests to save as a document</p>
                        </div>
                      </div>
                      <button className="w-12 h-6 bg-indigo-600 rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Controls */}
            <div className="flex items-center justify-between pt-10">
              <button
                disabled={currentStep === 1}
                onClick={() => setCurrentStep(prev => prev - 1)}
                className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${currentStep === 1 ? "text-gray-200 pointer-events-none" : "text-gray-600 bg-white border border-gray-200 hover:bg-gray-50"
                  }`}
              >
                <ChevronDown className="w-4 h-4 rotate-90" />
                Previous
              </button>

              {currentStep < 5 ? (
                <button
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  className="px-10 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-2"
                >
                  Save & Continue
                  <ChevronDown className="w-4 h-4 -rotate-90" />
                </button>
              ) : (
                <button
                  onClick={() => handleSave('publish')}
                  className="px-12 py-3 bg-emerald-600 text-white rounded-2xl font-bold text-sm hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Review & Finish
                </button>
              )}
            </div>
          </div>

          {/* Right Sidebar - Dynamic Preview */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-[100px] space-y-6">

              {/* Visual Mockup */}
              <div className="bg-white rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/50 overflow-hidden group">
                <div className="p-4 border-b border-gray-50 flex items-center justify-between bg-white">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Mobile Preview</span>
                </div>
                <div className="relative aspect-[9/16] bg-indigo-950 overflow-hidden">
                  {/* Abstract Background Design */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-400 rounded-full blur-[100px] -mr-32 -mt-32" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-400 rounded-full blur-[100px] -ml-32 -mb-32" />
                  </div>

                  {/* Content Mockup */}
                  <div className="absolute inset-x-8 top-20 text-center text-white z-10">
                    <Sparkles className="w-8 h-8 text-indigo-300 mx-auto mb-6 opacity-50" />
                    <p className="text-[10px] uppercase tracking-[6px] text-indigo-200 mb-4">You are Invited to</p>
                    <h2 className="text-3xl font-serif text-white mb-6 leading-tight">
                      {formData.title || "Your Event Title"}
                    </h2>
                    <div className="w-16 h-px bg-white/20 mx-auto mb-6" />
                    <p className="text-xs italic text-indigo-100/60 leading-relaxed px-4">
                      "{formData.subtitle || "A beautiful celebration begins with love..."}"
                    </p>
                  </div>

                  {/* Phone Controls Mockup */}
                  <div className="absolute bottom-10 inset-x-8 z-10">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-[10px] text-indigo-200 font-bold uppercase">When</p>
                          <p className="text-xs text-white font-medium">Saturday, May 14, 2026</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-[10px] text-rose-200 font-bold uppercase">Where</p>
                          <p className="text-xs text-white font-medium truncate">Mulia Hotel Ballroom</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mock UI Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 z-20">
                    <button className="px-6 py-2 bg-white text-indigo-600 rounded-full font-bold text-xs shadow-xl flex items-center gap-2 hover:scale-105 transition-transform">
                      <Eye className="w-4 h-4" /> Full Preview
                    </button>
                    <div className="flex gap-2">
                      <button className="p-2 bg-indigo-600 text-white rounded-full"><Smartphone className="w-4 h-4" /></button>
                      <button className="p-2 bg-white/20 text-white rounded-full backdrop-blur-sm"><Monitor className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
                <h4 className="font-bold text-gray-900 text-sm mb-4">Order Insight</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-gray-50 p-3 rounded-2xl">
                    <div className="flex items-center gap-2">
                      <Info className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-bold text-gray-600">Completion</span>
                    </div>
                    <span className="text-sm font-bold text-indigo-600">{(currentStep / 5) * 100}%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs px-2">
                    <span className="text-gray-400">Total Schedules</span>
                    <span className="font-bold text-gray-800">{formData.schedules.length} Events</span>
                  </div>
                  <div className="flex justify-between items-center text-xs px-2">
                    <span className="text-gray-400">RSVP System</span>
                    <span className={`font-bold ${formData.rsvp.enabled ? "text-emerald-500" : "text-amber-500"}`}>
                      {formData.rsvp.enabled ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="fixed bottom-8 right-8 bg-white border border-gray-100 rounded-full px-6 py-3 shadow-2xl flex items-center gap-3 z-50">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-gray-700">{saveStatus}</span>
                <div className="w-px h-4 bg-gray-100 mx-1" />
                <button onClick={() => setFormData({ ...formData, title: formData.title })} className="text-indigo-600 hover:text-indigo-700"><Save className="w-4 h-4" /></button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
