import React, {useEffect,useState} from 'react';
import axiosInstance from '../Utils/axiosInstance';
import styles from "../Styles/Products.module.scss"


const Products = () =>{

   const [product,setProduct] = useState([]);
   const [loading, setLoading] = useState(true);


   useEffect(()=>{

      const fetchProducts = async () => {

        try {
            const response = await axiosInstance.get("/products")
            setProduct(response.data);
            setLoading(false);

        } catch (error) {
            console.error("Api Error:",error)
            setLoading(false)
        }
      }
      fetchProducts();
   },[]);

   if(loading) return( 
        <h3>Products Loading</h3>
   )

   return(
    <div className={styles.container}>
        <h3 className={styles.heading}>Product List</h3>
        <div className={styles.productGrid}>
            {product.map((Products)=>(

                <div className={styles.productCard}>
                    <img src={Products.image} alt={Products.title} className={styles.productImage}/>
                    <h3>{Products.title}</h3>
                    <p>price: ${Products.price}</p>
                </div>
            ))}
        </div>
    </div>
   )
}

export default Products