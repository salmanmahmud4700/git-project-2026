requireAuth("index.html");
bindSignOut("signout-btn", "index.html");

let currentUser = null;
let currentProfile = null;

watchAuthState(function (user) {
    currentUser = user;
    document.getElementById("loader-overlay").classList.add("hidden");
    loadSidebarProfile(user);
    loadRooms();
}, function () {
    document.getElementById("loader-overlay").classList.add("hidden");
});

function loadSidebarProfile(user) {
    db.collection("students").doc(user.uid).onSnapshot(function (snap) {
        if (!snap.exists) return;
        currentProfile = snap.data();

        document.getElementById("sidebar-name").textContent = currentProfile.name || user.email;
        document.getElementById("sidebar-avatar").textContent = initials(currentProfile.name || user.email);

        if (currentProfile.role === "admin") {
            document.getElementById("sidebar-role").textContent = "Administrator";
            document.getElementById("admin-nav-link").style.display = "flex";
            document.getElementById("admin-nav-label").style.display = "block";
        }

        const bookingCard = document.getElementById("current-booking-card");
        if (currentProfile.roomLabel) {
            bookingCard.style.display = "block";
            document.getElementById("current-room-label").textContent = currentProfile.roomLabel;
        } else {
            bookingCard.style.display = "none";
        }
    });
}

function loadRooms() {
    db.collection("rooms").orderBy("label").onSnapshot(function (snap) {
        const grid = document.getElementById("room-grid");

        if (snap.empty) {
            grid.innerHTML =
                '<div class="empty-state" style="grid-column:1/-1;">' +
                '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>' +
                '<p>No rooms have been added yet. Please contact hostel administration.</p>' +
                '</div>';
            return;
        }

        let html = "";
        snap.forEach(function (doc) {
            const room = doc.data();
            const occupied = room.occupied || 0;
            const capacity = room.capacity || 1;
            const isFull = occupied >= capacity;
            const percent = Math.min(100, Math.round((occupied / capacity) * 100));

            html +=
                '<div class="room-tile' + (isFull ? ' full' : '') + '" data-room-id="' + doc.id + '" data-room-label="' + room.label + '">' +
                '<div class="room-tile-top">' +
                '<strong>' + room.label + '</strong>' +
                '<span class="badge ' + (isFull ? 'badge-red' : 'badge-green') + '">' + (isFull ? 'Full' : 'Open') + '</span>' +
                '</div>' +
                '<span style="font-size:12.5px;color:var(--muted);">' + (room.block || "Block A") + ' · ' + occupied + '/' + capacity + ' seats taken</span>' +
                '<div class="room-tile-bar"><span style="width:' + percent + '%;"></span></div>' +
                '</div>';
        });
        grid.innerHTML = html;

        document.querySelectorAll(".room-tile:not(.full)").forEach(function (tile) {
            tile.addEventListener("click", function () {
                bookRoom(tile.getAttribute("data-room-id"), tile.getAttribute("data-room-label"));
            });
        });
    });
}

function bookRoom(roomId, roomLabel) {
    if (currentProfile && currentProfile.roomId) {
        showToast("Cancel your current booking before selecting a new room.", "error");
        return;
    }

    const roomRef = db.collection("rooms").doc(roomId);
    const studentRef = db.collection("students").doc(currentUser.uid);

    db.runTransaction(function (transaction) {
        return transaction.get(roomRef).then(function (roomSnap) {
            const room = roomSnap.data();
            const occupied = room.occupied || 0;
            const capacity = room.capacity || 1;

            if (occupied >= capacity) {
                throw new Error("This room was just filled up. Please pick another.");
            }

            transaction.update(roomRef, { occupied: occupied + 1 });
            transaction.update(studentRef, {
                roomId: roomId,
                roomLabel: roomLabel,
                status: "confirmed"
            });
        });
    }).then(function () {
        showToast("Room " + roomLabel + " booked successfully.", "success");
    }).catch(function (err) {
        showToast(err.message, "error");
    });
}

document.getElementById("cancel-booking-btn").addEventListener("click", function () {
    if (!currentProfile || !currentProfile.roomId) return;

    const roomRef = db.collection("rooms").doc(currentProfile.roomId);
    const studentRef = db.collection("students").doc(currentUser.uid);

    db.runTransaction(function (transaction) {
        return transaction.get(roomRef).then(function (roomSnap) {
            const room = roomSnap.data();
            const occupied = Math.max(0, (room.occupied || 1) - 1);

            transaction.update(roomRef, { occupied: occupied });
            transaction.update(studentRef, {
                roomId: null,
                roomLabel: null,
                status: "unassigned"
            });
        });
    }).then(function () {
        showToast("Booking cancelled.", "success");
    }).catch(function (err) {
        showToast(err.message, "error");
    });
});
