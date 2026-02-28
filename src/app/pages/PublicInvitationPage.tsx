import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Calendar, Clock, MapPin, Heart, ChevronDown, Gift } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function PublicInvitationPage() {
  const { subdomain } = useParams();
  const [showInvitation, setShowInvitation] = useState(false);
  const [rsvpData, setRsvpData] = useState({
    name: "",
    attendance: "yes",
    guestCount: "1",
    message: "",
  });
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Countdown timer
  useEffect(() => {
    const eventDate = new Date("2026-06-15T16:00:00").getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;
      
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your RSVP! We look forward to celebrating with you.");
  };

  const scrollToSection = (id: string) => {
    setShowInvitation(true);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Cover Section */}
      {!showInvitation ? (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen relative flex flex-col items-center justify-center text-center px-6"
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1769540209420-f137f98194e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHdlZGRpbmclMjBjb3VwbGUlMjBvdXRkb29yJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzIyNTIxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Wedding Cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
          </div>

          {/* Content */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="relative z-10 max-w-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              <Heart className="w-16 h-16 mx-auto mb-8 text-white" />
            </motion.div>
            
            <h1
              className="text-6xl sm:text-7xl md:text-8xl mb-4 text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Sarah
            </h1>
            <div className="text-4xl sm:text-5xl mb-4 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              &
            </div>
            <h1
              className="text-6xl sm:text-7xl md:text-8xl mb-12 text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Michael
            </h1>

            <p className="text-lg sm:text-xl text-white/90 mb-12 leading-relaxed max-w-lg mx-auto">
              Together with our families, we invite you to celebrate our wedding
            </p>

            <motion.button
              onClick={() => setShowInvitation(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 rounded-full text-white font-medium shadow-2xl hover:shadow-3xl transition-all text-lg"
              style={{ background: "var(--gold)" }}
            >
              Open Invitation
            </motion.button>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mt-16"
            >
              <ChevronDown className="w-8 h-8 mx-auto text-white/60" />
            </motion.div>
          </motion.div>
        </motion.section>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full"
        >
          {/* Header Section */}
          <section className="relative py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" }}
              >
                <Heart className="w-12 h-12 mx-auto mb-6" style={{ color: "var(--gold)" }} />
              </motion.div>
              
              <h1
                className="text-5xl sm:text-6xl md:text-7xl mb-3"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}
              >
                Sarah & Michael
              </h1>
              
              <p className="text-xl text-gray-600 mb-8">
                June 15, 2026
              </p>

              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Together with our families, we invite you to celebrate our wedding and share in the joy of our union
              </p>
            </div>
          </section>

          {/* Event Details Section */}
          <section id="details" className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-6">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2
                  className="text-4xl sm:text-5xl mb-4"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}
                >
                  When & Where
                </h2>
                <div className="w-24 h-1 mx-auto rounded-full" style={{ background: "var(--gold)" }} />
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ background: "var(--gold)" }}>
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-medium mb-3 text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Wedding Date
                  </h3>
                  <p className="text-lg text-gray-700 mb-2">Sunday, June 15, 2026</p>
                  <div className="flex items-center justify-center gap-2 text-gray-600">
                    <Clock className="w-5 h-5" />
                    <span>4:00 PM - 10:00 PM</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ background: "var(--gold)" }}>
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-medium mb-3 text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Venue
                  </h3>
                  <p className="text-lg text-gray-700 mb-4">
                    The Grand Ballroom<br />
                    123 Main Street<br />
                    New York, NY 10001
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium hover:opacity-90 transition-all"
                    style={{ background: "var(--gold)" }}
                  >
                    <MapPin className="w-4 h-4" />
                    Open in Maps
                  </a>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Countdown Section */}
          <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
            <div className="max-w-4xl mx-auto px-6">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h2
                  className="text-4xl sm:text-5xl mb-4"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}
                >
                  Counting Down
                </h2>
                <div className="w-24 h-1 mx-auto mb-12 rounded-full" style={{ background: "var(--gold)" }} />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  {[
                    { value: timeLeft.days, label: "Days" },
                    { value: timeLeft.hours, label: "Hours" },
                    { value: timeLeft.minutes, label: "Minutes" },
                    { value: timeLeft.seconds, label: "Seconds" },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-2xl p-6 shadow-lg"
                    >
                      <div className="text-5xl font-bold mb-2" style={{ color: "var(--gold)" }}>
                        {String(item.value).padStart(2, "0")}
                      </div>
                      <div className="text-sm text-gray-600 uppercase tracking-wider">
                        {item.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Gallery Section */}
          <section id="gallery" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2
                  className="text-4xl sm:text-5xl mb-4"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}
                >
                  Our Moments
                </h2>
                <div className="w-24 h-1 mx-auto rounded-full" style={{ background: "var(--gold)" }} />
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  "https://images.unsplash.com/photo-1726751151542-1c578a3b68ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwcG9ydHJhaXQlMjBsb3ZlfGVufDF8fHx8MTc3MjI1MjE4MHww&ixlib=rb-4.1.0&q=80&w=1080",
                  "https://images.unsplash.com/photo-1759730840961-09faa5731a3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMHZlbnVlJTIwYmFsbHJvb218ZW58MXx8fHwxNzcyMTkyNjczfDA&ixlib=rb-4.1.0&q=80&w=1080",
                  "https://images.unsplash.com/photo-1757589227072-0dd17af42433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBkZWNvcmF0aW9uJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NzIyMTQxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
                  "https://images.unsplash.com/photo-1769540209420-f137f98194e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHdlZGRpbmclMjBjb3VwbGUlMjBvdXRkb29yJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzIyNTIxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
                  "https://images.unsplash.com/photo-1726751151542-1c578a3b68ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwcG9ydHJhaXQlMjBsb3ZlfGVufDF8fHx8MTc3MjI1MjE4MHww&ixlib=rb-4.1.0&q=80&w=1080",
                  "https://images.unsplash.com/photo-1757589227072-0dd17af42433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBkZWNvcmF0aW9uJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NzIyMTQxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
                ].map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="aspect-square rounded-2xl overflow-hidden shadow-lg cursor-pointer"
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`Gallery ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Love Story Timeline */}
          <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
            <div className="max-w-4xl mx-auto px-6">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2
                  className="text-4xl sm:text-5xl mb-4"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}
                >
                  Our Love Story
                </h2>
                <div className="w-24 h-1 mx-auto rounded-full" style={{ background: "var(--gold)" }} />
              </motion.div>

              <div className="space-y-12">
                {[
                  {
                    year: "2020",
                    title: "First Met",
                    description: "We met at a mutual friend's party and instantly connected over our shared love for adventure and travel.",
                  },
                  {
                    year: "2022",
                    title: "First Date",
                    description: "Our first official date was at a cozy Italian restaurant, where we talked for hours and lost track of time.",
                  },
                  {
                    year: "2024",
                    title: "The Proposal",
                    description: "Michael proposed during a sunset walk on the beach, our favorite place to spend time together.",
                  },
                  {
                    year: "2026",
                    title: "Wedding Day",
                    description: "And now, we're ready to say 'I do' surrounded by our loved ones.",
                  },
                ].map((story, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-6"
                  >
                    <div
                      className="flex-shrink-0 w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                      style={{ background: "var(--gold)", fontFamily: "'Playfair Display', serif" }}
                    >
                      {story.year}
                    </div>
                    <div className="flex-1 bg-white rounded-2xl p-6 shadow-md">
                      <h3 className="text-2xl font-medium mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}>
                        {story.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{story.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* RSVP Section */}
          <section id="rsvp" className="py-20 bg-white">
            <div className="max-w-2xl mx-auto px-6">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2
                  className="text-4xl sm:text-5xl mb-4"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}
                >
                  RSVP
                </h2>
                <div className="w-24 h-1 mx-auto mb-6 rounded-full" style={{ background: "var(--gold)" }} />
                <p className="text-lg text-gray-600">
                  Kindly respond by May 15, 2026
                </p>
              </motion.div>

              <motion.form
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                onSubmit={handleRSVP}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 space-y-6"
              >
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={rsvpData.name}
                    onChange={(e) => setRsvpData({ ...rsvpData, name: e.target.value })}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                    style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Will you attend? <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setRsvpData({ ...rsvpData, attendance: "yes" })}
                      className={`px-6 py-4 rounded-xl font-medium transition-all ${
                        rsvpData.attendance === "yes"
                          ? "text-white shadow-lg"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                      style={rsvpData.attendance === "yes" ? { background: "var(--gold)" } : {}}
                    >
                      ✓ Yes, I'll be there
                    </button>
                    <button
                      type="button"
                      onClick={() => setRsvpData({ ...rsvpData, attendance: "no" })}
                      className={`px-6 py-4 rounded-xl font-medium transition-all ${
                        rsvpData.attendance === "no"
                          ? "text-white shadow-lg"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                      style={rsvpData.attendance === "no" ? { background: "#6B7280" } : {}}
                    >
                      ✗ Sorry, can't make it
                    </button>
                  </div>
                </div>

                {rsvpData.attendance === "yes" && (
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Number of Guests
                    </label>
                    <select
                      value={rsvpData.guestCount}
                      onChange={(e) => setRsvpData({ ...rsvpData, guestCount: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0"
                      style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                    </select>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Message (Optional)
                  </label>
                  <textarea
                    value={rsvpData.message}
                    onChange={(e) => setRsvpData({ ...rsvpData, message: e.target.value })}
                    placeholder="Share your wishes or special requests..."
                    rows={4}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0 resize-none"
                    style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 rounded-xl text-white font-medium hover:opacity-90 transition-all shadow-lg text-lg"
                  style={{ background: "var(--gold)" }}
                >
                  Submit RSVP
                </button>
              </motion.form>
            </div>
          </section>

          {/* Digital Envelope Section */}
          <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
            <div className="max-w-2xl mx-auto px-6">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ background: "var(--gold)" }}>
                  <Gift className="w-10 h-10 text-white" />
                </div>
                <h2
                  className="text-4xl sm:text-5xl mb-4"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}
                >
                  Wedding Gift
                </h2>
                <div className="w-24 h-1 mx-auto mb-6 rounded-full" style={{ background: "var(--gold)" }} />
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Your presence at our wedding is the greatest gift of all. However, if you wish to honor us with a gift, a contribution toward our future would be greatly appreciated.
                </p>
                <button
                  className="px-10 py-4 rounded-full text-white font-medium hover:opacity-90 transition-all shadow-lg text-lg"
                  style={{ background: "var(--gold)" }}
                >
                  Send Gift
                </button>
              </motion.div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 py-12">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <Heart className="w-8 h-8 mx-auto mb-4" style={{ color: "var(--gold)" }} />
              <p className="text-gray-600 mb-2">
                Thank you for being part of our special day
              </p>
              <p
                className="text-3xl mb-4"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}
              >
                Sarah & Michael
              </p>
              <p className="text-sm text-gray-500">
                Powered by <span className="font-medium">InviteHub</span>
              </p>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}
