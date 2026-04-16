function formatName(firstName, lastName) {
    const fullName = lastName.trim().toUpperCase()+ ", " + firstName.trim().charAt(0).toUpperCase()+firstName.trim().slice(1);
    console.log("Formatted Name: ", fullName);
}
formatName("  esther ", "  ogbu  ");