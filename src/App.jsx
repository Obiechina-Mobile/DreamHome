import { useMemo, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { Search, Heart, Menu, X, MapPin, Building2, Tag, BedDouble, Bath, Maximize2, ShieldCheck, Home, Handshake, Headphones, Play, ArrowRight, Mail } from 'lucide-react'

const properties = [
  {id:1,name:'Luxury 5 Bedroom Duplex',location:'Lekki, Lagos',price:'₦250,000,000',priceValue:250,type:'Duplex',bed:5,bath:5,size:'350m²',tag:'For Sale',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85'},
  {id:2,name:'Modern 3 Bedroom Apartment',location:'Victoria Island, Lagos',price:'₦45,000,000/year',priceValue:45,type:'Apartment',bed:3,bath:3,size:'200m²',tag:'For Rent',image:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85'},
  {id:3,name:'4 Bedroom Terrace Duplex',location:'Ikeja, Lagos',price:'₦180,000,000',priceValue:180,type:'Duplex',bed:4,bath:4,size:'300m²',tag:'For Sale',image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85'},
  {id:4,name:'Contemporary Waterfront Villa',location:'Banana Island, Lagos',price:'₦420,000,000',priceValue:420,type:'Villa',bed:6,bath:7,size:'480m²',tag:'For Sale',image:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85'},
  {id:5,name:'Serviced 2 Bedroom Apartment',location:'Lekki Phase 1, Lagos',price:'₦3,500,000/year',priceValue:3.5,type:'Apartment',bed:2,bath:2,size:'120m²',tag:'For Rent',image:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85'},
  {id:6,name:'Elegant 4 Bedroom Mansion',location:'Ikoyi, Lagos',price:'₦350,000,000',priceValue:350,type:'Villa',bed:4,bath:5,size:'400m²',tag:'For Sale',image:'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=85'},
]

function Header() {
  const [open,setOpen]=useState(false)
  return <><header className="header"><Link className="brand" to="/"><div className="brand-icon"><Home/></div><div><strong>DreamHome</strong><span>Premium Properties</span></div></Link><nav className={open?'nav open':'nav'}><NavLink end to="/" onClick={()=>setOpen(false)}>Home</NavLink><NavLink to="/properties" onClick={()=>setOpen(false)}>Properties</NavLink><NavLink to="/about" onClick={()=>setOpen(false)}>About</NavLink><NavLink to="/agents" onClick={()=>setOpen(false)}>Agents</NavLink><NavLink to="/blog" onClick={()=>setOpen(false)}>Blog</NavLink><NavLink to="/contact" onClick={()=>setOpen(false)}>Contact</NavLink></nav><Link className="list-property" to="/list-property"><Building2 size={13}/> List Property</Link><button className="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></header></>
}

function PropertyCard({property,favorite,toggleFavorite}) {
  return <article className="property-card"><div className="property-image"><img src={property.image} alt={property.name}/><span className={property.tag==='For Rent'?'tag rent':'tag'}>{property.tag}</span><button className={favorite?'heart active':'heart'} onClick={()=>toggleFavorite(property.id)} aria-label="Favorite"><Heart size={15} fill={favorite?'currentColor':'none'}/></button></div><div className="property-content"><h3>{property.name}</h3><p className="location"><MapPin size={10}/> {property.location}</p><strong className="price">{property.price}</strong><div className="facts"><span><BedDouble size={12}/> {property.bed}</span><span><Bath size={12}/> {property.bath}</span><span><Maximize2 size={12}/> {property.size}</span><Link to={`/properties/${property.id}`}>View Details <ArrowRight size={10}/></Link></div></div></article>
}

function SearchBar({onSearch}) {
  const [location,setLocation]=useState('')
  const [type,setType]=useState('Any Type')
  const [price,setPrice]=useState('Any Price')
  return <div className="search-bar"><label><MapPin size={19}/><span><b>Location</b><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Any Location"/></span></label><label><Home size={19}/><span><b>Property Type</b><select value={type} onChange={e=>setType(e.target.value)}><option>Any Type</option><option>Apartment</option><option>Duplex</option><option>Villa</option></select></span></label><label><Tag size={19}/><span><b>Price Range</b><select value={price} onChange={e=>setPrice(e.target.value)}><option>Any Price</option><option>Under ₦50M</option><option>₦50M - ₦200M</option><option>Above ₦200M</option></select></span></label><button onClick={()=>onSearch(location,type,price)}><Search size={13}/> Search Properties</button></div>
}

function HomePage({favorites,toggleFavorite,onSearch}) {
  const navigate=useNavigate()
  const handleSearch=(location,type,price)=>{
    onSearch(location,type,price)
    navigate('/properties')
  }
  return <main><section className="hero"><div className="hero-content"><span>PREMIUM REAL ESTATE</span><h1>Find Your<br/>Dream Home</h1><p>Discover luxury properties for sale and rent<br/>in the best locations.</p><div className="hero-actions"><Link to="/properties">Explore Properties <ArrowRight size={13}/></Link><button><i><Play size={12} fill="white"/></i> Watch Video</button></div></div></section><SearchBar onSearch={handleSearch}/><section className="featured"><div className="section-heading"><div><h2>Featured Properties</h2><p>Premium properties handpicked for you.</p></div><Link to="/properties">View All Properties <ArrowRight size={12}/></Link></div><div className="property-grid">{properties.slice(0,3).map(property=><PropertyCard key={property.id} property={property} favorite={favorites.includes(property.id)} toggleFavorite={toggleFavorite}/>)}</div></section><section className="why"><div className="why-grid"><h2>Why Choose DreamHome?</h2><p>Your trusted real estate partner.</p><div className="benefits"><div><ShieldCheck/><b>Trusted & Secure<br/>Transactions</b></div><div><Home/><b>Prime Locations<br/>Across Nigeria</b></div><div><Handshake/><b>Professional<br/>Agent Support</b></div><div><Headphones/><b>24/7 Customer<br/>Support</b></div></div></div><div className="why-visual"><img src="https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=900&q=85" alt="Luxury interior"/><button><Play size={13} fill="white"/> Watch Our Story</button></div></section><section className="invest"><div><Building2/><div><h2>Invest in Real Estate</h2><p>Secure your future with smart property investment.</p></div></div><Link to="/contact">Contact Our Agent <ArrowRight size={13}/></Link></section></main>
}

function PropertiesPage({favorites,toggleFavorite,searchTerm}) {
  const [location,setLocation]=useState(searchTerm.location||'')
  const [tag,setTag]=useState('All')
  const [type,setType]=useState(searchTerm.type||'Any Type')
  const [price,setPrice]=useState(searchTerm.price||'Any Price')
  const filtered=useMemo(()=>properties.filter(p=>{
    const matchesLocation=!location||p.location.toLowerCase().includes(location.toLowerCase())||p.name.toLowerCase().includes(location.toLowerCase())
    const matchesTag=tag==='All'||p.tag===tag
    const matchesType=type==='Any Type'||p.type===type
    const matchesPrice=price==='Any Price'||(price==='Under ₦50M'&&p.priceValue<50)||(price==='₦50M - ₦200M'&&p.priceValue>=50&&p.priceValue<=200)||(price==='Above ₦200M'&&p.priceValue>200)
    return matchesLocation&&matchesTag&&matchesType&&matchesPrice
  }),[location,tag,type,price])
  return <main className="page"><div className="page-hero"><span>PREMIUM REAL ESTATE</span><h1>Our Properties</h1></div><SearchBar onSearch={(l,t,p)=>{setLocation(l);setType(t);setPrice(p)}}/><section className="listing-section"><div className="listing-heading"><h2>{filtered.length} Properties Found</h2><div className="listing-filters"><select value={tag} onChange={e=>setTag(e.target.value)}><option>All</option><option>For Sale</option><option>For Rent</option></select><select value={type} onChange={e=>setType(e.target.value)}><option>Any Type</option><option>Apartment</option><option>Duplex</option><option>Villa</option></select><select value={price} onChange={e=>setPrice(e.target.value)}><option>Any Price</option><option>Under ₦50M</option><option>₦50M - ₦200M</option><option>Above ₦200M</option></select></div></div><div className="property-grid catalog-grid">{filtered.map(property=><PropertyCard key={property.id} property={property} favorite={favorites.includes(property.id)} toggleFavorite={toggleFavorite}/>)}</div>{filtered.length===0&&<p className="empty">No properties match your search.</p>}</section></main>
}

function InfoPage({type}) {
  const copy={
    about:['About DreamHome','A trusted name in premium property','DreamHome connects buyers, renters and investors with exceptional homes in the most desirable locations.'],
    agents:['Meet Our Agents','Local expertise, personal service','Our experienced property advisors provide clear guidance and tailored support from first viewing to closing.'],
    blog:['DreamHome Journal','Insights for smarter property decisions','Explore market updates, buying guides and interior inspiration from our property experts.'],
    contact:['Contact Us','Let us help you find your place','Speak with our property team for viewings, valuations and investment advice.'],
    'list-property':['List Your Property','Reach qualified buyers and renters','Share your property details and our team will help you present it to the right audience.'],
  }
  const [title,subtitle,text]=copy[type]
  return <main className="page"><div className="page-hero"><span>DREAMHOME</span><h1>{title}</h1></div><section className="info-section"><h2>{subtitle}</h2><p>{text}</p><form onSubmit={e=>e.preventDefault()}>{type==='contact'||type==='list-property'?<><input placeholder={type==='list-property'?'Property address':'Your name'}/><input placeholder="Email address"/><textarea placeholder={type==='list-property'?'Property details':'How can we help?'}/><button>Send Request <ArrowRight size={13}/></button></>:<Link className="blue-button" to="/properties">Explore Properties</Link>}</form></section></main>
}

function PropertyDetail({favorites,toggleFavorite}) {
  const {id}=useParams()
  const property=properties.find(item=>item.id===Number(id))||properties[0]
  return <main className="page"><div className="detail-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(8,18,38,.88),rgba(8,18,38,.12)),url('${property.image}')`}}><span>{property.tag.toUpperCase()}</span><h1>{property.name}</h1></div><section className="detail-section"><div><h2>{property.price}</h2><p><MapPin size={14}/> {property.location}</p><div className="detail-facts"><span><BedDouble size={17}/> {property.bed} Bedrooms</span><span><Bath size={17}/> {property.bath} Bathrooms</span><span><Maximize2 size={17}/> {property.size}</span></div></div><button className="gold-button" onClick={()=>toggleFavorite(property.id)}><Heart size={14} fill={favorites.includes(property.id)?'currentColor':'none'}/> Save Property</button></section></main>
}

function Footer() {
  return <><section className="footer-links"><div><h3>Quick Links</h3><Link to="/">Home</Link><Link to="/properties">Properties</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div><div><h3>For Buyers</h3><Link to="/properties">Homes for sale</Link><Link to="/properties">Buy a Property</Link><Link to="/blog">Property Tips</Link></div><div><h3>For Renters</h3><Link to="/properties">Homes for rent</Link><Link to="/properties">Rental Properties</Link><Link to="/blog">Rental Guide</Link></div><div><h3>Follow Us</h3><div className="social"><span>f</span><span>◎</span><span>in</span></div></div><div><h3>Subscribe for Updates</h3><div className="footer-input"><input placeholder="Enter your email"/><button><Mail size={13}/></button></div></div></section><footer className="footer"><Link className="brand" to="/"><div className="brand-icon"><Home/></div><div><strong>DreamHome</strong><span>Premium Properties</span></div></Link><p>© 2026 DreamHome. All rights reserved.</p><div><a>Privacy Policy</a><a>Terms of Service</a></div></footer></>
}

export default function App() {
  const [favorites,setFavorites]=useState([])
  const [searchTerm,setSearchTerm]=useState({location:'',type:'',price:''})
  const toggleFavorite=id=>setFavorites(ids=>ids.includes(id)?ids.filter(item=>item!==id):[...ids,id])
  const onSearch=(location,type,price)=>setSearchTerm({location,type,price})
  return <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}><Header/><Routes>
    <Route path="/" element={<HomePage favorites={favorites} toggleFavorite={toggleFavorite} onSearch={onSearch}/>}/>
    <Route path="/properties" element={<PropertiesPage favorites={favorites} toggleFavorite={toggleFavorite} searchTerm={searchTerm}/>}/>
    <Route path="/properties/:id" element={<PropertyDetail favorites={favorites} toggleFavorite={toggleFavorite}/>}/>
    <Route path="/about" element={<InfoPage type="about"/>}/>
    <Route path="/agents" element={<InfoPage type="agents"/>}/>
    <Route path="/blog" element={<InfoPage type="blog"/>}/>
    <Route path="/contact" element={<InfoPage type="contact"/>}/>
    <Route path="/list-property" element={<InfoPage type="list-property"/>}/>
  </Routes><Footer/></BrowserRouter>
}
