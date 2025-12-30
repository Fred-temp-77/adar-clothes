import React from 'react'
import styles from './Navbar.module.css'
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import logo from '../../assets/Adarlogo.png'

const Navbar = () => {
  return (
    <div className={styles.nav1}>
        <Link className={styles.logo} href="/">
            Adarglamor
        </Link>

        <div className={styles.lnks}>
            <div className={styles.nav_lnk1}>
            <Link className={styles.lnk1} to="/">HOME</Link>
            <Link className={styles.lnk1} to="/shop">SHOP</Link>
            <Link className={styles.lnk1} to="/blog">BLOG</Link>
            <Link className={styles.lnk1} to="/contact">CONTACT</Link>
            </div>

            <div className={styles.nav_lnk2}>
            <div className={styles.icon_lnk}>
                <Search className={styles.icon1} />
            </div>
            <Link className={styles.icon_link} href="/cart">
                <ShoppingCart className={styles.icon1} />
            </Link>
            </div>
        </div>
    </div>
  )
}

export default Navbar