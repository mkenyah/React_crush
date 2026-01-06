import PropTypes  from "prop-types";

function Friends(props){

    return(

        <div className="friends">

            <h1>this are my Friends</h1>
            
            <p>Name:{props.name}</p>
            <p>Course:{props.course}</p>
            <p>Experience:{props.experience}</p>
        </div>
    );
}



Friends.propTypes = {
    name:PropTypes.string,
    course:PropTypes.string,
    experience:PropTypes.number,

}


Friends.defaultProps={
    name:"unknown",
    course:"Undefined",
    experience:0,

}

export default Friends