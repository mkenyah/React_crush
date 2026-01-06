
//Props: prpperties passed to components ;

import PropTypes from 'prop-types';

function Student(props){

    return(

        <div className="Student">
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student: {props.isStudent ? "Yes" : "No"}</p>
        </div>

    ); 
}


//prop types
// To this:
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
};

//Default props

Student.defaultProps={
    name:"Guest",
    age:0,
    isStudent:false,
}

export default Student;