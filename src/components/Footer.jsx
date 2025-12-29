import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            borderTop: '1px solid #27272a',
            padding: '40px 0',
            marginTop: '60px',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <span style={{ fontWeight: 700, color: 'white', marginRight: '8px' }}>SlyderNews</span>
                    &copy; {new Date().getFullYear()}
                </div>
                <div style={{ display: 'flex', gap: '24px' }}>
                    <a href="#" style={{ transition: 'color 0.2s' }}>Privacy</a>
                    <a href="#" style={{ transition: 'color 0.2s' }}>Terms</a>
                    <a href="#" style={{ transition: 'color 0.2s' }}>Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
