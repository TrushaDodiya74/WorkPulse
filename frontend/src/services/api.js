export const testAPI = async () => {
  try {
    const response = await fetch("http://127.0.0.1:5000/api/test");
    const data = await response.json();
    console.log("✅ Backend Response:", data);
  } catch (error) {
    console.error("❌ Error connecting to backend:", error);
  }
};
