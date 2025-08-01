import { useState, useEffect } from "react";
import {
  Home,
  User,
  UserPlus,
  Info,
  Settings,
  Mail,
  Phone,
  Github,
  Link,
  ChevronRight,
  Copy,
  Check,
  ChevronLeft,
  Star,
  ShoppingCart,
  Eye,
  Palette,
  Menu,
  X,
  Zap,
  Sparkles,
  ArrowRight,
  Heart,
  Share2,
} from "lucide-react";

const MainPage = () => {
  const [currentView, setCurrentView] = useState("home");

  const examples = [
    {
      id: "floating",
      name: "Floating Action Theme",
      description: "Profile right",
    },
    {
      id: "sidebarProfile",
      name: "Sidebar Profile Theme",
      description: "Profile on a sidebar",
    },
    {
      id: "dark",
      name: "Dark Gradient Theme",
      description: "Modern dark theme with gradient effects",
    },
    {
      id: "minimal",
      name: "Minimal Clean Theme",
      description: "Clean, professional minimal design",
    },
    {
      id: "neon",
      name: "Neon Cyber Theme",
      description: "Futuristic neon-inspired design",
    },
    {
      id: "glass",
      name: "Glass Morphism Theme",
      description: "Modern glassmorphism effect",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* <div className="text-center mb-12">
          <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-lg">
            🚀
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
            MyRabit Link Sharing
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Create beautiful affiliate product pages with custom themes
          </p>
        </div> */}

        {currentView === "home" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {examples.map((example) => (
              <div
                key={example.id}
                onClick={() => setCurrentView(example.id)}
                className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:bg-white/20 hover:scale-105 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <Palette className="w-8 h-8 text-pink-400" />
                  <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{example.name}</h3>
                <p className="text-gray-300">{example.description}</p>
              </div>
            ))}
          </div>
        )}

        {currentView !== "home" && (
          <div className="mb-6">
            <button
              onClick={() => setCurrentView("home")}
              className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Back to Examples
            </button>
          </div>
        )}

        {currentView === "dark" && <DarkTheme />}
        {currentView === "minimal" && <MinimalTheme />}
        {currentView === "neon" && <NeonTheme />}
        {currentView === "glass" && <GlassTheme />}
        {currentView === "sidebarProfile" && <SidebarProfileLayout />}
        {currentView === "floating" && <FloatingCardsLayout />}
      </div>
    </div>
  );
};

const DarkTheme = () => {
  const [generatedCode, setGeneratedCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [copied, setCopied] = useState(false);

  const products = [
    {
      id: 1,
      name: "Sport Hoodie Black",
      price: "$89.99",
      rating: 5.0,
      image: "👕",
      description: "Premium sport hoodie with high-quality materials",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      price: "$129.99",
      rating: 4.8,
      image: "🎧",
      description: "Crystal clear sound with noise cancellation",
    },
    {
      id: 3,
      name: "Smart Watch Pro",
      price: "$299.99",
      rating: 4.9,
      image: "⌚",
      description: "Advanced fitness tracking with smart features",
    },
    {
      id: 4,
      name: "Gaming Mouse RGB",
      price: "$69.99",
      rating: 4.7,
      image: "🖱️",
      description: "High precision gaming mouse with RGB lighting",
    },
  ];

  const [currentProduct, setCurrentProduct] = useState(0);

  const handleGenerateCode = () => {
    if (inputCode.trim()) {
      setGeneratedCode(`https://myrabit.com/link/${inputCode.toLowerCase()}`);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white">
      <div className="relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto px-6 py-12">
          {/* Profile Section */}
          <div className="text-center mb-12">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="w-full h-full bg-gradient-to-r from-pink-500 to-violet-500 rounded-full flex items-center justify-center text-5xl shadow-2xl animate-float">
                🚀
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-violet-400 rounded-full blur opacity-75 animate-pulse"></div>
            </div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
              @myrabit
            </h1>
            <p className="text-xl text-gray-300 mb-2">
              Software Engineer • Content Creator
            </p>
            <p className="text-gray-400">
              Founder of MyRabit. Welcome to My Space 🌟
            </p>
          </div>

          {/* Code Generation */}
          <div className="mb-12 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6 text-center text-pink-300">
              Generate Your Link
            </h2>
            <form onSubmit={handleGenerateCode} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Enter your product code
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    placeholder="e.g., HOODIE2025"
                    className="flex-1 px-4 py-3 bg-black/20 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-pink-400 focus:outline-none transition-colors"
                    maxLength={20}
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-500 rounded-lg font-medium hover:from-pink-600 hover:to-violet-600 transition-all duration-300 transform hover:scale-105"
                  >
                    Generate
                  </button>
                </div>
              </div>
              {generatedCode && (
                <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <code className="flex-1 text-green-300 text-sm break-all">
                    {generatedCode}
                  </code>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 px-3 py-2 bg-green-500/20 border border-green-500/30 rounded-lg text-green-300 hover:bg-green-500/30 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Links */}
          <div className="space-y-4 mb-12">
            {[
              {
                icon: Home,
                title: "MY RABIT HOME PAGE",
                desc: "Explore our main platform and discover amazing tools",
              },
              {
                icon: User,
                title: "Connect to your account",
                desc: "Sign in to access your personalized dashboard",
              },
              {
                icon: UserPlus,
                title: "Create new account",
                desc: "Join our community and start your journey",
              },
              {
                icon: Info,
                title: "Why choose us",
                desc: "Learn about our unique features and benefits",
              },
              {
                icon: Settings,
                title: "Test application",
                desc: "Try our platform with a free demo",
              },
            ].map((link, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <link.icon className="w-6 h-6 text-pink-400" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">{link.title}</h3>
                    <p className="text-sm text-gray-400">{link.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-pink-400 transition-colors" />
                </div>
              </div>
            ))}
          </div>

          {/* Product Carousel */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center text-pink-300">
              Featured Products
            </h2>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() =>
                    setCurrentProduct(
                      (prev) => (prev - 1 + products.length) % products.length
                    )
                  }
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm text-gray-400">
                  {currentProduct + 1} of {products.length}
                </span>
                <button
                  onClick={() =>
                    setCurrentProduct((prev) => (prev + 1) % products.length)
                  }
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="text-center">
                <div className="text-6xl mb-4">
                  {products[currentProduct].image}
                </div>
                <h3 className="text-xl font-bold mb-2">
                  {products[currentProduct].name}
                </h3>
                <div className="flex items-center justify-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="text-gray-400 ml-2">
                    ({products[currentProduct].rating})
                  </span>
                </div>
                <p className="text-gray-300 mb-4">
                  {products[currentProduct].description}
                </p>
                <div className="flex items-center justify-center gap-4">
                  <span className="text-2xl font-bold text-pink-400">
                    {products[currentProduct].price}
                  </span>
                  <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-500 rounded-lg font-medium hover:from-pink-600 hover:to-violet-600 transition-all duration-300 transform hover:scale-105">
                    <ShoppingCart className="w-4 h-4" />
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {[Mail, Phone, Github, Link].map((Icon, index) => (
              <div
                key={index}
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-pink-500 hover:to-violet-500 transition-all duration-300 cursor-pointer transform hover:scale-110"
              >
                <Icon className="w-5 h-5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MinimalTheme = () => {
  const [generatedCode, setGeneratedCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [copied, setCopied] = useState(false);

  const products = [
    {
      id: 1,
      name: "Premium Laptop Stand",
      price: "$79.99",
      rating: 4.9,
      image: "💻",
      description: "Ergonomic aluminum laptop stand for better posture",
    },
    {
      id: 2,
      name: "Minimalist Desk Lamp",
      price: "$45.99",
      rating: 4.7,
      image: "💡",
      description: "LED desk lamp with adjustable brightness",
    },
    {
      id: 3,
      name: "Wireless Charger Pad",
      price: "$29.99",
      rating: 4.6,
      image: "🔋",
      description: "Fast wireless charging for all devices",
    },
  ];

  const [currentProduct, setCurrentProduct] = useState(0);

  const handleGenerateCode = () => {
    if (inputCode.trim()) {
      setGeneratedCode(`https://myrabit.com/link/${inputCode.toLowerCase()}`);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Profile */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6 border-4 border-gray-200">
            MR
          </div>
          <h1 className="text-3xl font-bold mb-2">@myrabit</h1>
          <p className="text-lg text-gray-600 mb-1">
            Software Engineer • Content Creator
          </p>
          <p className="text-gray-500">
            Founder of MyRabit. Welcome to My Space.
          </p>
        </div>

        {/* Code Generation */}
        <div className="mb-12 border border-gray-200 rounded-xl p-6 bg-gray-50">
          <h2 className="text-xl font-semibold mb-4">Generate Link Code</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Enter your code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="e.g., MYRABIT2025"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-gray-900 focus:outline-none transition-colors"
                  maxLength={20}
                />
                <button
                  onClick={handleGenerateCode}
                  className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            {generatedCode && (
              <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                <code className="flex-1 text-green-800 text-sm break-all font-mono">
                  {generatedCode}
                </code>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 px-3 py-1 bg-green-100 border border-green-200 rounded text-green-800 hover:bg-green-200 transition-colors text-xs"
                >
                  {copied ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Links */}
        <div className="space-y-3 mb-12">
          {[
            { icon: Home, title: "MY RABIT HOME PAGE" },
            { icon: User, title: "Connect to your account" },
            { icon: UserPlus, title: "Create new account" },
            { icon: Info, title: "Why choose us" },
            { icon: Settings, title: "Test application" },
          ].map((link, index) => (
            <div
              key={index}
              className="flex items-center justify-between w-full p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:shadow-sm transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <link.icon className="w-5 h-5 text-gray-600" />
                <span className="font-medium">{link.title}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          ))}
        </div>

        {/* Product Carousel */}
        <div className="mb-12">
          <h2 className="text-lg font-semibold text-gray-600 uppercase tracking-wide mb-4">
            Featured Product
          </h2>
          <div className="border border-gray-200 rounded-xl p-6 bg-white hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() =>
                  setCurrentProduct(
                    (prev) => (prev - 1 + products.length) % products.length
                  )
                }
                className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm text-gray-500">
                {currentProduct + 1} of {products.length}
              </span>
              <button
                onClick={() =>
                  setCurrentProduct((prev) => (prev + 1) % products.length)
                }
                className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-4">
              <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">
                {products[currentProduct].image}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">
                  {products[currentProduct].name}
                </h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    ({products[currentProduct].rating})
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  {products[currentProduct].description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">
                    {products[currentProduct].price}
                  </span>
                  <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex justify-center gap-2">
            {[Mail, Phone, Github, Link].map((Icon, index) => (
              <div
                key={index}
                className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <Icon className="w-5 h-5 text-gray-600" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const NeonTheme = () => {
  const [generatedCode, setGeneratedCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [copied, setCopied] = useState(false);

  const products = [
    {
      id: 1,
      name: "Cyber Gaming Keyboard",
      price: "$159.99",
      rating: 4.8,
      image: "⌨️",
      description: "Mechanical RGB keyboard with custom switches",
    },
    {
      id: 2,
      name: "VR Headset Pro",
      price: "$599.99",
      rating: 4.9,
      image: "🥽",
      description: "Next-gen virtual reality experience",
    },
    {
      id: 3,
      name: "LED Strip Lights",
      price: "$39.99",
      rating: 4.6,
      image: "💡",
      description: "Smart RGB LED strips for room ambiance",
    },
  ];

  const [currentProduct, setCurrentProduct] = useState(0);

  const handleGenerateCode = () => {
    if (inputCode.trim()) {
      setGeneratedCode(`https://myrabit.com/link/${inputCode.toLowerCase()}`);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="min-h-screen bg-black text-white"
      style={{
        background:
          "radial-gradient(circle at center, #1a0033 0%, #000000 70%)",
      }}
    >
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Profile */}
        <div className="text-center mb-12">
          <div className="relative w-32 h-32 mx-auto mb-6">
            <div
              className="w-full h-full bg-gradient-to-r from-cyan-400 to-pink-600 rounded-full flex items-center justify-center text-4xl shadow-2xl"
              style={{ boxShadow: "0 0 50px #ff00ff, 0 0 100px #00ffff" }}
            >
              ⚡
            </div>
            <div
              className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-spin"
              style={{ animationDuration: "3s" }}
            ></div>
          </div>
          <h1
            className="text-4xl font-bold mb-2"
            style={{ textShadow: "0 0 20px #ff00ff, 0 0 40px #00ffff" }}
          >
            @myrabit
          </h1>
          <p className="text-xl text-cyan-300 mb-2">
            Software Engineer • Content Creator
          </p>
          <p className="text-pink-300">
            Founder of MyRabit. Welcome to the Future 🚀
          </p>
        </div>

        {/* Code Generation */}
        <div
          className="mb-12 border-2 border-cyan-400 rounded-2xl p-6 bg-black/50 backdrop-blur-lg"
          style={{ boxShadow: "0 0 30px #00ffff40" }}
        >
          <h2
            className="text-2xl font-bold mb-6 text-center text-pink-400"
            style={{ textShadow: "0 0 15px #ff00ff" }}
          >
            GENERATE CYBER LINK
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-cyan-300">
                ENTER PRODUCT CODE
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="CYBER2025"
                  className="flex-1 px-4 py-3 bg-black border-2 border-pink-500 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all"
                  style={{ boxShadow: "0 0 15px #ff00ff40" }}
                  maxLength={20}
                />
                <button
                  onClick={handleGenerateCode}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-lg font-bold hover:from-cyan-400 hover:to-pink-400 transition-all duration-300 transform hover:scale-105"
                  style={{
                    textShadow: "0 0 10px #000",
                    boxShadow: "0 0 20px #ff00ff, 0 0 40px #00ffff",
                  }}
                >
                  HACK
                </button>
              </div>
            </div>
            {generatedCode && (
              <div
                className="flex items-center gap-3 p-4 bg-green-500/20 border-2 border-green-400 rounded-lg"
                style={{ boxShadow: "0 0 20px #00ff0040" }}
              >
                <code className="flex-1 text-green-300 text-sm break-all font-mono">
                  {generatedCode}
                </code>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-3 py-2 bg-green-500/30 border border-green-400 rounded-lg text-green-300 hover:bg-green-500/50 transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copied ? "COPIED!" : "COPY"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Links */}
        <div className="space-y-4 mb-12">
          {[
            { icon: Home, title: "CYBER HOME BASE", color: "cyan" },
            { icon: User, title: "ACCESS ACCOUNT", color: "pink" },
            { icon: UserPlus, title: "CREATE PROFILE", color: "purple" },
            { icon: Info, title: "SYSTEM INFO", color: "green" },
            { icon: Settings, title: "TEST PROTOCOLS", color: "yellow" },
          ].map((link, index) => (
            <div
              key={index}
              className={`group border-2 border-${link.color}-400 rounded-xl p-4 hover:bg-${link.color}-500/10 transition-all duration-300 cursor-pointer transform hover:scale-105`}
              style={{
                borderColor:
                  link.color === "cyan"
                    ? "#00ffff"
                    : link.color === "pink"
                    ? "#ff00ff"
                    : link.color === "purple"
                    ? "#8b5cf6"
                    : link.color === "green"
                    ? "#00ff00"
                    : "#ffff00",
                boxShadow: `0 0 15px ${
                  link.color === "cyan"
                    ? "#00ffff40"
                    : link.color === "pink"
                    ? "#ff00ff40"
                    : link.color === "purple"
                    ? "#8b5cf640"
                    : link.color === "green"
                    ? "#00ff0040"
                    : "#ffff0040"
                }`,
              }}
            >
              <div className="flex items-center gap-4">
                <link.icon className={`w-6 h-6 text-${link.color}-400`} />
                <div className="flex-1">
                  <h3
                    className="font-bold text-white"
                    style={{
                      textShadow: `0 0 10px ${
                        link.color === "cyan"
                          ? "#00ffff"
                          : link.color === "pink"
                          ? "#ff00ff"
                          : link.color === "purple"
                          ? "#8b5cf6"
                          : link.color === "green"
                          ? "#00ff00"
                          : "#ffff00"
                      }`,
                    }}
                  >
                    {link.title}
                  </h3>
                </div>
                <ChevronRight
                  className={`w-5 h-5 text-${link.color}-400 group-hover:translate-x-1 transition-transform`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Product Carousel */}
        <div className="mb-12">
          <h2
            className="text-2xl font-bold mb-6 text-center text-pink-400"
            style={{ textShadow: "0 0 15px #ff00ff" }}
          >
            FEATURED TECH
          </h2>
          <div
            className="border-2 border-purple-500 rounded-2xl p-6 bg-black/70 backdrop-blur-lg"
            style={{ boxShadow: "0 0 30px #8b5cf640" }}
          >
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() =>
                  setCurrentProduct(
                    (prev) => (prev - 1 + products.length) % products.length
                  )
                }
                className="p-3 border-2 border-cyan-400 rounded-full hover:bg-cyan-400/20 transition-all transform hover:scale-110"
                style={{ boxShadow: "0 0 15px #00ffff40" }}
              >
                <ChevronLeft className="w-5 h-5 text-cyan-400" />
              </button>
              <span className="text-pink-300 font-bold">
                [{currentProduct + 1}/{products.length}]
              </span>
              <button
                onClick={() =>
                  setCurrentProduct((prev) => (prev + 1) % products.length)
                }
                className="p-3 border-2 border-cyan-400 rounded-full hover:bg-cyan-400/20 transition-all transform hover:scale-110"
                style={{ boxShadow: "0 0 15px #00ffff40" }}
              >
                <ChevronRight className="w-5 h-5 text-cyan-400" />
              </button>
            </div>

            <div className="text-center">
              <div className="text-8xl mb-6 animate-pulse">
                {products[currentProduct].image}
              </div>
              <h3
                className="text-2xl font-bold mb-4 text-cyan-300"
                style={{ textShadow: "0 0 15px #00ffff" }}
              >
                {products[currentProduct].name}
              </h3>
              <div className="flex items-center justify-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    style={{ filter: "drop-shadow(0 0 5px #ffff00)" }}
                  />
                ))}
                <span className="text-pink-300 ml-2 font-bold">
                  ({products[currentProduct].rating})
                </span>
              </div>
              <p className="text-gray-300 mb-6 text-lg">
                {products[currentProduct].description}
              </p>
              <div className="flex items-center justify-center gap-6">
                <span
                  className="text-3xl font-bold text-pink-400"
                  style={{ textShadow: "0 0 15px #ff00ff" }}
                >
                  {products[currentProduct].price}
                </span>
                <button
                  className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-xl font-bold text-lg hover:from-pink-400 hover:to-cyan-400 transition-all duration-300 transform hover:scale-110"
                  style={{ boxShadow: "0 0 25px #ff00ff, 0 0 50px #00ffff" }}
                >
                  <ShoppingCart className="w-5 h-5" />
                  ACQUIRE NOW
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          {[
            { Icon: Mail, color: "#ff00ff" },
            { Icon: Phone, color: "#00ffff" },
            { Icon: Github, color: "#8b5cf6" },
            { Icon: Link, color: "#00ff00" },
          ].map(({ Icon, color }, index) => (
            <div
              key={index}
              className="w-14 h-14 border-2 rounded-full flex items-center justify-center hover:scale-125 transition-all duration-300 cursor-pointer"
              style={{
                borderColor: color,
                boxShadow: `0 0 20px ${color}40`,
                color: color,
              }}
            >
              <Icon className="w-6 h-6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const GlassTheme = () => {
  const [generatedCode, setGeneratedCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [copied, setCopied] = useState(false);

  const products = [
    {
      id: 1,
      name: "Crystal Clear Water Bottle",
      price: "$24.99",
      rating: 4.8,
      image: "🍶",
      description: "Premium glass water bottle with silicone sleeve",
    },
    {
      id: 2,
      name: "Transparent Phone Case",
      price: "$19.99",
      rating: 4.7,
      image: "📱",
      description: "Ultra-clear protective case with drop protection",
    },
    {
      id: 3,
      name: "Glass Desk Organizer",
      price: "$34.99",
      rating: 4.9,
      image: "📋",
      description: "Elegant glass organizer for modern workspaces",
    },
  ];

  const [currentProduct, setCurrentProduct] = useState(0);

  const handleGenerateCode = () => {
    if (inputCode.trim()) {
      setGeneratedCode(`https://myrabit.com/link/${inputCode.toLowerCase()}`);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="min-h-screen text-white relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
      }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-300/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 py-12">
        {/* Profile */}
        <div className="text-center mb-12">
          <div className="w-28 h-28 mx-auto mb-6 rounded-full flex items-center justify-center text-3xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl">
            ✨
          </div>
          <h1 className="text-3xl font-bold mb-2 backdrop-blur-sm">@myrabit</h1>
          <p className="text-lg text-white/80 mb-2">
            Software Engineer • Content Creator
          </p>
          <p className="text-white/70">
            Founder of MyRabit. Welcome to My Space ✨
          </p>
        </div>

        {/* Code Generation */}
        <div className="mb-12 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-xl font-semibold mb-6 text-center">
            Generate Your Link
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-white/80">
                Enter your code
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="e.g., GLASS2025"
                  className="flex-1 px-4 py-3 backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl text-white placeholder-white/50 focus:border-white/50 focus:outline-none transition-all"
                  maxLength={20}
                />
                <button
                  onClick={handleGenerateCode}
                  className="px-6 py-3 backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl font-medium hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
                >
                  Generate
                </button>
              </div>
            </div>
            {generatedCode && (
              <div className="flex items-center gap-3 p-4 backdrop-blur-md bg-green-500/20 border border-green-300/30 rounded-2xl">
                <code className="flex-1 text-green-100 text-sm break-all font-mono">
                  {generatedCode}
                </code>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-3 py-2 backdrop-blur-sm bg-green-500/20 border border-green-300/30 rounded-xl text-green-100 hover:bg-green-500/30 transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Links */}
        <div className="space-y-4 mb-12">
          {[
            { icon: Home, title: "MY RABIT HOME PAGE" },
            { icon: User, title: "Connect to your account" },
            { icon: UserPlus, title: "Create new account" },
            { icon: Info, title: "Why choose us" },
            { icon: Settings, title: "Test application" },
          ].map((link, index) => (
            <div
              key={index}
              className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-white/15 hover:border-white/30 transition-all duration-300 cursor-pointer transform hover:-translate-y-1 shadow-lg hover:shadow-2xl"
            >
              <div className="flex items-center gap-4">
                <link.icon className="w-6 h-6 text-white/80" />
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{link.title}</h3>
                </div>
                <ChevronRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>

        {/* Product Carousel */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-6 text-center text-white/90">
            Featured Products
          </h2>
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() =>
                  setCurrentProduct(
                    (prev) => (prev - 1 + products.length) % products.length
                  )
                }
                className="p-3 backdrop-blur-md bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all transform hover:scale-110"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-white/70 font-medium">
                {currentProduct + 1} of {products.length}
              </span>
              <button
                onClick={() =>
                  setCurrentProduct((prev) => (prev + 1) % products.length)
                }
                className="p-3 backdrop-blur-md bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all transform hover:scale-110"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center">
              <div className="text-6xl mb-6">
                {products[currentProduct].image}
              </div>
              <h3 className="text-xl font-bold mb-3">
                {products[currentProduct].name}
              </h3>
              <div className="flex items-center justify-center gap-2 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-300 text-yellow-300"
                  />
                ))}
                <span className="text-white/70 ml-2">
                  ({products[currentProduct].rating})
                </span>
              </div>
              <p className="text-white/80 mb-6">
                {products[currentProduct].description}
              </p>
              <div className="flex items-center justify-center gap-4">
                <span className="text-2xl font-bold">
                  {products[currentProduct].price}
                </span>
                <button className="flex items-center gap-2 px-6 py-3 backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl font-medium hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
                  <ShoppingCart className="w-4 h-4" />
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4">
          {[Mail, Phone, Github, Link].map((Icon, index) => (
            <div
              key={index}
              className="w-12 h-12 backdrop-blur-md bg-white/10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 cursor-pointer transform hover:scale-110 shadow-lg"
            >
              <Icon className="w-5 h-5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SidebarProfileLayout = () => {
  const [generatedCode, setGeneratedCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: "Premium Laptop Stand",
      price: "$79.99",
      rating: 4.9,
      image: "💻",
      description: "Ergonomic aluminum laptop stand for better posture",
    },
    {
      id: 2,
      name: "Minimalist Desk Lamp",
      price: "$45.99",
      rating: 4.7,
      image: "💡",
      description: "LED desk lamp with adjustable brightness",
    },
    {
      id: 3,
      name: "Wireless Charger Pad",
      price: "$29.99",
      rating: 4.6,
      image: "🔋",
      description: "Fast wireless charging for all devices",
    },
  ];

  const [currentProduct, setCurrentProduct] = useState(0);

  const handleGenerateCode = () => {
    if (inputCode.trim()) {
      setGeneratedCode(`https://myrabit.com/link/${inputCode.toLowerCase()}`);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static lg:inset-0`}
      >
        <div className="flex flex-col h-full">
          {/* Profile Section */}
          <div className="p-8 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden absolute top-4 right-4 p-2 text-white/80 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center text-white text-xl mb-4 backdrop-blur-sm">
              MR
            </div>
            <h1 className="text-2xl font-bold mb-2">@myrabit</h1>
            <p className="text-white/80 text-sm mb-1">Software Engineer</p>
            <p className="text-white/60 text-sm">Founder of MyRabit</p>

            {/* Social Icons */}
            <div className="flex gap-2 mt-6">
              {[Mail, Phone, Github, Link].map((Icon, index) => (
                <div
                  key={index}
                  className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer backdrop-blur-sm"
                >
                  <Icon className="w-4 h-4" />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="space-y-2">
              {[
                { icon: Home, title: "MY RABIT HOME PAGE", active: true },
                { icon: User, title: "Connect Account" },
                { icon: UserPlus, title: "Create Account" },
                { icon: Info, title: "Why Choose Us" },
                { icon: Settings, title: "Test Application" },
              ].map((link, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                    link.active
                      ? "bg-blue-50 text-blue-700 border-l-4 border-blue-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{link.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white shadow-sm p-4 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-gray-600 hover:text-gray-900"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">MyRabit Dashboard</h1>
        </div>

        <div className="p-8 max-w-4xl mx-auto">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
            <h2 className="text-3xl font-bold mb-2">Welcome to MyRabit</h2>
            <p className="text-blue-100">
              Generate links, explore products, and connect with our community
            </p>
          </div>

          {/* Code Generation Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Link className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Generate Link Code</h3>
                <p className="text-gray-500 text-sm">
                  Create custom links for your content
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Enter your code
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    placeholder="e.g., MYRABIT2025"
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                    maxLength={20}
                  />
                  <button
                    onClick={handleGenerateCode}
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                  >
                    Generate
                  </button>
                </div>
              </div>
              {generatedCode && (
                <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <code className="flex-1 text-green-800 text-sm break-all font-mono">
                    {generatedCode}
                  </code>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 px-4 py-2 bg-green-100 border border-green-200 rounded-lg text-green-800 hover:bg-green-200 transition-colors text-sm font-medium"
                  >
                    {copied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Product Showcase */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Featured Products</h3>
                  <p className="text-gray-500 text-sm">
                    Discover our latest offerings
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentProduct(
                      (prev) => (prev - 1 + products.length) % products.length
                    )
                  }
                  className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm text-gray-500 px-3">
                  {currentProduct + 1} of {products.length}
                </span>
                <button
                  onClick={() =>
                    setCurrentProduct((prev) => (prev + 1) % products.length)
                  }
                  className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex gap-6">
                <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center text-4xl shadow-sm">
                  {products[currentProduct].image}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold mb-2">
                    {products[currentProduct].name}
                  </h4>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      ({products[currentProduct].rating})
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {products[currentProduct].description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">
                      {products[currentProduct].price}
                    </span>
                    <button className="px-6 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors font-medium">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FloatingCardsLayout = () => {
  const [generatedCode, setGeneratedCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeTab, setActiveTab] = useState("generate");

  const products = [
    {
      id: 1,
      name: "Premium Laptop Stand",
      price: "$79.99",
      rating: 4.9,
      image: "💻",
      description: "Ergonomic aluminum laptop stand for better posture",
      color: "from-blue-500 to-purple-600",
    },
    {
      id: 2,
      name: "Minimalist Desk Lamp",
      price: "$45.99",
      rating: 4.7,
      image: "💡",
      description: "LED desk lamp with adjustable brightness",
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 3,
      name: "Wireless Charger Pad",
      price: "$29.99",
      rating: 4.6,
      image: "🔋",
      description: "Fast wireless charging for all devices",
      color: "from-green-400 to-teal-500",
    },
  ];

  const [currentProduct, setCurrentProduct] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleGenerateCode = () => {
    if (inputCode.trim()) {
      setGeneratedCode(`https://myrabit.com/link/${inputCode.toLowerCase()}`);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const FloatingOrb = ({ className, delay = 0 }) => (
    <div
      className={`absolute rounded-full opacity-20 animate-pulse ${className}`}
      style={{
        animationDelay: `${delay}s`,
        transform: `translate(${mousePosition.x * 0.02}px, ${
          mousePosition.y * 0.02
        }px)`,
      }}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Animated Background Elements - Hidden on small screens for performance */}
      <div className="hidden md:block">
        <FloatingOrb
          className="w-64 h-64 bg-blue-500 top-10 left-10"
          delay={0}
        />
        <FloatingOrb
          className="w-32 h-32 bg-purple-500 top-1/2 right-20"
          delay={1}
        />
        <FloatingOrb
          className="w-48 h-48 bg-pink-500 bottom-20 left-1/3"
          delay={2}
        />
      </div>

      {/* Floating Profile Card - Repositioned for mobile */}
      <div
        className="absolute top-4 right-4 md:top-8 md:right-8 z-50 transform transition-all duration-300 hover:scale-105"
        onMouseEnter={() => setHoveredCard("profile")}
        onMouseLeave={() => setHoveredCard(null)}
      >
        <div className="bg-white/10 backdrop-blur-lg rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20 shadow-2xl">
          <div className="flex items-center gap-2 md:gap-4">
            <div className="w-8 h-8 md:w-12 md:h-12 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg md:rounded-xl flex items-center justify-center text-white font-bold text-sm md:text-lg">
              MR
            </div>
            <div className="hidden sm:block">
              <h3 className="font-bold text-xs md:text-sm">@myrabit</h3>
              <p className="text-white/60 text-xs">Online now</p>
            </div>
          </div>
          {hoveredCard === "profile" && (
            <div className="mt-4 pt-4 border-t border-white/20 animate-in slide-in-from-top-2 duration-200 hidden md:block">
              <div className="flex gap-2">
                {[Mail, Github, Link].map((Icon, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Hero Section */}
        <div className="text-center mb-8 md:mb-16 pt-16 md:pt-0">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 md:px-4 py-2 mb-4 md:mb-6 border border-white/20">
            <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-yellow-400" />
            <span className="text-xs md:text-sm">Welcome to the future</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent leading-tight">
            MyRabit Universe
          </h1>
          <p className="text-base md:text-xl text-white/70 max-w-2xl mx-auto px-4">
            Where creativity meets functionality. Generate, explore, and connect
            in ways you've never imagined.
          </p>
        </div>

        {/* Tab Navigation - Made more mobile friendly */}
        <div className="flex justify-center mb-8 md:mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl md:rounded-2xl p-1 md:p-2 border border-white/20 flex items-center md:flex-row flex-col overflow-x-auto">
            {[
              { id: "generate", label: "Generate", icon: Zap },
              { id: "explore", label: "Explore", icon: Eye },
              { id: "connect", label: "Connect", icon: Heart },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1 md:gap-2 px-3 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl transition-all duration-300 whitespace-nowrap text-sm md:text-base ${
                  activeTab === tab.id
                    ? "bg-white text-slate-900 shadow-lg"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                <tab.icon className="w-3 h-3 md:w-4 md:h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content Based on Active Tab */}
        <div className="max-w-4xl mx-auto">
          {activeTab === "generate" && (
            <div className="space-y-6 md:space-y-8 animate-in fade-in-50 duration-500">
              {/* Code Generation Card */}
              <div
                className="bg-white/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-4 md:p-8 border border-white/20 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] hover:bg-white/15"
                onMouseEnter={() => setHoveredCard("generate")}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                  <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-blue-400 to-purple-600 rounded-xl md:rounded-2xl flex items-center justify-center">
                    <Zap className="w-5 h-5 md:w-7 md:h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold">
                      Link Generator
                    </h2>
                    <p className="text-white/60 text-sm md:text-base">
                      Create magical links instantly
                    </p>
                  </div>
                </div>

                <div className="space-y-4 md:space-y-6">
                  <div className="relative">
                    <input
                      type="text"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      placeholder="Enter your magic code..."
                      className="w-full px-4 md:px-6 py-3 md:py-4 bg-white/10 border border-white/20 rounded-xl md:rounded-2xl text-white placeholder-white/40 focus:border-blue-400 focus:outline-none focus:bg-white/15 transition-all duration-300 text-base md:text-lg pr-20 md:pr-32"
                      maxLength={20}
                    />
                    <button
                      onClick={handleGenerateCode}
                      className="absolute right-1 md:right-2 top-1 md:top-2 px-3 md:px-6 py-2 text-sm md:text-base bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg md:rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium flex items-center gap-1 md:gap-2"
                    >
                      <span className="hidden sm:inline">Generate</span>
                      <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                    </button>
                  </div>

                  {generatedCode && (
                    <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-xl md:rounded-2xl p-4 md:p-6 animate-in slide-in-from-bottom-4 duration-300">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-green-300 text-sm mb-2">
                            ✨ Your magical link is ready!
                          </p>
                          <code className="text-white font-mono text-sm md:text-lg break-all block">
                            {generatedCode}
                          </code>
                        </div>
                        <button
                          onClick={copyToClipboard}
                          className="px-3 md:px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg md:rounded-xl transition-colors font-medium flex items-center gap-2 text-sm md:text-base whitespace-nowrap"
                        >
                          {copied ? (
                            <Check className="w-3 h-3 md:w-4 md:h-4" />
                          ) : (
                            <Copy className="w-3 h-3 md:w-4 md:h-4" />
                          )}
                          {copied ? "Copied!" : "Copy"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "explore" && (
            <div className="animate-in fade-in-50 duration-500">
              {/* Product Showcase */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-4 md:p-8 border border-white/20 shadow-2xl">
                <div className="text-center mb-6 md:mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">
                    Featured Products
                  </h2>
                  <p className="text-white/60 text-sm md:text-base">
                    Discover amazing products crafted with love
                  </p>
                </div>

                <div className="relative">
                  <div className="bg-gradient-to-br from-white/5 to-white/10 rounded-xl md:rounded-2xl p-4 md:p-8 border border-white/20">
                    <div className="flex flex-col items-center gap-6 md:gap-8 text-center">
                      <div
                        className={`w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br ${products[currentProduct].color} rounded-2xl md:rounded-3xl flex items-center justify-center text-4xl md:text-6xl shadow-xl transform transition-all duration-500 hover:scale-110 hover:rotate-6`}
                      >
                        {products[currentProduct].image}
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold mb-3">
                          {products[currentProduct].name}
                        </h3>
                        <div className="flex items-center justify-center gap-2 mb-4">
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 md:w-5 md:h-5 fill-current"
                              />
                            ))}
                          </div>
                          <span className="text-white/60 text-sm md:text-base">
                            ({products[currentProduct].rating})
                          </span>
                        </div>
                        <p className="text-white/70 mb-6 text-base md:text-lg max-w-md mx-auto">
                          {products[currentProduct].description}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                          <span className="text-2xl md:text-3xl font-bold">
                            {products[currentProduct].price}
                          </span>
                          <button className="px-6 md:px-8 py-2 md:py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl md:rounded-2xl hover:from-purple-600 hover:to-pink-700 transition-all duration-300 font-medium text-base md:text-lg flex items-center gap-2">
                            Buy Now <Heart className="w-4 h-4 md:w-5 md:h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Product Navigation */}
                  <div className="flex justify-center mt-4 md:mt-6 gap-4">
                    <button
                      onClick={() =>
                        setCurrentProduct(
                          (prev) =>
                            (prev - 1 + products.length) % products.length
                        )
                      }
                      className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-lg md:rounded-xl transition-colors border border-white/20"
                    >
                      <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                    <div className="flex items-center gap-2">
                      {products.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentProduct(index)}
                          className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                            index === currentProduct
                              ? "bg-white scale-125"
                              : "bg-white/30 hover:bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        setCurrentProduct(
                          (prev) => (prev + 1) % products.length
                        )
                      }
                      className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-lg md:rounded-xl transition-colors border border-white/20"
                    >
                      <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "connect" && (
            <div className="animate-in fade-in-50 duration-500">
              {/* Navigation Links Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {[
                  {
                    icon: Home,
                    title: "MY RABIT HOME",
                    desc: "Explore our main platform",
                    color: "from-blue-500 to-cyan-500",
                  },
                  {
                    icon: User,
                    title: "Connect Account",
                    desc: "Link your existing account",
                    color: "from-purple-500 to-pink-500",
                  },
                  {
                    icon: UserPlus,
                    title: "Create Account",
                    desc: "Join our community today",
                    color: "from-green-500 to-emerald-500",
                  },
                  {
                    icon: Info,
                    title: "Why Choose Us",
                    desc: "Discover our unique features",
                    color: "from-orange-500 to-red-500",
                  },
                ].map((link, index) => (
                  <div
                    key={index}
                    className="group bg-white/10 backdrop-blur-xl rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/20 shadow-xl hover:bg-white/15 transition-all duration-300 cursor-pointer transform hover:scale-105"
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <div
                        className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${link.color} rounded-lg md:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <link.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-base md:text-lg">
                          {link.title}
                        </h3>
                        <p className="text-white/60 text-sm">{link.desc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Connect */}
              <div className="mt-6 md:mt-8 text-center">
                <div className="bg-white/10 backdrop-blur-xl rounded-xl md:rounded-2xl p-6 md:p-8 border border-white/20 shadow-xl">
                  <h3 className="text-xl md:text-2xl font-bold mb-4">
                    Stay Connected
                  </h3>
                  <p className="text-white/60 mb-6 text-sm md:text-base">
                    Follow us on social media for updates
                  </p>
                  <div className="flex justify-center gap-3 md:gap-4 flex-wrap">
                    {[
                      { Icon: Mail, color: "from-red-500 to-pink-500" },
                      { Icon: Phone, color: "from-green-500 to-emerald-500" },
                      { Icon: Github, color: "from-gray-600 to-gray-800" },
                      { Icon: Share2, color: "from-blue-500 to-purple-500" },
                    ].map(({ Icon, color }, index) => (
                      <button
                        key={index}
                        className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br ${color} rounded-lg md:rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg`}
                      >
                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainPage;
