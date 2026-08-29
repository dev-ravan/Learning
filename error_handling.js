function fetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        name: "Vel"
      });
    }, 1000);
  });
}

function fetchPosts(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId === 1) {
        resolve([
          { id: 101, title: "Learning JavaScript" },
          { id: 102, title: "Understanding Async/Await" }
        ]);
      } else {
        reject(new Error("User not found"));
      }
    }, 1500);
  });
}

 const getUserPosts= async() => {
try {
        const user = await fetchUser()
    console.log(`User: ${user.name}\n`);
    const userId = user.id;
    const posts = await fetchPosts(userId);
    console.log("Posts:");
    posts.map((post)=>{
        console.log(`- ${post.title}`);  
    });
} catch (error) {
    console.log(`Error: ${error.message}`);
    
}
    
 }

 getUserPosts()