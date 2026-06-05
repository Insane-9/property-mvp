import { useState } from 'react';
import { Link } from 'react-router-dom';
import WalletConnect from '../WalletConnect';
import metamaskIcon from '../../assets/metamask-icon.svg';
import { WalletIcon } from '@web3icons/react/dynamic';
import '../../styles/navbar.css';

const MENU_DATA = [
  {
    label: 'Buy',
    href: '/properties',
    header: 'For Buyers',
    description: 'Find and purchase your dream property with crypto or fiat.',
    links: [
      { label: 'Browse All Listings', href: '/properties' },
      { label: 'Buy A Property', href: '/properties' },
      { label: 'Net Sheet Calculator', href: '#' },
      { label: 'Buyer Guides', href: '/blog' }
    ]
  },
  {
    label: 'Sell',
    href: '/profile/dashboard',
    header: 'For Sellers',
    description: 'List your property on the blockchain for global reach.',
    links: [
      { label: 'List A Property', href: '/profile/dashboard' },
      { label: 'Title & Escrow', href: '#' },
      { label: 'Record Blockchain Deed', href: '#' },
      { label: 'Seller Resources', href: '/blog' }
    ]
  },
  {
    label: 'Invest',
    href: '/properties',
    header: 'For Investors',
    description: 'Fractional ownership and high-yield real estate investments.',
    links: [
      { label: 'Tokenized Real Estate', href: '/properties' },
      { label: 'Yield Vault', href: '#' },
      { label: 'ROI Calculator', href: '#' },
      { label: 'Market Reports', href: '#' }
    ]
  },
  {
    label: 'Developers',
    href: '/about',
    header: 'For Developers',
    description: 'Build the future of real estate with our Web3 tools.',
    links: [
      { label: 'API Documentation', href: '#' },
      { label: 'Smart Contracts', href: '#' },
      { label: 'Open Source SDKs', href: '#' },
      { label: 'Developer Grants', href: '#' }
    ]
  },
  {
    label: 'Resources',
    href: '/blog',
    header: 'Learn & Grow',
    description: 'Insights, news, and guides from the world of Web3 real estate.',
    links: [
      { label: 'Propy Blog', href: '/blog' },
      { label: 'Events & Webinars', href: '#' },
      { label: 'Case Studies', href: '#' },
      { label: 'FAQ', href: '/faq' }
    ]
  }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <svg width="30" height="35" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="15" cy="20" r="10" stroke="#0682ff"/>
              <circle cx="15" cy="20" r="6" stroke="#0682ff" strokeWidth="3"/>
          </svg>  
          <span className="text-2xl font-bold text-primary-600 mt-1.5 ml-2" style={{ textTransform: 'none', letterSpacing: 'normal' }}>DreamProperty</span>
        </Link>

        {/* Navigation */}
        <nav className="nav-menu">
          <ul>
            {MENU_DATA.map((item, index) => (
              <li key={index} className="nav-item">
                <Link to={item.href || '#'}>{item.label}</Link>
                <div className="dropdown-panel">
                  <div className="dropdown-header">
                    <h4>{item.header}</h4>
                    <p>{item.description}</p>
                  </div>
                  <ul className="dropdown-links">
                    {item.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <Link to={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <Link to="/profile/dashboard" className="login-btn">Log In</Link>
          <Link to="/profile/dashboard" className="cta-btn">Sign Up</Link>
          
          <div className="nav-item">
            <button className="connect-btn-trigger">
              Connect Wallet
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div className="dropdown-panel wallet-dropdown">
              <div className="dropdown-header">
                <h4>Select Wallet</h4>
                <p>Connect your preferred Web3 wallet.</p>
              </div>
              <div className="wallet-options">
                <WalletConnect className="wallet-option">
                  <img src={metamaskIcon} alt="MetaMask" />
                  MetaMask
                </WalletConnect>
                <button className="wallet-option" onClick={() => alert('Phantom support coming soon!')}>
                  <WalletIcon id="phantom" variant="mono" size={24} color="currentColor" />
                  Phantom
                </button>
                <button className="wallet-option" onClick={() => alert('WalletConnect support coming soon!')}>
                  <img src="https://raw.githubusercontent.com/WalletConnect/walletconnect-assets/master/Logo/Blue%20(Default)/Logo.svg" alt="WalletConnect" />
                  WalletConnect
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu open">
          <ul>
            {MENU_DATA.map((item, index) => (
              <li key={index}>
                <div style={{ fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#111827' }}>{item.label}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '12px' }}>
                  {item.links.slice(0, 3).map((link, linkIdx) => (
                    <Link key={linkIdx} to={link.href} onClick={() => setIsOpen(false)} style={{ fontSize: '15px', color: '#4b5563' }}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-actions">
            <Link to="/profile/dashboard" className="login-btn" style={{textAlign: 'center'}} onClick={() => setIsOpen(false)}>Log In</Link>
            <Link to="/profile/dashboard" className="cta-btn" style={{textAlign: 'center'}} onClick={() => setIsOpen(false)}>Sign Up</Link>
            <WalletConnect className="connect-btn-trigger" style={{justifyContent: 'center'}} />
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
