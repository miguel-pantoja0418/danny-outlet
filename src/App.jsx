import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, MessageCircle, X, Send, ArrowRight, Trash2, User, CreditCard } from 'lucide-react';

// --- DATOS DE PRODUCTOS ---
const initialProducts = [
  { id: 1, name: "Colchon + Base", price: 21519, category: "Colchones", image: "/colchon2.jpg" },
  { id: 2, name: "Colchones Individuales", price: 5990, category: "Colchones", image: "/colchon1.jpg" },
  { id: 3, name: "Colchones Matrimoniales", price: 8890, category: "Colchones", image: "/colchon3.jpg" },
  { id: 4, name: "Almohadas", price: 250, category: "Almohadas", image: "/almohada1.jpg" },
  { id: 5, name: "Sabanas King Size", price: 450, category: "Sabanas", image: "/sabanas1.jpg" },
  { id: 6, name: "Colchas", price: 600, category: "Colchas", image: "/colchas1.jpg" },
  { id: 7, name: "Refrigeradores", price: 6500, category: "Electrodomesticos", image: "/aparatos1.jpg" },
  { id: 8, name: "Lavadoras", price: 4200, category: "Electrodomesticos", image: "/aparatos2.jpg" },
];

// --- COMPONENTE PRINCIPAL ---
export default function App() {
  const [view, setView] = useState('home');
  const [cart, setCart] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('Todos');
  const [checkoutData, setCheckoutData] = useState({ paymentMethod: 'tarjeta', name: '', email: 'pantoja0@hotmail.com', phone: '3318070194' });

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (productId) => setCart(cart.filter(item => item.id !== productId));
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <nav className="bg-indigo-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="bg-yellow-400 p-1 rounded-full"><ArrowRight className="text-indigo-900 h-6 w-6 transform rotate-180" /></div>
            <h1 className="text-2xl font-bold tracking-tight">Colchones Danny's Outlet</h1>
          </div>
          <div className="flex items-center space-x-6">
            <button className="relative p-2 hover:bg-indigo-800 rounded-full transition" onClick={() => setView('cart')}>
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{cart.length}</span>}
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        {view === 'home' && (
          <HomeView 
            products={initialProducts} 
            addToCart={addToCart} 
            categoryFilter={categoryFilter} 
            setCategoryFilter={setCategoryFilter} 
          />
        )}
        {view === 'cart' && <CartView cart={cart} removeFromCart={removeFromCart} total={cartTotal} onCheckout={() => setView('checkout')} onBack={() => setView('home')} />}
        {view === 'checkout' && <CheckoutView total={cartTotal} onBack={() => setView('cart')} onSubmit={() => setView('success')} data={checkoutData} setData={setCheckoutData} />}
        {view === 'success' && <SuccessView onHome={() => { setCart([]); setView('home'); }} />}
      </main>

      <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">© 2025 Colchones Danny's. Todos los derechos reservados.</p>
          <p className="text-sm text-gray-500">Envíos a todo México | Pagos Seguros | Powered by Pantoja ® 2025 </p>
        </div>
      </footer>

      <div className="fixed bottom-6 right-6 z-50">
        {!isChatOpen && (
          <button onClick={() => setIsChatOpen(true)} className="bg-yellow-400 hover:bg-yellow-500 text-indigo-900 rounded-full p-4 shadow-xl transition-transform hover:scale-110 flex items-center gap-2 font-bold">
            <MessageCircle className="h-6 w-6" /><span>¿Ayuda?</span>
          </button>
        )}
        {isChatOpen && <ChatWindow onClose={() => setIsChatOpen(false)} />}
      </div>
    </div>
  );
}

// --- VISTAS ---

function HomeView({ products, addToCart, categoryFilter, setCategoryFilter }) {
  const categories = ['Todos', 'Colchones', 'Almohadas', 'Sabanas', 'Colchas', 'Electrodomesticos'];
  const filteredProducts = categoryFilter === 'Todos' ? products : products.filter(p => p.category === categoryFilter);

  return (
    <div>
      <div className="bg-indigo-600 rounded-3xl p-8 md:p-12 mb-12 text-white overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          {/* LOGO INSERTADO AQUÍ */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/20 overflow-hidden bg-white shadow-inner">
              <img 
                src="/danylogo.jpg" 
                alt="Danny's Logo" 
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "https://via.placeholder.com/150?text=Logo"; }}
              />
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Ventas de mayoreo y menudeo</h2>
            <p className="text-lg opacity-90">Encuentra desde colchones hasta electrodomésticos al mejor precio.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map(cat => (
          <button key={cat} onClick={() => setCategoryFilter(cat)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${categoryFilter === cat ? 'bg-indigo-900 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden border border-gray-100 group">
            <div className="h-64 overflow-hidden relative bg-white flex items-center justify-center">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-contain p-4 transform group-hover:scale-110 transition duration-500"
                onError={(e) => { e.target.src = "https://via.placeholder.com/400x400?text=Sin+Imagen"; }}
              />
              <div className="absolute top-2 right-2 bg-gray-100/90 px-2 py-1 rounded text-xs font-bold text-indigo-900 shadow">
                {product.category}
              </div>
            </div>
            <div className="p-4 border-t border-gray-100">
              <h3 className="font-bold text-lg mb-1 text-gray-800 truncate">{product.name}</h3>
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-indigo-600">${product.price}</span>
                <button onClick={() => addToCart(product)} className="bg-yellow-400 hover:bg-yellow-500 text-indigo-900 p-2 rounded-full shadow-sm active:scale-95 transition">
                  <ShoppingCart size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CartView({ cart, removeFromCart, total, onCheckout, onBack }) {
  if (cart.length === 0) return (
    <div className="text-center py-20">
      <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"><ShoppingCart className="h-10 w-10 text-indigo-300" /></div>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">Tu carrito está vacío</h2>
      <button onClick={onBack} className="text-indigo-600 font-semibold hover:underline">Volver a la tienda</button>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <button onClick={onBack}><ArrowRight className="rotate-180 h-6 w-6 text-gray-400 hover:text-gray-800" /></button> 
        Carrito de Compras
      </h2>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {cart.map((item, index) => (
          <div key={index} className="flex items-center p-4 border-b last:border-0 hover:bg-gray-50">
            <img src={item.image} alt={item.name} className="w-16 h-16 object-contain bg-gray-100 rounded-md" />
            <div className="ml-4 flex-1">
              <h4 className="font-bold text-gray-800">{item.name}</h4>
              <p className="text-sm text-gray-500">{item.category}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold text-gray-900">${item.price}</span>
              <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
        <div className="p-6 bg-gray-50">
          <div className="flex justify-between items-center mb-6"><span className="text-lg text-gray-600">Total a Pagar:</span><span className="text-3xl font-bold text-indigo-900">${total}</span></div>
          <button onClick={onCheckout} className="w-full bg-indigo-900 hover:bg-indigo-800 text-white py-4 rounded-lg font-bold text-lg shadow transition">Proceder al Pago</button>
        </div>
      </div>
    </div>
  );
}

function CheckoutView({ total, onBack, onSubmit, data, setData }) {
  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <button onClick={onBack}><ArrowRight className="rotate-180 h-6 w-6 text-gray-400 hover:text-gray-800" /></button> 
        Finalizar Compra
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><User size={20} className="text-indigo-600" /> Datos de Contacto</h3>
          <div className="space-y-4">
            <input type="text" placeholder="Nombre Completo" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
            <input type="email" name="email" value={data.email} onChange={handleChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none bg-yellow-50" />
            <input type="tel" name="phone" value={data.phone} onChange={handleChange} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none bg-yellow-50" />
            <textarea placeholder="Dirección de Envío..." className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" rows="2"></textarea>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><CreditCard size={20} className="text-indigo-600" /> Método de Pago</h3>
            <div className="space-y-3">
              {['tarjeta', 'transferencia', 'efectivo'].map(m => (
                <label key={m} className={`flex items-center p-3 border rounded-lg cursor-pointer transition ${data.paymentMethod === m ? 'border-indigo-600 bg-indigo-50' : 'hover:bg-gray-50'}`}>
                  <input type="radio" name="paymentMethod" value={m} checked={data.paymentMethod === m} onChange={handleChange} className="text-indigo-600 focus:ring-indigo-500" />
                  <span className="ml-3 font-medium capitalize">{m}</span>
                </label>
              ))}
            </div>
          </div>
          <button onClick={onSubmit} className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-bold text-lg shadow-lg transition transform hover:-translate-y-0.5">Pagar ${total}</button>
        </div>
      </div>
    </div>
  );
}

function SuccessView({ onHome }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-4">
      <div className="bg-green-100 p-6 rounded-full mb-6 animate-bounce"><div className="bg-green-500 p-4 rounded-full text-white"><svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg></div></div>
      <h2 className="text-3xl font-bold text-gray-800 mb-2">¡Pedido Recibido!</h2>
      <p className="text-gray-600 max-w-md mb-6">Gracias por comprar en <strong>Colchones Danny's</strong>. Estamos preparando tu paquete.</p>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md w-full mb-8 text-left">
        <h4 className="font-bold text-blue-800 text-sm uppercase mb-2 tracking-wide">Estado de Notificaciones (Demo)</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-green-700"><span className="bg-green-200 rounded-full p-1">✓</span><span>Correo enviado a: <strong>pantoja0@hotmail.com</strong></span></div>
          <div className="flex items-center gap-2 text-green-700"><span className="bg-green-200 rounded-full p-1">✓</span><span>SMS/WhatsApp enviado a: <strong>3318070194</strong></span></div>
        </div>
      </div>
      <button onClick={onHome} className="bg-indigo-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-800 transition">Volver a Comprar</button>
    </div>
  );
}

// --- CHATBOT OPTIMIZADO PARA EL NEGOCIO ---
function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { text: "¡Hola! Soy el asistente virtual de Danny's Outlet. 🤖 ¿Buscas un descanso perfecto? Pregúntame sobre colchones, envíos o precios.", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      let botResponse = "No estoy seguro de entenderte. ¿Te gustaría saber sobre nuestros colchones, formas de pago o costos de envío?";
      const lowerInput = input.toLowerCase();

      // VALIDACIÓN 1: Saludo y Bienvenida
      if (lowerInput.includes('hola') || lowerInput.includes('buenas')) {
        botResponse = "¡Hola! Un gusto saludarte. Tenemos las mejores marcas de colchones y accesorios para tu hogar. ¿Qué categoría te interesa hoy?";
      } 
      // VALIDACIÓN 2: Precios Generales
      else if (lowerInput.includes('precio') || lowerInput.includes('costo') || lowerInput.includes('cuanto vale')) {
        botResponse = "Nuestras almohadas inician en $250 y los colchones desde $5,990. ¡Incluso tenemos paquetes de Colchón + Base en promoción!";
      } 
      // VALIDACIÓN 3: Medidas de Colchones
      else if (lowerInput.includes('medida') || lowerInput.includes('tamaño') || lowerInput.includes('king') || lowerInput.includes('matrimonial')) {
        botResponse = "Manejamos todas las medidas: Individual, Matrimonial, Queen y King Size. ¿Buscas alguna en especial?";
      } 
      // VALIDACIÓN 4: Envíos
      else if (lowerInput.includes('envio') || lowerInput.includes('domicilio') || lowerInput.includes('entrega')) {
        botResponse = "Realizamos envíos a todo México. En la zona metropolitana de Guadalajara, ¡tu pedido puede llegar hoy mismo!";
      } 
      // VALIDACIÓN 5: Métodos de Pago
      else if (lowerInput.includes('pago') || lowerInput.includes('tarjeta') || lowerInput.includes('transferencia')) {
        botResponse = "Puedes pagar con Tarjeta de Crédito/Débito, Transferencia Bancaria o incluso efectivo al recibir tu producto.";
      } 
      // VALIDACIÓN 6: Ubicación
      else if (lowerInput.includes('donde') || lowerInput.includes('tienda') || lowerInput.includes('ubicacion')) {
        botResponse = "Somos tienda online con bodegas principales en Jalisco. Esto nos permite darte los mejores precios de Outlet del mercado.";
      } 
      // VALIDACIÓN 7: Almohadas y Blancos
      else if (lowerInput.includes('almohada') || lowerInput.includes('sabana') || lowerInput.includes('colcha')) {
        botResponse = "¡Sí! Tenemos almohadas desde $250 y sábanas de alta calidad. Puedes verlas seleccionando la categoría en el menú principal.";
      } 
      // VALIDACIÓN 8: Electrodomésticos
      else if (lowerInput.includes('electro') || lowerInput.includes('tele') || lowerInput.includes('aparato')) {
        botResponse = "Además de descanso, tenemos una sección de tecnología y hogar con televisores y electrodomésticos a precios de remate.";
      } 
      // VALIDACIÓN 9: Garantía
      else if (lowerInput.includes('garantia') || lowerInput.includes('seguro')) {
        botResponse = "Todos nuestros colchones cuentan con garantía directa contra defectos de fábrica para que duermas tranquilo.";
      } 
      // VALIDACIÓN 10: Descuentos/Mayoreo
      else if (lowerInput.includes('mayoreo') || lowerInput.includes('descuento') || lowerInput.includes('barato')) {
        botResponse = "¡Manejamos precios especiales para mayoristas y hoteles! Cuéntame cuántas unidades necesitas para darte un presupuesto.";
      }

      setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className="bg-white w-80 sm:w-96 h-96 rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden">
      <div className="bg-indigo-900 p-4 flex justify-between items-center text-white">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="font-bold">Asistente Danny's</span>
        </div>
        <button onClick={onClose} className="hover:text-gray-300"><X size={20} /></button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
              msg.sender === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 border-t bg-white flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Escribe tu duda..."
          className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-indigo-600 bg-gray-50"
        />
        <button 
          onClick={handleSend}
          className="bg-yellow-400 hover:bg-yellow-500 text-indigo-900 p-2 rounded-full transition"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}