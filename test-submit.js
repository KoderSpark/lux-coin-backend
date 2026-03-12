import axios from 'axios';

async function test() {
    try {
        const res = await axios.post('http://localhost:5000/api/invite-requests', {
            name: "Test User",
            phone: "1234567890",
            email: "test@example.com",
            why: "Just because",
            occupation: "Tester"
        });
        console.log("Success:", res.data);
    } catch (err) {
        console.error("Error:", err.response ? err.response.data : err.message);
    }
}
test();
