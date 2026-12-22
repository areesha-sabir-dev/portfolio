// All the text on the site lives here, so it can be changed without touching the layout.
import photo from "./assets/areesha.webp";
import dePos from "./assets/shots/de-pos.webp";
import deDashboard from "./assets/shots/de-dashboard.webp";
import deReports from "./assets/shots/de-reports.webp";
import deTables from "./assets/shots/de-tables.webp";
import deDelivery from "./assets/shots/de-delivery.webp";
import deTransactions from "./assets/shots/de-transactions.webp";
import glPlants from "./assets/shots/gl-plants.webp";
import glDetail from "./assets/shots/gl-detail.webp";
import glCart from "./assets/shots/gl-cart.webp";
import glSignup from "./assets/shots/gl-signup.webp";
import glMobile from "./assets/shots/gl-mobile.webp";
import certKics from "./assets/certificates/kics-internship-letter.webp";
import certAlgomative from "./assets/certificates/algomative-experience-letter.webp";
import certIsttaa from "./assets/certificates/isttaa-full-stack.webp";
import certIcosst from "./assets/certificates/icosst-2025.webp";

export const profile = {
  name: "Areesha Sabir",
  role: "Full-Stack Developer (MERN)",
  seeking: "Associate Software Engineer",
  location: "Lahore, Pakistan",
  email: "areeshasabir0325@gmail.com",
  github: "https://github.com/areesha-sabir-dev",
  linkedin: "https://www.linkedin.com/in/areesha-sabir-1424a4375",
  cv: "/Areesha-Sabir-CV.pdf",
  photo,
};

export const projects = [
  {
    id: "double-entry",
    name: "Double Entry System",
    tagline: "Accounting and point of sale for a restaurant",
    summary:
      "Staff take orders, the kitchen cooks them, and the accounting does itself. Every sale is written to a double-entry ledger, so the books always balance.",
    features: [
      "Point of sale for dine-in, takeaway and delivery, with live stock checks",
      "Kitchen screen, table status and delivery tracking that update in real time with Socket.IO",
      "Trial balance, profit and payables reports, with charts on the dashboard",
      "Owner and staff roles, JWT login, bcrypt passwords and rate limiting",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Chart.js", "Node.js", "Express", "Socket.IO", "MongoDB"],
    links: {
      code: "https://github.com/areesha-sabir-dev/double-entry-system",
      live: "https://double-entry-pos.vercel.app",
    },
    note: "Sign up with any email to look around.",
    code: {
      title: "How a sale reaches the books",
      why: "Every paid order is written to the ledger twice: Cash is debited and Sales is credited with the same amount. That is why the reports always balance.",
      file: "restaurantController.js",
      text: `// Records a sale in the ledger: Debit Cash, Credit Sales
const postSale = async (order, description) => {
  const cashAccount = await findOrCreateAccount(SYSTEM_ACCOUNTS.restaurantCash);
  const salesAccount = await findOrCreateAccount(SYSTEM_ACCOUNTS.restaurantSales);
  const amount = order.totalAmount;

  await Transaction.create({ account: cashAccount._id, type: "debit", amount, description });
  await postDebit(cashAccount, amount);
  await Transaction.create({ account: salesAccount._id, type: "credit", amount, description });
  await postCredit(salesAccount, amount);
};`,
    },
    shots: [
      { src: dePos, label: "Point of sale", alt: "Point of sale with the menu, live stock and an order for table 2" },
      { src: deDashboard, label: "Dashboard", alt: "Dashboard with money received, cash on hand and the last seven days of revenue" },
      { src: deReports, label: "Reports", alt: "Reports page with every sale's debit and credit, checked to balance" },
      { src: deTables, label: "Tables", alt: "Tables that are reserved, occupied and available" },
      { src: deDelivery, label: "Delivery", alt: "Delivery board with an order out for delivery" },
      { src: deTransactions, label: "Transactions", alt: "Transaction form in plain language next to past transactions" },
    ],
  },
  {
    id: "greenlife",
    name: "GreenLife Plant Shop",
    tagline: "An online store for house plants",
    summary:
      "Customers browse 45 plants, fill a cart and place an order. The shop answers their messages from inside the site.",
    features: [
      "Catalogue with photos, prices, descriptions and care tips for every plant",
      "A separate cart for each user, with prices and totals calculated on the server",
      "Contact inbox with an admin page to read, reply (in the site or by email) and delete messages",
      "Responsive layout for phones and desktops, deployed on Vercel with MongoDB Atlas",
    ],
    tech: ["React 19", "React Router", "Axios", "Node.js", "Express 5", "MongoDB", "JWT", "bcrypt"],
    links: {
      code: "https://github.com/areesha-sabir-dev/greenlife-plant-shop",
      live: "https://greenlife-shop-nine.vercel.app",
    },
    note: "Sign up with any email to try it.",
    code: {
      title: "How an order is kept honest",
      why: "The server works out the total from the customer's saved cart and the current prices. Nothing the browser sends is trusted, so nobody can change a price.",
      file: "server/index.js",
      text: `app.post("/api/orders", requireAuth, async (req, res) => {
  const items = await loadCart(req.user._id);
  if (items.length === 0) return res.status(400).json({ message: "Cart is empty" });

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = await Order.create({ userId: req.user._id, items, totalPrice });
  await Cart.deleteMany({ userId: req.user._id });

  res.status(201).json({ message: "Order placed successfully", order });
});`,
    },
    shots: [
      { src: glPlants, label: "Plants", alt: "Plants page with a grid of plant cards and prices" },
      { src: glDetail, label: "Plant details", alt: "Plant detail page with photo, price, care tip and Add to Cart button" },
      { src: glCart, label: "Cart", alt: "Cart with two plants and the total" },
      { src: glSignup, label: "Sign up", alt: "Signup page with password rules and a confirm password box" },
    ],
    phone: { src: glMobile, alt: "The plants page on a phone" },
  },
];

export const experience = [
  {
    icon: "code",
    role: "MERN Stack Developer Intern",
    org: "Al-Khawarizmi Institute of Computer Science (KICS), UET Lahore",
    dates: "Oct 2025 – Jul 2026",
    points: [
      "Built full-stack web apps with the MERN stack and Next.js, from database design to deployment.",
      "Developed the Double Entry System and the GreenLife plant shop shown on this page.",
      "Took part in planning, testing and debugging to improve performance and usability.",
    ],
  },
  {
    icon: "planet",
    role: "Web Developer Intern",
    org: "Algomative Technologies · Remote",
    dates: "Aug 2025 – Oct 2025",
    points: [
      "Built responsive interfaces with React.js, Ant Design and Bootstrap for web projects.",
      "Developed RESTful APIs with Node.js and Express.js on MongoDB and MySQL.",
      "Worked with designers and senior developers to fix bugs and improve existing apps.",
    ],
  },
  {
    icon: "cap",
    role: "Full Stack Web Development Certificate",
    org: "isttaa Education, Arfa Software Technology Park",
    dates: "Dec 2024 – Jul 2025",
    points: ["Completed with Grade A and 95% attendance. Built MERN apps including a CRUD app and a bakery management website."],
  },
  {
    icon: "badge",
    role: "Organizer (Brainic)",
    org: "ICOSST 2025 International Conference, UET Lahore",
    dates: "Dec 2025",
    points: ["Helped organise technical sessions and coordinate participants; received a Certificate of Recognition."],
  },
];

export const certificates = [
  { title: "Internship Letter", by: "KICS, UET Lahore", date: "Oct 2025 – Jul 2026", src: certKics, alt: "Internship letter from Al-Khawarizmi Institute of Computer Science (KICS), UET Lahore" },
  { title: "Experience Letter", by: "Algomative Technologies", date: "Aug 2025 – Oct 2025", src: certAlgomative, alt: "Experience letter from Algomative Technologies" },
  { title: "Full Stack Web Development", by: "isttaa Education, Grade A", date: "Dec 2024 – Jul 2025", src: certIsttaa, alt: "Full Stack Web Development certificate from isttaa Education" },
  { title: "Certificate of Recognition", by: "ICOSST 2025, Brainic Organizer", date: "Dec 2025", src: certIcosst, alt: "Certificate of Recognition from ICOSST 2025, UET Lahore" },
];

export const education = {
  degree: "BS Computer Science",
  school: "Hajvery University, Lahore",
  detail: "CGPA 3.6",
};
