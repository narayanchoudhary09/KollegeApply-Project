import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "", 
    email: "", 
    phone: "", state: "",
     course: "",
      intakeYear: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const indianStates = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry"];
  const courses = ["B.Tech in Computer Science","B.Tech in Information Technology", "B.Tech in Electronics & Communication", "B.Tech in Mechanical Engineering", "B.Tech in Civil Engineering", "B.Tech in Electrical Engineering", "MBA", "M.Tech", "Other"];
  const intakeYears = ["2025", "2026", "2027", "2028"];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone || !formData.state || !formData.course || !formData.intakeYear) {
      setMessage({ type: "error", text: "Please fill in all fields" });
      return;
    }
    if (!/^\d{10}$/.test(formData.phone)) {
      setMessage({ type: "error", text: "Please enter a valid 10-digit phone number" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setMessage({ type: "error", text: "Please enter a valid email address" });
      return;
    }

    setLoading(true);
    setMessage({ type: "", text: "" });

    // pipedream endpoint link to capture form submissions
    
    const response = await fetch("https://cffa684cea19035013380667a9966a95.m.pipedream.net", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setMessage({ type: "success", text: "Thank you! Your application has been submitted successfully." });
      setFormData({ fullName: "", email: "", phone: "", state: "", course: "", intakeYear: "" });
    } else {
      setMessage({ type: "error", text: "Submission failed. Please try again." });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-blue-300 to-green-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get Started Today</h1>
          <p className="text-lg md:text-xl text-blue-100">Fill out the form below and our admission experts will guide you</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold mb-1">Call Us</h3>
                        <p className="text-sm text-muted-foreground">Mon-Sat: 10:00 AM - 7:00 PM</p>
                        <p className="text-primary font-medium mt-2">+91 62xxxxxx80</p>
                        </div>
                        </div>
             </Card>
              <Card className="p-6">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><Mail className="w-6 h-6 text-primary" /></div>
                    <div>
                        <h3 className="font-semibold mb-1">Email Us</h3>
                        <p className="text-sm text-muted-foreground">We'll respond within 24 hours</p>
                        <p className="text-primary font-medium mt-2">info@kollegeapply.com</p></div></div>
                </Card>
              <Card className="p-6">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><MapPin className="w-6 h-6 text-primary" /></div>
                    <div><h3 className="font-semibold mb-1">Visit Us</h3>
                    <p className="text-sm text-muted-foreground">Gurugram, Haryana<br />India</p></div>
                    </div>
                </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">Application Form</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div><Label htmlFor="fullName">Full Name </Label><Input id="fullName" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder="Enter your full name" className="mt-1" /></div>
                    <div><Label htmlFor="email">Email </Label><Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Enter your email" className="mt-1" /></div>
                    <div><Label htmlFor="phone">Phone Number </Label><Input id="phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} placeholder="mobile number" maxLength={10} className="mt-1" /></div>
                    <div><Label htmlFor="state">State </Label><Select value={formData.state} onValueChange={(v) => setFormData({ ...formData, state: v })}><SelectTrigger className="mt-1"><SelectValue placeholder="Select your state" /></SelectTrigger><SelectContent>{indianStates.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></div>
                    <div><Label htmlFor="course">Course Interested </Label><Select value={formData.course} onValueChange={(v) => setFormData({ ...formData, course: v })}><SelectTrigger className="mt-1"><SelectValue placeholder="Select course" /></SelectTrigger><SelectContent>{courses.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select></div>
                    <div><Label htmlFor="intakeYear">Intake Year </Label><Select value={formData.intakeYear} onValueChange={(v) => setFormData({ ...formData, intakeYear: v })}><SelectTrigger className="mt-1"><SelectValue placeholder="Select admission year" /></SelectTrigger><SelectContent>{intakeYears.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent></Select></div>
                  </div>

                  {message.text && (
                    <div className={`p-4 rounded-lg border ${message.type === "success" ? "bg-green-50 text-green-800 border-green-200" : "bg-red-50 text-red-800 border-red-200"}`}>
                      {message.text}
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={loading}>
                    {loading ? "Submitting..." : <><Send className="w-4 h-4 mr-2" /> Submit Application</>}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;