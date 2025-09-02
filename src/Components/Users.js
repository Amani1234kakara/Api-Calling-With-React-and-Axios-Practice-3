import Rect, {useEffect,useState} from 'react';
import axios from 'axios';
import styles from '../Styles/Users.module.scss'


const Users = ()=>{
  
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{

       axios.get("https://jsonplaceholder.typicode.com/users")
       .then((res)=>{
         setUser(res.data);
         setLoading(false);
       })
         .catch((error)=>{
            console.error("Api Error:", error)
            setLoading(false)
         })
         
    },[])

    if(loading) return(
          <h3>User List Loading</h3>
    )


    return(
         <div className={styles.container}>
            <h2>User List</h2>
            <div className={styles.userGrid}>
                {user.map((users)=>(
                    <div key={users.id} className={styles.userCard}>
                     <img src={`https://i.pravatar.cc/150?img=${users.id}`} alt={users.name} style={{borderRadius:"50%", marginBottom:"10px"}} />
                     <h3>{users.name}</h3>
                     <p>{users.email} </p>
                     <p>{users.phone} </p>
                    </div>
                ))}
            </div>
         </div>
    )
}

export default Users