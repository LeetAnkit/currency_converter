const user = {
    username :"Ankit Kumar",
    price : 999,

    welcomeMessage : function(){
        console.log(`${this.username}, Welcome to website`)
        //console.log(this)
    }
}
user.welcomeMessage()
user.username= "Sam"
user.welcomeMessage()
console.log(this)