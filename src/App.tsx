import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { useState } from "react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "Shop", id: "shop" },
  { name: "Products", id: "products" },
  { name: "Contact", id: "contact" },
];

const cooffeeItems = [
  {
    name: "CHERRY COFFEE",
    imageUrl: "https://vaya.in/recipes/wp-content/uploads/2018/05/Coffee.jpg",
  },
  {
    name: "BLACK COFFEE",
    imageUrl:
      "https://dropinblog.net/34246085/files/featured/all_about_black_coffee.png",
  },
  {
    name: "ROBUTA COFFEE",
    imageUrl:
      "https://vinut.com.vn/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2023/11/Health-Benefits-of-Basil-Seeds-61-1-600x375.png.webp",
  },
];

const bestSellerItems = [
  {
    name: "french press",
    imageUrl:
      "https://voltagecoffee.com/wp-content/uploads/2021/10/Bodum-Chambord-Single-Cup.png",
    price: "$3.00",
  },
  {
    name: "espresso grinder",
    imageUrl:
      "https://www.mahlkoenig.com/cdn/shop/files/Mahlkoenig_E80_Supreme_espresso_grinder_1400_3b54209e-2dfc-49c6-8a58-f890c731c15b.png?v=1714397452",
    price: "$10.00",
  },
  {
    name: "Dummy Coffee",
    imageUrl:
      "https://operatorcoffee.com/cdn/shop/files/Opo_Decaf_Wholebean_1024x1024@2x.png?v=1696339421",
    price: "$5.00",
  },
];

function App() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center",
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const hamburgerMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <main className=" scroll-smooth scroll-my-12">
      <nav className="py-4 px-6 md:px-12 bg-black/50 backdrop-blur-2xl text-white flex flex-col justify-between items-end fixed top-0 left-0 right-0 z-50">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
          <h1 className="font-secondary text-xl md:text-2xl">Coffee Site</h1>

          {/* เมนูปกติบนจอ md ขึ้นไป */}
          <ul className="hidden md:flex gap-6 lg:gap-12 group">
            {navItems.map((item) => (
              <li
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className="cursor-pointer transition-all duration-300"
              >
                {item.name}
              </li>
            ))}
          </ul>

          {/* Hamburger button */}
          <button
            onClick={hamburgerMenu}
            className="md:hidden p-2 border rounded border-none"
          >
            ☰
          </button>
        </div>

        {/* เมนู Mobile */}
        {isOpen && (
          <ul className="  text-white  z-50 flex flex-col items-end gap-4 py-6 md:hidden">
            {navItems.map((item) => (
              <li
                key={item.id}
                onClick={() => {
                  handleScroll(item.id);
                  setIsOpen(false); // ปิดเมนูหลังคลิก
                }}
                className="cursor-pointer transition-all duration-300"
              >
                {item.name}
              </li>
            ))}
          </ul>
        )}
      </nav>

      <section
        id="home"
        className="p-4 bg-[linear-gradient(90deg,rgba(0,0,0,0)0%,rgba(0,0,0,1)100%),url('https://www.saga.co.uk/helix-contentlibrary/exceptional/2023/01/coffee.jpg?la=en&h=1080&w=1920&hash=989CAA098EAE897E172FB4B3D6D961C7')] bg-cover bg-center text-white h-150 flex items-center justify-end pr-12"
      >
        <div className="max-w-md flex flex-col gap-4">
          <p>Enough best tea</p>
          <h1 className="text-5xl font-bold font-secondary">Pure Coffee</h1>
          <p className="mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
            itaque id minima magnam nam fugit eum quibusdam. Quos, consequatur
            nemo.
          </p>
          <button className="px-6 py-2 w-fit border cursor-pointer rounded-sm hover:rounded-xl transition-all duration-100">
            Shop now
          </button>
        </div>
      </section>

      <section
        id="shop"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto my-12 gap-4 px-4"
      >
        {cooffeeItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-4 p-4">
            <div className="relative w-full h-full hover:scale-105 hover:shadow-2xl cursor-pointer transition-transform duration-300 rounded-lg overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="brightness-50 w-full h-full object-cover"
              />
              <h2 className="text-xl sm:text-2xl font-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white w-full text-center">
                {item.name}
              </h2>
            </div>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto my-12 flex flex-col items-center gap-1">
        <h1 className=" font-bold text-2xl">BEST SELLER</h1>
        <div className=" w-28 h-0.75 bg-amber-400 mb-4"></div>
        <p>Best Seller Products This Week! </p>
      </section>

      <section id="products">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto my-12 gap-4 px-4">
          {bestSellerItems.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-4 p-4 max-w-sm mx-auto"
            >
              <div className="flex flex-col gap-2  w-full h-full overflow-hidden text-center">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className=" brightness-50 w-full h-full object-cover"
                />
                <h2 className="text-2xl ">{item.name}</h2>
                <p className="text-amber-700 ">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="bg-background py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="rounded-full bg-primary/10 p-6 md:p-8 font-secondary text-2xl md:text-3xl font-bold">
              Coffee Site
            </div>

            <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
              {navItems.map((item) => (
                <li
                  key={item.id}
                  onClick={() => handleScroll(item.id)}
                  className="cursor-pointer transition-all duration-300 list-none"
                >
                  {item.name}
                </li>
              ))}
            </nav>

            <div className="flex space-x-3 md:space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <button key={i} className="rounded-full bg-gray-200 p-2">
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>

            <form className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
              <input
                id="email"
                placeholder="Enter your email"
                type="email"
                className="rounded-full border w-full py-2 px-4"
              />
              <button
                type="submit"
                className="rounded-full py-2 px-8 bg-black text-white"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </footer>

      <button
        onClick={scrollToTop}
        className="fixed bottom-4 right-4 bg-black text-white py-1.5 px-3 rounded-full z-10 text-sm sm:text-base"
      >
        ↑
      </button>
    </main>
  );
}

export default App;
