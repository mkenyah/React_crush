function UserGreetings(props){

if(props.isLoggedIn){

    return <h2>Welcome {props.username}</h2>

}

    return <h2>log in to continue</h2>
}


export default UserGreetings