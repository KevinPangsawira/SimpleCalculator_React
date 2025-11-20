
import { useEffect, useState, useRef, useTransition } from 'react'
import styles from './Support.module.css'
function Support(){

    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [email, setEmail] = useState('');
    const [option, setOption] = useState('');
    const [desc, setDesc] = useState('');
    const [isFormComplete, setIsFormComplete] = useState(false); 
    const firstnameRef = useRef();
    const lastnameRef = useRef();
    const emailRef = useRef();
    const descRef = useRef();
    const optionRef = useRef();
    const [submit, setSubmit] = useState(false);
   

    useEffect( () => 
        {
            document.body.style.color = 'white'
            document.body.style.backgroundColor = 'black'
            
            return () => {
                document.body.style.color = '';
                document.body.style.backgroundColor = ''
            };
        }
    , [] );

    useEffect( () =>{
        const isTheFormComplete = firstname && lastname && email && option; 
        console.log(isTheFormComplete);
        setIsFormComplete(isTheFormComplete);
    }
    , [firstname, lastname, email, option]);


    const handleFirstname = (e) =>{
        setFirstname(e.target.value);
    }
    const handleLastname = (e) =>{
        setLastname(e.target.value);
    }
    const handleEmail = (e) =>{
        setEmail(e.target.value);
    }
    const handleOption = (e) =>{
        setOption(e.target.value);
    }
    const handleFocus = (ref)=>{
        ref.current.style.borderColor = 'orange';
    //    console.log(inputRef.current)
        
    }
    const handleLostFocus = (ref)=>{
        ref.current.style.borderColor = '';
    //    console.log(inputRef.current)
        
    }
    const handleDesc = (e) =>{
        setDesc(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault(); 
        setSubmit(true); 
      };

    return (
    
    <>
        { submit ? 
            ( <div className='ticket-form'>
                <h1 style={{marginLeft: '25px'}}>Support Ticket Form</h1>
                <hr />
                    <div className='help-submit'>
                        <h1 style={{color: 'orange'}}>Thank you for sending us your report, we will track the problem now</h1>
                        <p><span>ticket number:</span> 0{Math.floor(Math.random() * 1000) + 1}</p>
                    </div>
            </div>)
            :
            (
                <div className='ticket-form'>
                <h1 style={{marginLeft: '25px'}}>Support Ticket Form</h1>
                <hr />
    
                    <form action="submit" onSubmit={handleSubmit} className='input-ticket-container'>
    
                    <div className='input-ticket-container-1'>
                        <label htmlFor="">Name <span style={{color: 'red'}}>*</span></label>
            
                        <div className='input-ticket-container-1-inner'>
                            
                            <input type="text"  onBlur={()=>handleLostFocus(firstnameRef)} onFocus={()=>handleFocus(firstnameRef)} ref={firstnameRef} required onChange={handleFirstname} className={styles.ticketInput} value={firstname}/>
                            <input type="text" onBlur={()=>handleLostFocus(lastnameRef)} onFocus={()=>handleFocus(lastnameRef)} ref={lastnameRef} required onChange={handleLastname} className={styles.ticketInput} value={lastname} />
                            <label htmlFor="">First</label>
                            <label htmlFor="">Last</label>
                        </div>
                       
                        
                        <label htmlFor="">Email <span style={{color: 'red'}}>*</span></label>
                       
                        <input type="email" onBlur={()=>handleLostFocus(emailRef)} onFocus={()=>handleFocus(emailRef)} ref={emailRef} required onChange={handleEmail} className={styles.ticketInput} value={email}/>
                        <div className='ticket-topic'>
                        <label>Topic <span style={{color: 'red'}}>*</span></label>
                            <div className='ticket-topic-inner' required>
                                <label>What can we help today?</label>
                                <br /><br />
                                <input type="radio" style={{cursor: 'pointer'}} id='general' value="General" onChange={handleOption} checked={option == 'General'}/>
                                <label htmlFor="general" >General</label>
                                <br />
                                <input type="radio" style={{cursor: 'pointer'}} id='bug' value="Bug" onChange={handleOption} checked={option == 'Bug'}/>
                                <label htmlFor="bug" >Bug</label>
                            </div>
                        </div>
                        
                    </div>
                    <div className='input-ticket-container-desc'>
                        <label>Description<sup style={{fontSize: '10px', opacity: '0.5'}}>optional</sup></label>
                        <textarea name="" onBlur={()=>handleLostFocus(descRef)} onChange={handleDesc} onFocus={()=>handleFocus(descRef)} ref={descRef} className={styles.textArea} placeholder='Description Report'  id=""></textarea>
                        <button style={{ backgroundColor : isFormComplete ? 'orange' : 'hsla(0, 1%, 30%, 0.771)', cursor: 'pointer'}}  disabled={!isFormComplete}  id='send-Form'>Send</button>
                        
                    </div>
                    </form>
            </div>
            )
        }
       
  
    
    </>
    )
}

export default Support