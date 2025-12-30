import React from 'react'
import { Link } from 'react-router-dom';
import styles from "./Collections.module.css"
import women from '../../../assets/images/women.png'
import children from '../../../assets/images/children.png'
import shirt from '../../../assets/images/shirt2.png'

const Collections = () => {
  return (
    <div className={styles.categories}>
        <Link className={styles.cat_box} href="/">
        <img className={styles.cat_img} src={women} alt="womenC" />
        <p className={styles.cat_text}>WOMEN</p>
        </Link>

        <Link className={styles.cat_box} href="/">
        <img className={styles.cat_img} src={children} alt="kidC" />
        <p className={styles.cat_text}>CHILDREN</p>
        </Link>

        <Link className={styles.cat_box} href="/">
        <img className={styles.cat_img} src={shirt} alt="shirtC" />
        <p className={styles.cat_text}>SHIRTS</p>
        </Link>
    </div>
  )
}

export default Collections