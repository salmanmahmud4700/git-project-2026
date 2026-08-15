requireAuth("index.html");
bindSignOut("signout-btn", "index.html");

watchAuthState(function (user) {
    document.getElementById("loader-overlay").classList.add("hidden");
    loadProfile(user);
    loadNotices();
}, function () {
    document.getElementById("loader-overlay").classList.add("hidden");
});

function loadProfile(user) {
    db.collection("students").doc(user.uid).onSnapshot(function (snap) {
        if (!snap.exists) return;
        const data = snap.data();

        document.getElementById("sidebar-name").textContent = data.name || user.email;
        document.getElementById("sidebar-avatar").textContent = initials(data.name || user.email);
        document.getElementById("greeting").textContent = "Welcome back, " + (data.name ? data.name.split(" ")[0] : "Student");

        if (data.role === "admin") {
            document.getElementById("sidebar-role").textContent = "Administrator";
            document.getElementById("admin-nav-link").style.display = "flex";
            document.getElementById("admin-nav-label").style.display = "block";
        } else {
            document.getElementById("sidebar-role").textContent = "Student";
        }

        const statusPill = document.getElementById("topbar-status");
        const statRoom = document.getElementById("stat-room");
        const statStatus = document.getElementById("stat-status");
        const roomBody = document.getElementById("room-summary-body");

        if (data.roomLabel) {
            statRoom.textContent = data.roomLabel;
            statStatus.textContent = "Confirmed";
            statusPill.textContent = "Room Confirmed";
            roomBody.innerHTML =
                '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">' +
                '<div><strong style="font-family:Sora,sans-serif;font-size:20px;display:block;">' + data.roomLabel + '</strong>' +
                '<span style="color:var(--muted);font-size:13px;">Assigned and confirmed</span></div>' +
                '<span class="badge badge-green">Active</span>' +
                '</div>';
        } else {
            statRoom.textContent = "Not Assigned";
            statStatus.textContent = "Unassigned";
            statusPill.textContent = "No Room Yet";
            roomBody.innerHTML =
                '<div class="empty-state">' +
                '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>' +
                '<p>You have not booked a room yet.</p>' +
                '<a href="room-booking.html" class="btn btn-primary btn-sm" style="margin-top:12px;display:inline-flex;">Browse Rooms</a>' +
                '</div>';
        }

        if (data.createdAt && data.createdAt.toDate) {
            document.getElementById("stat-since").textContent = data.createdAt.toDate().toLocaleDateString();
        }
    });
}

function loadNotices() {
    db.collection("notices").orderBy("createdAt", "desc").limit(5).onSnapshot(function (snap) {
        const body = document.getElementById("notice-body");
        document.getElementById("stat-notices").textContent = snap.size;

        if (snap.empty) {
            body.innerHTML =
                '<div class="empty-state">' +
                '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>' +
                '<p>No notices published yet.</p>' +
                '</div>';
            return;
        }

        let html = "";
        snap.forEach(function (doc) {
            const n = doc.data();
            html +=
                '<div style="padding:14px 0;border-bottom:1px solid var(--line);">' +
                '<strong style="display:block;font-size:14px;margin-bottom:4px;">' + n.title + '</strong>' +
                '<p style="margin:0;color:var(--muted);font-size:13px;">' + n.message + '</p>' +
                '</div>';
        });
        body.innerHTML = html;
    }, function () {
        document.getElementById("stat-notices").textContent = "0";
    });
}
