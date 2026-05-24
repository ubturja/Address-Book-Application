let contacts = [
    {
        id: Date.now(),
        name: "Jane Doe",
        phone: "(555) 123-4567",
        email: "jane.doe@example.com"
    }
];

/**
 * Renders the provided array of contacts to the DOM.
 * @param {Array} contactsArray - The array of contact objects to render.
 */
function renderContacts(contactsArray) {
    const contactsGrid = document.getElementById("contacts-grid");


    contactsGrid.innerHTML = "";

    // Iterate through the array and create HTML elements for each contac
    contactsArray.forEach(contact => {
        const contactCard = document.createElement("div");
        // Apply some basic styling classes/inline styles for the card
        contactCard.style.padding = "1rem";
        contactCard.style.border = "1px solid var(--border-color)";
        contactCard.style.borderRadius = "8px";
        contactCard.style.backgroundColor = "#fff";
        contactCard.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)";

        // Construct the inner HTML of the contact card
        contactCard.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                    <h3 style="margin-bottom: 0.5rem; font-size: 1.1rem; color: var(--text-main);">${contact.name}</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 0.25rem;">📞 ${contact.phone}</p>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">✉️ ${contact.email}</p>
                </div>
                <button class="delete-btn" data-id="${contact.id}" style="background-color: var(--danger-color); color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 6px; cursor: pointer; font-size: 0.85rem; transition: background-color 0.2s;">Delete</button>
            </div>
        `;

        contactsGrid.appendChild(contactCard);
    });
}

/**
 * Creates a new contact object and adds it to the contacts array.
 * @param {string} name - Contact's full name.
 * @param {string} phone - Contact's phone number.
 * @param {string} email - Contact's email address.
 */
function addContact(name, phone, email) {
    const newContact = {
        id: Date.now(), // Automatically generate a unique id
        name: name,
        phone: phone,
        email: email
    };

    // Push the new object into the contacts array
    contacts.push(newContact);
}

/**
 * Filters the contacts array based on the search query.
 * @param {string} searchQuery - The text to search for in contact names.
 * @returns {Array} - The filtered array of contacts.
 */
function searchContact(searchQuery) {
    const lowerCaseQuery = searchQuery.toLowerCase();

    // Filter the array and return matched contacts (case-insensitive)
    return contacts.filter(contact =>
        contact.name.toLowerCase().includes(lowerCaseQuery)
    );
}

/**
 * Deletes a contact from the array by its ID.
 * @param {number} id - The ID of the contact to delete.
 */
function deleteContact(id) {
    // Filter out the contact with the matching ID
    contacts = contacts.filter(contact => contact.id !== id);
}

// Wait for DOM to load before adding event listeners
document.addEventListener("DOMContentLoaded", () => {
    // Render the initial dummy data
    renderContacts(contacts);

    // Form submission handling
    const addContactForm = document.getElementById("add-contact-form");

    addContactForm.addEventListener("submit", function (event) {
        // Prevent default page reload
        event.preventDefault();

        // Get input elements
        const nameInput = document.getElementById("name");
        const phoneInput = document.getElementById("phone");
        const emailInput = document.getElementById("email");

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const email = emailInput.value.trim();

        // Basic validation check
        if (name && phone && email) {
            // Call addContact function
            addContact(name, phone, email);

            // Clear the input fields
            nameInput.value = "";
            phoneInput.value = "";
            emailInput.value = "";

            // Call renderContacts to update the UI
            renderContacts(contacts);
        }
    });

    // Search input handling for real-time filtering
    const searchInput = document.getElementById("search-input");

    searchInput.addEventListener("input", function (event) {
        const query = event.target.value.trim();

        // Filter contacts based on the search query
        const filteredContacts = searchContact(query);

        // Update the UI with the filtered list
        renderContacts(filteredContacts);
    });

    // Event delegation for dynamically created delete buttons
    const contactsGrid = document.getElementById("contacts-grid");

    contactsGrid.addEventListener("click", function (event) {
        // Check if the clicked element has the 'delete-btn' class
        if (event.target.classList.contains("delete-btn")) {
            // Retrieve the ID from the data-id attribute and convert to a number
            const contactId = Number(event.target.getAttribute("data-id"));

            // Delete the contact from the array
            deleteContact(contactId);

            // Maintain the search state when re-rendering
            const currentSearchQuery = document.getElementById("search-input").value.trim();
            if (currentSearchQuery) {
                renderContacts(searchContact(currentSearchQuery));
            } else {
                renderContacts(contacts);
            }
        }
    });
});
