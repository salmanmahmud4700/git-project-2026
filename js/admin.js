requireAuth("index.html");
bindSignOut("signout-btn", "index.html");

watchAuthState(function (user) {
    document.getElementById("loader-overlay").classList.add("hidden");
    checkAdminAccess(user);
}, function () {
    document.getElementById("loader-overlay").classList.add("hidden");
});

function checkAdminAccess(user) {
    db.collection("students").doc(user.uid).onSnapshot(function (snap) {
        if (!snap.exists) return;
        const data = snap.data();

        document.getElementById("sidebar-name").textContent = data.name || user.email;
        document.getElementById("sidebar-avatar").textContent = initials(data.name || user.email);

        if (data.role !== "admin") {
            document.getElementById("access-denied").style.display = "block";
            document.getElementById("admin-body").style.display = "none";
            return;
        }

        document.getElementById("access-denied").style.display = "none";
        document.getElementById("admin-body").style.display = "block";
        loadRoomsTable();
        loadStudentsTable();
    });
}

function loadRoomsTable() {
    db.collection("rooms").orderBy("label").onSnapshot(function (snap) {
        const body = document.getElementById("room-table-body");
        let totalCapacity = 0;
        let totalOccupied = 0;
        let html = "";

        snap.forEach(function (doc) {
            const room = doc.data();
            const occupied = room.occupied || 0;
            const capacity = room.capacity || 1;
            totalCapacity += capacity;
            totalOccupied += occupied;
            const isFull = occupied >= capacity;

            html +=
                "<tr>" +
                "<td>" + room.label + "</td>" +
                "<td>" + (room.block || "-") + "</td>" +
                "<td>" + capacity + "</td>" +
                "<td>" + occupied + "</td>" +
                "<td><span class='badge " + (isFull ? "badge-red" : "badge-green") + "'>" + (isFull ? "Full" : "Open") + "</span></td>" +
                "<td><button class='btn btn-outline btn-sm' onclick=\"deleteRoom('" + doc.id + "')\">Remove</button></td>" +
                "</tr>";
        });

        body.innerHTML = html || "<tr><td colspan='6' style='text-align:center;color:var(--muted);padding:24px;'>No rooms added yet.</td></tr>";

        document.getElementById("stat-total-rooms").textContent = snap.size;
        document.getElementById("stat-occupied-seats").textContent = totalOccupied;
        document.getElementById("stat-free-seats").textContent = Math.max(0, totalCapacity - totalOccupied);
    });
}

function loadStudentsTable() {
    db.collection("students").orderBy("name").onSnapshot(function (snap) {
        const body = document.getElementById("student-table-body");
        let html = "";

        snap.forEach(function (doc) {
            const student = doc.data();
            const statusBadge = student.roomLabel ? "badge-green" : "badge-orange";
            const statusText = student.roomLabel ? "Confirmed" : "Unassigned";

            html +=
                "<tr>" +
                "<td>" + (student.name || "-") + "</td>" +
                "<td>" + (student.email || "-") + "</td>" +
                "<td>" + (student.department || "-") + "</td>" +
                "<td>" + (student.roomLabel || "Not assigned") + "</td>" +
                "<td><span class='badge " + statusBadge + "'>" + statusText + "</span></td>" +
                "</tr>";
        });

        body.innerHTML = html || "<tr><td colspan='5' style='text-align:center;color:var(--muted);padding:24px;'>No residents registered yet.</td></tr>";
        document.getElementById("stat-total-students").textContent = snap.size;
    });
}

function deleteRoom(roomId) {
    db.collection("rooms").doc(roomId).delete()
        .then(function () {
            showToast("Room removed.", "success");
        })
        .catch(function (err) {
            showToast(err.message, "error");
        });
}

document.getElementById("room-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const label = document.getElementById("room-label-input").value;
    const block = document.getElementById("room-block-input").value;
    const capacity = parseInt(document.getElementById("room-capacity-input").value, 10);

    db.collection("rooms").add({
        label: label,
        block: block,
        capacity: capacity,
        occupied: 0,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }).then(function () {
        showToast("Room added successfully.", "success");
        event.target.reset();
        document.getElementById("room-capacity-input").value = 4;
    }).catch(function (err) {
        showToast(err.message, "error");
    });
});

document.getElementById("notice-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("notice-title-input").value;
    const message = document.getElementById("notice-message-input").value;

    db.collection("notices").add({
        title: title,
        message: message,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }).then(function () {
        showToast("Notice published.", "success");
        event.target.reset();
    }).catch(function (err) {
        showToast(err.message, "error");
    });
});
