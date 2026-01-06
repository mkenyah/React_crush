import React from 'react';
import './index.css';
import Header from './Header.jsx';
import Food from './Food.jsx';
import Footer from './Footer.jsx';
import Card from './Card.jsx';
import Button from './Button/Button.jsx';
// import Styles from './Button.module.css';
import Student from './Student.jsx';
import UserGreetings  from './UserGreetings.jsx';
import Friends from './Friends.jsx';
import List from './List.jsx';





function App() {

  return(

    <>
    {/* <Header/>
    <Food/>
    <Card/>
    <Button/>
    <Footer/>

    <Student name="Joseph" age={30} isStudent={true}/>
    <Student name="Patric" age={40} isStudent={false }/>
    <Student name="Sandy" age={18} isStudent={true}/>
    <Student name="Joan" age={70} isStudent={false }/>
    <Student/> */}

     {/* <UserGreetings isLoggedIn={true} username="Joseph"/>  */}

     {/* <Friends name="Alice" course="Software Engineering" experience ="5 years" Friends/>
     <Friends name="Joan" course="Data Analytics" experience ="3 years" Friends/>
     <Friends name="Isaac" course="Information Science" experience ="6 years" Friends/>
     <Friends name="Elton" course="Graphics and design" experience ="7 years" Friends/>
     <Friends name="" course="" experience ="" Friends/> */}

     <List/>






    

    
    
    </>
  );
 
}

export default App
