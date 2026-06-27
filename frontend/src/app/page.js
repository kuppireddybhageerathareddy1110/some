"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const DEMO_EMAIL = "demo@tomato.app";
const DEMO_PASSWORD = "demo1234";
const roleCredentials = {
  customer: { label: "Customer", email: DEMO_EMAIL, password: DEMO_PASSWORD, token: "demo-token-tomato" },
  restaurant: { label: "Restaurant", email: "restaurant@tomato.app", password: "kitchen123", token: "demo-token-restaurant" },
  driver: { label: "Driver", email: "driver@tomato.app", password: "rider123", token: "demo-token-driver" },
  admin: { label: "Admin", email: "admin@tomato.app", password: "admin123", token: "demo-token-admin" },
};

const restaurants = [
  { id: "r1", name: "Green Fork Bistro", cuisine: "Salads, bowls", rating: "4.8", eta: "18-24 min", image: "food_1.png", status: "Accepting orders", orders: 128 },
  { id: "r2", name: "Wrap District", cuisine: "Rolls, sandwiches", rating: "4.7", eta: "20-28 min", image: "food_5.png", status: "High demand", orders: 94 },
  { id: "r3", name: "Pasta Central", cuisine: "Italian, desserts", rating: "4.9", eta: "22-30 min", image: "food_16.png", status: "Priority partner", orders: 156 },
  { id: "r4", name: "Wok & Flame", cuisine: "Noodles, Asian", rating: "4.6", eta: "16-23 min", image: "food_29.png", status: "Fast lane", orders: 87 },
];

const drivers = [
  { id: "d1", name: "Arjun R", zone: "Central", vehicle: "E-bike", status: "Available", rating: "4.9", deliveries: 1840 },
  { id: "d2", name: "Meera S", zone: "North", vehicle: "Scooter", status: "On delivery", rating: "4.8", deliveries: 1612 },
  { id: "d3", name: "Rahul K", zone: "West", vehicle: "Bike", status: "Pickup ready", rating: "4.7", deliveries: 1324 },
];

const roleFeatures = {
  customer: ["Personalized menu feed", "Fast reorder and live cart", "Checkout with delivery timeline"],
  restaurant: ["Kitchen queue controls", "Menu inventory and item availability", "Payout and prep-time dashboard"],
  driver: ["Assigned delivery board", "Pickup and drop route status", "Earnings and delivery history"],
  admin: ["Marketplace control tower", "Restaurant, driver, and order moderation", "SLA, support, and revenue overview"],
};

const storyboardSteps = [
  { title: "Discover", text: "Customers compare restaurants, delivery windows, and popular dishes before adding items." },
  { title: "Confirm", text: "Checkout validates account state, address, basket totals, and live delivery promises." },
  { title: "Prepare", text: "Restaurants receive the queue, update item availability, and mark packing progress." },
  { title: "Deliver", text: "Drivers are matched by zone and status while admins monitor marketplace health." },
];

const feedbackTopics = ["Customer app", "Restaurant portal", "Driver fleet", "Admin tools", "Checkout"];

const fallbackFoods = [
  { _id: "local-1", restaurantId: "r1", restaurant: "Green Fork Bistro", name: "Greek Salad", price: 12, category: "Salad", image: "food_1.png", description: "Crisp greens, feta, olives, and lemon herb dressing." },
  { _id: "local-2", restaurantId: "r2", restaurant: "Wrap District", name: "Veg Rolls", price: 18, category: "Rolls", image: "food_5.png", description: "Soft wraps packed with spiced vegetables and chutney." },
  { _id: "local-3", restaurantId: "r2", restaurant: "Wrap District", name: "Chicken Sandwich", price: 24, category: "Sandwich", image: "food_10.png", description: "Grilled chicken, fresh slaw, and smoky house sauce." },
  { _id: "local-4", restaurantId: "r3", restaurant: "Pasta Central", name: "Creamy Pasta", price: 20, category: "Pasta", image: "food_16.png", description: "Silky cream sauce, herbs, and parmesan finish." },
  { _id: "local-5", restaurantId: "r3", restaurant: "Pasta Central", name: "Chocolate Cake", price: 14, category: "Cake", image: "food_22.png", description: "Rich layered cake with dark chocolate ganache." },
  { _id: "local-6", restaurantId: "r4", restaurant: "Wok & Flame", name: "Noodles Bowl", price: 22, category: "Noodles", image: "food_29.png", description: "Wok tossed noodles with vegetables and sesame." },
  { _id: "local-7", restaurantId: "r1", restaurant: "Green Fork Bistro", name: "Clover Avocado Bowl", price: 17, category: "Healthy", image: "food_2.png", description: "Avocado, quinoa, greens, seeds, and citrus vinaigrette." },
  { _id: "local-8", restaurantId: "r4", restaurant: "Wok & Flame", name: "Schezwan Noodles", price: 19, category: "Noodles", image: "food_30.png", description: "Hot wok noodles with crisp vegetables and chili garlic oil." },
  { _id: "local-9", restaurantId: "r2", restaurant: "Wrap District", name: "Paneer Tikka Wrap", price: 16, category: "Rolls", image: "food_6.png", description: "Charred paneer, onion relish, and mint yogurt in a soft wrap." },
  { _id: "local-10", restaurantId: "r3", restaurant: "Pasta Central", name: "Tomato Basil Pasta", price: 18, category: "Pasta", image: "food_17.png", description: "Pomodoro sauce, basil, olive oil, and parmesan." },
  { _id: "local-11", restaurantId: "r1", restaurant: "Green Fork Bistro", name: "Rainbow Salad", price: 15, category: "Salad", image: "food_3.png", description: "Seasonal vegetables, greens, chickpeas, and tahini dressing." },
  { _id: "local-12", restaurantId: "r3", restaurant: "Pasta Central", name: "Berry Cheesecake", price: 13, category: "Cake", image: "food_23.png", description: "Cream cheese filling, berry glaze, and butter biscuit base." },
];

const categories = ["All", "Salad", "Rolls", "Sandwich", "Pasta", "Cake", "Noodles", "Healthy"];
const serviceMetrics = [
  { value: "18m", label: "avg. dispatch" },
  { value: "99.9%", label: "checkout uptime" },
  { value: "24/7", label: "support desk" },
];

const promises = [
  { title: "Verified kitchens", text: "Every partner is quality checked before it appears in the live menu." },
  { title: "Priority routing", text: "Orders are prepared, packed, and routed through the fastest available lane." },
  { title: "Secure checkout", text: "Auth state stays local, while real orders continue through the Express API." },
];

const timeline = [
  "Order received",
  "Kitchen accepted",
  "Packing",
  "Rider assigned",
];

function Icon({ name }) {
  const paths = {
    search: "M11 19a8 8 0 1 1 5.3-14A8 8 0 0 1 11 19Zm6-2 4 4",
    bag: "M6 8h12l-1 13H7L6 8Zm3 0a3 3 0 0 1 6 0",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7 9a7 7 0 0 0-14 0",
    minus: "M5 12h14",
    plus: "M12 5v14M5 12h14",
    bike: "M5 17a3 3 0 1 0 0 .1M19 17a3 3 0 1 0 0 .1M8 17h5l2-8h2l2 8M7 9h4",
    shield: "M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z",
    clock: "M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    store: "M4 10h16l-1-5H5l-1 5Zm1 0v10h14V10M8 20v-6h8v6",
    chart: "M4 19V5M8 17v-5M13 17V8M18 17v-9M4 19h17",
  };

  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

function assetUrl(food) {
  if (!food?.image) return "/assets/food_1.png";
  if (food.image.startsWith("http")) return food.image;
  if (food._id?.startsWith("local-")) return `/assets/${food.image}`;
  return `${API_URL}/images/${food.image}`;
}

export default function Home() {
  const [foods, setFoods] = useState(fallbackFoods);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({});
  const [token, setToken] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [message, setMessage] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [authDefaults, setAuthDefaults] = useState({ email: "", password: "" });
  const [lastOrder, setLastOrder] = useState(null);
  const [activeRole, setActiveRole] = useState("customer");
  const [sessionRole, setSessionRole] = useState("customer");
  const [feedback, setFeedback] = useState({ rating: "5", topic: "Customer app", message: "" });
  const [feedbackSent, setFeedbackSent] = useState(false);

  useEffect(() => {
    const tokenTimer = window.setTimeout(() => {
      setToken(localStorage.getItem("food-del-token") || "");
      setSessionRole(localStorage.getItem("food-del-role") || "customer");
    }, 0);

    fetch(`${API_URL}/api/food/list`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.data) && data.data.length) {
          setFoods(data.data);
        }
      })
      .catch(() => setMessage("Using built-in menu preview until the backend is running."));

    return () => window.clearTimeout(tokenTimer);
  }, []);

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesCategory = category === "All" || food.category === category;
      const text = `${food.name} ${food.description || ""} ${food.category}`.toLowerCase();
      return matchesCategory && text.includes(query.toLowerCase());
    });
  }, [foods, category, query]);

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .map(([id, quantity]) => {
        const food = foods.find((item) => item._id === id);
        return food ? { ...food, quantity } : null;
      })
      .filter(Boolean);
  }, [cart, foods]);

  const subtotal = cartLines.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal > 0 ? 3 : 0;
  const total = subtotal + delivery;

  function addToCart(id) {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  }

  function removeFromCart(id) {
    setCart((current) => {
      const next = { ...current };
      if (next[id] > 1) next[id] -= 1;
      else delete next[id];
      return next;
    });
  }

  async function submitAuth(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      password: form.get("password"),
    };

    const role = roleCredentials[activeRole];
    if (authMode === "login" && payload.email === role.email && payload.password === role.password) {
      const demoToken = role.token;
      localStorage.setItem("food-del-token", demoToken);
      localStorage.setItem("food-del-role", activeRole);
      setToken(demoToken);
      setSessionRole(activeRole);
      setAuthOpen(false);
      setMessage(`${role.label} demo signed in. Role features are enabled for preview.`);
      return;
    }

    const endpoint = authMode === "login" ? "/api/user/login" : "/api/user/register";
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();

    if (data.success && data.token) {
      localStorage.setItem("food-del-token", data.token);
      setToken(data.token);
      setAuthOpen(false);
      setMessage("Signed in. You can place orders now.");
    } else {
      setMessage(data.message || "Authentication failed.");
    }
  }

  async function placeOrder(event) {
    event.preventDefault();
    if (!token) {
      setAuthOpen(true);
      setMessage("Sign in before placing your order.");
      return;
    }
    if (!cartLines.length) {
      setMessage("Add at least one item to your bag.");
      return;
    }

    setPlacingOrder(true);
    const form = new FormData(event.currentTarget);
    const userData = Object.fromEntries(form.entries());

    if (token.startsWith("demo-token-")) {
      setPlacingOrder(false);
      setCart({});
      setLastOrder({ id: "DEMO-2048", customer: userData.firstName || "Guest", total, status: "Kitchen accepted" });
      setMessage(`Demo order placed for ${userData.firstName || "guest"}. No backend request was sent.`);
      return;
    }

    const response = await fetch(`${API_URL}/api/order/place`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token,
      },
      body: JSON.stringify({ items: cartLines, totalAmount: total, userData }),
    });
    const data = await response.json();
    setPlacingOrder(false);

    if (data.success) {
      setCart({});
      setLastOrder({ id: "LIVE", customer: userData.firstName || "Guest", total, status: "Order received" });
      setMessage("Order placed successfully.");
    } else {
      setMessage(data.message || "Order failed.");
    }
  }

  function submitFeedback(event) {
    event.preventDefault();
    setFeedbackSent(true);
    setMessage(`Feedback received for ${feedback.topic}. Rating: ${feedback.rating}/5.`);
  }

  return (
    <main className="app-shell">
      <nav className="topbar">
        <a href="#home" className="brand" aria-label="Tomato home">
          <Image src="/assets/logo.png" alt="" width={116} height={28} priority />
        </a>
        <div className="nav-links">
          <a href="#home">Overview</a>
          <a href="#restaurants">Restaurants</a>
          <a href="#menu">Menu</a>
          <a href="#fleet">Drivers</a>
          <a href="#storyboard">Storyboard</a>
          <a href="#cart">Cart</a>
          <a href="#checkout">Checkout</a>
          <a href="#feedback">Feedback</a>
        </div>
        <div className="top-actions">
          <button className="icon-button" aria-label="Search menu" onClick={() => document.getElementById("menu-search")?.focus()}>
            <Icon name="search" />
          </button>
          <a className="icon-button bag-button" href="#cart" aria-label="Open cart">
            <Icon name="bag" />
            {cartLines.length > 0 && <span>{cartLines.reduce((sum, item) => sum + item.quantity, 0)}</span>}
          </a>
          <button className="pill-button" onClick={() => setAuthOpen(true)}>
            <Icon name="user" />
            {token ? "Account" : "Sign in"}
          </button>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <h1>Enterprise food ordering for fast-moving teams.</h1>
          <p>A marketplace-grade ordering system with restaurant onboarding, driver assignment, fast catalog browsing, and admin control surfaces inspired by modern commerce and delivery platforms.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#menu">Order now</a>
            <a className="secondary-button" href="#cart">View bag</a>
          </div>
          <div className="metric-strip" aria-label="Service metrics">
            {serviceMetrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <Image src="/assets/header_img.png" alt="Assorted restaurant dishes" fill sizes="(max-width: 900px) 100vw, 48vw" priority />
          <div className="hero-status-card">
            <span><Icon name="clock" /> Live kitchen queue</span>
            <strong>12 active orders</strong>
            <small>Current prep window: 18-24 min</small>
          </div>
        </div>
      </section>

      {message && <p className="status-message">{message}</p>}

      <section className="enterprise-band" aria-label="Enterprise service promises">
        {promises.map((item) => (
          <article key={item.title}>
            <Icon name="shield" />
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section id="restaurants" className="section marketplace-section">
        <div className="section-heading">
          <div>
            <p className="section-label">Restaurant network</p>
            <h2>Verified partners by cuisine and speed</h2>
          </div>
          <span className="ops-badge">{restaurants.length} live kitchens</span>
        </div>
        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <article className="restaurant-card" key={restaurant.id}>
              <div className="restaurant-image">
                <Image src={`/assets/${restaurant.image}`} alt="" fill sizes="280px" />
              </div>
              <div className="restaurant-body">
                <span>{restaurant.status}</span>
                <h3>{restaurant.name}</h3>
                <p>{restaurant.cuisine}</p>
                <div>
                  <strong>{restaurant.rating} rating</strong>
                  <strong>{restaurant.eta}</strong>
                  <strong>{restaurant.orders} orders</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="menu" className="section menu-section">
        <div className="section-heading">
          <div>
            <p className="section-label">Explore menu</p>
            <h2>Pick a craving</h2>
          </div>
          <label className="search-field">
            <Icon name="search" />
            <input id="menu-search" placeholder="Search dishes" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>

        <div className="category-strip" role="tablist" aria-label="Food categories">
          {categories.map((item) => (
            <button key={item} className={item === category ? "active" : ""} onClick={() => setCategory(item)} role="tab" aria-selected={item === category}>
              {item}
            </button>
          ))}
        </div>

        <div className="food-grid">
          {filteredFoods.map((food) => (
            <article className="food-card" key={food._id}>
              <div className="food-image">
                <Image src={assetUrl(food)} alt={food.name} fill sizes="(max-width: 700px) 90vw, 260px" />
              </div>
              <div className="food-body">
                <div>
                  <h3>{food.name}</h3>
                  <span className="restaurant-source">{food.restaurant || "Tomato partner"}</span>
                  <p>{food.description || "Freshly prepared and packed for delivery."}</p>
                </div>
                <div className="food-footer">
                  <strong>${food.price}</strong>
                  {cart[food._id] ? (
                    <div className="quantity-control">
                      <button onClick={() => removeFromCart(food._id)} aria-label={`Remove ${food.name}`}><Icon name="minus" /></button>
                      <span>{cart[food._id]}</span>
                      <button onClick={() => addToCart(food._id)} aria-label={`Add ${food.name}`}><Icon name="plus" /></button>
                    </div>
                  ) : (
                    <button className="add-button" onClick={() => addToCart(food._id)}>Add</button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="fleet" className="section fleet-section">
        <div className="section-heading">
          <div>
            <p className="section-label">Driver fleet</p>
            <h2>Respective riders matched to zones</h2>
          </div>
          <span className="ops-badge">Auto assignment</span>
        </div>
        <div className="driver-grid">
          {drivers.map((driver) => (
            <article className="driver-card" key={driver.id}>
              <div className="driver-avatar">{driver.name.split(" ").map((part) => part[0]).join("")}</div>
              <div>
                <span>{driver.status}</span>
                <h3>{driver.name}</h3>
                <p>{driver.zone} zone - {driver.vehicle}</p>
              </div>
              <div className="driver-stats">
                <strong>{driver.rating}</strong>
                <span>{driver.deliveries} deliveries</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="cart" className="section cart-checkout-grid">
        <div className="cart-panel">
          <div className="section-heading compact">
            <div>
              <p className="section-label">Your bag</p>
              <h2>Ready for checkout</h2>
            </div>
          </div>
          {cartLines.length ? (
            <div className="cart-lines">
              {cartLines.map((item) => (
                <div className="cart-line" key={item._id}>
                  <Image src={assetUrl(item)} alt="" width={72} height={72} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.quantity} x ${item.price}</p>
                  </div>
                  <strong>${item.quantity * item.price}</strong>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">Your cart is empty. Add dishes from the menu to start an order.</p>
          )}
          <div className="totals">
            <span>Subtotal <strong>${subtotal}</strong></span>
            <span>Delivery <strong>${delivery}</strong></span>
            <span className="grand-total">Total <strong>${total}</strong></span>
          </div>
          <div className="account-card">
            <span>{token ? `${roleCredentials[sessionRole]?.label || "User"} session` : "Guest checkout"}</span>
            <strong>{token ? roleFeatures[sessionRole]?.[0] : "Sign in to place orders"}</strong>
          </div>
        </div>

        <form id="checkout" className="checkout-panel" onSubmit={placeOrder}>
          <p className="section-label">Delivery details</p>
          <h2>Send it to your door</h2>
          <div className="form-grid">
            <input name="firstName" placeholder="First name" required />
            <input name="lastName" placeholder="Last name" required />
            <input name="email" type="email" placeholder="Email address" required />
            <input name="phone" placeholder="Phone" required />
            <input name="street" className="full" placeholder="Street address" required />
            <input name="city" placeholder="City" required />
            <input name="state" placeholder="State" required />
          </div>
          <button className="primary-button wide" disabled={placingOrder}>{placingOrder ? "Placing order..." : "Place order"}</button>
        </form>
      </section>

      <section id="storyboard" className="section storyboard-section">
        <div className="section-heading">
          <div>
            <p className="section-label">Storyboard</p>
            <h2>From discovery to delivery control</h2>
          </div>
          <span className="ops-badge">4-stage flow</span>
        </div>
        <div className="storyboard-grid">
          {storyboardSteps.map((step, index) => (
            <article className="story-card" key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section operations-section">
        <div className="section-heading compact">
          <div>
            <p className="section-label">Order operations</p>
            <h2>Live delivery timeline</h2>
          </div>
          <span className="ops-badge">{lastOrder ? lastOrder.id : "Preview"}</span>
        </div>
        <div className="timeline-panel">
          <div className="order-summary">
            <span>{lastOrder ? lastOrder.status : "No active order"}</span>
            <strong>{lastOrder ? `$${lastOrder.total}` : "Place a demo order to activate tracking"}</strong>
            <p>{lastOrder ? `Customer: ${lastOrder.customer}` : "The timeline updates after checkout and remains clean for enterprise demos."}</p>
          </div>
          <div className="timeline-list">
            {timeline.map((item, index) => (
              <div className={index <= (lastOrder ? 1 : 0) ? "done" : ""} key={item}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section role-section">
        <div className="section-heading">
          <div>
            <p className="section-label">Role portals</p>
            <h2>Customer, restaurant, driver, and admin features</h2>
          </div>
          <button className="secondary-button" onClick={() => setAuthOpen(true)}>Open login</button>
        </div>
        <div className="role-grid">
          {Object.entries(roleCredentials).map(([key, role]) => (
            <article className={key === sessionRole && token ? "role-card active" : "role-card"} key={key}>
              <Icon name={key === "restaurant" ? "store" : key === "driver" ? "bike" : key === "admin" ? "chart" : "user"} />
              <span>{role.label} login</span>
              <h3>{role.email}</h3>
              <ul>
                {roleFeatures[key].map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="feedback" className="section feedback-section">
        <div className="feedback-panel">
          <div>
            <p className="section-label">Feedback</p>
            <h2>Improve the marketplace experience</h2>
            <p>Capture feedback from customers, restaurants, drivers, or admins during product demos and hand it to the product team.</p>
            {feedbackSent && (
              <div className="feedback-receipt">
                <strong>Latest feedback</strong>
                <span>{feedback.topic} - {feedback.rating}/5</span>
                <p>{feedback.message || "No written note provided."}</p>
              </div>
            )}
          </div>
          <form className="feedback-form" onSubmit={submitFeedback}>
            <label>
              Rating
              <div className="rating-row" role="radiogroup" aria-label="Feedback rating">
                {["1", "2", "3", "4", "5"].map((rating) => (
                  <button
                    type="button"
                    className={feedback.rating === rating ? "active" : ""}
                    key={rating}
                    onClick={() => setFeedback((current) => ({ ...current, rating }))}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </label>
            <label>
              Topic
              <select value={feedback.topic} onChange={(event) => setFeedback((current) => ({ ...current, topic: event.target.value }))}>
                {feedbackTopics.map((topic) => <option key={topic}>{topic}</option>)}
              </select>
            </label>
            <label>
              Message
              <textarea
                placeholder="What should be improved or kept?"
                value={feedback.message}
                onChange={(event) => setFeedback((current) => ({ ...current, message: event.target.value }))}
              />
            </label>
            <button className="primary-button wide">Submit feedback</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <span>Tomato food delivery</span>
        <span>Fresh food, fast checkout</span>
      </footer>

      {authOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setAuthOpen(false)}>
          <form className="auth-modal" onSubmit={submitAuth} onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="close-button" onClick={() => setAuthOpen(false)}>x</button>
            <p className="section-label">{authMode === "login" ? "Welcome back" : "Create account"}</p>
            <h2>{authMode === "login" ? `${roleCredentials[activeRole].label} login` : "Join Tomato"}</h2>
            <div className="role-tabs" role="tablist" aria-label="Login role">
              {Object.entries(roleCredentials).map(([key, role]) => (
                <button
                  type="button"
                  key={key}
                  className={activeRole === key ? "active" : ""}
                  onClick={() => {
                    setActiveRole(key);
                    setAuthDefaults({ email: role.email, password: role.password });
                  }}
                >
                  {role.label}
                </button>
              ))}
            </div>
            {authMode === "login" && (
              <button
                type="button"
                className="demo-credential"
                onClick={() => setAuthDefaults({ email: roleCredentials[activeRole].email, password: roleCredentials[activeRole].password })}
              >
                <span>Demo credentials</span>
                <strong>{roleCredentials[activeRole].email}</strong>
                <small>{roleCredentials[activeRole].password}</small>
              </button>
            )}
            {authMode === "register" && <input name="name" placeholder="Full name" required />}
            <input name="email" type="email" placeholder="Email address" required value={authDefaults.email} onChange={(event) => setAuthDefaults((current) => ({ ...current, email: event.target.value }))} />
            <input name="password" type="password" placeholder="Password" required value={authDefaults.password} onChange={(event) => setAuthDefaults((current) => ({ ...current, password: event.target.value }))} />
            <button className="primary-button wide">{authMode === "login" ? "Sign in" : "Create account"}</button>
            <button type="button" className="text-button" onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}>
              {authMode === "login" ? "Need an account? Register" : "Already registered? Sign in"}
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
