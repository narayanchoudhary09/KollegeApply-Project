import { Link } from "react-router-dom";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-100 to-brown border-t mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">kollegeApply</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted partner in finding the perfect university. We help students make informed decisions about their higher education journey.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@kollegeapply.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 62xxxxxxx90</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Gurugram, Haryana, India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Universities</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/vit" className="text-muted-foreground hover:text-primary transition-colors">VIT University</Link></li>
              <li><Link to="/thapar" className="text-muted-foreground hover:text-primary transition-colors">Thapar University</Link></li>
            
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Admission Guide</a></li>
               <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Scholarship Info</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} kollegeApply. All rights reserved.</p>
          <p>Created by Narayan Choudhary</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;