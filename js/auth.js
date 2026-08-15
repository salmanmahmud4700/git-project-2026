function signUp(email, password) {
    return auth.createUserWithEmailAndPassword(email, password);
}

function signIn(email, password) {
    return auth.signInWithEmailAndPassword(email, password);
}

function signInWithGoogle() {
    return auth.signInWithPopup(googleProvider);
}

function sendResetEmail(email) {
    return auth.sendPasswordResetEmail(email);
}

function signOutUser() {
    return auth.signOut();
}

function watchAuthState(onSignedIn, onSignedOut) {
    auth.onAuthStateChanged(function (user) {
        if (user) {
            ensureUserProfile(user);
            if (onSignedIn) onSignedIn(user);
        } else {
            if (onSignedOut) onSignedOut();
        }
    });
}

function ensureUserProfile(user) {
    const ref = db.collection("students").doc(user.uid);
    ref.get().then(function (snap) {
        if (!snap.exists) {
            ref.set({
                name: user.displayName || user.email.split("@")[0],
                email: user.email,
                phone: "",
                department: "",
                roomId: null,
                roomLabel: null,
                status: "unassigned",
                role: "student",
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        }
    });
}

function requireAuth(redirectTo) {
    auth.onAuthStateChanged(function (user) {
        if (!user) {
            window.location.href = redirectTo || "index.html";
        }
    });
}
