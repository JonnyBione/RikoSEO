import fetch from "node-fetch"; // or built-in fetch if Node >= 18

async function main() {
  console.log("Testing Better-Auth signup...");
  try {
    const res = await fetch("http://localhost:3000/api/auth/sign-up/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "test_login2@example.com",
        password: "Password123!",
        name: "Test User",
      }),
    });
    
    const text = await res.text();
    console.log("Status:", res.status);
    console.log("Response:", text);
    
    // Test login
    console.log("\nTesting Better-Auth login...");
    const resLogin = await fetch("http://localhost:3000/api/auth/sign-in/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "test_login2@example.com",
        password: "Password123!",
      }),
    });
    
    const textLogin = await resLogin.text();
    console.log("Login Status:", resLogin.status);
    console.log("Login Response:", textLogin);
  } catch (err) {
    console.error("Fetch failed:", err);
  }
}

main();
