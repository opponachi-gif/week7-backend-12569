function fetchUserProfile() {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ id: 1, name: "Many" }), 1000);
    });
}

async function showDashboard() {
    try {
        console.log("Start....");
        const user = await fetchUserProfile();
        console.log(`Recieve user: ${user.id},${user.name}`);
    } catch (error) {
        console.error(`เกิดข้อผิดพลาดในการโหลดข้อมูล`);
    }
}

showDashboard();