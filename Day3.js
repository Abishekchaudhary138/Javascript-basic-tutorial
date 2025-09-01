const getUser = async () => {

    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    console.log(response,"response");

    const data = await response.json();
    console.log(data,"data");
};
 
// getUser();
 
// //POST example
//  const createUsers = async () ->{
//     const response = await fetch("",{
//         method: "POST",
//         headers: { }

//     });
//  }git branch -M main