function loggedInUser(username= 'Sam'){

    if(!username){
        console.log("Please Enter the User Name");
            return
        
    }
    return `${username} just logged in`
}

console.log(loggedInUser());