   
   // Team member profile modal: both photos and View Profile buttons
    const memberModal = document.getElementById("memberModal");
    const memberDetails = document.getElementById("memberDetails");
    const memberClose = memberModal ? memberModal.querySelector(".modal-close") : null;
    // Profile descriptions below are role-based project drafts.
    // Each member can personalize their biography and skills before publication.
    
    const memberInfo = [
        {
            name: "B. Melvina Saye ID# 12124",
            role: "Group Leader",
            bio: "Coordinates the Group project and helps the team stay focused on its goals, deadlines, and assignment requirements.",
            skills: ["Team coordination", "Communication", "Planning"],
            responsibilities: "Guides team activities, supports collaboration, follows up on assigned tasks, and helps review the final project."
        },

        {
            name: "Sylvelena K. Kerkula ID# 11927",
            role: "Assistant Leader",
            bio: "Supports the group leader and helps maintain communication and cooperation among us.",
            skills: ["Teamwork", "Organization", "Communication"],
            responsibilities: "Assists with coordinating activities, follows up on team assignments, and helps the group complete its work on time."
        }
    ]

        function closeMemberModal() {
        if (!memberModal) return;
        memberModal.classList.remove("open");
        memberModal.setAttribute("aria-hidden", "true");
    }
    function openMemberModal(index) {
        const member = memberInfo[index];
        if (!member || !memberModal || !memberDetails) return;
        memberDetails.innerHTML = "";

        const heading = document.createElement("h2");
        heading.id = "memberModalTitle";
        heading.textContent = member.name;

        const role = document.createElement("p");
        role.className = "profile-role";
        role.textContent = member.role;

        const bioHeading = document.createElement("h3");
        bioHeading.textContent = "About";
        const bio = document.createElement("p");
        bio.textContent = member.bio;

        const skillsHeading = document.createElement("h3");
        skillsHeading.textContent = "Relevant skills";
        const skillsList = document.createElement("ul");
        skillsList.className = "profile-list";
        member.skills.forEach(function (skill) {
            const item = document.createElement("li");
            item.textContent = skill;
            skillsList.appendChild(item);
        });

        const responsibilitiesHeading = document.createElement("h3");
        responsibilitiesHeading.textContent = "Project responsibilities";
        const responsibilities = document.createElement("p");
        responsibilities.textContent = member.responsibilities;

        memberDetails.append(heading, role, bioHeading, bio, skillsHeading, skillsList,
            responsibilitiesHeading, responsibilities);
        memberModal.classList.add("open");
        memberModal.setAttribute("aria-hidden", "false");
    }
    document.querySelectorAll(".member-photo").forEach(function (photo) {
        photo.addEventListener("click", function () { openMemberModal(Number(photo.dataset.member)); });
        photo.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openMemberModal(Number(photo.dataset.member));
            }
        });
    });
    document.querySelectorAll("[data-member-button]").forEach(function (button) {
        button.addEventListener("click", function () { openMemberModal(Number(button.dataset.memberButton)); });
    });
    if (memberClose) memberClose.addEventListener("click", closeMemberModal);
    if (memberModal) memberModal.addEventListener("click", function (event) {
        if (event.target === memberModal) closeMemberModal();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMemberModal();
    });

    // About-page project filters
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");
    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filter = button.dataset.filter;
            filterButtons.forEach(function (item) { item.classList.remove("active"); });
            button.classList.add("active");
            galleryItems.forEach(function (item) {
                item.classList.toggle("hidden", filter !== "all" && item.dataset.category !== filter);
            });
        });
    });

    // Animate skill bars when present
    document.querySelectorAll(".skill-fill[data-width]").forEach(function (bar) {
        bar.style.width = bar.dataset.width;
    });

        // Contact form: show confirmation, then send to Formspree.
    const contactForm = document.getElementById("contactForm");
    const confirmModal = document.getElementById("confirmModal");
    const confirmSubmit = document.getElementById("confirmSubmit");
    const cancelSubmit = document.getElementById("cancelSubmit");
    const formNote = document.getElementById("formNote");
    function closeConfirmModal() {
        if (!confirmModal) return;
        confirmModal.classList.remove("open");
        confirmModal.setAttribute("aria-hidden", "true");
    }
    if (contactForm && confirmModal) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!contactForm.reportValidity()) return;
            confirmModal.classList.add("open");
            confirmModal.setAttribute("aria-hidden", "false");
        });
        if (cancelSubmit) cancelSubmit.addEventListener("click", closeConfirmModal);
        confirmModal.addEventListener("click", function (event) {
            if (event.target === confirmModal) closeConfirmModal();
        });
        if (confirmSubmit) confirmSubmit.addEventListener("click", async function () {
            closeConfirmModal();
            if (formNote) formNote.textContent = "Sending your message...";
            confirmSubmit.disabled = true;
            try {
                const formData = new FormData(contactForm); 
                if (response.ok) {
                    if (formNote) formNote.textContent = "Thank you! Your message has been sent successfully.";
                    contactForm.reset();
                } else {
                    if (formNote) formNote.textContent = "We could not send your message. Please try again later.";
                }
            } catch (error) {
                if (formNote) formNote.textContent = "A connection error occurred. Please check your internet and try again.";
            } finally {
                confirmSubmit.disabled = false;
            }
        });
    }
;

