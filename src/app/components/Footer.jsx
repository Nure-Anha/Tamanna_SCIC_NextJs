const Footer = () => {
  return (
    <footer
      className="mt-20"
      style={{ backgroundColor: "#0C7779" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-30 grid md:grid-cols-3 gap-8 text-white">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold mb-2">MyApp</h2>
          <p className="text-sm opacity-90">
            A simple Next.js application built for SCIC assignment.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#3BC1A8] cursor-pointer">Home</li>
            <li className="hover:text-[#3BC1A8] cursor-pointer">Items</li>
            <li className="hover:text-[#3BC1A8] cursor-pointer">Login</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-sm">Email: support@myapp.com</p>
          <p className="text-sm">Phone: +880 1234 567890</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="text-center text-sm py-4"
        style={{ backgroundColor: 'black' , color: 'white'}}
      >
        © 2026 MyApp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
