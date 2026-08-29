 const user = {
    id: 1,
    name: "Vel",
    age: 23,
    address: {
        city: "Trichy",
        state: "Tamil Nadu"
    }
};

const {address, ...rest} = user;


const updatedUser = {
    ...rest,
    address: {
        ...address,
        city: "Chennai"
    }
}

console.log(updatedUser);

export default user