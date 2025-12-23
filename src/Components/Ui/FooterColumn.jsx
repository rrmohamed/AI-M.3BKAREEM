const FooterColumn = ({ title, links }) => (
  <div className="">
    <h4 className="text-white font-semibold mb-4 ">{title}</h4>
    <ul className="space-y-2 text-sm">
      {links.map((link) => (
        <li key={link}>
          <a href="#" className="hover:text-white transition">
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);
export default FooterColumn ;