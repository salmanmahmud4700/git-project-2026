requireAuth("index.html");
bindSignOut("signout-btn", "index.html");

let profileUser = null;

watchAuthState(function (user) {
    profileUser = user;
    document.getElementById("loader-overlay").classList.add("hidden");
    loadProfileForm(user);
}, function () {
    document.getElementById("loader-overlay").classList.add("hidden");
});

function loadProfileForm(user) {
    db.collection("students").doc(user.uid).onSnapshot(function (snap) {
        if (!snap.exists) return;
        const data = snap.data();

        document.getElementById("sidebar-name").textContent = data.name || user.email;
        document.getElementById("sidebar-avatar").textContent = initials(data.name || user.email);
        document.getElementById("profile-name").textContent = data.name || user.email;
        document.getElementById("profile-email").textContent = data.email || user.email;
        document.getElementById("profile-avatar").textContent = initials(data.name || user.email);

        if (data.role === "admin") {
            document.getElementById("sidebar-role").textContent = "Administrator";
            document.getElementById("admin-nav-link").style.display = "flex";
            document.getElementById("admin-nav-label").style.display = "block";
        }

        document.getElementById("profile-name-input").value = data.name || "";
        document.getElementById("profile-phone-input").value = data.phone || "";
        document.getElementById("profile-department-input").value = data.department || "";
        document.getElementById("profile-studentid-input").value = data.studentId || "";
    });
}

document.getElementById("profile-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const updates = {
        name: document.getElementById("profile-name-input").value,
        phone: document.getElementById("profile-phone-input").value,
        department: document.getElementById("profile-department-input").value,
        studentId: document.getElementById("profile-studentid-input").value
    };

    db.collection("students").doc(profileUser.uid).update(updates)
        .then(function () {
            return profileUser.updateProfile({ displayName: updates.name });
        })
        .then(function () {
            const successBox = document.getElementById("profile-success");
            successBox.style.display = "flex";
            setTimeout(function () {
                successBox.style.display = "none";
            }, 3000);
        })
        .catch(function (err) {
            showToast(err.message, "error");
        });
});
