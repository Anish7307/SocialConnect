
import react from 'react';
import styles from './propchildren.module.css'
const container =(props)=>{
    {console.log(props)}
    return(
        <div className={styles.container}>{props.children}</div>
    )
}
export default container;