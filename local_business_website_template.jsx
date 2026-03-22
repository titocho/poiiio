import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Website() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="flex justify-between items-center p-6 shadow bg-white">
        <h1 className="text-2xl font-bold">Your Business Name</h1>
        <Button>Get a Quote</Button>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
        <h2 className="text-4xl font-bold mb-4">Reliable Cleaning & Construction Services</h2>
        <p className="mb-6">We help homeowners and businesses get quality work done fast and affordably.</p>
        <Button className="bg-white text-blue-600">Call Now</Button>
      </section>

      {/* Services */}
      <section className="py-16 px-6 grid md:grid-cols-3 gap-6">
        {["House Cleaning", "Office Cleaning", "Construction Work"].map((service) => (
          <Card key={service}>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{service}</h3>
              <p>High-quality and professional {service.toLowerCase()} services you can trust.</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* About */}
      <section className="py-16 px-6 text-center bg-white">
        <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
        <p>We are experienced, reliable, and focused on delivering the best results for our clients.</p>
      </section>

      {/* Contact */}
      <section className="py-16 px-6 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <div className="space-y-4">
          <p className="flex justify-center items-center gap-2"><Phone size={18}/> (123) 456-7890</p>
          <p className="flex justify-center items-center gap-2"><Mail size={18}/> email@example.com</p>
          <p className="flex justify-center items-center gap-2"><MapPin size={18}/> Your City, State</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-6 bg-white text-sm">
        © {new Date().getFullYear()} Your Business Name. All rights reserved.
      </footer>
    </div>
  );
}
