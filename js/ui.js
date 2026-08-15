function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebar-overlay").classList.toggle("show");
}

function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-overlay").classList.remove("show");
}

function showToast(message, type) {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const toast = document.createElement("div");
    toast.className = "toast" + (type ? " toast-" + type : "");
    toast.textContent = message;
    stack.appendChild(toast);
    setTimeout(function () {
        toast.remove();
    }, 3500);
}

function initials(name) {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function bindSignOut(buttonId, redirectTo) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    btn.addEventListener("click", function () {
        signOutUser().then(function () {
            window.location.href = redirectTo || "index.html";
        });
    });
}
