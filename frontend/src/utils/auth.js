export async function usersFetch() {
    const response = await fetch('http://localhost:3008/users')
     const data = await response.json()
     return console.log(data);
     
}