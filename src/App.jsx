import React, { useMemo, useState } from 'react';
import { Routes, Route, NavLink, Link, useParams } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BookOpen, ChefHat, Check, ChevronDown,
  Clock3, Download, Instagram, Mail, Menu, ShieldCheck, Sparkles,
  Utensils, X, Heart, MessageCircle, BookMarked
} from 'lucide-react';
import { products, business } from './data';

const money = (amount) => new Intl.NumberFormat('en-ZA', {
  style: 'currency', currency: 'ZAR', maximumFractionDigits: 0
}).format(amount);

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="brand" onClick={close}>
        <span className="brand-mark"><ChefHat size={21}/></span>
        <span>delights<span className="brand-light"> house</span><small>COOK · CREATE · ENJOY</small></span>
      </Link>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/library" onClick={close}>Digital Library</NavLink>
        <NavLink to="/about" onClick={close}>About Us</NavLink>
        <NavLink to="/contact" onClick={close}>Contact</NavLink>
        <Link to="/library" className="nav-cta" onClick={close}>Explore library <ArrowUpRight size={15}/></Link>
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand">
        <Link to="/" className="brand brand-invert"><span className="brand-mark"><ChefHat size={21}/></span><span>delights<span className="brand-light"> house</span><small>COOK · CREATE · ENJOY</small></span></Link>
        <p>Inspiring confidence in the kitchen, one recipe at a time.</p>
        <span className="footer-note">Digital culinary guides made for curious home cooks.</span>
      </div>
      <div><h4>Explore</h4><Link to="/library">Digital Library</Link><Link to="/about">About Us</Link><Link to="/contact">Contact</Link></div>
      <div><h4>Customer care</h4><a href={`mailto:${business.email}`}>Email support</a><Link to="/contact">Frequently asked questions</Link></div>
      <div><h4>Legal</h4><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms of Sale</Link><Link to="/refund-policy">Refund & Cancellation</Link></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Delights House. All rights reserved.</span><span>Digital products · Prices in South African Rand (ZAR)</span></div>
  </footer>;
}

function PageIntro({eyebrow, title, text}) {
  return <section className="page-intro"><div className="container narrow"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div></section>;
}

function ProductCard({product}) {
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image">
      <img src={product.image} alt={product.title} loading="lazy"/>
      <span className="product-tag">{product.tag}</span>
      <span className="image-arrow"><ArrowUpRight size={18}/></span>
    </Link>
    <div className="product-info">
      <div className="product-meta"><span>{product.category}</span><span>Digital e-book</span></div>
      <h3><Link to={`/product/${product.id}`}>{product.title}</Link></h3>
      <p>{product.short}</p>
      <div className="product-bottom"><strong>{money(product.price)}</strong><Link to={`/product/${product.id}`} aria-label={`View ${product.title}`}><ArrowRight size={19}/></Link></div>
    </div>
  </article>;
}

function ProductGrid({items}) {
  return <div className="product-grid">{items.map(p => <ProductCard key={p.id} product={p}/>)}</div>;
}

function Home() {
  const featured = products.slice(0, 3);
  return <>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot"/> YOUR DIGITAL KITCHEN COMPANION</span>
          <h1>Make every meal<br/>a little more <em>delightful.</em></h1>
          <p className="hero-lead">Discover thoughtfully curated digital cookbooks and practical recipes to bring more confidence, creativity and joy into your kitchen.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/library">Explore the library <ArrowRight size={17}/></Link><Link className="text-link" to="/about">Get to know us <ArrowUpRight size={16}/></Link></div>
          <div className="hero-trust"><span><Check size={15}/> Easy-to-follow guides</span><span><Check size={15}/> Digital access</span><span><Check size={15}/> Cook at your pace</span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-photo" src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=90" alt="A beautifully prepared table of fresh food"/>
          <div className="hero-sticker"><span>THE JOY OF</span><strong>home<br/>cooking</strong><span>STARTS HERE</span></div>
          <div className="hero-caption"><span className="caption-icon"><BookOpen size={17}/></span><span><strong>Recipes worth keeping</strong><small>Ideas for your everyday table</small></span></div>
        </div>
      </div>
      <div className="hero-bottom container"><span>GOOD FOOD. GOOD MOMENTS.</span><span>01 — DISCOVER YOUR NEXT FAVOURITE</span></div>
    </section>

    <section className="benefits section-pad">
      <div className="container">
        <div className="section-heading centered"><span className="eyebrow">A FRESH WAY TO LEARN</span><h2>Good food begins with<br/><em>a little inspiration.</em></h2><p>Whether you are learning the basics or exploring new flavours, find practical ideas to make cooking feel rewarding.</p></div>
        <div className="benefit-grid">
          <div className="benefit"><span className="benefit-icon"><BookMarked/></span><h3>Practical learning</h3><p>Clear, approachable digital guides designed to make recipes easier to follow.</p></div>
          <div className="benefit"><span className="benefit-icon"><Download/></span><h3>Digital convenience</h3><p>Enjoy downloadable resources without waiting for a physical delivery.</p></div>
          <div className="benefit"><span className="benefit-icon"><Heart/></span><h3>Made for real life</h3><p>Find inspiration for family meals, special occasions and sweet moments.</p></div>
        </div>
      </div>
    </section>

    <section className="featured-section section-pad">
      <div className="container">
        <div className="section-top"><div><span className="eyebrow">THE DIGITAL LIBRARY</span><h2>Find something <em>delicious.</em></h2></div><Link className="text-link" to="/library">View all e-books <ArrowUpRight size={16}/></Link></div>
        <ProductGrid items={featured}/>
      </div>
    </section>

    <section className="categories-section section-pad">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">EXPLORE BY MOOD</span><h2>What are you in the mood <em>to make?</em></h2></div>
        <div className="category-grid">
          <Link to="/library?category=Homemade" className="category-tile"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85" alt="Homemade food"/><span><small>01 / EVERYDAY FAVOURITES</small><strong>Homemade<br/>recipes</strong><b>Explore <ArrowUpRight size={16}/></b></span></Link>
          <Link to="/library?category=Gourmet" className="category-tile"><img src="https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=900&q=85" alt="Gourmet cuisine"/><span><small>02 / SOMETHING SPECIAL</small><strong>Gourmet<br/>inspiration</strong><b>Explore <ArrowUpRight size={16}/></b></span></Link>
          <Link to="/library?category=Desserts" className="category-tile"><img src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85" alt="Desserts"/><span><small>03 / A SWEET FINISH</small><strong>Desserts &<br/>baking</strong><b>Explore <ArrowUpRight size={16}/></b></span></Link>
        </div>
      </div>
    </section>

    <section className="how-section section-pad">
      <div className="container how-grid">
        <div className="how-photo-wrap"><img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1100&q=85" alt="A home cook preparing a meal in a bright kitchen"/><div className="photo-note">A little inspiration<br/>goes a long way.</div></div>
        <div className="how-copy"><span className="eyebrow">SIMPLE FROM START TO FINISH</span><h2>Your next kitchen favourite is <em>four steps away.</em></h2><div className="steps">
          <div><b>01</b><span><strong>Explore the library</strong><small>Browse our digital cookbook collections.</small></span></div>
          <div><b>02</b><span><strong>Choose your guide</strong><small>Find the recipes and ideas you love.</small></span></div>
          <div><b>03</b><span><strong>Pay securely</strong><small>Complete your order through the available checkout.</small></span></div>
          <div><b>04</b><span><strong>Start cooking</strong><small>Access your digital guide and enjoy at your pace.</small></span></div>
        </div><Link to="/library" className="button button-dark">Find your next recipe <ArrowRight size={17}/></Link></div>
      </div>
    </section>

    <section className="quote-section"><div className="container quote-inner"><span className="quote-mark">“</span><p>Cooking is more than following a recipe. It is the pleasure of creating something wonderful, one moment at a time.</p><span className="eyebrow">THE DELIGHTS HOUSE PHILOSOPHY</span></div></section>
    <FAQ/>
    <Newsletter/>
  </>;
}

function Library() {
  const params = new URLSearchParams(window.location.search);
  const initial = params.get('category') || 'All';
  const [category, setCategory] = useState(initial);
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => products.filter(p => (category === 'All' || p.category === category) && (p.title + p.short + p.category).toLowerCase().includes(query.toLowerCase())), [category, query]);
  return <>
    <PageIntro eyebrow="THE DELIGHTS HOUSE COLLECTION" title={<>The Digital <em>Library.</em></>} text="A growing collection of digital cookbooks, recipes and culinary guides to inspire your everyday cooking and special occasions."/>
    <section className="library-content section-pad"><div className="container">
      <div className="library-toolbar"><div className="filter-tabs">{['All','Homemade','Gourmet','Desserts'].map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search-box"><span className="sr-only">Search the library</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search e-books..."/><BookOpen size={17}/></label></div>
      <div className="results-line"><span>{filtered.length} {filtered.length===1?'guide':'guides'} to explore</span><span>Digital PDF collections</span></div>
      {filtered.length ? <ProductGrid items={filtered}/> : <div className="empty-state"><BookOpen size={30}/><h3>No guides found</h3><p>Try another search or choose a different category.</p><button className="text-link" onClick={()=>{setCategory('All');setQuery('')}}>Clear filters <ArrowRight size={15}/></button></div>}
      <div className="library-note"><ShieldCheck size={20}/><p><strong>Digital products, made simple.</strong><br/>Product details, formats and access instructions are shown before checkout. No physical items are shipped.</p></div>
    </div></section>
  </>;
}

function ProductDetail() {
  const {id} = useParams();
  const product = products.find(p=>p.id===id);
  if (!product) return <PageIntro eyebrow="NOT FOUND" title="Guide not found" text="This guide may have moved. Explore the library to find another collection."/>;
  return <section className="detail-section section-pad"><div className="container detail-grid">
    <div className="detail-image"><img src={product.image} alt={product.title}/><span className="product-tag">{product.tag}</span></div>
    <div className="detail-copy"><span className="eyebrow">{product.category} · DIGITAL E-BOOK</span><h1>{product.title}</h1><p className="detail-lead">{product.short}</p><div className="detail-price">{money(product.price)} <small>Once-off payment · ZAR</small></div><p>{product.description}</p><ul className="check-list"><li><Check/> Digital PDF format</li><li><Check/> {product.pages}</li><li><Check/> Read at your own pace</li><li><Check/> No physical delivery</li></ul>
      {product.checkoutUrl ? <a className="button button-dark full-button" href={product.checkoutUrl} target="_blank" rel="noreferrer">Continue to secure checkout <ArrowRight size={17}/></a> : <div className="checkout-placeholder"><ShieldCheck size={18}/><span><strong>Checkout link coming soon</strong><small>This sample product is not yet available for purchase.</small></span></div>}
      <p className="fine-print">Please review the <Link to="/terms">Terms of Sale</Link> and <Link to="/refund-policy">Refund Policy</Link> before purchasing.</p>
    </div>
  </div></section>;
}

function About() {
  return <>
    <PageIntro eyebrow="A LITTLE ABOUT US" title={<>Welcome to <em>Delights House.</em></>} text="A home for food lovers, curious cooks and anyone who believes that learning something new in the kitchen should feel joyful."/>
    <section className="about-story section-pad"><div className="container story-grid"><div className="story-image"><img src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1100&q=85" alt="Warm and inviting home kitchen"/></div><div><span className="eyebrow">OUR STORY</span><h2>Helping home cooks find their <em>everyday inspiration.</em></h2><p>Delights House is an online culinary education business created around a simple idea: everyone deserves to feel more confident and creative in the kitchen.</p><p>Through digital cookbooks, recipe collections and practical cooking resources, we make it easier to discover new dishes, explore different styles and bring delicious ideas to the table.</p><p>Whether you are preparing a familiar family meal, trying something gourmet or making a dessert to share, we are here to make the journey a little more delightful.</p></div></div></section>
    <section className="values-section section-pad"><div className="container"><div className="section-heading centered"><span className="eyebrow">WHAT MATTERS TO US</span><h2>Our values, served <em>with care.</em></h2></div><div className="values-grid"><div><Utensils/><h3>Everyday usefulness</h3><p>Resources should be practical, approachable and easy to use in a real kitchen.</p></div><div><Sparkles/><h3>Curiosity & creativity</h3><p>We celebrate discovering ingredients, techniques and flavours at your own pace.</p></div><div><Heart/><h3>The joy of sharing</h3><p>Food brings people together, and learning should be an enjoyable part of it.</p></div></div></div></section>
    <section className="about-cta"><div className="container"><span className="eyebrow">READY TO EXPLORE?</span><h2>Let's make something <em>delicious.</em></h2><Link to="/library" className="button button-light">Explore the library <ArrowRight size={17}/></Link></div></section>
  </>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({name:'',email:'',subject:'General enquiry',message:''});
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = e => {e.preventDefault(); const body = `Name: ${form.name}%0D%0AEmail: ${form.email}%0D%0ASubject: ${form.subject}%0D%0A%0D%0A${encodeURIComponent(form.message)}`; window.location.href=`mailto:${business.email}?subject=${encodeURIComponent(form.subject)}&body=${body}`; setSent(true);};
  return <>
    <PageIntro eyebrow="WE'D LOVE TO HEAR FROM YOU" title={<>Let's <em>talk.</em></>} text="Have a question about our digital guides, an order or anything else? Send our team a message and we will be happy to help."/>
    <section className="contact-section section-pad"><div className="container contact-grid"><div className="contact-aside"><span className="eyebrow">GET IN TOUCH</span><h2>Here to help you find your next <em>favourite.</em></h2><p>For product questions, order support or general enquiries, reach out using the details below.</p><div className="contact-method"><span><Mail/></span><div><small>EMAIL US</small><a href={`mailto:${business.email}`}>{business.email}</a></div></div><div className="contact-method"><span><MessageCircle/></span><div><small>OUR SERVICE AREA</small><strong>{business.location}</strong></div></div><div className="contact-hours"><Clock3 size={17}/> We aim to respond to enquiries within 2 business days.</div></div>
      <form className="contact-form" onSubmit={submit}><h3>Send us a message</h3><p>Complete the form and your email application will open with your message ready to send.</p><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Enter your name"/></label><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label>What can we help with?<select name="subject" value={form.subject} onChange={update}><option>General enquiry</option><option>Product question</option><option>Order support</option><option>Technical issue</option><option>Refund or cancellation request</option></select></label><label>Your message<textarea required name="message" rows="5" value={form.message} onChange={update} placeholder="How can we help?"/></label><button className="button button-dark full-button" type="submit">Prepare email <ArrowRight size={17}/></button>{sent&&<small className="form-note">Your email application should now open. If it did not, email us directly at {business.email}.</small>}</form>
    </div></section>
    <section className="contact-faq"><div className="container"><h2>Before you write, you might find an answer in our <Link to="/library">Digital Library</Link> or FAQ below.</h2><FAQ/></div></section>
  </>;
}

const faqs = [
  ['Are your products physical or digital?','All products listed on Delights House are digital resources, such as downloadable e-books and recipe guides. No physical items are shipped.'],
  ['How will I receive my e-book?','After your payment has been successfully confirmed, access instructions or a download link will be provided using the delivery method stated at checkout.'],
  ['What format are the guides?','Our guides are supplied in digital PDF format unless a product page clearly states otherwise. You will need a device and a PDF reader to open them.'],
  ['Can I access my guide more than once?','Please keep your order confirmation and download details. If you experience an access issue, contact our support team with your order reference.'],
  ['What if my download does not work?','Contact us with your order reference and a description of the issue. We will make reasonable efforts to help restore access or provide a working file.'],
  ['Can I share or resell an e-book?','Purchases are for personal use only. You may not reproduce, redistribute, publish or resell our digital files without written permission.']
];
function FAQ() {
  const [active,setActive]=useState(0);
  return <section className="faq-section"><div className="container faq-grid"><div><span className="eyebrow">GOOD TO KNOW</span><h2>Questions, <em>answered.</em></h2><p>A few helpful details about shopping and learning with Delights House.</p><Link to="/contact" className="text-link">Still need help? Contact us <ArrowUpRight size={16}/></Link></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${active===i?'expanded':''}`} key={q}><button onClick={()=>setActive(active===i?-1:i)}><span>{q}</span><ChevronDown size={18}/></button>{active===i&&<p>{a}</p>}</div>)}</div></div></section>;
}

function Newsletter() {
  const [email,setEmail]=useState('');
  const [done,setDone]=useState(false);
  return <section className="newsletter"><div className="container newsletter-inner"><div><span className="eyebrow">A NOTE FROM OUR KITCHEN</span><h2>A little more inspiration,<br/><em>delivered occasionally.</em></h2><p>Hear about new digital guides, recipe collections and ideas from Delights House.</p></div><form onSubmit={e=>{e.preventDefault();setDone(true);}}><label className="sr-only" htmlFor="newsletter-email">Email address</label><div className="newsletter-input"><input id="newsletter-email" type="email" required placeholder="Your email address" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Subscribe"><ArrowRight/></button></div><small>{done?'Thank you for your interest. Newsletter sign-up will be available soon.':'Newsletter sign-up is a design placeholder until an email service is connected.'}</small><label className="consent"><input type="checkbox" required/> I agree to receive occasional updates and understand I can unsubscribe at any time.</label></form></div></section>;
}

function LegalLayout({title,updated,children}) {
  return <><PageIntro eyebrow="DELIGHTS HOUSE · LEGAL" title={title} text={`Please read this information carefully. Last updated: ${updated}.`}/><section className="legal-section section-pad"><article className="legal-copy">{children}<p className="legal-disclaimer">This page is a general information template and should be reviewed and adapted to your actual business practices before publication.</p></article></section></>;
}
function Privacy() {
 return <LegalLayout title="Privacy Policy" updated="16 December 2026">
  <h2>1. Introduction</h2><p>Delights House (“we”, “us” or “our”) respects your privacy. This Privacy Policy explains how we collect, use, store and protect personal information when you visit our website, contact us or purchase our digital products.</p>
  <h2>2. Information we may collect</h2><p>Depending on how you use our website, we may collect your name, email address, contact details, order information, payment reference, communications with our support team and basic technical information such as browser or device data.</p><p>We do not ask you to send full payment card details by email. Payments are handled by the relevant payment service provider.</p>
  <h2>3. How we use your information</h2><ul><li>To process and administer orders and provide access to purchased digital products.</li><li>To respond to enquiries and provide customer support.</li><li>To maintain website security and improve our services.</li><li>To send marketing updates only where you have provided the required consent or where otherwise permitted by law.</li><li>To meet applicable legal, accounting and regulatory obligations.</li></ul>
  <h2>4. Payments and third-party services</h2><p>Payments may be processed by third-party payment providers, such as Paystack, subject to the provider's own privacy and security terms. We do not intentionally store your full card number or card security code on this website. We may receive limited transaction details needed to identify and administer your order.</p>
  <h2>5. Sharing information</h2><p>We do not sell your personal information. We may share relevant information with service providers who help us operate the website, process payments, deliver digital products, provide customer support or comply with legal requirements. Such sharing should be limited to what is reasonably necessary.</p>
  <h2>6. Data security and retention</h2><p>We take reasonable technical and organisational steps to protect personal information against loss, misuse, unauthorised access or disclosure. We retain information only for as long as reasonably necessary for the purposes described in this policy or as required by law.</p>
  <h2>7. Your privacy rights</h2><p>Subject to applicable law, you may request access to, correction of or deletion of your personal information, object to or restrict certain processing, and withdraw consent where processing is based on consent. South African customers may have rights under the Protection of Personal Information Act (POPIA). You may also have the right to lodge a complaint with the Information Regulator.</p>
  <h2>8. Cookies</h2><p>Our website may use essential technical storage or cookies to support basic functionality. If analytics or advertising cookies are introduced, this policy and any consent mechanism will be updated as required.</p>
  <h2>9. Children</h2><p>Our website and products are intended for a general audience and are not knowingly directed at children for the collection of personal information without appropriate consent.</p>
  <h2>10. Changes and contact</h2><p>We may update this policy from time to time. The latest version will be published on this page. For privacy questions or requests, contact <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
 </LegalLayout>;
}
function Terms() {
 return <LegalLayout title="Terms of Sale" updated="16 December 2026">
  <h2>1. About these terms</h2><p>These Terms of Sale apply to purchases of digital products from Delights House. By placing an order, you agree to these terms, together with the product description and any terms shown at checkout. If you do not agree, please do not complete your purchase.</p>
  <h2>2. Digital products</h2><p>Our products are digital culinary learning resources, which may include PDF e-books, recipe collections, meal-planning resources and cooking guides. Unless a product page expressly says otherwise, no physical goods are sold or shipped.</p>
  <h2>3. Product descriptions</h2><p>We aim to describe our products accurately, including their subject, format and contents. Please read the product page carefully before ordering. Images may be illustrative. Any stated page count or product feature should be checked against the specific product listing.</p>
  <h2>4. Prices and payment</h2><p>Prices are displayed in South African Rand (ZAR) unless stated otherwise. The applicable price is the price displayed at checkout when you place your order. Payment must be successfully authorised and confirmed before digital access is provided. Payments may be processed by a third-party payment provider under its own terms.</p>
  <h2>5. Digital delivery and access</h2><p>After payment confirmation, we will provide access or delivery instructions using the method stated at checkout. Please ensure that your email address is accurate and that you have a suitable device and PDF reader where required. If you do not receive access, contact us with your order reference.</p>
  <h2>6. Personal-use licence</h2><p>When you purchase a digital product, you receive a limited, non-exclusive, non-transferable licence to use it for your personal, non-commercial purposes. Unless we give written permission, you may not copy for redistribution, resell, share, publish, upload, sublicense or commercially exploit the files or their contents.</p>
  <h2>7. Educational information</h2><p>Our content is provided for general culinary education and inspiration. You are responsible for checking ingredient suitability, food allergies, food safety, cooking temperatures and any dietary requirements relevant to you. Our materials are not a substitute for professional medical or nutritional advice.</p>
  <h2>8. Cancellations, refunds and consumer rights</h2><p>Please read our <Link to="/refund-policy">Refund & Cancellation Policy</Link>. Nothing in these terms is intended to exclude or limit any consumer right or remedy that cannot lawfully be excluded or limited under applicable law, including the South African Consumer Protection Act where it applies.</p>
  <h2>9. Website use</h2><p>You agree not to misuse the website, interfere with its operation, attempt unauthorised access or use our content in a way that infringes intellectual property rights or applicable law.</p>
  <h2>10. Contact</h2><p>For questions about an order or these terms, contact <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
 </LegalLayout>;
}
function Refund() {
 return <LegalLayout title="Refund & Cancellation Policy" updated="16 December 2026">
  <h2>1. Purpose</h2><p>This policy explains how Delights House handles requests relating to refunds, cancellations and access to digital products purchased through our website. It should be read together with the product information and applicable consumer laws.</p>
  <h2>2. When to contact us</h2><p>Please contact us as soon as possible if a payment appears to have been duplicated, payment was successful but access was not provided, a file is corrupted or inaccessible, or the product supplied is materially different from its description.</p>
  <h2>3. Digital products and change of mind</h2><p>Because digital products may be made available for immediate access or download, a change-of-mind request after delivery may be treated differently from a request made before access is supplied. However, this policy does not remove, restrict or replace any cancellation, refund or other rights that apply under mandatory consumer protection laws. Each request will be assessed on its circumstances and the law that applies.</p>
  <h2>4. Orders not yet delivered</h2><p>If you request cancellation after payment but before the digital product has been delivered or made available, contact us promptly. We will review the request and, where cancellation is accepted or required by law, arrange the appropriate reversal or refund.</p>
  <h2>5. Technical or delivery problems</h2><p>If a download link does not work or a file cannot be opened, we will first make reasonable efforts to resolve the problem, restore access or provide a working copy. If the issue cannot be resolved, we will consider the appropriate remedy in line with applicable law.</p>
  <h2>6. How to request a refund or cancellation</h2><p>Email <a href={`mailto:${business.email}`}>{business.email}</a> with the subject “Refund or Cancellation Request”. Include your full name, purchase date, email used at checkout, order or payment reference, a description of the issue and the outcome you are requesting. Screenshots or other relevant evidence may help us review your request.</p>
  <h2>7. Review and processing</h2><p>We will review requests as promptly as reasonably possible and may ask for additional information to identify the transaction. If a refund is approved, it will normally be returned through the original payment method where supported. The time for funds to appear may depend on the payment provider, bank or card issuer.</p>
  <h2>8. Your statutory rights</h2><p>Nothing in this policy limits rights that cannot legally be excluded under applicable law, including the Consumer Protection Act of South Africa where it applies. If this policy conflicts with a mandatory legal right, the law will prevail.</p>
  <h2>9. Contact</h2><p>For assistance, contact <a href={`mailto:${business.email}`}>{business.email}</a>. Please do not email full card numbers, passwords or other sensitive payment credentials.</p>
 </LegalLayout>;
}

function NotFound(){return <PageIntro eyebrow="404 · PAGE NOT FOUND" title="This page seems to have wandered." text="The page you are looking for may have moved. Head back home or explore our digital library."/ >;}

export default function App() {
 return <><Header/><main><Routes>
  <Route path="/" element={<Home/>}/><Route path="/library" element={<Library/>}/><Route path="/product/:id" element={<ProductDetail/>}/>
  <Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/>
  <Route path="/privacy-policy" element={<Privacy/>}/><Route path="/terms" element={<Terms/>}/><Route path="/refund-policy" element={<Refund/>}/>
  <Route path="*" element={<NotFound/>}/>
 </Routes></main><Footer/></>;
}