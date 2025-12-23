import { Brain , Facebook, Linkedin, Mail, Twitter } from "lucide-react";
import FooterColumn from "../../Ui/FooterColumn";

const Footer = () => {
  return (
    <footer className=" text-gray-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto m-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 sm:gap-10 lg:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-xl md:text-2xl lg:text-3xl font-bold cursor-pointer">
              <Brain className="text-blue-400 lg:h-8 lg:w-8 font-bold "/>
              <span className="text-white ">M.</span>
              <span className="text-blue-400 ">3BKAREEM</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed max-w-sm">
              Transform your workflow with AI-powered tools and automation.
              Built for modern teams.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-10">
              {[<Twitter />, <Linkedin />, <Mail />, <Facebook />].map((icon) => (
                <a key={icon} href="#" className=" w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition text-sm text-white">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <FooterColumn
            title="Product"
            links={["Features", "Pricing", "Security", "Roadmap", "Changelog"]}
          />
          <FooterColumn
            title="Company"
            links={["About", "Blog", "Careers", "Press", "Partners"]}
          />
          <FooterColumn
            title="Resources"
            links={[
              "Documentation",
              "Help Center",
              "Community",
              "API Reference",
              "Status",
            ]}
          />
          <FooterColumn
            title="Legal"
            links={[
              "Privacy",
              "Terms",
              "Cookie Policy",
              "Licenses",
              "Compliance",
            ]}
          />
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row items-center justify-between text-sm">
          <span>© 2025 M.3BKAREEM. All rights reserved.</span>
          <div className="flex flex-wrap gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};



export default Footer;
